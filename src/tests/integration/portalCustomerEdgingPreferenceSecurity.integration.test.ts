import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const migration = readFileSync("supabase/migrations/20261222173000_portal_customer_edging_preferences.sql", "utf8");
describe("clinic-shared edging preference migration (static contract)", () => {
  it("gives each clinic exactly one default, with no public grants", () => {
    expect(migration).toContain("customer_id integer PRIMARY KEY");
    expect(migration).toContain("include_edging boolean NOT NULL DEFAULT false");
    expect(migration).toContain("ENABLE ROW LEVEL SECURITY");
    expect(migration).toContain("REVOKE ALL ON public.portal_customer_edging_preferences FROM PUBLIC, anon, authenticated");
    expect(migration).toContain("GRANT SELECT, INSERT ON public.portal_customer_edging_preferences TO authenticated");
    expect(migration).toContain("GRANT UPDATE (include_edging) ON public.portal_customer_edging_preferences TO authenticated");
    expect(migration).toContain("SECURITY INVOKER");
    expect(migration).toContain("ON CONFLICT (customer_id) DO UPDATE SET include_edging = EXCLUDED.include_edging");
    expect(migration).not.toMatch(/GRANT UPDATE \(customer_id\)/);
  });
  it("requires active membership with pricing permission and excludes internal staff on all reads and writes", () => {
    expect(migration.match(/public.can_access_portal_account_feature\(customer_id, 'pricelists'\) AND NOT public.has_edit_role\(\(SELECT auth.uid\(\)\)\)/g)).toHaveLength(4);
    expect(migration).toMatch(/FOR UPDATE TO authenticated\s+USING \([\s\S]+?WITH CHECK /);
    expect(migration).not.toMatch(/\bSECURITY DEFINER\b|TO anon;|ON public\.orders|ON public\.pricelist_catalog_rows/i);
  });
  it("preserves old explicit settings; conflicting legacy preferences select OFF, not arbitrary true", () => {
    expect(migration).toContain("SELECT old.customer_id, bool_and(old.include_edging)");
    expect(migration).toContain("public.can_access_portal_account_feature(old.customer_id, 'pricelists', old.user_id)");
    expect(migration).toContain("ON CONFLICT (customer_id) DO NOTHING");
    expect(migration).not.toMatch(/(?:DROP TABLE|DELETE FROM|UPDATE)\s+public\.portal_pricelist_edging_preferences/i);
  });
});
