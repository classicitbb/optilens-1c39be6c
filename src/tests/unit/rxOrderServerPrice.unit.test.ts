import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { TIER_MAP } from "@/lib/pricing/classifier";
import { CATEGORY_KEY_MAP, GROUPING_KEY_MAP } from "@/lib/pricing/groupingMap";
import { treatmentLookupKeys } from "@/features/rx-order/pricing/matrixPricing";

const read = (name: string) => readFileSync(path.join(process.cwd(), "supabase/migrations", name), "utf8");
const helpers = read("20261222200000_rx_order_server_price.sql");
const wiring = read("20261222201000_rx_checkout_server_price.sql");

describe("an Rx job is priced by the server", () => {
  it("files every lens design under the same price category as the Rx form", () => {
    const literal = helpers.match(/v_categories constant jsonb := '(\{[\s\S]*?\})'::jsonb;/)?.[1];
    expect(literal).toBeTruthy();
    const serverMap = JSON.parse(literal!.replace(/''/g, "'"));
    const formMap = Object.fromEntries(
      Object.entries(TIER_MAP).map(([design, tier]) => [design, CATEGORY_KEY_MAP[tier]]),
    );
    expect(serverMap).toEqual(formMap);
  });

  it("knows every lens treatment group the Rx form prices from", () => {
    for (const key of new Set(Object.values(GROUPING_KEY_MAP))) {
      expect(helpers).toContain(`'${key}'`);
      for (const alias of treatmentLookupKeys(key)) expect(helpers).toContain(`'${alias}'`);
    }
  });

  it("checks a customer's Rx cart line against the server's price, not the saved header total", () => {
    const start = wiring.indexOf("CREATE OR REPLACE FUNCTION public._checkout_validate_item_prices");
    const check = wiring.slice(start, wiring.indexOf("$function$;", start));
    expect(check).toContain("public._rx_order_server_price(v_quote_ref::uuid)");
    expect(check).toContain("(v_rx_price ->> 'total')::numeric");
    expect(check).not.toContain("q.grand_total");
  });

  it("refuses a customer edit that makes an ordered job cost more than was charged", () => {
    const start = wiring.indexOf("CREATE OR REPLACE FUNCTION public.save_rx_order");
    const save = wiring.slice(start, wiring.indexOf("$function$;", start));
    const lock = save.indexOf("(v_price ->> 'total')::numeric > v_charged");
    expect(lock).toBeGreaterThan(-1);
    expect(lock).toBeLessThan(save.indexOf("RETURN jsonb_build_object"));
  });

  it("lets customers change an Rx job's saved rows only through the save routine", () => {
    for (const policy of [
      "Customers write lines on own quotes",
      "Customers manage own rx details",
      "Customers write own rx frame details",
    ]) {
      const start = wiring.indexOf(`ALTER POLICY "${policy}"`);
      expect(start).toBeGreaterThan(-1);
      const body = wiring.slice(start, wiring.indexOf(";", start));
      expect(body.match(/q\.quote_type <> 'RX'/g)?.length).toBe(2);
    }
  });
});
