-- The browser keeps calling public.crm_unmerge_contacts, but the elevated
-- worker belongs to a schema that must never be exposed by PostgREST.
CREATE SCHEMA IF NOT EXISTS crm_unmerge_internal;
--> statement-breakpoint
REVOKE ALL ON SCHEMA crm_unmerge_internal FROM PUBLIC, anon, authenticated, service_role;
--> statement-breakpoint
GRANT USAGE ON SCHEMA crm_unmerge_internal TO authenticated, service_role;
--> statement-breakpoint
CREATE OR REPLACE FUNCTION crm_unmerge_internal.undo(p_log_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, pg_temp
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_log public.contact_merge_log%ROWTYPE;
  v_item jsonb;
  v_f jsonb;
  v_d jsonb;
  v_table text;
  v_column text;
  v_relation oid;
  v_pkcols text[];
  v_pk jsonb;
  v_where text;
  v_restored integer := 0;
  v_skipped integer := 0;
  v_n integer;
BEGIN
  IF v_uid IS NULL OR public.has_edit_role(v_uid) IS DISTINCT FROM TRUE THEN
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

    v_column := v_item ->> 'column';
    -- Resolve the relation from catalog data, not the logged SQL spelling.
    -- Keep the same public single-column FK set used by merge, and its
    -- explicit compatibility reference for profiles.crm_contact_id.
    SELECT c.oid, c.relname INTO v_relation, v_table
      FROM pg_class c
      JOIN pg_namespace n ON n.oid = c.relnamespace
      JOIN pg_attribute a ON a.attrelid = c.oid AND a.attname = v_column
     WHERE n.nspname = 'public' AND c.relkind IN ('r', 'p')
       AND a.attnum > 0 AND NOT a.attisdropped
       AND v_item ->> 'table' IN (format('%I', c.relname), format('public.%I', c.relname))
       AND (EXISTS (
         SELECT 1 FROM pg_constraint fk
          WHERE fk.conrelid = c.oid AND fk.contype = 'f'
            AND fk.confrelid = 'public.contacts'::regclass
            AND fk.conkey = ARRAY[a.attnum]::smallint[]
       ) OR (c.relname = 'profiles' AND a.attname = 'crm_contact_id'));
    IF NOT FOUND THEN
      RAISE EXCEPTION 'Merge log references an unexpected table or column' USING ERRCODE = '42501';
    END IF;

    SELECT array_agg(a.attname::text ORDER BY a.attname::text) INTO v_pkcols
      FROM pg_index i
      JOIN pg_attribute a ON a.attrelid = i.indrelid AND a.attnum = ANY (i.indkey)
     WHERE i.indrelid = v_relation AND i.indisprimary;
    v_pk := v_item -> 'pk';
    IF v_pkcols IS NULL OR jsonb_typeof(v_pk) IS DISTINCT FROM 'object' THEN
      RAISE EXCEPTION 'Merge log does not identify a primary key' USING ERRCODE = '42501';
    END IF;
    IF v_pkcols IS DISTINCT FROM (SELECT array_agg(k ORDER BY k) FROM jsonb_object_keys(v_pk) AS p(k)) THEN
      RAISE EXCEPTION 'Merge log does not identify the complete primary key' USING ERRCODE = '42501';
    END IF;
    SELECT string_agg(format('%1$I::text = ($2 ->> %2$L)', k, k), ' AND ') INTO v_where
      FROM unnest(v_pkcols) AS p(k);
    -- The merge may have changed a key column that is itself the FK.
    IF v_column = ANY (v_pkcols) THEN
      v_pk := jsonb_set(v_pk, ARRAY[v_column], to_jsonb(v_log.kept_id), false);
    END IF;
    EXECUTE format('UPDATE public.%I SET %I = $1 WHERE %I::text = $3::text AND %s',
      v_table, v_column, v_column, v_where)
      USING v_log.dropped_id, v_pk, v_log.kept_id::text;
    GET DIAGNOSTICS v_n = ROW_COUNT;
    IF v_n > 0 THEN v_restored := v_restored + 1; ELSE v_skipped := v_skipped + 1; END IF;
  END LOOP;

  FOR v_d IN SELECT * FROM jsonb_array_elements(v_log.discarded) LOOP
    BEGIN
      CASE v_d ->> 'table'
        WHEN 'contact_tag_links', 'public.contact_tag_links' THEN
          INSERT INTO public.contact_tag_links
            SELECT * FROM jsonb_populate_record(NULL::public.contact_tag_links, v_d -> 'row');
        WHEN 'cadence_enrollments', 'public.cadence_enrollments' THEN
          INSERT INTO public.cadence_enrollments
            SELECT * FROM jsonb_populate_record(NULL::public.cadence_enrollments, v_d -> 'row');
        WHEN 'campaign_activation_profiles', 'public.campaign_activation_profiles' THEN
          INSERT INTO public.campaign_activation_profiles
            SELECT * FROM jsonb_populate_record(NULL::public.campaign_activation_profiles, v_d -> 'row');
        ELSE
          RAISE EXCEPTION 'Merge log references an unexpected table' USING ERRCODE = '42501';
      END CASE;
      v_restored := v_restored + 1;
    EXCEPTION WHEN unique_violation OR foreign_key_violation OR check_violation OR not_null_violation THEN
      v_skipped := v_skipped + 1;
    END;
  END LOOP;

  FOR v_f IN SELECT * FROM jsonb_array_elements(v_log.filled) LOOP
    v_column := v_f ->> 'column';
    IF v_column = 'is_customer' THEN
      UPDATE public.contacts SET is_customer = false WHERE id = v_log.kept_id AND is_customer IS TRUE;
    ELSE
      IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
         WHERE table_schema = 'public' AND table_name = 'contacts'
           AND column_name = v_column AND is_generated = 'NEVER'
           AND data_type IN ('text', 'character varying', 'integer', 'bigint', 'smallint', 'numeric', 'date', 'timestamp with time zone')
           AND column_name NOT IN ('id', 'name', 'parent_id', 'created_at', 'updated_at', 'stage_entered_at', 'next_action_at')
      ) THEN
        RAISE EXCEPTION 'Merge log references an unexpected column' USING ERRCODE = '42501';
      END IF;
      EXECUTE format(
        'UPDATE public.contacts SET %1$I = (jsonb_populate_record(NULL::public.contacts, $2)).%1$I
          WHERE id = $1 AND %1$I::text IS NOT DISTINCT FROM $3', v_column)
        USING v_log.kept_id, jsonb_build_object(v_column, v_f -> 'before'), v_f ->> 'after';
      EXECUTE format(
        'UPDATE public.contacts SET %1$I = (jsonb_populate_record(NULL::public.contacts, $2)).%1$I
          WHERE id = $1 AND %1$I IS NULL', v_column)
        USING v_log.dropped_id, jsonb_build_object(v_column, v_log.dropped_before -> v_column);
    END IF;
  END LOOP;

  UPDATE public.contacts SET is_archived = false WHERE id = v_log.dropped_id;
  UPDATE public.contact_merge_log SET undone_at = now(), undone_by = v_uid WHERE id = p_log_id;

  RETURN jsonb_build_object('restored', v_restored, 'not_restored', v_skipped);
END;
$$;
--> statement-breakpoint
REVOKE ALL ON FUNCTION crm_unmerge_internal.undo(uuid) FROM PUBLIC, anon, authenticated, service_role;
--> statement-breakpoint
GRANT EXECUTE ON FUNCTION crm_unmerge_internal.undo(uuid) TO authenticated, service_role;
--> statement-breakpoint
CREATE OR REPLACE FUNCTION public.crm_unmerge_contacts(p_log_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = pg_catalog, pg_temp
AS $$
DECLARE v_uid uuid := auth.uid();
BEGIN
  IF v_uid IS NULL OR public.has_edit_role(v_uid) IS DISTINCT FROM TRUE THEN
    RAISE EXCEPTION 'CRM edit access required' USING ERRCODE = '42501';
  END IF;
  RETURN crm_unmerge_internal.undo(p_log_id);
END;
$$;
--> statement-breakpoint
REVOKE ALL ON FUNCTION public.crm_unmerge_contacts(uuid) FROM PUBLIC, anon, authenticated, service_role;
--> statement-breakpoint
GRANT EXECUTE ON FUNCTION public.crm_unmerge_contacts(uuid) TO authenticated, service_role;
--> statement-breakpoint
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.contact_merge_log FROM PUBLIC, anon, authenticated;
