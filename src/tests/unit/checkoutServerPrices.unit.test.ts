import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

const migration = readFileSync(
  path.join(process.cwd(), "supabase/migrations/20261217231000_place_customer_order_server_prices.sql"),
  "utf8",
);

describe("checkout prices come from the server", () => {
  it("checks every customer cart line against server prices before anything is saved", () => {
    const check = migration.indexOf("PERFORM public._checkout_validate_item_prices(p_target_user_id, p_items);");
    const firstWrite = migration.indexOf("INSERT INTO");
    expect(check).toBeGreaterThan(-1);
    expect(check).toBeLessThan(firstWrite);
  });

  it("only exempts staff and server code, judged by the real caller", () => {
    expect(migration).toContain("COALESCE(public.has_edit_role(auth.uid()), false)");
    expect(migration).toContain("IF v_actor_user_id IS DISTINCT FROM auth.uid() THEN");
  });
});
