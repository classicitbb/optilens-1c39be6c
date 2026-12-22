import { describe, expect, it } from "vitest";
import { edgingDisplayPrice, resolveEdgingRate } from "@/components/account/pricelistEdging";

const row = (description: string, bbd: number | null, catalog = "rx", type = "addon") => ({
  display_description: description, bbd_price: bbd, catalog_type: catalog, row_type: type,
});
describe("assigned-pricelist edging comparison", () => {
  it("uses only the ordinary assigned fee; not specialty edging", () => {
    expect(resolveEdgingRate([row("Specialty Edging", 30), row("Edging Fee", 7.5)])).toEqual({ bbd: 7.5, unit: "pair" });
    expect(edgingDisplayPrice(100, "pair", true, resolveEdgingRate([row("Edging Fee", 7.5)]))).toEqual({ bbd: 107.5, status: "Edging included" });
  });
  it("accepts a real zero rate, never treats missing, negative or ambiguous as zero", () => {
    expect(edgingDisplayPrice(100, "pair", true, resolveEdgingRate([row("Edging Fee", 0)]))).toEqual({ bbd: 100, status: "Edging included" });
    for (const rows of [[], [row("Specialty Edging", 10)], [row("Edging Fee", null)], [row("Edging Fee", -1)], [row("Edging Fee", Number.NaN)], [row("Edging Fee", 8), row("Edging Fee", 12)], [row("Edging Fee", 8, "stock")], [row("Edging Fee", 12, "rx", "supply")]]) {
      expect(edgingDisplayPrice(100, "pair", true, resolveEdgingRate(rows))).toEqual({ bbd: 100, status: "Edging rate unavailable" });
    }
  });
  it("keeps lens-only prices off and non-lens rows unchanged when on", () => {
    const rate = { bbd: 8, unit: "pair" as const };
    expect(edgingDisplayPrice(100, "pair", false, rate)).toEqual({ bbd: 100, status: "Edging not included" });
    expect(edgingDisplayPrice(7, null, true, rate)).toEqual({ bbd: 7, status: "Not applicable" });
  });
  it("normalizes explicit lens/pair units before adding BBD prices", () => {
    expect(edgingDisplayPrice(25, "pair", true, resolveEdgingRate([row("Edging Fee (per lens)", 3.5)]))).toEqual({ bbd: 32, status: "Edging included" });
    expect(edgingDisplayPrice(25, "lens", true, resolveEdgingRate([row("Edging Fee (per pair)", 7)]))).toEqual({ bbd: 28.5, status: "Edging included" });
  });
});
