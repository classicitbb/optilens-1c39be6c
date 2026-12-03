-- Read-only, one-lens comparison for the OpticAdmin Rx line price editor.
-- Values are mirrored signature rates, not a complete Innovations order quote.
CREATE OR REPLACE FUNCTION public.get_innovations_rx_price_reference(
  p_pricelist_version_id integer,
  p_lens_id uuid
)
RETURNS TABLE (
  status text,
  source_list text,
  alias text,
  source_price_per_eye numeric,
  source_currency text,
  price_per_pair_bbd numeric,
  synced_at timestamptz
)
LANGUAGE plpgsql
STABLE
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  v_mapped_list integer;
  v_list public.inn_price_lists%ROWTYPE;
  v_currency public.inn_currencies%ROWTYPE;
  v_confirmed_count integer;
  v_alias public.inn_lens_alias%ROWTYPE;
  v_alias_key text;
  v_option_active boolean;
  v_distinct_rates integer;
  v_rate numeric;
  v_rate_sync timestamptz;
  v_has_modifiers boolean;
BEGIN
  IF NOT COALESCE(public.has_role((SELECT auth.uid()), 'admin'::public.app_role), false) THEN
    RAISE EXCEPTION 'Admin access required' USING ERRCODE = '42501';
  END IF;

  SELECT pm.inn_price_list_id INTO v_mapped_list
    FROM public.inn_pricelist_map pm
    WHERE pm.pricelist_version_id = p_pricelist_version_id;
  IF v_mapped_list IS NULL THEN
    RETURN QUERY SELECT 'list_unmatched'::text, NULL::text, NULL::text, NULL::numeric, NULL::text, NULL::numeric, NULL::timestamptz;
    RETURN;
  END IF;

  SELECT pl.* INTO v_list FROM public.inn_price_lists pl
    WHERE pl.price_list_id = v_mapped_list
      AND pl.price_list_group = 0 -- sell lists only; never emit supplier costs
      AND pl.is_active IS TRUE
      AND (pl.active_start_date IS NULL OR pl.active_start_date <= CURRENT_TIMESTAMP)
      AND (pl.active_end_date IS NULL OR pl.active_end_date >= CURRENT_TIMESTAMP);
  IF NOT FOUND THEN
    RETURN QUERY SELECT 'list_unavailable'::text, NULL::text, NULL::text, NULL::numeric, NULL::text, NULL::numeric, NULL::timestamptz;
    RETURN;
  END IF;

  source_list := COALESCE(NULLIF(btrim(v_list.price_list_name), ''), 'List #' || v_mapped_list);
  SELECT count(*)::integer,
    COALESCE(max(m.innovations_alias) FILTER (WHERE m.is_primary),
      CASE WHEN count(*) = 1 THEN max(m.innovations_alias) END)
    INTO v_confirmed_count, v_alias_key
    FROM public.lens_alias_map m
    WHERE m.lens_id = p_lens_id AND m.confirmed_at IS NOT NULL;

  IF v_alias_key IS NULL THEN
    status := CASE WHEN v_confirmed_count > 1 THEN 'lens_ambiguous' ELSE 'lens_unmatched' END;
    RETURN NEXT;
    RETURN;
  END IF;

  SELECT a.* INTO v_alias FROM public.inn_lens_alias a WHERE a.alias = v_alias_key;
  IF NOT FOUND OR v_alias.lens_option_id IS NULL THEN
    status := 'lens_unmatched';
    RETURN NEXT;
    RETURN;
  END IF;
  alias := v_alias_key;
  SELECT ps.on_full_path INTO v_option_active FROM public.inn_lens_path_status ps WHERE ps.lens_option_id = v_alias.lens_option_id;
  IF v_option_active IS DISTINCT FROM true THEN
    status := 'lens_inactive';
    RETURN NEXT;
    RETURN;
  END IF;

  IF v_list.cost_plus_pricing IS TRUE OR v_list.discount_pricelist IS TRUE THEN
    status := 'rules_review';
    RETURN NEXT;
    RETURN;
  END IF;

  SELECT count(DISTINCT i.price)::integer, min(i.price), min(LEAST(i.last_synced_at, s.last_synced_at)),
    bool_or(s.is_discount IS TRUE OR COALESCE(s.modifier_value, 0) <> 0 OR
      COALESCE(i.modifier_value, 0) <> 0 OR COALESCE(i.pos_diopter_price, 0) <> 0)
  INTO v_distinct_rates, v_rate, v_rate_sync, v_has_modifiers
  FROM public.inn_rx_pos_items i
  JOIN public.inn_rx_pos_sheets s ON s.price_rx_pos_sheet_id = i.price_rx_pos_sheet_id
  WHERE s.price_list_id = v_mapped_list AND s.is_active IS NOT FALSE
    AND i.price > 0
    AND i.material_group_num = v_alias.group_num AND i.material_num = v_alias.material_num AND i.mf_type_num = v_alias.mf_num
    AND i.lens_type_num = v_alias.lens_type_num AND i.lens_option_num = v_alias.option_num;

  IF v_distinct_rates = 0 THEN
    status := 'rate_unmatched';
  ELSIF v_distinct_rates > 1 THEN
    status := 'multiple_rates';
  ELSIF v_has_modifiers THEN
    status := 'rules_review';
  ELSE
    SELECT c.* INTO v_currency FROM public.inn_currencies c WHERE c.currency_id = v_list.currency_id;
    source_currency := NULLIF(btrim(v_currency.currency_name), '');
    IF v_currency.current_exchange_rate IS NULL OR v_currency.current_exchange_rate <= 0
      OR v_currency.current_exchange_rate >= 'Infinity'::double precision OR source_currency IS NULL THEN
      status := 'currency_unavailable';
      source_currency := NULL;
    ELSE
      status := 'matched';
      source_price_per_eye := v_rate;
      price_per_pair_bbd := round(v_rate * 2 / v_currency.current_exchange_rate::numeric, 2);
      -- Oldest relevant mirrored row. Do not imply this was just fetched from Innovations.
      synced_at := LEAST(v_rate_sync, v_alias.last_synced_at, v_list.last_synced_at, v_currency.last_synced_at);
    END IF;
  END IF;
  RETURN NEXT;
END;
$$;

REVOKE ALL ON FUNCTION public.get_innovations_rx_price_reference(integer, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_innovations_rx_price_reference(integer, uuid) TO authenticated;

