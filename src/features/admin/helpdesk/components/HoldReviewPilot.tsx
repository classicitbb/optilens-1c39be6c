import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { draftCustomerDelay, prepareHoldReviews } from "../utils/holdReview";
import { holdSamples } from "./holdReviewSamples";

const cases = prepareHoldReviews(holdSamples);
const labels = { hold: "Active hold", "internal-review": "Triage only", "closure-review": "Closure review" };

export default function HoldReviewPilot() {
  const [caseId, setCaseId] = useState(cases[0].id);
  const [followUp, setFollowUp] = useState<Record<string, string>>({});
  const [reviewed, setReviewed] = useState<Record<string, boolean>>({});
  const item = cases.find((row) => row.id === caseId) ?? cases[0];
  const nextUpdate = followUp[caseId] ?? "";
  const draft = draftCustomerDelay(item.customerOrderReference, nextUpdate);
  return (
    <Dialog>
      <DialogTrigger asChild><Button variant="outline" size="sm" className="h-8 text-xs">Hold review pilot</Button></DialogTrigger>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Waiting Orders &amp; Assignments</DialogTitle>
          <DialogDescription>Sample records only. Nothing is saved or sent, and no order or assignment is changed.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 md:grid-cols-[12rem_1fr]">
          <nav aria-label="Sample orders" className="flex flex-col gap-1">
            {cases.map((row) => (
              <Button key={row.id} type="button" aria-pressed={row.id === caseId} variant={row.id === caseId ? "secondary" : "ghost"} className="h-auto justify-between gap-2 whitespace-normal py-2 text-left" onClick={() => setCaseId(row.id)}>
                {row.orderId}<span className="text-xs text-muted-foreground">{labels[row.kind]}</span>
              </Button>
            ))}
          </nav>
          <div className="min-w-0 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-semibold">{item.orderId}</h3>
              <Badge variant="outline">{labels[item.kind]}</Badge>
              <small className="text-muted-foreground">{item.sources.join(" + ")}</small>
            </div>
            <section aria-label="Staff-only draft" className="space-y-2 rounded-md border p-3">
              <h4 className="text-sm font-semibold">Staff-only note · suggested checks</h4>
              <p className="text-sm"><strong>Owner:</strong> {item.staff.owners.join(" / ")}</p>
              <p className="text-sm"><strong>Observed:</strong> {item.staff.observed.join(" ")}</p>
              {item.kind === "closure-review" && <p className="text-sm">The order shipped or was cancelled. Review any remaining quality issue, then close or archive the assignment with a reason. Keep its history.</p>}
              {item.staff.actions.map((action) => (
                <div key={action.type} className="space-y-1 text-sm">
                  <p className="font-medium">{action.type}</p>
                  <p><strong>Check:</strong> {action.check}</p>
                  <p><strong>Prevent:</strong> {action.prevention}</p>
                  <p><strong>Verify:</strong> {action.verify}</p>
                </div>
              ))}
            </section>
            <section aria-label="Customer delay draft" className="space-y-2 rounded-md border p-3">
              <h4 className="text-sm font-semibold">Customer delay draft</h4>
              {!item.customerOrderReference ? <p className="text-sm text-muted-foreground">
                {item.kind === "hold" ? "No notice draft: verify the customer account and order reference first." : "No customer notice for this assignment."}
              </p> : <>
                <label htmlFor="hold-update-time" className="block text-sm">Next customer update (Barbados time)</label>
                <Input id="hold-update-time" type="datetime-local" value={nextUpdate} onChange={(event) => {
                  setFollowUp({ ...followUp, [caseId]: event.target.value });
                  setReviewed({ ...reviewed, [caseId]: false });
                }} />
                <p className="text-sm">{draft ?? "Choose a time the owner can keep to preview the customer message."}</p>
              </>}
            </section>
            <Button type="button" variant="secondary" size="sm" disabled={reviewed[caseId]} onClick={() => setReviewed({ ...reviewed, [caseId]: true })}>Mark sample reviewed</Button>
            <span role="status" className="ml-2 text-sm text-muted-foreground">{reviewed[caseId] ? "Reviewed here only. Nothing sent or saved." : ""}</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
