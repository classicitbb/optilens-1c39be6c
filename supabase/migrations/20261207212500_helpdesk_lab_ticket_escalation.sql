-- This migration adds no recipients and sends nothing. A reviewed team and
-- roster must be configured separately before the scheduled worker can act.
ALTER TABLE public.helpdesk_tickets ADD COLUMN lab_escalated_at timestamptz;

CREATE TABLE public.helpdesk_lab_escalation_config (
  team_id uuid PRIMARY KEY REFERENCES public.helpdesk_teams(id),
  recipient_user_ids uuid[] NOT NULL CHECK (cardinality(recipient_user_ids) BETWEEN 1 AND 100),
  recipient_emails text[] NOT NULL CHECK (cardinality(recipient_emails) = cardinality(recipient_user_ids)),
  enabled boolean NOT NULL DEFAULT false
);

CREATE TABLE public.helpdesk_lab_escalation_mail (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id uuid NOT NULL REFERENCES public.helpdesk_teams(id),
  recipient_user_id uuid NOT NULL,
  recipient_email text NOT NULL,
  ticket_ids uuid[] NOT NULL,
  attempts integer NOT NULL DEFAULT 0,
  state text NOT NULL DEFAULT 'pending' CHECK (state IN ('pending','sent','suppressed','skipped')),
  claimed_by uuid,
  next_attempt_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.helpdesk_lab_escalation_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.helpdesk_lab_escalation_mail ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.helpdesk_lab_escalation_config, public.helpdesk_lab_escalation_mail FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.helpdesk_lab_escalation_config, public.helpdesk_lab_escalation_mail TO service_role;

-- Roster identities must still belong to the reviewed internal team, be
-- enabled staff with a usable email, and not be marked on leave or terminated.
CREATE FUNCTION public.helpdesk_lab_escalation_recipients(p_team_id uuid)
RETURNS TABLE(user_id uuid, email text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT DISTINCT u.id, lower(btrim(u.email))
  FROM public.helpdesk_lab_escalation_config c
  JOIN public.helpdesk_teams t ON t.id = c.team_id AND t.is_active AND t.visibility = 'internal'
  JOIN public.helpdesk_team_members m ON m.team_id = c.team_id AND m.user_id = ANY(c.recipient_user_ids)
  JOIN auth.users u ON u.id = m.user_id
  JOIN unnest(c.recipient_user_ids, c.recipient_emails) approved(user_id, email)
    ON approved.user_id = u.id AND lower(btrim(approved.email)) = lower(btrim(u.email))
  WHERE c.team_id = p_team_id AND c.enabled
    AND public.has_edit_role(u.id)
    AND u.deleted_at IS NULL AND (u.banned_until IS NULL OR u.banned_until <= now())
    AND u.email_confirmed_at IS NOT NULL AND btrim(u.email) ~ '^[^ @]+@[^ @]+[.][^ @]+$'
    AND NOT EXISTS (SELECT 1 FROM public.employees e WHERE e.user_id = u.id AND e.status <> 'active');
$$;

CREATE FUNCTION public.queue_helpdesk_lab_escalations()
RETURNS integer
LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
DECLARE
  cfg record;
  ids uuid[];
  marked integer := 0;
BEGIN
  FOR cfg IN SELECT team_id, recipient_user_ids FROM public.helpdesk_lab_escalation_config
    WHERE enabled ORDER BY team_id FOR UPDATE
  LOOP
    IF (SELECT count(*) FROM public.helpdesk_lab_escalation_recipients(cfg.team_id))
      <> cardinality(cfg.recipient_user_ids) THEN
      -- A stale or incomplete roster is not a reason to send to a partial list.
      CONTINUE;
    END IF;

    WITH marked_tickets AS (
      UPDATE public.helpdesk_tickets t SET lab_escalated_at = now()
      FROM public.helpdesk_teams team
      WHERE t.team_id = cfg.team_id AND team.id = t.team_id AND team.tenant_key = t.tenant_key
        AND t.closed_at IS NULL AND t.lab_escalated_at IS NULL
        AND COALESCE(t.opened_at, t.created_at) < now() - interval '336 hours'
        AND NOT EXISTS (SELECT 1 FROM public.helpdesk_ticket_stages s WHERE s.id = t.stage_id AND s.is_closed)
      RETURNING t.id
    )
    SELECT array_agg(id) INTO ids FROM marked_tickets;

    IF ids IS NOT NULL THEN
      INSERT INTO public.helpdesk_lab_escalation_mail (team_id, recipient_user_id, recipient_email, ticket_ids)
      SELECT cfg.team_id, r.user_id, r.email, ids
      FROM (SELECT DISTINCT ON (email) user_id, email
            FROM public.helpdesk_lab_escalation_recipients(cfg.team_id)
            ORDER BY email, user_id) r;
      marked := marked + cardinality(ids);
    END IF;
  END LOOP;
  RETURN marked;
END;
$$;

-- Leases prevent concurrent sends. Each retry carries the same provider
-- idempotency key, even if the app lost the response after sending.
CREATE FUNCTION public.claim_helpdesk_lab_escalation_mail(p_lease uuid)
RETURNS TABLE(id uuid, recipient_email text, attempts integer)
LANGUAGE sql SECURITY DEFINER SET search_path = ''
AS $$
  WITH candidates AS (
    SELECT m.id
    FROM public.helpdesk_lab_escalation_mail m
    WHERE m.state = 'pending' AND m.attempts < 5 AND m.next_attempt_at <= now()
      AND EXISTS (
        SELECT 1 FROM public.helpdesk_lab_escalation_config cfg
        WHERE cfg.team_id = m.team_id AND cfg.enabled
          AND (SELECT count(*) FROM public.helpdesk_lab_escalation_recipients(cfg.team_id))
              = cardinality(cfg.recipient_user_ids)
      )
    ORDER BY m.created_at, m.id LIMIT 20 FOR UPDATE OF m SKIP LOCKED
  ), classified AS (
    SELECT m.id, EXISTS (
        SELECT 1 FROM public.helpdesk_lab_escalation_recipients(m.team_id) r
        WHERE r.user_id = m.recipient_user_id AND r.email = m.recipient_email
      ) AND EXISTS (
        SELECT 1 FROM public.helpdesk_tickets t
        WHERE t.id = ANY(m.ticket_ids) AND t.team_id = m.team_id AND t.closed_at IS NULL
          AND NOT EXISTS (SELECT 1 FROM public.helpdesk_ticket_stages s WHERE s.id = t.stage_id AND s.is_closed)
      ) AS can_send
    FROM public.helpdesk_lab_escalation_mail m JOIN candidates c ON m.id = c.id
  ), claimed AS (
    UPDATE public.helpdesk_lab_escalation_mail m
    SET state = CASE WHEN c.can_send THEN 'pending' ELSE 'skipped' END,
        attempts = m.attempts + c.can_send::integer,
        claimed_by = CASE WHEN c.can_send THEN p_lease ELSE NULL END,
        next_attempt_at = now() + make_interval(mins => 15 * (1 + m.attempts))
    FROM classified c WHERE m.id = c.id
    RETURNING m.id, m.recipient_email, m.attempts, m.state
  )
  SELECT claimed.id, claimed.recipient_email, claimed.attempts FROM claimed WHERE state = 'pending';
$$;

REVOKE ALL ON FUNCTION public.helpdesk_lab_escalation_recipients(uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.queue_helpdesk_lab_escalations() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.claim_helpdesk_lab_escalation_mail(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.queue_helpdesk_lab_escalations() TO service_role;
GRANT EXECUTE ON FUNCTION public.claim_helpdesk_lab_escalation_mail(uuid) TO service_role;

