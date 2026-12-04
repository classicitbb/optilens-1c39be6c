CREATE TABLE public.scotia_prepared_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  oid text NOT NULL,
  txndatetime text NOT NULL,
  chargetotal numeric(12,2) NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (oid, txndatetime)
);
GRANT ALL ON public.scotia_prepared_transactions TO service_role;
ALTER TABLE public.scotia_prepared_transactions ENABLE ROW LEVEL SECURITY;
COMMENT ON TABLE public.scotia_prepared_transactions IS 'Server-only binding of a signed gateway form (oid, txndatetime, amount). Return handlers require a match because the gateway response hash does not cover oid.';

REVOKE EXECUTE ON FUNCTION public._price_stock_order_items(integer, jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public._price_stock_order_items(integer, jsonb) TO service_role;

REVOKE EXECUTE ON FUNCTION public.cache_gatekeeper_auth_token(text, uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cache_gatekeeper_auth_token(text, uuid) TO service_role;

CREATE OR REPLACE FUNCTION public.upsert_ai_agent_settings(p_provider text, p_model text DEFAULT NULL::text, p_enabled boolean DEFAULT false, p_api_key text DEFAULT NULL::text, p_actor_user_id uuid DEFAULT auth.uid())
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'extensions'
AS $function$
DECLARE
  -- A signed-in caller always acts as themselves; only server code (no JWT user) may name an actor.
  v_actor uuid := CASE WHEN auth.uid() IS NOT NULL THEN auth.uid()
                       WHEN COALESCE(auth.role(), current_user) = 'service_role' THEN p_actor_user_id
                       ELSE NULL END;
  v_provider text := lower(BTRIM(COALESCE(p_provider, '')));
  v_settings_id uuid;
  v_has_secret boolean;
BEGIN
  IF v_actor IS NULL OR NOT public.has_role(v_actor, 'admin') THEN
    RAISE EXCEPTION 'Only admins can update AI agent settings.';
  END IF;

  IF v_provider = '' OR v_provider !~ '^[a-z0-9]+(?:-[a-z0-9]+)*$' THEN
    RAISE EXCEPTION 'A valid provider name is required (lowercase letters, numbers and hyphens).';
  END IF;

  INSERT INTO public.ai_agent_settings (tenant_key, provider, model, enabled, status)
  VALUES ('default', v_provider, NULLIF(BTRIM(p_model), ''), p_enabled, 'not_configured')
  ON CONFLICT (tenant_key, provider) DO UPDATE SET
    model = NULLIF(BTRIM(p_model), ''),
    enabled = p_enabled,
    updated_at = now()
  RETURNING id INTO v_settings_id;

  IF p_api_key IS NOT NULL AND BTRIM(p_api_key) <> '' THEN
    INSERT INTO public.ai_agent_secrets (settings_id, encrypted_secret, updated_at)
    VALUES (v_settings_id, extensions.pgp_sym_encrypt(p_api_key, public.payment_secret_encryption_key()), now())
    ON CONFLICT (settings_id) DO UPDATE
      SET encrypted_secret = EXCLUDED.encrypted_secret, updated_at = now();
  END IF;

  SELECT EXISTS (SELECT 1 FROM public.ai_agent_secrets WHERE settings_id = v_settings_id) INTO v_has_secret;

  UPDATE public.ai_agent_settings
  SET has_secret = v_has_secret,
      status = CASE
        WHEN v_has_secret AND p_enabled AND v_provider = 'anthropic' THEN 'connected'
        WHEN v_has_secret THEN 'unverified'
        ELSE 'not_configured'
      END,
      updated_at = now()
  WHERE id = v_settings_id;

  RETURN v_settings_id;
END; $function$;
REVOKE EXECUTE ON FUNCTION public.upsert_ai_agent_settings(text, text, boolean, text, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.upsert_ai_agent_settings(text, text, boolean, text, uuid) TO authenticated, service_role;

-- Undo-merge: server-only, actor passed by a staff-checked edge function.
DROP FUNCTION IF EXISTS public.crm_unmerge_contacts(uuid);
CREATE FUNCTION public.crm_unmerge_contacts(p_log_id uuid, p_actor_user_id uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_uid uuid := p_actor_user_id;
  v_log public.contact_merge_log%ROWTYPE;
  v_item jsonb;
  v_f jsonb;
  v_d jsonb;
  v_key record;
  v_where text;
  v_restored integer := 0;
  v_skipped integer := 0;
  v_n integer;
BEGIN
  IF v_uid IS NULL OR NOT public.has_edit_role(v_uid) THEN
    RAISE EXCEPTION 'CRM edit access required' USING ERRCODE = '42501';
  END IF;
  SELECT * INTO v_log FROM public.contact_merge_log WHERE id = p_log_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Merge log not found' USING ERRCODE = 'P0002'; END IF;
  IF v_log.undone_at IS NOT NULL THEN RAISE EXCEPTION 'Already undone' USING ERRCODE = '22023'; END IF;

  FOR v_item IN SELECT * FROM jsonb_array_elements(v_log.moved) LOOP
    IF NOT COALESCE((v_item ->> 'undoable')::boolean, false) THEN
      v_skipped := v_skipped + 1;
      CONTINUE;
    END IF;
    IF NOT public.crm_merge_ref_allowed(v_item ->> 'table', v_item ->> 'column') THEN
      RAISE EXCEPTION 'Merge log references an unexpected table or column' USING ERRCODE = '42501';
    END IF;
    v_where := '';
    FOR v_key IN SELECT k FROM jsonb_object_keys(v_item -> 'pk') AS k LOOP
      v_where := v_where || CASE WHEN v_where = '' THEN '' ELSE ' AND ' END ||
        format('%1$I::text = ($2 ->> %2$L)', v_key.k, v_key.k);
    END LOOP;
    EXECUTE format('UPDATE %s SET %I = $1 WHERE %I::text = $3::text AND %s',
      v_item ->> 'table', v_item ->> 'column', v_item ->> 'column', v_where)
      USING v_log.dropped_id, v_item -> 'pk', v_log.kept_id::text;
    GET DIAGNOSTICS v_n = ROW_COUNT;
    IF v_n > 0 THEN v_restored := v_restored + 1; ELSE v_skipped := v_skipped + 1; END IF;
  END LOOP;

  FOR v_d IN SELECT * FROM jsonb_array_elements(v_log.discarded) LOOP
    IF (v_d ->> 'table') IS NULL OR (v_d ->> 'table') NOT IN ('contact_tag_links', 'cadence_enrollments', 'campaign_activation_profiles',
        'public.contact_tag_links', 'public.cadence_enrollments', 'public.campaign_activation_profiles') THEN
      RAISE EXCEPTION 'Merge log references an unexpected table' USING ERRCODE = '42501';
    END IF;
    BEGIN
      EXECUTE format('INSERT INTO %s SELECT * FROM jsonb_populate_record(NULL::%s, $1)', v_d ->> 'table', v_d ->> 'table')
        USING v_d -> 'row';
      v_restored := v_restored + 1;
    EXCEPTION WHEN OTHERS THEN
      v_skipped := v_skipped + 1;
    END;
  END LOOP;

  FOR v_f IN SELECT * FROM jsonb_array_elements(v_log.filled) LOOP
    IF (v_f ->> 'column') = 'is_customer' THEN
      UPDATE public.contacts SET is_customer = false WHERE id = v_log.kept_id AND is_customer IS TRUE;
    ELSE
      IF NOT EXISTS (SELECT 1 FROM pg_attribute WHERE attrelid = 'public.contacts'::regclass
                     AND attname = (v_f ->> 'column') AND attnum > 0 AND NOT attisdropped) THEN
        RAISE EXCEPTION 'Merge log references an unexpected column' USING ERRCODE = '42501';
      END IF;
      EXECUTE format(
        'UPDATE public.contacts SET %1$I = (jsonb_populate_record(NULL::public.contacts, $2)).%1$I
          WHERE id = $1 AND %1$I::text IS NOT DISTINCT FROM $3',
        v_f ->> 'column')
        USING v_log.kept_id, jsonb_build_object(v_f ->> 'column', v_f -> 'before'), v_f ->> 'after';
      EXECUTE format(
        'UPDATE public.contacts SET %1$I = (jsonb_populate_record(NULL::public.contacts, $2)).%1$I
          WHERE id = $1 AND %1$I IS NULL',
        v_f ->> 'column')
        USING v_log.dropped_id, jsonb_build_object(v_f ->> 'column', v_log.dropped_before -> (v_f ->> 'column'));
    END IF;
  END LOOP;

  UPDATE public.contacts SET is_archived = false WHERE id = v_log.dropped_id;
  UPDATE public.contact_merge_log SET undone_at = now(), undone_by = v_uid WHERE id = p_log_id;
  RETURN jsonb_build_object('restored', v_restored, 'not_restored', v_skipped);
END;
$function$;
REVOKE EXECUTE ON FUNCTION public.crm_unmerge_contacts(uuid, uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.crm_unmerge_contacts(uuid, uuid) TO service_role;

-- Portal identity: an email match may only attach a contact that is not already tied to a customer account.
CREATE OR REPLACE FUNCTION public.portal_contact_is_unclaimed(p_contact_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.contacts c
    WHERE c.id = p_contact_id
      AND NOT COALESCE(c.is_customer, false)
      AND c.linked_customer_id IS NULL
      AND c.innovations_parent_customer_id IS NULL
      AND NOT EXISTS (SELECT 1 FROM public.customers cu WHERE cu.contact_id = c.id)
      AND NOT EXISTS (SELECT 1 FROM public.profiles p WHERE p.crm_contact_id = c.id)
  )
$function$;
REVOKE EXECUTE ON FUNCTION public.portal_contact_is_unclaimed(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.portal_contact_is_unclaimed(uuid) TO service_role;