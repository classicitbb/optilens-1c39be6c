import { describe, expect, it } from "vitest";
import { draftCustomerDelay, prepareHoldReviews, type HoldSample } from "@/features/admin/helpdesk/utils/holdReview";
import { holdSamples } from "@/features/admin/helpdesk/components/holdReviewSamples";

const source = holdSamples[0];

describe("waiting orders and assignments draft pilot", () => {
  it("dedupes the same site, order and episode seen in both queues", () => {
    const cases = prepareHoldReviews(holdSamples);
    expect(cases).toHaveLength(6);
    const pricing = cases.find((row) => row.orderId === "DEMO-101");
    expect(pricing?.sources).toEqual(["Waiting Orders", "Assignments"]);
    expect(pricing?.staff.observed).toEqual(["Failed to price job."]);
    expect(pricing?.staff.owners).toEqual(["Admin / Pricing"]);
  });

  it("does not merge the same ID across sites or a genuinely new hold episode", () => {
    expect(prepareHoldReviews([source, { ...source, site: "other" }, { ...source, episode: "release-then-new" }])).toHaveLength(3);
  });

  it("fails closed for unresolved identity, unclassified errors, or conflicting references", () => {
    for (const change of [{ accountVerified: false }, { reason: "unknown" }, { customerOrderReference: "DEMO-OTHER" }] satisfies Partial<HoldSample>[]) {
      expect(prepareHoldReviews([source, { ...source, ...change }])[0].customerOrderReference).toBeNull();
    }
  });

  it("treats shipped/cancelled and routine assignments as staff-review only", () => {
    for (const status of ["shipped", "cancelled"] as const) {
      expect(prepareHoldReviews([source, { ...source, status }])[0]).toMatchObject({ kind: "closure-review", customerOrderReference: null });
    }
    expect(prepareHoldReviews([{ ...source, blocking: false }])[0]).toMatchObject({ kind: "internal-review", customerOrderReference: null });
  });

  it("renders only public reference and Barbados update time, never diagnostic details", () => {
    const [sample] = prepareHoldReviews([source]);
    const message = draftCustomerDelay(sample.customerOrderReference, "2026-12-09T15:30");
    expect(message).toContain("order DEMO-101 is taking longer than expected");
    expect(message).toContain("Barbados time");
    expect(message).not.toContain("Failed to price job");
    expect(message).not.toContain("Admin / Pricing");
    expect(draftCustomerDelay(null, "2026-12-09T15:30")).toBeNull();
    expect(draftCustomerDelay("contains private prose", "2026-12-09T15:30")).toBeNull();
    expect(draftCustomerDelay("DEMO-101", "send the error as a deadline")).toBeNull();
  });
});