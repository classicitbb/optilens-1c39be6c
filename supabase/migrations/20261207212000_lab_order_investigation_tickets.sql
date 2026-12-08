-- Internal, service-only creation of aged Innovations order investigation tickets.
CREATE OR REPLACE FUNCTION public.lab_order_aging_create_tickets(p_orders jsonb, p_team_id uuid, p_apply boolean DEFAULT false)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  v_now timestamptz := clock_timestamp();
  v_ready_team_id uuid;
  v_warning integer;
  v_due integer;
  v_created integer := 0;
BEGIN
  IF p_orders IS NULL OR jsonb_typeof(p_orders) <> 'array' OR jsonb_array_length(p_orders) > 500 THEN
    RAISE EXCEPTION 'Expected up to 500 aged order references';
  END IF;
  IF EXISTS (
    SELECT 1 FROM jsonb_to_recordset(p_orders) AS r(order_id bigint, received_at timestamptz)
    WHERE r.order_id IS NULL OR r.order_id < 1 OR r.received_at IS NULL
      OR NOT isfinite(r.received_at) OR r.received_at > v_now
  ) THEN
    RAISE EXCEPTION 'Invalid order reference or received timestamp';
  END IF;

  -- Never select a team by name or silently create an unassigned ticket.
  SELECT t.id INTO v_ready_team_id
  FROM public.helpdesk_teams t
  WHERE t.id = p_team_id AND t.tenant_key = 'default'
    AND t.visibility = 'internal' AND t.is_active IS TRUE;

  WITH candidates AS (
    SELECT r.order_id, max(r.received_at) AS received_at
    FROM jsonb_to_recordset(p_orders) AS r(order_id bigint, received_at timestamptz)
    GROUP BY r.order_id
  )
  SELECT
    count(*) FILTER (WHERE c.received_at <= v_now - interval '360 hours' AND c.received_at > v_now - interval '384 hours'),
    count(*) FILTER (WHERE c.received_at <= v_now - interval '384 hours' AND NOT EXISTS (
      SELECT 1 FROM public.helpdesk_tickets t
      WHERE t.tenant_key = 'default' AND t.ticket_number = 'LAB-AGE-' || c.order_id::text
    ))
  INTO v_warning, v_due FROM candidates c;

  IF p_apply IS TRUE AND v_ready_team_id IS NOT NULL THEN
    WITH candidates AS (
      SELECT r.order_id, max(r.received_at) AS received_at
      FROM jsonb_to_recordset(p_orders) AS r(order_id bigint, received_at timestamptz)
      GROUP BY r.order_id
    ), created AS (
      INSERT INTO public.helpdesk_tickets
        (ticket_number, title, description, tenant_key, team_id, priority, source_channel, opened_at)
      SELECT 'LAB-AGE-' || c.order_id::text,
        'Investigate overdue lab order ' || c.order_id::text,
        'Innovations reports this order is still open at 16 days or older. Verify the physical tray, latest production status, and any supplier dispatch or receiving evidence before deciding the next action.',
        'default', v_ready_team_id, 3, 'api', v_now
      FROM candidates c
      WHERE c.received_at <= v_now - interval '384 hours'
      ORDER BY c.order_id
      ON CONFLICT (tenant_key, ticket_number) DO NOTHING
      RETURNING id
    )
    INSERT INTO public.helpdesk_ticket_events (ticket_id, event_type, payload)
    SELECT id, 'ticket_created', '{"source_channel":"api","source":"innovations_lab_order_aging"}'::jsonb
    FROM created;
    GET DIAGNOSTICS v_created = ROW_COUNT;
  END IF;
  RETURN jsonb_build_object('team_ready', v_ready_team_id IS NOT NULL, 'warning', v_warning, 'due_without_ticket', v_due, 'created', v_created);
END;
$$;

REVOKE ALL ON FUNCTION public.lab_order_aging_create_tickets(jsonb, uuid, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.lab_order_aging_create_tickets(jsonb, uuid, boolean) TO service_role;
