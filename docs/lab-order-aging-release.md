# Lab order aging release

Deploy with writes disabled. This accepts only Innovations order ID and received time.
The trusted office connector remains responsible for confirming the order is open.
Staff-only Helpdesk tickets have no contact, customer email, customer account, or
customer notification call. Their stable LAB-AGE number prevents duplicates on
concurrent runs and after staff closes a ticket. Do not delete a ticket that still
corresponds to an open Innovations order: a subsequent run can recreate it.

1. Apply the single reviewed migration to the verified OpticAdmin project.
2. Provision LAB_ORDER_AGING_SECRET through the protected secrets mechanism on
   both sides. Set LAB_ORDER_AGING_TEAM_ID on the hosted receiver to the
   explicitly verified active, internal Lab team UUID in the default tenant.
   Use the same UUID as the Lab ticket escalation configuration; that separate
   workflow can stay disabled without blocking order ticket creation. Never
   infer the team from a display name, and verify both mappings before rollout.
   Deploy the Edge Function and run the repository Edge smoke checks;
   manually verify an unauthenticated request returns 401.
3. Run the office connector in preview against the intended production read
   source. Require team_ready=true before enabling; an unset, invalid, public,
   inactive, or cross-tenant team is not ready. Verify counts, reconcile a sample of open and recently shipped or
   cancelled work, and inspect the planned initial backlog before enabling.
4. Enable LAB_ORDER_AGING_APPLY=true and switch the protected office worker
   to apply mode. Watch its first scheduled result, inspect the internal queue,
   and verify a replay creates zero additional tickets and sends no customer mail.
5. To stop the worker, set OPTILENS_LAB_ORDER_AGING_MODE to off. To stop all
   writes server-side, remove LAB_ORDER_AGING_APPLY.
