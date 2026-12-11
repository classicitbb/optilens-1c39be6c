import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { findAdminResource } from "@/lib/mcp/adminResources";

describe("customer archive switch", () => {
  it("lets admin data tools write is_archived on customers", () => {
    expect(findAdminResource("customers")?.writable).toContain("is_archived");
  });

  it("never lets the Innovations sync write the archive fields", () => {
    const src = readFileSync("supabase/functions/innovations-sync/index.ts", "utf8");
    const block = src.slice(src.indexOf("  customers: {"), src.indexOf("],", src.indexOf("  customers: {")));
    const allow = block.slice(block.indexOf("allow: ["));
    expect(allow).not.toMatch(/"is_archived"|"archived_at"/);
  });
});
