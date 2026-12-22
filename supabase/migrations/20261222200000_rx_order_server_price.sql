-- Rx job pricing, part 1: the server's own price for a saved Rx job (helpers only).
--
-- An Rx job's total used to be whatever line prices the browser sent to
-- save_rx_order(), and checkout compared the cart price with quotes.grand_total,
-- which is always 0 on a customer's own quote (protect_quote_cost_fields).
-- These helpers price a saved job from the rows the lab file is built from
-- (build_rx_submission_payload): lens aliases, coating lines, the prescription
-- and the frame, against the account's assigned pricelist and
-- rx_surcharge_rules. Nothing calls them yet; part 2 wires them in.

-- The price-matrix cell a lens prices from. A port of cellForAlias()
-- (src/features/rx-order/pricing/matrixPricing.ts) and normTreatment() /
-- TIER_MAP (src/lib/pricing/classifier.ts) + CATEGORY_KEY_MAP
-- (src/lib/pricing/groupingMap.ts). The category map below is generated from
-- those files; src/tests/unit/rxOrderServerPrice.unit.test.ts fails when they
-- drift apart. treatments lists every matrix key the form accepts for the cell.
CREATE OR REPLACE FUNCTION public._rx_lens_price_cell(
  p_pricing_key text, p_mf_type text, p_style_description text, p_color_description text,
  OUT treatments text[], OUT category text, OUT material_index text
)
 LANGUAGE plpgsql
 IMMUTABLE
 SET search_path TO 'public'
AS $function$
DECLARE
  v_material text := lower(btrim(split_part(COALESCE(p_pricing_key, ''), '|', 1)));
  v_colour text := lower(COALESCE(p_color_description, ''));
  v_treatment text;
  v_categories constant jsonb := '{
 "Progressive|Endless Steady": "progressive_best",
 "Progressive|Essential Steady": "progressive_better",
 "Progressive|Classic PAL": "progressive_good",
 "Progressive|Endless Offc 1.3m": "specific_use_office",
 "Progressive|Endless Office": "specific_use_office",
 "Progressive|Reader II": "specific_use_office",
 "Progressive|Endless Plus": "single_vision_antifatigue",
 "Progressive|Endless Plus - Antifatigue": "single_vision_antifatigue",
 "Progressive|AcomodaII": "single_vision_antifatigue",
 "Progressive|Endless Sport": "specific_use_sport",
 "Single Vision|Endless SV": "single_vision_hd",
 "Single Vision|Camber": "single_vision_hd",
 "Single Vision|AntiFatigue": "single_vision_antifatigue",
 "Single Vision|AcomodaII": "single_vision_antifatigue",
 "Single Vision|Endless Plus - Antifatigue": "single_vision_antifatigue",
 "Single Vision|Regular": "single_vision_regular",
 "Single Vision|Classic SV": "single_vision_regular",
 "Single Vision|Pro Regular": "single_vision_regular",
 "Single Vision|NuPolar": "single_vision_regular",
 "Single Vision|Polarized": "single_vision_regular",
 "Progressive|Endless SV": "single_vision_hd",
 "Progressive|Physio": "progressive_adapt",
 "Progressive|Physio DRx": "progressive_adapt",
 "Progressive|Ovation": "progressive_adapt",
 "Progressive|Ovation Digital": "progressive_adapt",
 "Progressive|Shoreview ES": "progressive_adapt",
 "Progressive|Shoreview DG": "progressive_adapt",
 "Progressive|Ideal": "progressive_adapt",
 "Progressive|QLDS iLux S": "progressive_adapt",
 "Progressive|QLDS Omnilux": "progressive_adapt",
 "Progressive|Image": "progressive_adapt",
 "Progressive|Accolade": "progressive_adapt",
 "Progressive|Small Fit": "progressive_adapt",
 "Progressive|Brilliance": "progressive_adapt",
 "Progressive|Comfort 2": "progressive_adapt",
 "Progressive|Comfort2DRx": "progressive_adapt",
 "Progressive|Precise": "progressive_adapt",
 "Progressive|Novel": "progressive_adapt",
 "Progressive|Novel Coppertone": "progressive_adapt",
 "Progressive|Varilux Comfort 3": "progressive_adapt",
 "Progressive|Eyezen+ 0": "progressive_adapt",
 "Progressive|Ideal Sport": "specific_use_sport",
 "Bifocal|Endless BF Round": "specific_use_bifocal_round",
 "Bifocal|Flat Top 28": "specific_use_bifocal_ft",
 "Bifocal|Flat Top 35": "specific_use_bifocal_ft",
 "Bifocal|Round 28": "specific_use_bifocal_ft",
 "Bifocal|Round 24": "specific_use_bifocal_ft",
 "Bifocal|Round 22": "specific_use_bifocal_ft",
 "Bifocal|C25": "specific_use_bifocal_ft",
 "Bifocal|C28": "specific_use_bifocal_ft",
 "Bifocal|D45": "specific_use_bifocal_ft",
 "Bifocal|Executive": "specific_use_bifocal_ft",
 "Bifocal|Round Seg 24": "specific_use_bifocal_ft",
 "Bifocal|NuPolar FT28": "specific_use_bifocal_ft",
 "Bifocal|Flat Top 7x28": "specific_use_bifocal_ft",
 "Bifocal|Flat Top 28 J": "specific_use_bifocal_ft",
 "Bifocal|Essilor FT28": "specific_use_bifocal_ft",
 "Trifocal|Flat Top 7x28": "specific_use_bifocal_ft",
 "Trifocal|Flat Top 8x35": "specific_use_bifocal_ft",
 "Bifocal|Digital Executive 60mm Blended": "specific_use_bifocal_ft",
 "Single Vision|Single Vision": "single_vision_regular",
 "Single Vision|SingleVision": "single_vision_regular",
 "Single Vision|Free Form": "single_vision_regular",
 "Single Vision|Flat Base": "single_vision_regular",
 "Single Vision|LabTech Asph": "single_vision_regular",
 "Single Vision|Lensco Asph": "single_vision_regular",
 "Single Vision|Asph Thin & Lite": "single_vision_regular",
 "Single Vision|Essilor Asph": "single_vision_regular",
 "Single Vision|Shore Aspheric": "single_vision_regular",
 "Single Vision|Shore Select": "single_vision_regular",
 "Single Vision|Shore Select Asph": "single_vision_regular"
}'::jsonb;
BEGIN
  material_index := CASE
    WHEN v_material = '' THEN NULL
    WHEN position('poly' in v_material) > 0 THEN 'POLY'
    WHEN position('trivex' in v_material) > 0 THEN 'Trivex'
    ELSE '1.' || substring(v_material from '1\.(50|60|67|74)')
  END;

  category := v_categories ->> (COALESCE(p_mf_type, 'undefined') || '|' || COALESCE(p_style_description, 'undefined'));

  v_treatment := CASE
    WHEN v_colour ~ 'xtractive' AND v_colour ~ 'polar' THEN 'transitions_xtractive_polarized'
    WHEN v_colour ~ 'xtractive' THEN 'transitions_xtractive_new_generation'
    WHEN v_colour ~ 'trans\s*8|tgns|trans\s*gen|trans8|gray\s*8\s*src' THEN 'transitions_gen_s'
    WHEN v_colour ~ 'drivewear|polar' THEN 'polarized'
    WHEN v_colour ~ 'photo|\ypch\y' THEN 'photochromic_gray'
    WHEN v_colour ~ 'uv\s*420|blue|bluv' THEN 'uv420'
    ELSE 'clear'
  END;
  treatments := CASE WHEN v_treatment = 'transitions_gen_s'
    THEN ARRAY['transitions_gen_s', 'trans_gen_s', 'transitions_gen_s_2']
    ELSE ARRAY[v_treatment] END;
END;
$function$;

-- What the server charges for a saved Rx job, in BBD. A port of priceOrder()
-- (src/features/rx-order/domain/price.ts) that reads the saved job instead of
-- the form: the same lines and prescription the lab receives.
--   total          the server's price
--   line_total     what the saved lines add up to
--   line_count     saved lines (each is rounded to the cent when saved)
--   unpriced       a lens has no price on the account's pricelist (quote-only)
--   unpriced_marked  the job carries the "not priced" hold marker
--   unknown_item   a coating line names a lab item that is not an add-on
CREATE OR REPLACE FUNCTION public._rx_order_server_price(p_quote_id uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_account integer;
  v_payload jsonb;
  v_version integer;
  v_rules jsonb;
  v_lens_count numeric := 0;
  v_lens_total numeric := 0;
  v_unpriced boolean := false;
  v_single boolean;
  v_single_eye text;
  v_addons numeric := 0;
  v_unknown boolean := false;
  v_tint_match numeric := 0;
  v_rx record;
  v_frame record;
  v_prism numeric := 0;
  v_sph numeric := 0;
  v_diameter numeric;
  v_diameter_text text;
  v_mount_code text;
  v_sub numeric := 0;
  v_line_total numeric := 0;
  v_line_count integer := 0;
  v_marked boolean := false;
BEGIN
  SELECT q.account_id, COALESCE(q.rx_payload, '{}'::jsonb) INTO v_account, v_payload
  FROM public.quotes q WHERE q.id = p_quote_id;
  IF NOT FOUND THEN
    RETURN NULL;
  END IF;

  SELECT c.assigned_pricelist_id INTO v_version FROM public.customers c WHERE c.id = v_account;

  SELECT COALESCE(jsonb_object_agg(r.code, jsonb_build_object(
           'amount', r.amount, 'unit_amount', r.unit_amount, 'threshold', r.threshold,
           'tier2_threshold', r.tier2_threshold, 'tier2_amount', r.tier2_amount)), '{}'::jsonb)
  INTO v_rules
  FROM public.rx_surcharge_rules r WHERE r.active;

  SELECT COALESCE(sum(ql.qty * ql.unit_sell_price_bbd), 0), count(*),
         COALESCE(bool_or(ql.needs_assistance AND ql.assistance_note ILIKE '%not priced%'), false)
  INTO v_line_total, v_line_count, v_marked
  FROM public.quote_lines ql WHERE ql.quote_id = p_quote_id;

  -- Lenses: the alias the lab is sent, priced from the account's matrix. A
  -- pair is two lines at half the pair price each (a split pair: half of each
  -- side's own pair price).
  SELECT COALESCE(sum(l.qty), 0),
         COALESCE(sum(l.qty * COALESCE(l.pair_price, 0)), 0),
         COALESCE(bool_or(l.pair_price IS NULL), false),
         (array_agg(CASE WHEN l.item_name ~ '^OS\s*·' THEN 'os' ELSE 'od' END ORDER BY l.sort_order, l.created_at))[1]
  INTO v_lens_count, v_lens_total, v_unpriced, v_single_eye
  FROM (
    SELECT ql.qty, ql.item_name, ql.sort_order, ql.created_at,
      (SELECT min(ma.allocated_price_bbd)
       FROM public.innovations_lens_aliases a
       CROSS JOIN LATERAL public._rx_lens_price_cell(a.pricing_key, a.mf_type, a.style_description, a.color_description) cell
       JOIN public.matrix_allocations ma
         ON ma.pricelist_version_id = v_version
        AND ma.is_active
        AND ma.allocated_price_bbd IS NOT NULL
        AND ma.category = cell.category
        AND ma.material_index = cell.material_index
        AND ma.treatment_type = ANY (cell.treatments)
       WHERE a.alias = COALESCE(ql.innovations_alias, (
         SELECT pm.innovations_alias FROM public.lens_alias_map pm
         WHERE pm.lens_id = ql.product_id AND pm.is_primary AND pm.confirmed_at IS NOT NULL
         ORDER BY pm.innovations_alias LIMIT 1))
      ) AS pair_price
    FROM public.quote_lines ql
    WHERE ql.quote_id = p_quote_id AND ql.line_type = 'Lens'
  ) l;
  v_single := v_lens_count = 1;
  IF v_lens_count >= 2 THEN
    v_lens_total := v_lens_total * 0.5;
  END IF;

  -- Coatings and other lab items: the account's pricelist row, else the add-on's own price.
  IF lower(COALESCE(v_payload #>> '{tintConfig,match}', '')) = 'true' THEN
    v_tint_match := COALESCE((v_rules #>> '{tint_match,amount}')::numeric, 9);
  END IF;
  SELECT COALESCE(sum(ql.qty * (
           COALESCE((SELECT min(r.bbd_price) FROM public.pricelist_catalog_rows r
                     WHERE r.pricelist_version_id = v_version AND r.item_id = ad.id AND r.bbd_price IS NOT NULL),
                    ad.price, 0)
           + CASE WHEN ad.category IN ('tint', 'tints') THEN v_tint_match ELSE 0 END)), 0),
         COALESCE(bool_or(ad.id IS NULL AND btrim(COALESCE(ql.sku, '')) <> ''), false)
  INTO v_addons, v_unknown
  FROM public.quote_lines ql
  LEFT JOIN LATERAL (
    SELECT a.id, a.price, a.category
    FROM public.addons a
    WHERE a.id = ql.product_id
       OR (ql.product_id IS NULL AND btrim(COALESCE(ql.sku, '')) <> '' AND a.sku = btrim(ql.sku))
    ORDER BY (a.id = ql.product_id) DESC NULLS LAST, a.price DESC
    LIMIT 1
  ) ad ON true
  WHERE ql.quote_id = p_quote_id AND ql.line_type IN ('AddOn', 'Supply', 'Stock');

  v_sub := v_lens_total + v_addons;

  -- Surcharges, from the prescription and frame the lab receives.
  SELECT r.* INTO v_rx
  FROM public.rx_details r
  JOIN public.quote_lines ql ON ql.id = r.quote_line_id
  WHERE ql.quote_id = p_quote_id
  ORDER BY ql.sort_order, ql.created_at
  LIMIT 1;
  IF FOUND THEN
    IF v_single THEN
      v_prism := COALESCE(CASE WHEN v_single_eye = 'os' THEN v_rx.os_prism_value ELSE v_rx.od_prism_value END, 0);
      v_sph := abs(COALESCE(CASE WHEN v_single_eye = 'os' THEN v_rx.os_sph ELSE v_rx.od_sph END, 0));
    ELSE
      v_prism := GREATEST(COALESCE(v_rx.od_prism_value, 0), COALESCE(v_rx.os_prism_value, 0));
      v_sph := GREATEST(abs(COALESCE(v_rx.od_sph, 0)), abs(COALESCE(v_rx.os_sph, 0)));
    END IF;
  END IF;

  IF v_prism > 0 AND v_rules ? 'prism' THEN
    v_sub := v_sub + (v_rules #>> '{prism,amount}')::numeric + v_prism * COALESCE((v_rules #>> '{prism,unit_amount}')::numeric, 0);
  END IF;

  v_diameter_text := COALESCE(v_payload #>> '{lens,diameter}', v_payload #>> '{lens,advanced,diameter}');
  IF v_diameter_text ~ '^[0-9]+(\.[0-9]+)?$' THEN
    v_diameter := v_diameter_text::numeric;
  END IF;
  IF v_lens_count > 0 AND v_rules ? 'oversize_blank' AND (v_rules #>> '{oversize_blank,threshold}') IS NOT NULL
     AND v_diameter >= (v_rules #>> '{oversize_blank,threshold}')::numeric THEN
    v_sub := v_sub + CASE
      WHEN (v_rules #>> '{oversize_blank,tier2_threshold}') IS NOT NULL
       AND v_diameter >= (v_rules #>> '{oversize_blank,tier2_threshold}')::numeric
      THEN COALESCE((v_rules #>> '{oversize_blank,tier2_amount}')::numeric, (v_rules #>> '{oversize_blank,amount}')::numeric)
      ELSE (v_rules #>> '{oversize_blank,amount}')::numeric
    END;
  END IF;

  IF v_rules ? 'high_power' AND v_sph > COALESCE((v_rules #>> '{high_power,threshold}')::numeric, 6) THEN
    v_sub := v_sub + (v_rules #>> '{high_power,amount}')::numeric;
  END IF;

  SELECT f.job_scope, f.mount_type, f.is_uncut INTO v_frame
  FROM public.quote_frame_details f WHERE f.quote_id = p_quote_id LIMIT 1;
  IF FOUND AND COALESCE(v_frame.job_scope, 'full_glaze') <> 'surface_only' AND NOT COALESCE(v_frame.is_uncut, false) THEN
    v_mount_code := CASE v_frame.mount_type
      WHEN 'rimless' THEN 'glazing_rimless' WHEN 'grooved' THEN 'glazing_grooved' ELSE 'glazing_standard' END;
    v_sub := v_sub + COALESCE((v_rules #>> ARRAY[v_mount_code, 'amount'])::numeric,
      CASE v_mount_code WHEN 'glazing_rimless' THEN 42 WHEN 'glazing_grooved' THEN 31 ELSE 17 END);
    IF v_frame.job_scope = 'remote_edge' THEN
      v_sub := v_sub + COALESCE((v_rules #>> '{remote_edge,amount}')::numeric, 6);
    END IF;
  END IF;

  -- A one-eye job is charged a share of the pair; priority is a percentage on top.
  IF v_single AND v_rules ? 'single_eye' THEN
    v_sub := v_sub * (v_rules #>> '{single_eye,amount}')::numeric;
  END IF;
  IF v_payload #>> '{delivery,service}' = 'pri' AND v_rules ? 'priority_service' THEN
    v_sub := v_sub * (1 + (v_rules #>> '{priority_service,amount}')::numeric / 100);
  END IF;

  RETURN jsonb_build_object(
    'total', round(v_sub, 2),
    'line_total', round(v_line_total, 2),
    'line_count', v_line_count,
    'unpriced', v_unpriced,
    'unpriced_marked', v_marked,
    'unknown_item', v_unknown
  );
END;
$function$;

REVOKE ALL ON FUNCTION public._rx_lens_price_cell(text, text, text, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public._rx_order_server_price(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public._rx_lens_price_cell(text, text, text, text) TO service_role;
GRANT EXECUTE ON FUNCTION public._rx_order_server_price(uuid) TO service_role;
