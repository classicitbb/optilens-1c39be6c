-- Rx job pricing, part 2: checkout and later edits use the server's price.
--
-- 1. Checkout compared an Rx cart line with quotes.grand_total, which is 0 on
--    every quote a customer saves (protect_quote_cost_fields), and the saved
--    lines themselves carried whatever prices the browser sent. Checkout now
--    compares the cart line with the saved lines AND, for a job the customer
--    saved, with public._rx_order_server_price().
-- 2. save_rx_order() refuses a customer edit that turns a job already on an
--    order into one the server prices above what the order charged.
-- 3. Customers change the lines, prescription and frame of an Rx job only
--    through save_rx_order(): the direct table policies no longer cover Rx
--    jobs, and a customer cannot change a quote's type.

CREATE OR REPLACE FUNCTION public._checkout_validate_item_prices(p_user_id uuid, p_items jsonb)
 RETURNS void
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_item record;
  v_type text;
  v_floor numeric;
  v_floors jsonb;
  v_quote_ref text;
  v_quote record;
  v_rx_price jsonb;
  v_variant record;
BEGIN
  FOR v_item IN
    SELECT *
    FROM jsonb_to_recordset(p_items) AS x(
      product_id integer, product_name text, product_price numeric, product_type text,
      variant_id uuid, variant_metadata jsonb
    )
  LOOP
    v_type := COALESCE(NULLIF(v_item.product_type, ''), 'lens');
    v_quote_ref := COALESCE(v_item.variant_metadata ->> 'rx_quote_id', '');
    v_floor := NULL;

    IF v_quote_ref <> '' THEN
      -- An Rx job is priced by the server from the saved job.
      IF v_quote_ref !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' THEN
        RAISE EXCEPTION 'This Rx order is no longer available. Remove it from your cart and add it again.';
      END IF;
      SELECT q.created_by, q.account_id, q.quote_type INTO v_quote
      FROM public.quotes q
      WHERE q.id = v_quote_ref::uuid;
      IF NOT FOUND OR v_quote.quote_type <> 'RX' OR NOT (
        v_quote.created_by IS NOT DISTINCT FROM p_user_id
        OR (v_quote.account_id IS NOT NULL AND public.can_access_portal_account(v_quote.account_id, p_user_id))
      ) THEN
        RAISE EXCEPTION 'This Rx order is no longer available. Remove it from your cart and add it again.';
      END IF;
      v_rx_price := public._rx_order_server_price(v_quote_ref::uuid);
      -- Never below what the saved lines add up to (quotes.grand_total is 0 on a customer's quote).
      v_floor := (v_rx_price ->> 'line_total')::numeric;
      -- A job staff saved keeps the prices staff gave it. A job the customer
      -- saved must also reach the server's own price for it.
      IF NOT COALESCE(public.has_edit_role(v_quote.created_by), false) THEN
        IF (v_rx_price ->> 'unknown_item')::boolean THEN
          RAISE EXCEPTION '"%" includes an item that is no longer available. Open it from your cart and save it again.', COALESCE(v_item.product_name, 'This Rx order');
        END IF;
        IF (v_rx_price ->> 'unpriced')::boolean AND NOT (v_rx_price ->> 'unpriced_marked')::boolean THEN
          RAISE EXCEPTION '"%" needs a price from us before it can be ordered. Open it from your cart and save it again.', COALESCE(v_item.product_name, 'This Rx order');
        END IF;
        -- Saved lines are rounded to the cent one by one.
        v_floor := GREATEST(v_floor,
          (v_rx_price ->> 'total')::numeric - 0.01 * (v_rx_price ->> 'line_count')::integer);
      END IF;
    ELSIF v_item.variant_id IS NOT NULL THEN
      SELECT v.price, v.product_type INTO v_variant
      FROM public.store_product_variants v
      WHERE v.id = v_item.variant_id AND v.is_active;
      IF NOT FOUND THEN
        RAISE EXCEPTION '"%" is no longer available. Remove it from your cart.', COALESCE(v_item.product_name, 'An item');
      END IF;
      v_floor := v_variant.price / CASE WHEN v_variant.product_type = 'lens' THEN 2 ELSE 1 END;
    ELSE
      IF v_floors IS NULL THEN
        v_floors := public._checkout_price_floors(p_user_id);
      END IF;
      v_floor := (v_floors ->> (v_type || ':' || v_item.product_id::text))::numeric;
      IF v_floor IS NULL THEN
        RAISE EXCEPTION '"%" is no longer available. Remove it from your cart.', COALESCE(v_item.product_name, 'An item');
      END IF;
    END IF;

    IF v_item.product_price IS NULL OR v_item.product_price < round(v_floor, 2) - 0.01 THEN
      RAISE EXCEPTION 'The price of "%" has changed. Remove it from your cart and add it again.', COALESCE(v_item.product_name, 'an item');
    END IF;
  END LOOP;
END;
$function$;

REVOKE ALL ON FUNCTION public._checkout_validate_item_prices(uuid, jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public._checkout_validate_item_prices(uuid, jsonb) TO service_role;

-- The live routine, unchanged apart from the "already on an order" check
-- before the event log.
CREATE OR REPLACE FUNCTION public.save_rx_order(p_quote_id uuid, p_payload jsonb, p_is_test boolean DEFAULT false)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_uid uuid := auth.uid(); v_staff boolean;
  v_header jsonb := COALESCE(p_payload -> 'header', '{}'::jsonb);
  v_lines jsonb := COALESCE(p_payload -> 'lines', '[]'::jsonb);
  v_rx jsonb := p_payload -> 'rx'; v_frame jsonb := p_payload -> 'frame';
  v_account integer; v_quote public.quotes%ROWTYPE; v_created boolean := false;
  v_first_lens uuid; v_total numeric := 0; v_cost numeric := 0; v_bad text;
  v_charged numeric; v_price jsonb;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'Sign in to save an Rx order.' USING ERRCODE = '28000'; END IF;
  v_staff := public.has_edit_role(v_uid);
  IF NOT v_staff AND NOT public.can_access_customer_portal_feature(v_uid, 'rx-order') THEN
    RAISE EXCEPTION 'The Rx order form is not enabled for this account.' USING ERRCODE = '42501'; END IF;
  IF p_is_test AND NOT v_staff THEN RAISE EXCEPTION 'Only staff can save test orders.' USING ERRCODE = '42501'; END IF;
  IF p_payload IS NULL OR jsonb_typeof(p_payload) <> 'object' THEN RAISE EXCEPTION 'Rx order payload must be an object.' USING ERRCODE = '22023'; END IF;
  IF COALESCE(p_payload ->> 'schema', '') NOT IN ('cv.rxorder/1', 'cv.rxorder/2') THEN
    RAISE EXCEPTION 'Unsupported Rx order schema: %', COALESCE(p_payload ->> 'schema', '(none)') USING ERRCODE = '22023'; END IF;
  IF jsonb_typeof(v_lines) <> 'array' THEN RAISE EXCEPTION 'Rx order lines must be an array.' USING ERRCODE = '22023'; END IF;
  IF jsonb_typeof(COALESCE(p_payload -> 'order', '{}'::jsonb)) <> 'object' THEN RAISE EXCEPTION 'Rx order body must be an object.' USING ERRCODE = '22023'; END IF;
  SELECT string_agg(format('line %s: %s', ord, problem), '; ') INTO v_bad
  FROM (SELECT ord, CASE
        WHEN l ->> 'line_type' IS NULL OR l ->> 'line_type' NOT IN ('Lens', 'AddOn', 'Supply', 'Fee', 'Discount', 'Stock') THEN 'unknown line_type'
        WHEN NOT v_staff AND l ->> 'line_type' IN ('Discount', 'Stock', 'Supply') THEN 'line_type not allowed'
        WHEN COALESCE(btrim(l ->> 'item_name'), '') = '' THEN 'missing item_name'
        WHEN COALESCE((l ->> 'qty')::numeric, 0) <= 0 THEN 'qty must be positive'
        WHEN COALESCE((l ->> 'unit_sell_price_bbd')::numeric, 0) < 0 AND l ->> 'line_type' <> 'Discount' THEN 'negative price'
        WHEN l ->> 'line_type' = 'Fee' AND NOT EXISTS (SELECT 1 FROM public.rx_surcharge_rules r WHERE r.active AND l ->> 'group_key' = 'surcharge:' || r.code)
          THEN 'surcharge must cite an active rx_surcharge_rules code in group_key'
      END AS problem
    FROM jsonb_array_elements(v_lines) WITH ORDINALITY AS t(l, ord)) x WHERE problem IS NOT NULL;
  IF v_bad IS NOT NULL THEN RAISE EXCEPTION 'Invalid Rx order lines: %', v_bad USING ERRCODE = '22023'; END IF;
  v_account := NULLIF(v_header ->> 'account_id', '')::integer;
  IF v_account IS NOT NULL AND NOT v_staff AND NOT public.can_access_portal_account(v_account, v_uid) THEN
    RAISE EXCEPTION 'You do not have access to that account.' USING ERRCODE = '42501'; END IF;
  IF p_quote_id IS NULL THEN
    INSERT INTO public.quotes (quote_type, status, customer_name, account_id, created_by, is_test, rx_order_number)
    VALUES ('RX', 'Draft', COALESCE(v_header ->> 'customer_name', ''), v_account, v_uid, p_is_test, nextval('public.rx_order_number_seq'))
    RETURNING * INTO v_quote;
    v_created := true;
  ELSE
    SELECT * INTO v_quote FROM public.quotes WHERE id = p_quote_id FOR UPDATE;
    IF NOT FOUND OR v_quote.quote_type <> 'RX' THEN RAISE EXCEPTION 'Rx order not found.' USING ERRCODE = 'P0002'; END IF;
    IF NOT v_staff AND v_quote.created_by IS DISTINCT FROM v_uid THEN RAISE EXCEPTION 'Rx order not found.' USING ERRCODE = 'P0002'; END IF;
    IF v_quote.status IN ('Void', 'Rejected', 'Expired') THEN RAISE EXCEPTION 'This Rx order is closed and can no longer be edited.' USING ERRCODE = '55006'; END IF;
    IF EXISTS (SELECT 1 FROM public.rx_order_submissions s WHERE s.quote_id = v_quote.id
        AND (s.status IN ('approved', 'claimed', 'submitted') OR (NOT v_staff AND s.status <> 'pending_review'))) THEN
      RAISE EXCEPTION 'This Rx order has been released and can no longer be edited.' USING ERRCODE = '55006'; END IF;
    IF v_quote.rx_order_number IS NULL THEN v_quote.rx_order_number := nextval('public.rx_order_number_seq'); END IF;
  END IF;
  DELETE FROM public.quote_lines WHERE quote_id = v_quote.id;
  INSERT INTO public.quote_lines (quote_id, line_type, product_id, innovations_alias, sku, item_name, qty, unit_cost_landed_bbd, unit_base_price_bbd, unit_sell_price_bbd,
    threshold_percent, gp_amount, gp_percent, profit_status, threshold_status, group_key, sort_order, needs_assistance, assistance_note)
  SELECT v_quote.id, l ->> 'line_type', NULLIF(l ->> 'product_id', '')::uuid, NULLIF(l ->> 'innovations_alias', ''), COALESCE(l ->> 'sku', ''), l ->> 'item_name', (l ->> 'qty')::numeric,
    COALESCE((l ->> 'unit_cost_landed_bbd')::numeric, 0), COALESCE((l ->> 'unit_base_price_bbd')::numeric, (l ->> 'unit_sell_price_bbd')::numeric, 0), COALESCE((l ->> 'unit_sell_price_bbd')::numeric, 0),
    COALESCE((l ->> 'threshold_percent')::numeric, 0), COALESCE((l ->> 'gp_amount')::numeric, 0), COALESCE((l ->> 'gp_percent')::numeric, 0),
    COALESCE(l ->> 'profit_status', 'NoCost'), COALESCE(l ->> 'threshold_status', 'NoCost'), NULLIF(l ->> 'group_key', ''),
    COALESCE((l ->> 'sort_order')::integer, ord::integer), COALESCE((l ->> 'needs_assistance')::boolean, false), NULLIF(l ->> 'assistance_note', '')
  FROM jsonb_array_elements(v_lines) WITH ORDINALITY AS t(l, ord);
  SELECT COALESCE(sum(qty * unit_sell_price_bbd), 0), COALESCE(sum(qty * unit_cost_landed_bbd), 0) INTO v_total, v_cost FROM public.quote_lines WHERE quote_id = v_quote.id;
  SELECT id INTO v_first_lens FROM public.quote_lines WHERE quote_id = v_quote.id AND line_type = 'Lens' ORDER BY sort_order, created_at LIMIT 1;
  IF v_first_lens IS NOT NULL AND v_rx IS NOT NULL AND jsonb_typeof(v_rx) = 'object' THEN
    INSERT INTO public.rx_details SELECT * FROM jsonb_populate_record(NULL::public.rx_details,
      v_rx || jsonb_build_object('id', gen_random_uuid(), 'quote_line_id', v_first_lens, 'created_at', now(), 'updated_at', now()));
  END IF;
  DELETE FROM public.quote_frame_details WHERE quote_id = v_quote.id;
  IF v_frame IS NOT NULL AND jsonb_typeof(v_frame) = 'object' THEN
    INSERT INTO public.quote_frame_details SELECT * FROM jsonb_populate_record(NULL::public.quote_frame_details,
      jsonb_build_object('job_scope', 'full_glaze', 'is_uncut', false) || v_frame
      || jsonb_build_object('id', gen_random_uuid(), 'quote_id', v_quote.id, 'created_at', now(), 'updated_at', now()));
  END IF;
  UPDATE public.quotes SET account_id = v_account, customer_name = COALESCE(NULLIF(v_header ->> 'customer_name', ''), customer_name, 'Rx order'),
    contact_name = NULLIF(v_header ->> 'contact_name', ''), notes_customer = NULLIF(v_header ->> 'notes_customer', ''),
    currency = COALESCE(NULLIF(v_header ->> 'currency', ''), currency), rx_payload = COALESCE(p_payload -> 'order', '{}'::jsonb),
    rx_order_number = v_quote.rx_order_number, subtotal_sell = v_total, grand_total = v_total, total_landed_cost = v_cost
  WHERE id = v_quote.id;
  -- A job that is already on an order was charged at checkout. A customer may
  -- keep editing it until release, but not into a job the server prices above
  -- what that order charged (staff change the price with the customer).
  IF NOT v_staff THEN
    SELECT max(oi.product_price * GREATEST(oi.quantity, 1)) INTO v_charged
    FROM public.order_items oi
    JOIN public.orders o ON o.id = oi.order_id
    WHERE oi.variant_metadata ->> 'rx_quote_id' = v_quote.id::text AND o.status <> 'cancelled';
    IF v_charged IS NOT NULL THEN
      v_price := public._rx_order_server_price(v_quote.id);
      IF (v_price ->> 'unknown_item')::boolean
         OR ((v_price ->> 'unpriced')::boolean AND NOT (v_price ->> 'unpriced_marked')::boolean)
         OR (v_price ->> 'total')::numeric > v_charged + 0.01 * (v_price ->> 'line_count')::integer + 0.01 THEN
        RAISE EXCEPTION 'This order has already been placed, and this change alters its price. Contact us to change it.' USING ERRCODE = '55006';
      END IF;
    END IF;
  END IF;
  IF v_created THEN
    PERFORM public.log_rx_order_event(v_quote.id, 'draft_created', NULL, 'Draft', jsonb_build_object('source', COALESCE(p_payload #>> '{order,source}', 'form'), 'is_test', p_is_test));
  ELSIF EXISTS (SELECT 1 FROM public.rx_order_submissions s WHERE s.quote_id = v_quote.id) THEN
    PERFORM public.log_rx_order_event(v_quote.id, 'edited_after_submit', NULL, NULL, jsonb_build_object('total', v_total));
  END IF;
  RETURN jsonb_build_object('quote_id', v_quote.id, 'quote_number', v_quote.quote_number, 'rx_order_number', v_quote.rx_order_number, 'total', v_total, 'created', v_created);
END;
$function$;

REVOKE ALL ON FUNCTION public.save_rx_order(uuid, jsonb, boolean) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.save_rx_order(uuid, jsonb, boolean) TO authenticated;

-- Customers reach an Rx job's lines, prescription and frame only through
-- save_rx_order(). The direct policies stay for the other quote types.
ALTER POLICY "Customers write lines on own quotes" ON public.quote_lines
  USING (EXISTS (
    SELECT 1 FROM public.quotes q
    WHERE q.id = quote_lines.quote_id AND q.created_by = auth.uid()
      AND q.quote_type <> 'RX' AND public.can_write_customer_quote(q.quote_type)))
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.quotes q
    WHERE q.id = quote_lines.quote_id AND q.created_by = auth.uid()
      AND q.quote_type <> 'RX' AND public.can_write_customer_quote(q.quote_type)));

ALTER POLICY "Customers manage own rx details" ON public.rx_details
  USING (EXISTS (
    SELECT 1 FROM public.quote_lines ql
    JOIN public.quotes q ON q.id = ql.quote_id
    WHERE ql.id = rx_details.quote_line_id AND q.created_by = auth.uid()
      AND q.quote_type <> 'RX' AND public.can_write_customer_quote(q.quote_type)))
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.quote_lines ql
    JOIN public.quotes q ON q.id = ql.quote_id
    WHERE ql.id = rx_details.quote_line_id AND q.created_by = auth.uid()
      AND q.quote_type <> 'RX' AND public.can_write_customer_quote(q.quote_type)));

ALTER POLICY "Customers write own rx frame details" ON public.quote_frame_details
  USING (EXISTS (
    SELECT 1 FROM public.quotes q
    WHERE q.id = quote_frame_details.quote_id AND q.created_by = auth.uid()
      AND q.quote_type <> 'RX' AND public.can_write_customer_quote(q.quote_type)))
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.quotes q
    WHERE q.id = quote_frame_details.quote_id AND q.created_by = auth.uid()
      AND q.quote_type <> 'RX' AND public.can_write_customer_quote(q.quote_type)));

-- The live trigger function, with one addition: a non-staff update cannot
-- change a quote's type (which decides the policies above).
CREATE OR REPLACE FUNCTION public.protect_quote_cost_fields()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF has_edit_role(auth.uid()) THEN
    RETURN NEW;
  END IF;

  IF TG_OP = 'INSERT' THEN
    NEW.subtotal_sell      := 0;
    NEW.total_landed_cost  := 0;
    NEW.gp_amount          := 0;
    NEW.gp_percent         := 0;
    NEW.grand_total        := 0;
  ELSE
    NEW.subtotal_sell      := OLD.subtotal_sell;
    NEW.total_landed_cost  := OLD.total_landed_cost;
    NEW.gp_amount          := OLD.gp_amount;
    NEW.gp_percent         := OLD.gp_percent;
    NEW.grand_total        := OLD.grand_total;
    NEW.quote_type         := OLD.quote_type;
  END IF;

  RETURN NEW;
END;
$function$;
