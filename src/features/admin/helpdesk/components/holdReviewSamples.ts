import type { HoldSample, Reason } from "../utils/holdReview";

function sample(n: number, reason: Reason, evidence: string, options: Partial<HoldSample> = {}): HoldSample {
  return { site: "demo-lab", orderId: `DEMO-${n}`, episode: "one", source: "Waiting Orders", status: "open", blocking: true, reason, evidence, accountVerified: true, customerOrderReference: `DEMO-${n}`, ...options };
}

const price = sample(101, "pricing", "Failed to price job.");
export const holdSamples: HoldSample[] = [
  price,
  { ...price, source: "Assignments" },
  sample(102, "lens-setup", "Lens design not configured for this setup.", { accountVerified: false }),
  sample(103, "short-corridor", "Fitting height check blocked this sample job."),
  sample(104, "material", "Material comparison remains on the assignment list.", { source: "Assignments", status: "shipped" }),
  sample(105, "breakage", "Supervisor decision required to confirm closure.", { source: "Assignments", status: "cancelled" }),
  sample(106, "unknown", "Routine assignment: no production block verified.", { source: "Assignments", blocking: false }),
];
