export type Reason = "pricing" | "lens-setup" | "short-corridor" | "material" | "breakage" | "customer" | "unknown";
export type Source = "Waiting Orders" | "Assignments";
export type HoldSample = {
  site: string;
  orderId: string;
  episode: string;
  source: Source;
  status: "open" | "shipped" | "cancelled";
  blocking: boolean;
  reason: Reason;
  evidence: string;
  accountVerified: boolean;
  customerOrderReference?: string;
};

const guidance: Record<Reason, { type: string; owner: string; check: string; prevention: string; verify: string }> = {
  pricing: { type: "Pricing", owner: "Admin / Pricing", check: "Compare the assigned price list, lens and add-on codes, and effective dates with an order that priced successfully.", prevention: "If a missing or conflicting rate is confirmed, correct that mapping and add a preflight check before dispatch.", verify: "Reprice one held and one known-good job. Keep the shared cause unconfirmed until the results agree." },
  "lens-setup": { type: "Lens design setup", owner: "Lab Setup / QA", check: "Check that the exact design and its options are configured for that lens and account.", prevention: "Validate design mappings before jobs enter production.", verify: "Confirm setup with a test job; do not substitute a design automatically." },
  "short-corridor": { type: "Short corridor", owner: "Rx review", check: "Compare the recorded fitting height with the selected design's minimum.", prevention: "Add an input preflight using the current design specification.", verify: "Have Rx review confirm the result; never change the prescription automatically." },
  material: { type: "Material mismatch", owner: "Lab Setup / QA", check: "Compare the sent material choice with the lab configuration and received item.", prevention: "Validate the material mapping against approved catalog entries.", verify: "Log the correction and validate a comparison job." },
  breakage: { type: "Breakage approval", owner: "Technician / Supervisor", check: "Review the breakage assignment and confirm who must approve the next action.", prevention: "Require an assigned approver and due time before jobs enter this status.", verify: "Record the disposition and confirmed next step." },
  customer: { type: "Waiting on customer", owner: "Customer Service", check: "Confirm whether a customer response is still needed and who is following up.", prevention: "Track one named owner and due date per promised follow-up.", verify: "Resolve the assignment once the response or decision is recorded." },
  unknown: { type: "Manual triage", owner: "Supervisor", check: "Confirm what blocks the order and trace the assignment to its source.", prevention: "Capture a typed reason and owner once verified.", verify: "Record what was confirmed; do not send an unclassified draft." },
};

type ReviewKind = "hold" | "internal-review" | "closure-review";
export type Review = {
  id: string;
  orderId: string;
  kind: ReviewKind;
  sources: Source[];
  customerOrderReference: string | null;
  staff: { types: string[]; owners: string[]; observed: string[]; actions: (typeof guidance)[Reason][] };
};
const unique = <T,>(values: T[]) => [...new Set(values)];

export function prepareHoldReviews(rows: readonly HoldSample[]): Review[] {
  const grouped = new Map<string, HoldSample[]>();
  for (const row of rows) {
    if (!row.site || !row.orderId || !row.episode) continue;
    const id = JSON.stringify([row.site, row.orderId, row.episode]);
    grouped.set(id, [...(grouped.get(id) ?? []), row]);
  }
  return [...grouped].map(([id, group]) => {
    const terminal = group.some((row) => row.status !== "open");
    const blocked = group.some((row) => row.blocking);
    const reasons = unique(group.map((row) => row.reason));
    const kind = terminal ? "closure-review" : blocked ? "hold" : "internal-review";
    const references = unique(group.map((row) => row.customerOrderReference));
    const isVerified = kind === "hold" && !reasons.includes("unknown")
      && group.every((row) => row.accountVerified)
      && references.length === 1 && /^[A-Z0-9-]{3,30}$/.test(references[0] ?? "");
    const actions = reasons.map((reason) => guidance[reason]);
    return {
      id, orderId: group[0].orderId, kind, sources: unique(group.map((row) => row.source)),
      customerOrderReference: isVerified ? references[0] ?? null : null,
      staff: { types: unique(actions.map((x) => x.type)), owners: unique(actions.map((x) => x.owner)), observed: unique(group.map((row) => row.evidence)), actions },
    };
  });
}

/** Intentionally accepts a verified public reference and nothing from the analysis. */
export function draftCustomerDelay(reference: string | null, nextUpdate: string): string | null {
  if (!reference || !/^[A-Z0-9-]{3,30}$/.test(reference)) return null;
  // Format only the datetime input, not staff-entered prose.
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(nextUpdate)) return null;
  const date = new Date(nextUpdate + ":00-04:00");
  if (!Number.isFinite(date.valueOf())) return null;
  const formatted = new Intl.DateTimeFormat("en-BB", { weekday: "long", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "America/Barbados" }).format(date);
  return `Hi, a quick heads-up that order ${reference} is taking longer than expected. We’ll update you by ${formatted} Barbados time. You don’t need to do anything right now. If you have questions or the order is urgent, just reply here or give us a call.`;
}
