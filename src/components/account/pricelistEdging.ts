// Wholesale comparison only. Never use these amounts to construct a cart,
// Rx order, quote request or customer retail override.
export type EdgingStatus = "Edging included" | "Edging not included" | "Edging rate unavailable" | "Not applicable";
export type PriceUnit = "pair" | "lens";

export interface EdgingPricelistRow {
  catalog_type: string;
  row_type: string;
  display_description: string;
  bbd_price: number | null;
}

export interface EdgingRate {
  bbd: number;
  unit: PriceUnit;
}

/**
 * Only the ordinary Edging Fee in the assigned RX add-on list qualifies.
 * The existing list describes prices per pair; an explicitly per-lens fee
 * is supported as such. Never choose a specialty, frame-specific, ambiguous,
 * malformed or unassigned fee, or fall back to a public/default price.
 */
export function resolveEdgingRate(rows: EdgingPricelistRow[]): EdgingRate | null {
  const candidates = rows.flatMap((row) => {
    if (row.catalog_type !== "rx" || row.row_type !== "addon") return [];
    const match = row.display_description.trim().match(/^edging fee(?:\s*\((per pair|per lens)\))?$/i);
    if (!match) return [];
    return [{ bbd: row.bbd_price, unit: (match[1]?.toLowerCase() === "per lens" ? "lens" : "pair") as PriceUnit }];
  });
  if (candidates.length !== 1) return null;
  const { bbd, unit } = candidates[0];
  return typeof bbd === "number" && Number.isFinite(bbd) && bbd >= 0 ? { bbd, unit } : null;
}

export function edgingDisplayPrice(
  baseBbd: number, lensUnit: PriceUnit | null, include: boolean, rate: EdgingRate | null,
): { bbd: number; status: EdgingStatus } {
  if (!lensUnit) return { bbd: baseBbd, status: "Not applicable" };
  if (!include) return { bbd: baseBbd, status: "Edging not included" };
  if (!rate) return { bbd: baseBbd, status: "Edging rate unavailable" };
  const multiplier = lensUnit === rate.unit ? 1 : lensUnit === "pair" ? 2 : 0.5;
  const bbd = Math.round((baseBbd + rate.bbd * multiplier + Number.EPSILON) * 100) / 100;
  return { bbd, status: "Edging included" };
}
