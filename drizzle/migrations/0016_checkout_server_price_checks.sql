-- Checkout price integrity, part 1: server-side price checks (helpers only).
--
-- place_customer_order() used to total an order from the product_price each
-- cart line carried in the request, so a signed-in customer could submit any
-- price. These helpers let the order routine compare every submitted unit
-- price with the lowest price the server itself would quote that customer.
-- Nothing calls them yet; part 2 wires them into place_customer_order().

-- Same id the storefront derives for a catalog item
-- (getStableStoreProductCartId in src/hooks/useStoreProducts.ts): FNV-1a over
-- "<type>:<uuid>", folded into the positive int4 range.
CREATE OR REPLACE FUNCTION public._store_cart_product_id(p_product_type text, p_product_id uuid)
 RETURNS integer
 LANGUAGE plpgsql
 IMMUTABLE
 SET search_path TO 'public'
AS $function$
DECLARE
  v_input text := p_product_type || ':' || p_product_id::text;
  v_hash bigint := 2166136261;
BEGIN
  FOR i IN 1..length(v_input) LOOP
    v_hash := ((v_hash # ascii(substr(v_input, i, 1))::bigint) * 16777619) % 4294967296;
  END LOOP;
  RETURN (v_hash % 2147483647)::integer;
END;
$function$;

-- Lowest unit price the server would quote the signed-in customer for each
-- catalog item, keyed "<type>:<cart product id>". Sources are the ones the
-- storefront and the Assigned Pricelists page already read: the published
-- catalog price, and the customer's own assigned pricelist through the
-- existing portal routines (which authorize against auth.uid()).
-- Lens prices are per pair and a cart line is one lens; the storefront also
-- shows prices converted through the active USD rate.
CREATE OR REPLACE FUNCTION public._checkout_price_floors(p_user_id uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_fx numeric;
  v_floors jsonb;
BEGIN
  SELECT COALESCE(NULLIF((ps.fx_rates ->> 'USD')::numeric, 0), 1) * (1 + COALESCE(ps.fx_risk_buffer, 0))
  INTO v_fx
  FROM public.pricing_settings ps
  WHERE ps.is_active
  ORDER BY ps.version DESC
  LIMIT 1;
  v_fx := GREATEST(COALESCE(v_fx, 1), 1);

  WITH accounts AS (
    SELECT pr.crm_customer_id AS customer_id
    FROM public.profiles pr
    WHERE pr.user_id = p_user_id AND pr.crm_customer_id IS NOT NULL
    UNION
    SELECT m.customer_id
    FROM public.portal_account_memberships m
    WHERE m.user_id = p_user_id AND m.status = 'active'
  ), candidates AS (
    SELECT 'lens'::text AS item_type, l.id AS item_id, l.sell_price AS bbd_price
    FROM public.lenses l
    LEFT JOIN public.store_product_overrides o ON o.product_type = 'lens' AND o.product_id = l.id
    WHERE COALESCE(o.is_published, l.show_on_website, false)
    UNION ALL
    SELECT 'supply', s.id, s.sell_price
    FROM public.supplies s
    LEFT JOIN public.store_product_overrides o ON o.product_type = 'supply' AND o.product_id = s.id
    WHERE COALESCE(o.is_published, s.show_on_website, false)
    UNION ALL
    SELECT 'addon', a.id, a.price
    FROM public.addons a
    LEFT JOIN public.store_product_overrides o ON o.product_type = 'addon' AND o.product_id = a.id
    WHERE COALESCE(o.is_published, a.show_on_website, false)
    UNION ALL
    SELECT 'lens', m.lens_id, m.allocated_price_bbd
    FROM accounts ac
    CROSS JOIN LATERAL public.portal_assigned_pricelist_matrix(ac.customer_id) m
    UNION ALL
    SELECT r.row_type, r.item_id, r.bbd_price
    FROM accounts ac
    CROSS JOIN unnest(ARRAY['stock', 'buysell']) AS ct(catalog_type)
    CROSS JOIN LATERAL public.portal_assigned_pricelist_catalog(ct.catalog_type, ac.customer_id) r
    UNION ALL
    SELECT sp.item_type, sp.item_id, sp.bbd_price
    FROM public.profiles pr
    CROSS JOIN LATERAL public.portal_customer_stock_prices(pr.crm_customer_id) sp
    WHERE pr.user_id = p_user_id AND pr.user_id = auth.uid() AND pr.crm_customer_id IS NOT NULL
  ), lowest AS (
    SELECT c.item_type, c.item_id, min(c.bbd_price) AS bbd_price
    FROM candidates c
    WHERE c.item_type IN ('lens', 'supply', 'addon') AND c.item_id IS NOT NULL AND c.bbd_price IS NOT NULL
    GROUP BY c.item_type, c.item_id
  ), keyed AS (
    SELECT lw.item_type || ':' || public._store_cart_product_id(lw.item_type, lw.item_id)::text AS cart_key,
           min(lw.bbd_price / CASE WHEN lw.item_type = 'lens' THEN 2 ELSE 1 END / v_fx) AS unit_floor
    FROM lowest lw
    GROUP BY 1
  )
  SELECT COALESCE(jsonb_object_agg(k.cart_key, k.unit_floor), '{}'::jsonb) INTO v_floors FROM keyed k;

  -- The VIZIONIZE sample offer page sells one fixed-price item that is not a
  -- catalog row (VIZIONIZE_CART_PRODUCT in src/pages/VizionizeCleanerPage.tsx).
  RETURN v_floors || jsonb_build_object('supply:2817200', 1.54);
END;
$function$;

-- Raises unless every submitted cart line is priced at or above what the
-- server quotes p_user_id for it. Called for customers only; staff and
-- server code keep their existing ability to place manually priced orders.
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
      -- An Rx job is priced by its saved order (save_rx_order).
      IF v_quote_ref !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' THEN
        RAISE EXCEPTION 'This Rx order is no longer available. Remove it from your cart and add it again.';
      END IF;
      SELECT q.grand_total, q.created_by, q.account_id INTO v_quote
      FROM public.quotes q
      WHERE q.id = v_quote_ref::uuid;
      IF NOT FOUND OR NOT (
        v_quote.created_by IS NOT DISTINCT FROM p_user_id
        OR (v_quote.account_id IS NOT NULL AND public.can_access_portal_account(v_quote.account_id, p_user_id))
      ) THEN
        RAISE EXCEPTION 'This Rx order is no longer available. Remove it from your cart and add it again.';
      END IF;
      v_floor := COALESCE(v_quote.grand_total, 0);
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

REVOKE ALL ON FUNCTION public._store_cart_product_id(text, uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public._checkout_price_floors(uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public._checkout_validate_item_prices(uuid, jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public._store_cart_product_id(text, uuid) TO service_role;
GRANT EXECUTE ON FUNCTION public._checkout_price_floors(uuid) TO service_role;
GRANT EXECUTE ON FUNCTION public._checkout_validate_item_prices(uuid, jsonb) TO service_role;
