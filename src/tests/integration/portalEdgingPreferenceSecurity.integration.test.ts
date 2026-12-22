import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const migration = readFileSync("supabase/migrations/20261222131500_portal_pricelist_edging_preferences.sql", "utf8");
describe("portal display preference migration contract (static)", () => {
  it("isolates one user's preferences by customer account and enables RLS", () => {
    expect(migration).toContain("PRIMARY KEY (user_id, customer_id)");
    expect(migration).toContain("include_edging boolean NOT NULL DEFAULT false");
    expect(migration).toContain("ENABLE ROW LEVEL SECURITY");
    expect(migration).toContain("REVOKE ALL ON public.portal_pricelist_edging_preferences FROM PUBLIC, anon, authenticated");
    expect(migration).toContain("GRANT SELECT, INSERT, UPDATE ON public.portal_pricelist_edging_preferences TO authenticated");
  });
  it("checks ownership AND active membership for all reads and writes including reassignment", () => {
    expect(migration.match(/user_id = \(SELECT auth.uid\(\)\) AND public.can_access_portal_account\(customer_id\)/g)).toHaveLength(4);
    expect(migration).toMatch(/FOR UPDATE TO authenticated\s+USING \([\s\S]+?WITH CHECK /);
    expect(migration).not.toMatch(/\bSECURITY DEFINER\b|TO anon;|ON public\.orders|ON public\.pricelist_catalog_rows/i);
  });
});
