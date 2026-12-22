# Changelog

## 2026-12-22 — Rx jobs priced by the server at checkout

### Release Notes

- Checkout refuses a customer's Rx job priced below what the system itself works out for that job on the customer's pricelist. Jobs priced by staff are unaffected.
- A customer can still edit an Rx job until it is released, but not into a job that costs more than the order charged.

### Technical Changelog

- Added `_rx_lens_price_cell` and `_rx_order_server_price` (migration `20261222200000`); `_checkout_validate_item_prices` uses them instead of `quotes.grand_total`, `save_rx_order` gained the ordered-job check, the customer write policies on `quote_lines`, `rx_details` and `quote_frame_details` exclude Rx jobs, and `protect_quote_cost_fields` keeps `quote_type` (migration `20261222201000`).
- `src/tests/unit/rxOrderServerPrice.unit.test.ts` fails when the form's lens category map and the SQL copy differ.

## 2026-12-22 — Customer pricelist edging display

### Plan

- Persist the optional wholesale edging display by customer account; do not alter orders or underlying rates.

### Release Notes

- Customers can save an Always include edging preference above their assigned pricelist, shared across pricing-authorized logins for the clinic. Standard edging is added to wholesale lens display prices only when their assigned list contains an unambiguous ordinary edging fee. Missing rates remain clearly marked, and CSV exports identify what is included.

### Technical Changelog

- Added clinic-shared RLS preference migration (active pricing-authorized memberships only; preserves original per-login settings, conflict defaults OFF) and a display-only calculation using the existing assigned RX add-ons RPC. Retail overrides, cart and quote inputs remain unchanged. Staff-target and emulated views cannot write the preference. Migration and frontend require coordinated release; neither is live.

## 2026-12-17 — Checkout price check and sign-in-only guide text

### Release Notes

- Checkout refuses a customer cart line priced below the price the system itself quotes that customer. Staff orders are unaffected.
- The three sign-in-only technical guides read their text after sign-in; the text is no longer part of the public site files. The pages look the same.

### Technical Changelog

- `place_customer_order` calls `_checkout_validate_item_prices` before any write (migrations `20261217230000`, `20261217231000`); `place_customer_order_v2` is closed to browsers.
- Added `gated_guide_content` (signed-in read only, migration `20261217233000`) and `src/components/GatedGuide.tsx`; the tracing/cutting, lab process and lens ordering pages hold layout only and are skipped by `scripts/generate_public_content_index.mjs`.
- Not covered: Rx job totals still come from line prices sent to `save_rx_order`.

## 2026-11-27 — Compact walk-in payment register

### Release Notes

- Walk-in payments opens on a compact register with separate detail columns, fixed filters and scrolling confined to the records panel.
- New payment opens a refined popup with optional details and one explicit action for the selected payment method. Cash and card receipts appear in the register.

### Technical Changelog

- Updated `src/pages/admin/WalkInPaymentsPage.tsx` and `src/features/admin/walk-in-payments/LinkActivityPanel.tsx` without changing payment authorization, signing or settlement handlers.
- Added register and collection-form integration coverage. Draft persistence and email delivery repairs remain outside this release.

Layout B was selected for further review. New payment and draft continuation now use a native modal popup over the register; Save draft closes it. Escape and the close button dismiss it, with native focus restoration. Browser checked opening, draft resume/save and Escape. Sample-only behavior remains unchanged.

## Walk-in payments design review (unreleased)

Local sample-only design bench with three compact payment layouts, draft preparation, request and receipt views, and separate delivery states. No production payment or email behavior changed.
## 2026-11-26 — Public website state feedback

### Release Notes

- Published the first milestone as 0.39.0 / `8275278e` to the existing Classic Visions website. Live search, retailer reset and the unsent contact form were verified. Database, Edge Functions, authentication rules and gateway production deployments were unchanged.

- Public search shows page matches, loading, retry and useful no-result links using the existing content index; Iris remains available for follow-up.
- Retailer and contact surfaces explain offline limitations and keep telephone support available. Barbados missing-data fallback preserves navigation. The homepage now mounts the existing contact section; Iris public inquiries show inline required/email errors, pending/slow-send guidance and confirmation-recovery actions.
- Added shared state components and a local ten-state gallery at `/public-states.html`. Account/session examples are simulations; this frontend-only release adds no draft persistence, auth change or backend release. No live request was submitted for verification. See `docs/public-website-states.md`.

## 2026-11-26 — Dependency security maintenance (local)

Pinned patched dependency versions for Effect, Hono, its Node adapter, minimatch and selector-parser. Corrected optional/development audit labels while retaining high/critical failure checks. Local source only.

## 2026-11-13 — Atlas failure messages show the reason (local, not deployed)

- Atlas toasts for a failed section or page action now show the reason the backend gave instead of "Please try again".
- The section database change (`wiki_headings.parent_id`) is applied live; adding a subsection and drag-to-nest were confirmed on live data.
- The launch plan is also an Atlas page: Wiki → Admin - Settings → Website Docs → Launch plan (draft).

## 2026-11-13 — Atlas subsections, homepage clean-up, launch plan (local, not deployed)

- Atlas sections can hold subsections. Drag a section onto another section to nest it, or onto its top or bottom edge to place it beside it; the section menu adds "Add subsection" and "Move to top level". Subsections list before a section's pages. Needs migration `20261113120000_wiki_headings_parent.sql`, not yet applied.
- Homepage: removed decorative rings, glow, spaced capital labels, glass panels, the two-colour headline and FAQ numbering; reworded four sub-headings. Layout and content are unchanged.
- `docs/LAUNCH_PLAN.md` records the launch review and the ordered work list.

## 2026-11-09 — PBX agent runs beside the PBX over AMI (local source)

### 2026-11-06 — Guided CRM outreach (local, not deployed)

- Repeatable practice mode uses separate saved activities/drafts and simulates sending, replies and outcomes without delivery or customer-stage changes; Reset practice preserves reusable content. Outbox blocks sending practice messages.

- CRM opens with a contact-to-email wizard, named owners, handoff briefs, explicit review/send, mailbox history and operator-recorded outcomes. Existing reports and specialist CRM views remain available.
- External email/WhatsApp composers no longer mark messages sent when opened. Confirmed company sends retain a recording-only retry after CRM save failure. No schema, permissions, background sending or deployment change.
- Usage and verification boundaries: docs/crm-outreach-workspace.md.

## 2026-11-02 — Atlas Markdown paste (local, not deployed)

- Plain-text Markdown paste now creates editable headings, tables, lists and inline formatting through the existing GFM/canonical converter. Rich HTML, code-block paste and paste-as-plain-text retain their existing behavior; one Undo removes the paste.
- Six focused paste regressions pass, including a 59-row table; TypeScript, lint and build pass. Full tests reported failures in customer internal-data access, Rx keyboard navigation and email recipient input before the broad run was stopped. Local browser verification timed out. No deployment or schema change.

## 2026-11-01 — Shipment costing: line landed cost fix, HR assessments, Copilot composer

### Release Notes
- Shipment costing: per-line **Landed/unit** and the **Sell** price and markup beside it were overstated on non-BBD shipments (about double for USD) because the exchange rate was applied twice. Line landed costs now add up to the shipment's landed total. Saved shipment totals are unchanged; the line figures on screen and in the Lines CSV export change.
- Shipment lines can be linked to an Innovations order; the order's lens total then fixes the sell price and markup is derived.
- The binder cover now shows the supplier name, VAT, total landed cost, the multiplier and each line's landed cost, and continues onto further pages when a shipment is long.
- HR: employee assessments, departments and manager reporting lines.
- Copilot: updated composer and push-to-talk.

### Technical Changelog
- Landed-cost math now lives in `supabase/functions/_shared/shipments/landedCost.ts`; `src/lib/importCostings.ts` re-exports it and `shipment-binder` imports it. `computeLineCosts` moved there from `useShipments.ts` (still re-exported).
- Migrations written, not applied: `20261101140000_hr_assessments`, `20261101150000_hr_departments_managers`, `20261101160000_shipment_line_innovations_order_link`. `shipment-binder` not deployed.
- Proposed shipment document-intake design recorded in `docs/architecture/adr-001-shipment-intake-pipeline.md`; no intake code yet.

## 2026-11-01 — HR privacy filter

### Release Notes
- Salary figures, tax estimates and HR notes now start blurred on the payroll run, income tax and employee pages and on /me. **Show figures** reveals them for 30 seconds; they blur again on their own, or straight away on **Hide**, on leaving the page, or on switching browser tab.

### Technical Changelog
- `src/features/admin/hr/privacy.tsx`: `PrivacyFilterProvider` (mounted in `HrRoute` and `MyHrPage`), `Private` (blur + `inert` + `aria-hidden` while hidden; defaults to hidden without a provider) and `PrivacyToggle`. Visual filter only; data access is unchanged.

## 2026-11-01 — CRM email verification button

### Release Notes
- Contact editor, Email tab: a **Verify email** button checks each address on the contact and shows Verified, Catch-all, Invalid or Unknown beside it. Nothing is blocked or sent because of the result yet.
- Needs the `contact_email_checks` migration applied and a `REOON_API_KEY` secret; until then the list shows "Not checked" and the button reports the missing setup.

### Technical Changelog
- `ContactEmailVerify` (`src/features/admin/crm/`) calls `crm-email-verify` and reads `contact_email_checks`. Migration `20261101120000_contact_email_checks.sql` is written, not applied. Not deployed.

## 2026-11-01 — CRM outreach quality and lead profiles

### Release Notes
- CRM outreach drafts now follow one marketing-psychology principle per pipeline stage, tuned to a buyer persona (for example, a word-of-mouth shop gets a short WhatsApp with one easy question).
- Every draft is checked for spam and AI-sounding phrases, length, unfilled placeholders, more than one link and a missing ask. A failing draft is rewritten once. The Outbox shows live warnings while you edit.
- Pipeline cards show a persona badge; hover it to see the evidence and the suggested angle.
- Sending is unchanged: every draft still waits for staff approval.

### Technical Changelog
- Shared modules `supabase/functions/_shared/crm/outreachGate.ts`, `outreachPsychology.ts` and `leadProfile.ts` (re-exported at `src/features/admin/crm/leadProfile.ts`). `crm-draft-outreach` returns `{ draft, gate }`. No migration or new service; not deployed.

## 2026-10-30 — HR phase 3: Leave, income tax, editable deductions, employee contacts

### Release Notes
- New **Finance → Leave**: record or approve leave, see every employee's balances, and set up leave types. Defaults follow Barbados law: vacation 3 weeks after each year of service and 4 weeks from the fifth year (Holidays with Pay Act, 2017), maternity 14 weeks and paternity 3 weeks (Family Leave Act, 2025), sick leave tracked (NIS sickness benefit), unpaid leave. Entitlements, carry-over, working days and how each type is paid are all editable. Each employee has a Leave tab with balances, history and opening-balance adjustments.
- Unpaid and NIS-paid leave comes off pay automatically in that month's payroll run.
- New **Finance → Income tax**: each employee's estimated 2026 income tax (11.5% on the first $50,000, 27.5% above, after the $25,000 allowance) against PAYE withheld, the expected refund or amount owed, and reliefs they haven't claimed (spouse allowance, medical examination from 40, trade union dues) with what each would save. Each employee has a Tax tab to enter pay from before the app and their claims.
- Payroll: NIS, PAYE and R&R now round to the nearest dollar (halves up). On a draft payslip every deduction can be edited; edits are marked with the calculated figure, survive Recalculate, and can be reset.
- Employees can be linked to a CRM contact (or have one created from their details). A contact that an employee, customer account, portal account, opportunity, helpdesk ticket, order, walk-in payment or call points to can no longer be deleted; bulk delete and purge skip those and say which were kept.
- Employee notes can be edited.

### Technical Changelog
- Migrations (all applied live 2026-10-30): `20261030140000_employee_contact_link.sql` (`employees.contact_id`, `contact_link_kinds`, `contacts_delete_guard` trigger, `delete_unlinked_contacts` RPC, `employee_notes.updated_at`), `20261030150000_payslip_overrides.sql` (`payslips.overrides`), `20261030160000_hr_leave.sql` (leave_policy, leave_types seeded with statutory defaults, leave_requests, leave_adjustments, `cancel_own_leave_request`), `20261030170000_employee_tax_years.sql`.
- `src/features/admin/hr/leave/leaveBalance.ts` and `src/features/admin/hr/tax/annualTax.ts`: pure balance and annual-tax calculations with unit tests; payroll engine gains `overrides` and `statutoryRounding`.

## Release Notes
- The FreePBX agent now controls calls through Asterisk's manager interface (AMI) instead of the PBX's command line, so it can run on any office machine without a login on the PBX. Website calls now carry the staff member's extension as caller ID, so FreePBX applies that extension's outbound route. Needs an AMI user made in FreePBX (Settings > Asterisk Manager Users), limited to the agent machine. Recording uploads still need the PBX's recording folder; calls work without it. Not installed or tested on the real PBX.

### Technical Changelog
- `scripts/pbx-agent/pbx_agent.py`: AMI client (stdlib sockets, `Events: off`, one short connection per poll); `Originate` with `ChannelId` = request id and the extension as caller ID; channel tracking by `Uniqueid` from `CoreShowChannels`; `Hangup` / `MixMonitor` / `StopMixMonitor`; optional `pbx-agent.env` beside the script; recording scan skipped when `PBX_MONITOR_DIR` is not reachable. `.gitignore` covers the env and state files. Verified against a fake AMI server only.

## 2026-10-30 — FreePBX call panel with hang up and record (local source)

### Release Notes
- After Call, the contact's Calls tab shows the call's progress (your phone ringing, dialling the customer, connected with a timer, ended) with Hang up, Record and Stop recording buttons. Record asks you to confirm you told the customer, and stays off on the PBX agent until the consent and retention plan is agreed. The agent now rings the staff phone directly so an unanswered call can't reach voicemail and then dial the customer. Barbados numbers are now dialled as 7 digits, which the PBX's local routes expect (`1246…` went to the password-protected overseas route); other international numbers are not dialled because the PBX has no route for them. Needs migration `20261030120000_pbx_call_controls.sql`, function redeploys and the agent update; not applied, deployed or tested on the real PBX.

### Technical Changelog
- Add `call_requests` progress columns (`recording`, `control`, `connected_at`, `ended_at`, `updated_at`) and new statuses; `pbx-agent` `sync` action; `pbx-calls` `control` action and a live-call guard; agent tracks channels from `core show channels concise` and uses `channel request hangup` / `mixmonitor start|stop`, gated by `PBX_ALLOW_RECORDING`. `toDialDigits` matches the real outbound routes found by read-only discovery (findings in `docs/pbx-calls-setup.md`). Agent logic exercised against fakes only; app TypeScript passes.

## 2026-10-30 — In-app confirm dialogs across the admin

### Release Notes
- Delete, revoke, release, cancel and discard confirmations across the admin (and Rx order form, Atlas, Doc Studio, saved assistant chats) now open an in-app dialog instead of the browser's native pop-up. Embedded browsers such as the Claude desktop browser pane silently dismissed the native pop-up, so those buttons appeared to do nothing.
- Legacy Doc Studio's name/rename/link prompts now use an in-app input dialog too.

### Technical Changelog
- New `src/hooks/useConfirm.tsx` (promise-based shadcn AlertDialog: render `confirmDialog`, then `await confirm({ title, description, confirmLabel, destructive })`), used by ~25 call sites.
- New `src/lib/inAppDialog.ts` (framework-free confirm/prompt) for the legacy Rx order engine; plain-script twin `public/ds/in-app-dialog.js` exposes `window.__cvDialog` for legacy Doc Studio (loaded by studio.html and DocStudioEmbed).
- Pricelist editor leave guard now always blocks navigation and continues it after the in-app confirm.
- ESLint `no-alert` is now an error (PayrollRunPage exempt until hr-phase1's own fix lands).

## 2026-10-30 — HR phase 2: Payroll runs

### Release Notes
- New **Finance → Payroll**: start a monthly payroll run and every active employee's payslip is worked out from their pay setup — NIS (11% up to $5,360/month), PAYE (BRA monthly method, 11.5%/27.5% from April 2026) and the R&R levy (0.25%) — with totals and the 15th-of-next-month remittance date.
- Open a payslip to see each line, how net pay is split, and to add one-off earnings or deductions (bonus, adjustment) while the run is a draft.
- Approving locks the run and takes loan repayments off loan balances; then mark it paid. HR can mark an employee R&R-exempt on their profile (Job section).
- Delete draft, Approve and Mark paid now confirm in an in-app dialog (the browser pop-up was silently dismissed in some browsers, so the buttons appeared to do nothing).

### Technical Changelog
- `src/features/admin/hr/payroll/engine.ts`: pure payslip calculation in integer cents with dated statutory rules; unit tests use BRA Policy Note OGC No. 001/2026 worked examples.
- Migration `20261030120000_hr_payroll_runs.sql` (applied live 2026-10-30): `employees.rr_levy_exempt`, tables payroll_runs and payslips with RLS (HR full access; employees read their own approved payslips), lock triggers, `approve_payroll_run` RPC that draws down loan balances.
- `scripts/hr/export_workbook_parity.py` + `payrollWorkbookParity.test.ts`: local-only check of the engine against the salary workbook (NIS exact, R&R within 1 cent of the workbook's inconsistent half-cent rounding); skipped in CI.

## 2026-10-29 — HR phase 1: Office admin role and employee records

### Release Notes
- New **Office admin** role: operator-level access to the admin plus HR and payroll. Assign it in Settings → Users; tune it in Roles & Permissions (new HR / Employees and Payroll features).
- New **Finance → People**: employee directory with search and status/department filters, and an employee profile with Profile, Compensation (effective-dated history), Pay items (recurring earnings/deductions and net pay distribution), IDs & bank, and Notes tabs. Only admins and office admins can open it.

### Technical Changelog
- Migrations `20261029130000_office_admin_role.sql` (enum value) and `20261029130100_hr_core.sql`: `has_role(...,'operator')` and `has_edit_role` now admit office_admin; new `can_hr`, `is_employee_self`; tables employees, employee_sensitive, employee_compensation, employee_recurring_items, employee_pay_splits, employee_notes with RLS; sensitive IDs readable only via the logged `reveal_employee_sensitive` RPC and written via `save_employee_sensitive`; audit_log triggers on HR tables.
- `scripts/hr/import_salary_xlsx.py` turns the yearly salary workbook into idempotent seed SQL (output holds personal data; keep it out of the repo).
- admin-user-management and companion-assistant treat office_admin as staff (needs edge redeploy).

## 2026-10-28 — Homepage drawer and returning customer actions

### Release Notes
- Keep the rounded quick-start handle clear of homepage text. Pull down to open, pull up to close, tap outside or press Escape to dismiss. Approved portal customers see daily ordering, tracking and supply-shopping actions in place of trade-account prompts.

### Technical Changelog
- Reserve the handle row below the header and use Pointer Events with capture on the handle only. Preserve normal scrolling inside the drawer; an upward swipe at the end dismisses it. Reuse the existing portal identity for presentation, without changing access permissions. Update transitive systeminformation from 5.33.11 to 5.33.18 to pass the current high-severity dependency audit.


## 2026-10-28 — Admin mobile workflow, Gatekeeper delivery and extra invoices

### Release Notes
- Admin staff can reopen eligible unsent stock orders to correct and resubmit them, and delete blank internal test orders. The guarded editor loads saved orders before the reusable stock panel, keeping panel integrations independently renderable. Rx capture lists show the detected patient beside the customer account.
- Store checkout now follows the Gatekeeper switch after payment confirmation or on-account submission; manual mode stages new orders. Rollback fixtures verify both modes.
- Orders can include unpriced published items for later lab appraisal. Gatekeeper is the default sender with a shared auto-transmit switch for new submissions. Staff can issue additional BBD invoices into the customer cart; unpaid charges hold website shipment transitions.
- Mobile admin search opens from a button into a wide field and readable, wrapping result list below the header; desktop retains its inline field.
- Admin dashboard links beside the account-drawer username and on the profile. Shared mobile admin headers move secondary controls into the profile menu; the sidebar opens from an edge tab as a temporary drawer. Rx capture supports repeated camera photos and selecting multiple files, with larger touch controls and refresh for captures from other devices. The primary release is merged; its checkout follow-up is in PR #652.

### Technical Changelog
- Add server-only dispatch settings, scoped dispatch token, post-commit wakeups and recovery schedule; preserve test isolation and atomic claims without automatic replay/fallback. Add owner-scoped supplementary invoice/payment RPCs and shipping holds. Repair stale QA route/text assertions and forward launcher context-menu trigger props.
- Reuse the mobile viewport hook and accessible Sheet with focus restoration, outside/Escape dismissal and close on navigation. Add a rear-camera file input alongside the existing multi-file/drop/paste intake; keep each file as its own draft. Poll idle capture lists every 15 seconds, faster while processing. Existing admin-area guards and capture APIs remain. Add intake and drawer tests; update continuity docs.
- Add a guarded stock-order editor route that restores account, item variants and references from staged/failed internal submissions. Blank deletion filters out portal-linked, transmitted, non-empty and invoiced rows; existing administrator RLS remains authoritative. Capture identity now reads the patient fields from the extracted draft. Keep saved draft loading in the guarded edit route and pass the row into the reusable stock panel, preserving standalone panel integrations.
## 2026-10-28 — Business research in Notes and CI repair (local source)

### Release Notes
- Find business details still fills blank fields from Google Places. When that changes nothing or fails, it always adds a written market-intel profile (what they do, services, brands, online presence, recent news, published contact details) with source links under the contact's existing Notes; Save keeps it. In the contacts list, select up to 25 contacts and use Add market intel to notes to save it to each one directly. Needs the crm-enrich-contacts deploy and OPENAI_API_KEY for the web part. Not deployed or run against live providers.

### Technical Changelog
- crm-enrich-contacts research mode also returns the model's written summary (instructions now ask for a labelled business profile); new `contactResearch.ts` shares the research fetch with Research public web and formats the Notes block, appended to the editor draft and reloading the notes editor. CI repair: `npm audit fix` cleared zod, body-parser, undici and fast-uri advisories (lockfile only); regenerated the public content search index; refreshed six stale contract tests (live-data-gateway selects, lens-assistant hidden redirect, Website sidebar order, LabLink embed copy, launcher shortcut label). Full suite passes locally (1774 tests).

## 2026-10-24 — Caribbean customer journey and shipping clarity (local source)

### Release Notes
- Professional visitors can jump to common tasks, compare their current supplier's landed costs with a Classic Visions quote using their own figures, and follow the steps from application through account setup. Trade applications now collect a payment preference, two required supplier references (a third is optional), or a requested starter limit without implying credit is automatically approved. Unverified island transit-time claims were removed; shipping timing and costs are confirmed for the destination and shipment.

### Technical Changelog
- Added a professional-home task finder, customer/account journey, client-side quote worksheet, and credit-application intake notes. The comparison calculates only complete entries in the selected shared currency and does not fetch or save rates or quotes. Credit requests remain subject to office review; the public inquiry path is unchanged. Updated freight and Caribbean ordering guidance to avoid unsupported service estimates. Focused tests and production build pass; not published from this branch.
## 2026-10-24 — FreePBX click-to-call and selective recording (local source)

### Release Notes
- Contact dialog has a Calls tab: a Call button rings the staff member's own extension, then dials the customer through FreePBX, and shows recorded calls with summary, transcript and playback. Only calls staff choose to record are kept. Needs the migration, `PBX_AGENT_TOKEN`, function deploys and the PBX agent install in `docs/pbx-calls-setup.md`; recording consent and retention steps are required before use. Not applied, deployed or installed.

### Technical Changelog
- Add `call_requests`, `call_recordings`, `staff_extensions`, private `call-recordings` bucket and `contact_ids_by_phone` (migration `20261024120000_pbx_calls.sql`); Edge Functions pbx-calls (staff) and pbx-agent (shared-secret LAN agent); the PBX agent script; shared phone-number and file-name helpers with 11 unit tests. `pbx-agent` is exempt from the smoke preflight probe. TypeScript and build pass; Deno type-check and a real PBX run not possible here.

## 2026-10-23 — Frame repairs as staff-only stock-order addons

### Release Notes
- The 25 active Innovations "2 Frame Repairs" items are now add-ons of type Repairs. They are not shown on the website, and staff can add them to stock orders for any account once they have a price. Items without a price stay out of stock orders until one is set in the add-on editor.

### Technical Changelog
- New `addons.stock_orderable` flag (add-on editor "Stock order" switch). `get_stock_order_catalog`, `resolve_stock_order_price` and `_price_stock_order_items` accept a priced stock_orderable add-on for staff and fall back to `addons.price`. `resolve_stock_order_price` now reads `addons.price`/`cost` instead of the non-existent `sell_price`/`base_price`. `isRxOrderableAddon` excludes `repairs`. Migration `20261023120000_frame_repairs_addons.sql` is applied live; seed is idempotent on category + SKU.

## 2026-10-22 — Native PDF viewer and spreadsheet previews (local source)

### Release Notes
- PDFs open in the browser's own viewer on desktop (search, print, thumbnails); phones and tablets keep the built-in page viewer. CSV and Excel (.xlsx) attachments can now be previewed as a grid, with sheet tabs, from admin email and helpdesk tickets.

### Technical Changelog
- PdfViewer uses an unsandboxed iframe on a blob URL when navigator.pdfViewerEnabled and a fine pointer are present, else pdf.js. frame-src gains blob: (http-header-policy.json, vercel.json re-synced). New spreadsheetPreview lib and SpreadsheetPreview/SpreadsheetPreviewDialog components (read-excel-file, lazy-loaded; 200 rows, 40 columns, 1 MB csv / 5 MB xlsx caps) replace the email-only CsvPreview and open helpdesk csv/xlsx attachments. Legacy .xls still downloads.

## 2026-10-20 — Alert bell, stock refresh and portal loading (local source)

### Release Notes
- Simple two-note alert sound with shared cross-tab cooldown, mute and test controls. Stock grids check database quantities every eight hours while open, plus mount/focus/reconnect. Portal lists overlap independent reads and defer account details until selection.

### Technical Changelog
- Shared Web Audio/Locks/storage coordination; one sound per attention batch. Separate active-only variant cache entries. One-minute portal caches and optional detail-hook enabled flags. Focused tests, build and TypeScript pass; existing full-suite/lint failures remain. No deployment or hosted write.


## 2026-10-20 — Hot-lead summary and signup lead capture (local source)

### Release Notes
- Trade-account, price-list and portal-signup requests now create or match a CRM lead and email the owner one lead summary: what they said, fit, history, a suggested next move, a reply-by time (4 business hours, Barbados) and one-tap reply, WhatsApp, CRM and approval links. Portal signups previously produced no owner email, ticket or CRM record. No migration; the contact-inquiry function needs a redeploy.

### Technical Changelog
- contact-inquiry matches CRM contacts list-aware and literally (_shared/crm/contactEmailMatch.ts) instead of ilike().maybeSingle(), never throws on a lookup failure, and sends the new lead-alert template (assembled by _shared/leads/dossier.ts, I/O in gather.ts) with fallback to the plain notification. Auth.tsx sends the signup lead through submitPublicInquiry (auth_onboarding_interest); that type skips the duplicate customer confirmation. Unit tests cover matching, business-hours maths, notes parsing and every dossier section.

## 2026-10-20 — Portal switches and assigned pricelist editor

### Release Notes
- Portal settings use enable/disable switches and an Edit link opens the selected pricelist. Existing customer access is preserved. All-off defaults for new accounts require the separately approved database migration.

### Technical Changelog
- Share switch and assigned-pricelist controls across both settings surfaces in src/pages/admin/WebsitePortalsPage.tsx; retain existing inherited access and explicit override writes. Stage an INSERT-only profile trigger in supabase/migrations/20261020214927_new_portal_features_disabled.sql; do not backfill existing users or change sensitive tag gates.


## 2026-10-20 — Doc Studio shortcuts and square workspace (local source)

### Release Notes
- The dashboard Doc Studio tile has direct links to recently used sections, opening the selected module immediately. Studio outer panels and the shared admin header have square corners at every screen size; existing control styles remain. Not published.

### Technical Changelog
- Define feature-owned allowlisted tab/billType links and per-user browser recency; synchronize Studio navigation through a mount-scoped event listener. Preserve file/invitation handoffs and prevent initial billing-type navigation from autosaving over the open file. Scope outer-radius overrides to semantic Studio container classes and the admin top bar.


## 2026-10-20 — Doc Studio Innovations invoice import (local source)

### Release Notes
- Signed-in localhost development sessions use the shared same-origin data transport across loopback ports; live invoice import was verified without changing production CORS or permissions.
- Invoice and Quotation can fill a separate editable draft from an Innovations invoice number. Customer selection handles invoices absent from synced statements. Source amounts and invoice provenance are preserved without adding VAT again. Not published.

### Technical Changelog
- Add a Vite loopback-only Supabase HTTP proxy with existing bearer/apikey forwarding and verified Node/system-CA TLS. Keep the real project URL/session keys and direct production transport. Cover HTTP request semantics and local-origin restrictions.
- Reuse the account-scoped live invoice gateway through a native-mount loader. Resolve accounts from statement references or selected customer, fail on unavailable prices, label header/line differences, detach imported drafts and preserve original invoice numbers on explicit save. No backend, schema or authorization change.

## 2026-10-19 — Stock entry and selector visibility (local source)

### Release Notes
- Fresh stock-order links open the shared Rx form in Stock / supplies mode. Saved stock quotes/product highlights retain the existing editor. Lens lists escape scrolling panels and fit the viewport; segmented choices have contrasting light/dark states. Browser lens-grid/local-line checks passed without saving/submitting. Not published.

### Technical Changelog
- Route new stock visits through the canonical Rx form with initialOrderType; preserve quote/highlight links. Reuse Radix Popover positioning and portals for shared searchable lens lists; add scoped theme selection styles. All 1,620 tests, TypeScript, lint, build and route smoke pass.

Stock prototype selected design (2026-10-19, local only): retained only the chosen Rx supplies layout, deleted alternate designs/navigation, compacted identification to labelled fields, and adopted actual admin workspace tokens with Rx-sized controls and admin fonts. No publication or real order connection.

Stock prototype annotation refinement (2026-10-19, local only): removed the duplicate supplies card, retained the preferred order form, reused Rx toggles/searchable any-order lens selectors and the store's compact power grid. Optional grid action wording leaves existing store behavior unchanged. No live catalog, cart or order connection.

Stock / supplies prototype (2026-10-19, local only): added a separate seeded design study with an order-sheet baseline and two alternate layouts, merged patient/order reference, optional PO/instructions, shared category supplies browser, lens variant grids, pricelist scenarios and simulated scanner/review. No application route, backend connection or production publication.

Rx sidebar alignment (2026-10-17, local source): the self-contained Rx form no longer pushes the account menu down. Only the Rx sidebar uses normal-flow positioning; other routes retain their existing sticky menu. Not published.

Rx uncut supply/introduction (2026-10-17, local source): frame supply is fixed to Uncut for uncut jobs, including saved/loaded orders; Full glaze retains the normal supply selector. The portal instruction sentence scrolls with the form beneath the fixed title. Not published.

Portal Rx scroll frame (2026-10-17, local source): page title stays fixed; form content scrolls beneath pinned order controls and steps. The desktop quote stays within the frame and scrolls internally if long. Sticky offsets follow wrapping controls and frame resizing. Not published.

Pricelist education (2026-10-17, local source): compact edit pencil, design-trait popovers linked to the public lens guides, and plain-English treatment tooltips. Progressive/photochromic definitions now share source data with those guides. Not published.

Pricelist tablet/currency update (2026-10-17, local source): compact 320px popup, persistent tap interaction, close control and 44px touch targets. EUR/XCD display options reuse existing indicative rates when not configured; configured rates win. Retail display amounts convert with the selected currency, euro symbols render correctly, and CSV remains numeric. Not published.

Pricelist selected-lens correction (2026-10-17, local source): popups now use the editor-selected lens ID and its confirmed primary alias, rather than every alias sharing a price band. Clear / Progressive - Best / 1.50 now shows Plastic 1.50 / Endless Steady / SRCoated alone. Unresolved mappings do not choose substitutes. No pricing rule or database write.

My Orders invoice totals (2026-10-17, local source): lab-order and delivery-invoice detail tables now total their line amounts in BBD. Missing amounts do not produce a misleading partial total. Browser checked; not published.

Pricelist lens handoff (2026-10-17, local source): combined popup shows actual Rx-form lens selections, includes retail-price editing, and opens a new account-priced Rx draft for enabled customers. Multiple matches require a choice; existing inquiry and staff read-only behavior retained. Not published.

Rx/pricelist annotations (2026-10-17, local source): restored customer printing, teal category headers, contextual price/unavailable-option tooltips and an optional unsaved BBD gross-margin estimate for fully priced visible quotes. Not published.

Homepage copy (2026-10-17, local source): clearer trade-account and lens-explorer headings, expanded shared lens-category labels, and updated patient optician/FAQ introductions. Existing layout retained; search prose regenerated. Not published.

Atlas production release (2026-10-08): scoped layout, stable identifiers and authenticated sharing/audit release deployed with the named migration. No page was enabled for sharing; target-specific end-to-end and email-confirmation checks remain unperformed. See docs/agent/HANDOFF.md.

CRM follow-up (2026-10-07, local source): contact Places lookups now use Places API (New) searchText and details endpoints, header credentials and explicit field masks. Business-name similarity is scored separately from location search context; ambiguity thresholds stay intact. Manual research combines Google Places listing details with OpenAI cited web sources when configured, records one attempt per provider, and shows unavailable/failed providers alongside successful results. Google errors count as failed enrichment rather than Nothing new found, including responses from older deployments. Scheduled enrichment remains Google-only. Deployment, Places API (New) enablement/key restrictions and billable live lookup verification remain pending; no Google configuration or credential changes were made.

## 2026-10-19 — Integrated stock / supplies form (local source)

### Plan
- Bring the approved prototype into the existing admin Stock / supplies section and order published service items within the same form.

### Release Notes
- The admin new-order form now embeds compact patient/reference, PO and instructions fields, a shared supplies/services category browser, account-priced lens selectors and variant grid, editable lines and a review-before-submit flow. Service request is removed from the order-type menu. Local source only; no production publication or real order submitted during verification.

### Technical Changelog
- `src/features/rx-order/form/StockServicePanel.tsx` uses the existing catalog/save/release hooks; new StockItemBrowser, StockLensBrowser and pure stock quantity conversion support the UI. Account changes remount the panel; stock mode cancels Rx autosave. Pair quantities map to server lens units and chiral pairs use both eye OPCs. `src/hooks/useStockOrderBuilder.ts` retains variant availability fields and identifies ambiguous chiral scans. Lens identities/reference labels are read from existing safe RPCs/tables without schema, credential or authorization changes.

## 2026-10-19 — Staff Rx submit and staff pricing access (local source)

### Plan
- Let staff submit orders from the admin Rx form (`/admin/orders/rx/new`) without the order landing in their own cart, and make sure every admin/operator profile qualifies for portal pricing.

### Release Notes
- On the admin Rx form the button now reads "Send for submission". It sends the saved order to Rx Orders > Ready to release, where staff release it to the lab. It no longer adds the order to the staff member's cart.
- Admin and operator profiles are approved for portal pricing against the Retail account, so store and pricelist prices show for staff. This was a data change on the live database only.

### Technical Changelog
- `RxOrderEditPage` passes `submitToQueue` to `RxForm`, calling new `submit_rx_order_to_queue(p_quote_id)` (staff-only, same hand-off as `submit_reviewed_rx_capture` without a capture job). Migration `20261019120000_submit_rx_order_to_queue.sql` was applied live through the Lovable MCP; `anon` execute is revoked.
- Live data: manual portal approval and Retail (776) link set on cvre, gregory.morris, lisa.k, randall and kennyhu; Lisa Jordan unarchived with her Retail membership activated. Kenny Hunte stays pending until he verifies his email.

## 2026-10-15 — Email Previews resend (local source)

### Release Notes
- The Email delivery status log on Email Previews has a Resend button on each message. The dialog pre-fills the original address so it can be corrected, and when it is changed it offers to replace the old address on matching CRM contacts. Not yet deployed.

### Technical Changelog
- `sendManagedEmail` stores each rendered message in new service-role-only `email_resend_payloads` (skipped for attachments); `docstudio-api` adds `email/resend-info` and `email/resend`, and `email/health` rows carry `can_resend`. Contacts are updated only after the corrected address accepts the mail. Migration `20261015120000_email_resend_payloads.sql` and the function are not applied/deployed.

## 2026-10-08 — Atlas layout and authenticated sharing (local source)

### Release Notes
- Atlas saves page width, remembers sidebar width per signed-in user in the browser, keeps generated page/shared-link identifiers stable across title changes, and prepares an explicitly enabled read-only page link for any signed-in website account. Administrators can revoke sharing and inspect account/page/version/time access. The approved Atlas migration and frontend are deployed. Sharing stays disabled until explicitly enabled per page. Target-specific end-to-end sharing/signup verification remains pending.

### Technical Changelog
- Synchronized browser preference snapshots and account-scoped sidebar keys; nullable full_width persists through the single page-editor/source path and projects to the shared reader after migration. New UUID page slugs preserve existing stored URLs; null-slug rows retain ID routing and current legacy-title aliases. Sharing RPC checks enabled/live/authenticated state, withholds drafts/secrets/locks, and transactionally appends an administrator-only audit. Registration confirmation retains a safe same-origin destination. Named migration applied; hosted schema/grants verified, with isolated PostgreSQL and focused frontend regression checks.
## 2026-10-07 — Lead Finder CRM matching and follow-up (local source)

### Release Notes
- Lead Finder recognises existing CRM contacts and customers, leaves current customers out of results (with a count and a Show current customers toggle), lets you link or correct matches, records Connection strength separately from the AI score, and can create a follow-up task. Migration, function deployment and frontend publication are pending approval.

### Technical Changelog
- New pure matcher `lead-intelligence/crmMatching.ts` runs before the result limit; new tables `lead_discovery_identities/links/reviews` and RPCs `lead_finder_confirm_link/mark_customer/clear_link/save_lead` replace the name-based upsert with one advisory-locked, idempotent transaction.

## 2026-10-07 — CRM research provider (local source)

### Release Notes
- Manual contact research now uses OpenAI web search and presents cited AI suggestions for review. Scheduled Google Places enrichment remains separate. Production release and live lookup verification are pending.

### Technical Changelog
- Replaced Firecrawl with Responses `web_search`, server-only `OPENAI_API_KEY` and optional `CRM_RESEARCH_OPENAI_MODEL`. Required search evidence, bounded requests and citation-only links preserve the draft review flow.


## 2026-10-07 — Doc Studio recipients, signatures and labels (local source)

### Release Notes
- Search recipients and dismiss the list with outside click, focus loss or Escape while retaining To. Signatures have editable HTML tiles, image copy/download and direct email insertion. Labels have square corners and shipping/customer modes with editable headings.

### Technical Changelog
- Added cleaned-up picker listeners, dual clipboard formats, a 224px PNG logo, dependency-free 3x image export, and legacy-safe label payload fields. Public logo deployment and actual email-client validation remain pending. See docs/doc-studio-signature-compatibility.md.

## 2026-10-07 — CRM contact editor (local source)

### Release Notes
- Company search accepts typing and Enter; contact email lists are validated; Save stays open and Save & Close closes after successful persistence. Public-web research presents sources and candidate emails for review.

### Technical Changelog
- Added editable combobox and shared email parser; guarded the complete save pipeline and retained persisted account links. Manual research uses existing enrichment auth and server-only Firecrawl configuration. Innovations salesperson producer mapping/writeback and recipient-consumer audit remain pending; no production release verified.

## 2026-10-07 — Admin attention dropdown

### Release Notes
- Admin attention count moves beside the bell and opens a right-aligned vertical dropdown. Close with X, Escape or outside click; unresolved items remain available.

### Technical Changelog
- Shared AdminTopBar mounts one Radix attention popover for Admin and Atlas; all items scroll vertically and existing Snooze behavior remains.

## 2026-10-05 — Iris wiki formatting

### Release Notes
- Iris replies, proposal previews and accepted editor content preserve headings, emphasis, lists, checklists, tables and code. Selection replacements retain rich text. Local source change only; production publication requires approval.

### Technical Changelog
- `src/features/atlas/iris/irisBlocks.ts` converts Markdown with unified, remark-parse and remark-gfm; the reply uses WikiArticleRenderer and selection acceptance inserts canonical Tiptap nodes and marks.

> Indexed summary entry point. Detailed source entries live in `docs/changelog/` and are aggregated here for backward compatibility.

## 2026-10-05 — Atlas: one workspace for the wiki, procedures and website content

### Release Notes
- **Atlas** is a new full-screen workspace at `/atlas` that replaces Knowledge → Wiki, Knowledge → SOPs and Website → Pages / Content. It has three spaces: **Wiki**, **SOPs** (the published wiki pages, read-only until you choose Edit) and **Website** (knowledge-base articles, FAQs and legal pages). Old links keep working and open the same page in Atlas.
- **Website** is a database: switch between **Table**, **Board** and **Gallery**, use the All articles / Knowledge Base / FAQ / Legal / Blog tabs, filter by status, sort and search titles. Tick rows to **Publish**, **Move to draft** or **Archive** them in bulk; a page that fails the publish checks is named and left alone. Drag a card to **Published** on the Board (it stays put if the checks fail). Click a row to open a side peek with the same editor as a full page. Legal pages stay locked to their fixed slots and keep appearing on the site.
- Sections in the wiki sidebar can now be **renamed** and **deleted** (a deleted section's pages stay, at the top level).
- Atlas can be **installed** from Chrome or Edge as its own window, and appears in the app launcher with *New page* and *Website content* shortcuts. Admin search finds pages by title **and** by text inside them, and opens the result in Atlas.
- **Iris** has a panel (Ctrl+J, the sidebar, the selection toolbar, the block menu, `/`): summarize a page, turn steps into a checklist, find related pages, draft an FAQ entry, improve or shorten a selection, or ask a question. Iris only proposes: nothing reaches the page until you press **Accept**. Offline, Iris pauses and the page stays editable.
- **Export** a space (Ctrl+K → Export) as a zip of Markdown and JSON files laid out by section and parent. **Import dry run** (Ctrl+K) reads a ClickUp export and reports what an import would create and lose; it imports nothing.
- New pages open ready to type in, and renaming a new page no longer drops you back to the wiki home.

### Technical Changelog
- Added `src/features/atlas/` (moved from `src/components/workspace`, `AdminWikiPage` and `useWikiWorkspacePrefs`): `config.ts` (the one place for product name, base path, install colours and launcher shortcuts), `spaces.ts` (space registry: scope, views, saved views, schema-driven properties, per-space capability rules, Iris draft targets), `capabilities.ts` (pure rule evaluation), `host.ts` (host-supplied option sets, embeds, workspace name and Iris provider), `templates.ts` (slash-menu templates, replacing the business-named group), `pageTree.ts`, `exportSpace.ts`, `AtlasApp.tsx` (standalone shell, manifest link, service-worker registration, access gate), `AtlasWorkspace.tsx`, `database/*` (Table/Board/Gallery, peek, bulk publish), `iris/*`, `import/*`.
- Storage sits behind `AtlasSource` (`source/types.ts`); `helpArticlesSource.ts` is the only module that touches `help_articles`. `usePageEditor` is the single editing session (autosave, publish, discard) used by the full page and the peek. Publish is gated by `validateForSave` (`validateCanonicalDocument` + `validateWikiBuildVersionForPublish`), shared by the editor, bulk publish and the board.
- Routes: `/atlas`, `/atlas/:space`, `/atlas/:space/:articleSlug` (standalone-shell layout, `AdminProtectedRoute`). `/admin/knowledge/wiki|sops[/:slug]` and `/admin/website/content` redirect through `AtlasLegacyRedirect` preserving slug and query (`articleId` resolves to a slug). Deleted `ContentManagerPage`, `AdminSopsPage`, `WikiContentPanel`, `useContentArticles`/`useSopArticles` hooks, `buildSopTree`, `buildAdminHelpCenterTree` and `toAdminWikiArticlePath`. `apps.ts` `knowledge` app became `atlas`; launcher, dashboard, top bar, help panel, edit links, global search, `PATH_FEATURE_MAP`, context options and the smoke script were updated.
- Migration `20261005130000_help_articles_space.sql` adds nullable `help_articles.space` (backfilled `wiki` / `website`, indexed) and was applied to the hosted project through the Lovable MCP; reads fall back to `content_type` when it is missing. The backfill's UPDATE fired the `updated_at` trigger, so all 51 rows show the migration time.
- PWA: `public/atlas.webmanifest` (built from `config.ts` by `npm run atlas:assets`, guarded by a unit test), generated icons, and `public/atlas-sw.js` (app shell only, cache-first for `/assets/`, network-first navigations). CSP already allowed `manifest-src`/`worker-src` `'self'`.
- Iris: `src/config/atlasIris.ts` asks the existing companion assistant (`generateAssistantAnswer`, same engine, same `companion-assistant` function and identity); spend is recorded by that function's `recordAiSpend`. `companion-assistant` now trusts Atlas page evidence only for an authenticated staff user (`taskContext.kind = "atlas"`); other callers are grounded on the public knowledge base as before. **Source only: the function needs deploying.**
- Regenerated `platformFacts.generated.ts` for the renamed app. Added tests under `src/tests/unit/atlas/` and `atlasRouteAccessibility.integration.test.ts`, including a guard that `src/features/atlas` has no business vocabulary and imports no database client outside `source/`.

## 2026-10-05 — Admin workspace theme, wiki workspace and block editor

### Release Notes
- Every admin screen now shares one workspace look: off-white paper and navy in dark mode, teal accents, Plus Jakarta Sans for text and JetBrains Mono for labels, codes and SKUs. The old brown and gold admin palette is gone. Scrollbars stay hidden until you scroll.
- **Knowledge → Wiki** is now a three-pane workspace: a resizable page tree (drag to reorder or nest), favorites, trash, a Ctrl+K search over titles, page text and website content, and a right panel for page history.
- Pages are edited as blocks. Type `/` for headings, lists, to-dos, toggles, quotes, callouts, code, tables, images and page links; type `@` to mention a page, person or date; select text for bold, italic, underline, strikethrough, code, link and colour. Drag the grip beside any block to move it.
- Pages save themselves 800 ms after you stop typing. On a published page your edits go to an unpublished draft: visitors keep seeing the published version until you choose **Update**, and **Discard changes** drops the draft. Page settings (summary, link target, section, parent, order, contexts) apply straight away; the slug is locked while a page is published. Lists can be nested with Tab and Shift+Tab. Version history and unpublished drafts are now live on the hosted project.

### Technical Changelog
- Added `src/styles/workspace.css` (`--ws-*` tokens) and re-pointed every `--admin-*` variable and the shadcn overrides to them. `body.ws-admin` carries the tokens to portaled popovers and dialogs; `useScrollingClass` toggles `.is-scrolling` for the auto-hiding scrollbar.
- Added `src/components/workspace/*` (shell, page tree, palette, right panel, `BlockEditor` and its editor/ folder) on Tiptap. New dependencies: `@tiptap/extension-table` and `@tiptap/suggestion`, pinned to the installed 3.31.3.
- Extended the canonical document (`BlogBlockNode` / `BlogInlineNode`) with callout, toggle, todo, code, divider, table and pageLink blocks and code, strike, underline, colour and mention inlines. `tiptapDocToCanonical` / `canonicalToTiptapDoc` in `wikiCanonical.ts` are the only bridge; unknown blocks round-trip through an `unknownBlock` node and render a visible fallback. `validateCanonicalDocument` now rejects unknown block types.
- Page moves, renames and status changes use `patchArticle` / `moveArticles` (no version row). Autosave (`buildAutosaveUpdate`) writes settings to the live row, the body to the live row for unpublished pages, and the body to `draft_title` / `draft_body_json` / `draft_saved_at` for published pages. Migration `20261005120000_help_articles_draft_copy.sql` adds those nullable columns; until it is applied the admin detects their absence, keeps published-page body edits local and warns before leaving. Lists store a `depths` array (todo items a `depth`) and are nested by `src/lib/listDepth.ts`. `20261005121000_help_article_versions_table.sql` creates `help_article_versions` (RLS, indexes) without the slug and baseline rewrites of `20260308193000`, which would change 39 existing URLs. Both new migrations were applied to the hosted project on 2026-10-05. Document comparisons use `src/lib/stableJson.ts`, since jsonb reorders keys. Publish still runs `validateCanonicalDocument` and `validateWikiBuildVersionForPublish`, now against the block text as Markdown.

## 2026-09-17 — Customer-device walk-in payments

### Release Notes
- **Settings → Walk-in Payments** now offers three ways to take a payment: **Take card now** (unchanged, uses the shop device), **Publish link** (the customer scans the counter QR code and types a short code the cashier reads out) and **Request by email** (the customer gets a one-time pay link, valid 72 hours, and can pay from anywhere).
- The staff screen updates by itself the moment the customer's payment goes through, so the cashier knows when to hand over the glasses.
- A walk-in can also pay with no staff involvement by scanning the counter QR code and entering their own amount, between BBD $20 and BBD $500. These appear in a **needs matching** list on the same page so they can be attached to an order.
- Walk-in payment amounts are now recorded in Barbados dollars, which is what the bank has always charged; receipts previously showed the raw code `840`.
- The self-service option is available only once Cloudflare Turnstile keys are configured. Until then it is hidden and refuses to start payments; the assisted and email options do not depend on it.

### Technical Changelog
- Added the `walkin-pay` Edge Function (`verify_jwt = false`, authenticated by hashed one-time token in code) as the only anonymous path to a walk-in payment, plus public `/pay` and `/pay/result` routes, `src/lib/payments/walkInPay.ts`, a fail-closed Turnstile widget, and the staff publish panel, live-payment hook and unmatched-payment queue.
- Migration `20260917101500_customer_device_walk_in_payments.sql` adds `origin`, hashed link/claim-code columns, expiry, single-use and matching state to `walk_in_payments`; adds `walk_in_payment_settings` and a durable `public_payment_attempts` rate-limit table; adds the publish, resolve, self-serve, match and attempt-recording RPCs; corrects the `currency` CHECK from `'840'` to `'052'` with a backfill; and publishes the table for realtime.
- Link tokens and claim codes are stored only as SHA-256 hashes and returned in plaintext once. `anon` has no access to `walk_in_payments` or the public RPCs; wrong, expired, spent and non-existent links all return one identical message. `scotia-payment` stays JWT-verified and staff-gated, so order, statement and staff walk-in signing are unchanged, and `scotia-return` now routes customer-originated walk-ins to `/pay/result`. No PAN, CVV, expiry or card token is accepted anywhere.

## 2026-09-11 — Safe pricelist saves and resilient operational workflows

### Release Notes
- Renaming or re-saving a pricelist no longer rewrites line prices. Percentage changes preserve manually entered prices by default, while **Replace all line prices** is an explicit destructive choice.
- Gatekeeper status polling now has production-only controls, bounded outage backoff, and a pre-send Rx fallback to Innovations. Shipment supplier selection preserves fields already entered, and Helpdesk attachment failures no longer obscure successful ticket creation.

### Technical Changelog
- Added override provenance and safe materialization, Gatekeeper outage/fallback state and service-only RPCs, production-environment route guards, source-aware manual override writes, and focused unit/integration/SQL regressions.
- Status pulls retain existing order state during 503 outages and emit one degraded-state notification. Only prescription submissions that fail before a Gatekeeper order POST can be requeued; stock and post-start failures remain unchanged.

## 2026-09-04 — Walk-in payment customer email and receipt printing

### Release Notes
- Walk-in card payments at **Settings → Walk-in Payments** now support an optional customer email field.
- Upon payment completion, a receipt is automatically emailed to the customer.
- Staff members are immediately prompted with a confirmation modal asking if they would like to print a physical receipt, and can re-print or resend the receipt email at any time.

### Technical Changelog
- Added `customer_email` column to `public.walk_in_payments` table and updated `create_walk_in_payment` to store and validate customer email.
- `sendWalkInPaymentReceipt` delivers transactional receipts to the customer email with fallback and copy to staff, and supports forced resending.
- Added `send-walkin-receipt` authenticated staff action in `scotia-payment`.

## 2026-09-04 — Scotia payment confirmations and saved statement cards

### Release Notes
- Administrators now have **Settings → Payment Activity**, a compact Scotia card-payment confirmation list showing only when a payment happened, its reference, type, amount, and result.
- Statement amounts remain on one line, and customers can opt in to securely save a card before they continue to Scotiabank.

### Technical Changelog
- `scotia_payment_activity` is a security-invoker projection over staff-RLS gateway events; gateway request/response bags are cleared and no gateway payload, card details, expiry, token, or failure diagnostics enter the browser.
- Statement settlement now saves a provider-issued token only after a signed approved callback and records only its saved-method relationship on the payment intent.

## 2026-08-27 — Continuous CRM contact enrichment

### Release Notes
- Contacts are now kept up to date from public business listings on their own. A nightly sweep and a 15-minute new-contact worker look each business up on Google Places and fill in blank website, phone, address, city, state, postal code and rating details.
- Nothing already entered is overwritten. When a listing disagrees with a stored value it becomes an approval card in the Copilot showing the current value, the proposed value, the source link, the retrieval date and a confidence score.
- Ask the Copilot to enrich a contact, list what is waiting for review, or queue those findings for approval. **Leads → Bulk Actions → Enrich All** runs a batch, and a contact's own editor has **Enrich from public web**.

### Technical Changelog
- New `crm-enrich-contacts` edge function with scheduler-secret or administrator auth, a 40-contact batch, a 150/day attempt cap, a 30-day per-contact floor and a `?dryRun=1` mode. Policy lives in `_shared/enrichment/contactEnrichment.ts` and is shared with the Copilot's `enrich_contact` tool.
- `contact_enrichment_attempts` and `contact_enrichment_findings` record field-level before/after with source URL, retrieval date and confidence. `apply_contact_enrichment` is the only write path.
- `preserve_populated_crm_fields_on_innovations_sync` gained a transaction-local opt-in so an approved correction is no longer silently reverted; the Innovations receiver's protection is unchanged.
- `copilot_actions.action_type` widened with `apply_contact_enrichment`, reusing the existing approve/reject, audit and retry path.

## 2026-08-27 — Copilot microphone choice and platform self-knowledge

### Release Notes
- The floating Portal Copilot now has the same microphone picker as the full console, including hold-to-record and a live input-level bar, and remembers the chosen microphone across page loads and both surfaces.
- The Copilot now knows the platform it runs in: every module and page, the data it can read and write in each, and where the app is hosted, where its data comes from and which services back it. It answers capability questions by offering to do the work rather than describing manual steps.
- The Copilot is also told which admin page is open, so ambiguous questions resolve against what the admin is actually looking at.

### Technical Changelog
- Extracted the voice device menu into `VoiceSettingsMenu`, shared by `AdminCopilotAssistant` and `PortalCopilotPage`. `usePushToTalk` persists only `deviceId` and falls back to the system default when a remembered microphone disappears.
- Replaced the hand-maintained `systemContext.ts` with `platformFacts.generated.ts`, produced by `scripts/generate_copilot_platform_facts.mjs` from `apps.ts`, `adminResources.ts` and a small hand-maintained facts file. Detail beyond the always-on index is served on demand by the new `get_platform_facts` tool.
- `submit-command` accepts a `pageContext` slug and resolves it through the generated route table before adding it to the system prompt; the raw client string is never interpolated.

## 2026-08-22 — Customer portal experience pass

### Release Notes
- Sitewide release validation is restored across the storefront, Portal Copilot, Rx ordering, and the public store-variant security boundary.
- Portal customers can preview saved drafts, open lab-order details, collapse account navigation, and use a roomier support assistant with in-place chat history and dictation.
- Barbados lab prices are identified as BBD, web-cart prices remain identified as USD, and users without price access no longer see pricing-availability language in Rx ordering.
- Saved payment methods now live inside My Profile as checkout-created records that customers can edit or remove; internal CRM approval markers are no longer exposed.
- Saved addresses now live inside My Profile, and inline profile edits can be applied with Enter.
- Portal Copilot can create Helpdesk tickets through its shared admin tool and records voice until the user explicitly stops it for punctuated transcription.

### Technical Changelog
- Restored the sitewide CI gate by aligning refactored Portal Copilot and Rx-order contracts with their tests, providing the storefront test with its required query runtime, and correcting the public store-variant view to execute with caller permissions in both fresh and already-migrated databases.
- Fixed profile metadata synchronization, bundled the PDF renderer statically with retries, enabled same-origin microphone permission, and added permission-aware Rx account configuration.
- Added assistant drag, recurring snoozable nudges, a six-line composer, full-height request forms, and inline saved-conversation loading.
- Refined the assistant request form to give its details field all remaining panel height, and retained the former payment-method URL as a redirect to My Profile.
- Stabilized the multiline assistant composer as a rounded rectangle with bottom-aligned voice/send actions, and retained the former address-book URL as a redirect to My Profile.
- Aligned Copilot Helpdesk writes with the live schema contract by generating ticket IDs/numbers, translating priority labels to 0-5, and replacing browser speech-recognition lifecycle coupling with MediaRecorder plus the governed transcription function; silent prompt echoes are now rejected instead of inserted as dictated text.

## 2026-08-18 — Statement document automation

### Release Notes
- Newly discovered non-void Innovations statements now enter a durable PDF, OneDrive, and authenticated portal-download workflow.

### Technical Changelog
- Added idempotent statement document jobs, activation baselining, Microsoft Graph upload orchestration, and post-upload canonical email gating.

## 2026-08-15 — Canonical stock quotations

### Release Notes
- The Stock Order Builder now saves a linked STOCK quotation using the same protected non-zero price resolution as the account catalogue, and opens the populated quotation in DocStudio.

### Technical Changelog
- Added an account/Retail/catalog/manual pricing resolver, atomic stock-draft-to-quote command, linked DocStudio billing document, and editing-staff-only profit context.

## 2026-08-14 — Portal Copilot qualified CRM suggestions

### Release Notes
- Administrators can scan current CRM and order-health signals for a focused queue of lapsed-buyer, overdue-follow-up, incomplete-contact and opportunity-review suggestions, then approve only the tasks they want created.

### Technical Changelog
- Added a deterministic CRM recommendation planner, real contact/order-health/opportunity/activity adapters, evidence-versus-inference UI, and an approval-only bridge to existing CRM activities.
- Documented the verified pricing-advisor and public-web enrichment seams without enabling guessed or automatic writes.

## 2026-08-14 — Portal Copilot multi-chat workspace

### Release Notes
- Administrators can start a new Copilot chat, keep multiple conversations, and switch between them without losing prior messages or workflow results.

### Technical Changelog
- Added user-owned conversation/message storage, linked rollout runs to conversations, backfilled existing runs, and replaced the run-only sidebar with persistent chat history.

## 2026-08-13 — Admin Portal Copilot MVP

### Release Notes
- Administrators can prepare an ERP-customer portal rollout from one typed or confirmed voice command, review every proposed action, and explicitly approve or reject invitations.
- The workflow keeps a durable audit trail and treats ambiguous contacts, missing email addresses, and partial email failures as visible follow-up work instead of silently guessing.

### Technical Changelog
- Added Claude-only Copilot settings, run/action/audit storage, a strict admin Edge Function, deterministic rollout planning, existing portal-provisioning and Doc Studio email reuse, and MCP tools for prepare/list/decide operations.
- Added the registry-backed `/admin/copilot` surface, push-to-talk controls, approval editing, and Windows-safe admin smoke-process launching.
- Corrected Edge push-to-talk startup so Web Speech begins inside the initiating press instead of falsely reporting denied permission after microphone approval.

## 2026-08-12 — Unified Order Dispatch and MCP Artifact Stability

### Release Notes
- Rx and stock orders now share one Hashref v2.5 writer and can be released through either Innovations or Gatekeeper without duplicate claims.
- MCP Edge Function generation is now explicit at deployment time; normal Vite builds and Vitest runs no longer overwrite the portable function artifact.

### Technical Changelog
- Added the shared canonical-order writer, stock dispatch migration, Gatekeeper stock routing, and coverage for the generated Hashref contract.
- Corrected the Gatekeeper contract lookup to `/api/v2/orders/contract_available`.
- Added `npm run mcp:generate` and deploy/CI wiring that generates a portable bundle for the selected Supabase project.

## 2026-08-11 — Stock Order Form Discovery and Drafts

### Release Notes
- Staff can open the Stock Order Form from the header launcher or global search.
- Stock order drafts are restricted to lab accounts and are visible from the quotations/drafts surface for reopening.

### Technical Changelog
- Added registry-backed route search coverage, a lab-scoped stock-account view, persisted staged-order draft reopening, and route/accessibility regression coverage.

## 2026-08-06 — Header Launcher Shortcuts

### Release Notes
- Staff can open Activities and the Rx Order Form directly from the header app launcher.

### Technical Changelog
- Added permission-aware launcher shortcuts backed by the canonical admin routes, plus route-registry and regression-test coverage.

## 2026-08-06 — Quote Requests Routed Through Helpdesk

### Release Notes
- Customer quote requests now create a linked Helpdesk ticket, preserve the sent request as read-only history, and direct every follow-up reply into that ticket conversation.

### Technical Changelog
- Added an atomic authenticated quote-request RPC, canonical quote-to-ticket relationship, STOCK-request immutability for customers, ticket status/link rendering, and focused portal regression coverage.

## 2026-08-04 — Multi-account Portal Access

### Release Notes
- One customer login can now be granted access to multiple company accounts and switch the active account inside My Account.

### Technical Changelog
- Added membership-scoped account authorization and feature overrides, server validation in the live-data gateway, non-destructive admin linking, account-scoped request caches, and migration coverage for existing single-account profiles.

## 2026-08-04 — Portal Lab Pricelist Tag Resolution

### Release Notes
- Selecting **Is Lab** on the portal customer's CRM person or resolved company now unlocks Stock Lenses and Lab Supplies when the customer returns to the pricelist page.

### Technical Changelog
- Extended lab authorization to CRM companies resolved through `contacts.linked_customer_id`, removed the five-minute denied-access cache, and made failed tag-link replacement visible to the editor.

## 2026-07-30 — Live Helpdesk Conversations

### Release Notes
- Helpdesk replies can now appear in the customer portal and operator inbox without a browser refresh.
- An assistant request for human help opens the exact live Helpdesk conversation once the customer confirms it.

### Technical Changelog
- Added an authenticated, idempotent message RPC and private Supabase Realtime topics, with database authorization for the relevant customer or staff member only.
- Added targeted client-cache refreshes for one ticket and the office inbox, avoiding polling and broad data reloads.
- Corrected a database-function result-column collision that blocked reply sending, and prevented a handled send error from becoming an unhandled browser promise.
- Standardized two-way conversation alignment (sender right, received reply left) and added one server-side Helpdesk acknowledgement per customer conversation, with business-hours and urgent-call wording.

## 2026-07-24 — Sales App Consolidation

### Release Notes
- Closed the standalone Sales app. Proposals now live in CRM; quotations and website orders now live in Website.
- Admin → Settings → Integrations now includes secure DHL Express MyDHL configuration for on-demand shipment tracking and landed-cost estimates.

### Technical Changelog
- Replaced Sales routes with canonical `/admin/crm/proposals`, `/admin/website/quotations`, and `/admin/website/orders` routes, updated navigation and permissions, and added regression coverage that prevents the Sales app or routes from returning.
- DHL Basic Auth credentials are encrypted at rest and resolved only by an admin-protected Edge Function; DHL tracking and landed-cost results are not stored.

## 2026-07-22 — Staff Public Networking Cards

### Release Notes
- Staff can create an opt-in public networking card with email, WhatsApp, skills, and a one-tap downloadable contact card.
- A staff member's profile home screen now has **Share my card**, opening a large event-ready QR code.
- Admin → Settings → Users has QR-preview and ID-card actions for every admin, operator, or viewer.

### Technical Changelog
- Added the RLS-protected `staff_public_cards` read model, public `/connect/:slug` route, vCard generation, and QR rendering.
- Kept public-card data separate from private portal/CRM profile fields; unpublished cards remain non-public.

## 2026-07-19 — Contacts Access Deployment Assistant

### Release Notes
- Contacts now provides one guided entry point for customer portal access and internal staff access, with safe sandbox training available before a live deployment.
- The assistant finds contacts, customer accounts, and existing logins, then asks for only the account, login, and role decisions that require human confirmation.

### Technical Changelog
- Added a protected explicit existing-login/customer-link action, verified-email context, and a contacts-first workflow for invite, temporary-password, and role-assignment deployment.
- Published contextual Wiki guidance and an operations follow-up template for missing data, conflicting links, and failed deployments.

## 2026-07-18 — Integration Status Recovery and Dependency Refresh

### Release Notes
- Administrators can recheck the payment gateway and clear a stale error only after a successful zero-impact credential test.
- Innovations sync status can be refreshed on demand; duplicate account-number links disappear from the warning once the underlying records are resolved.

### Technical Changelog
- Refreshed the npm dependency set and lockfile; TypeScript remains on 6.x because the current `typescript-eslint` peer range does not support 7.x.
- Added a privileged payment-gateway test-result RPC that records the test time and status without exposing gateway credentials.

## 2026-07-16 — Portal Statements and Live Order Status

### Release Notes
- Approved customers can now open Statements without needing a staff role.
- Local portal testing on port 8081 can reach the live-data gateway, restoring live order and delivery status requests.

### Technical Changelog
- The account sidebar now uses the shared `statements` feature decision, and regression tests cover both enabled and disabled access.
- The shared Edge Function CORS policy explicitly permits the local Vite origin used by the portal test server.

## 2026-07-14 — Website Portal Contact Editing

### Release Notes
- `/admin/website` now opens Website Portals first.
- Selecting a portal account opens the existing Contacts editor in place, rather than navigating away to Contacts.

### Technical Changelog
- Website Portals now uses the signup-synchronized `profiles.email` value and reuses the Contacts edit dialog for linked customer contacts.
- Recorded the Customer Contact as the canonical editable surface for CRM, Innovations linkage, and optional portal access.
- Customer rows now open the shared dialog on Portal Settings; their right-click menu provides Edit contact, Edit portal, Emulate, and Create login actions.

## 2026-07-13 — Specialty Lenses

### Release Notes
- Added the new Specialty Lenses page with accessible expandable details for Endless Pilot Progressive and OmniLux NAL.
- Specialty Lenses is now available from the Lifestyle Lenses menu; the House Brands heading and full-screen mobile navigation have also been refined.

### Technical Changelog
- Added the canonical `/lenses/specialty` route, typed specialty-lens content, reusable action URLs that retain the selected lens identifier, and accordion interaction coverage.

## 2026-07-13 — Innovations EFT Bank Portal Directory

### Release Notes
- Bank Payment Portals now receives the exact EFT-institution directory from Innovations and identifies source-managed rows.
- Verified retail online-banking destinations are seeded; ambiguous, placeholder, and non-retail entries remain intentionally unmapped instead of redirecting a customer to the wrong institution.

### Technical Changelog
- Added immutable `innovations_eft_institution_id` matching, a cloud receiver entity, and a read-only OptiLens Local `dbo.EFTInstitutions` sync entity that preserves the exact source bank name.
- Made portal URLs nullable only for entries without a verified customer sign-in page; the customer payment dialog now safely falls back to support when no URL exists.

## 2026-07-13 — Admin Email Preview Center

### Release Notes
- Administrators can now review the authentication and application emails wired into Classic Visions from Settings → Email Previews.
- The split workspace identifies each email's trigger and recipient, and previews personalized sample copy without sending an email.

### Technical Changelog
- Added canonical admin route `/admin/settings/email-previews`, sidebar navigation, and route-accessibility coverage.
- The preview catalog covers six authentication templates and eight registered transactional templates while retaining the existing source-managed, authenticated email send pipeline.

## 2026-07-13 — Storefront Cost-Access Regression Guard

### Release Notes
- Anonymous storefront visitors can see published sell prices without receiving product-cost values.
- Direct reads of cost-bearing product tables remain blocked for anonymous and ordinary authenticated users.

### Technical Changelog
- Added safe-RPC storefront reads, a rendered anonymous storefront regression test, and a database-policy audit RPC for `addons`, `lenses`, and `supplies`.
- Added `npm run security:product-cost-rls-audit` to the required PR checks so future migrations cannot re-grant direct product-table SELECT access or add unsafe SELECT policies.

## 2026-07-11 — Portal Statements and Order Status

### Release Notes
- Customer statements now use posted Innovations statements with full aging, balance, and transaction detail instead of a synthetic current-period record.
- My Orders now includes live Innovations WIP and same-day valid shipment status from the MSSQL-SVR gateway while retaining delivery tracking and website order history.
- Sign in now uses a more spacious, modern form with password visibility and inline reset-password access.
- My Account now shows the linked ERP account number and includes a Sign out action beside Save Changes.
- Customer account-number linking now blocks duplicate Innovations account numbers and exposes a duplicate audit view.
- My Orders now keeps every open shipment visible regardless of age, retains closed deliveries for 30 days, and lets customers expand a shipment to review its included work and tracking link.

### Technical Changelog
- Extended the live gateway, statement sync, and portal views with the posted-statement and order-status fields required by the customer portal.
- Added portal order-status search, section-count anchors, compact website-order cards, and a wider responsive account layout; the gateway now returns only Rx number, patient, received date, and status for the current account's active WIP and valid same-day shipments.
- Added an authenticated, source-managed ERP account-number lookup for My Account; customers can view the resolved value but cannot edit the integration link from their profile.

## 2026-06-24 — Product Cost RLS + Analytics Insert Hardening

### Plan
- Close reported cost-data exposure on `addons`, `lenses`, and `supplies` without changing public catalog routes or staff editing flows.
- Keep website analytics ingestion available while rejecting malformed public write payloads.
- Refresh npm dependencies within the existing npm lockfile workflow and preserve the current site behavior.

### Release Notes
- Direct reads on cost-bearing product tables are now limited to admin/operator edit roles; public and customer-facing product reads continue through cost-free views.
- Website analytics session, pageview, and web-vitals inserts now validate IDs, paths, metric names, ratings, and bounded numeric fields instead of accepting unrestricted rows.
- Dependency audit now reports zero vulnerabilities after npm lockfile refresh.

### Technical Changelog
- Added `supabase/migrations/20260624090000_harden_product_cost_rls_and_analytics_inserts.sql` to replace broad `has_any_role()` product SELECT policies with `has_edit_role()` policies and tighten analytics INSERT checks.
- Updated `src/tests/integration/supabaseRlsHardening.integration.test.ts` to assert product-cost RLS and analytics policy hardening.
- Resolved an API v1 merge-conflict marker in `supabase/functions/api-v1/index.ts` while preserving the default-order fallback behavior.
- Updated auth flow tests and shared test setup so required country selection is covered without depending on Radix Select browser internals in jsdom.

## 2026-06-05 — Shipment Costing Fixes + Security/Print Hardening

### Plan
- Close the admin shipment-costing regressions merged on 2026-05-29 so charge edits, line edits, and FOB visibility behave predictably.
- Fold in the 2026-06-01 DEV merge runtime changes without overstating doc-only churn.
- Keep this weekly summary source-backed and include direct links to the merged history items that drove it.

### Release Notes
- Shipment Detail no longer overwrites charge edits with line-item edits, and the FOB column is now preserved as read-only in the admin costing view.
- Admin UI polish fixes landed for sidebar behavior plus shared input/select rendering to address the text cutoff issues merged this week.
- The DEV merge hardened quote printing, transactional-email authorization/CORS handling, and Vercel security-header synchronization while removing Bun lockfile drift from the npm-only workflow.

### Technical Changelog
- Updated `src/pages/admin/costings/ShipmentDetailPage.tsx` to stop charge/line edit overwrite regressions and keep the FOB column read-only.
- Updated `src/components/admin/AdminSidebar.tsx`, `src/components/ui/select.tsx`, and `src/components/ui/input.tsx` for the sidebar/text-cutoff fixes that were merged on 2026-05-29.
- Updated `src/components/admin/QuotePdfExport.tsx` to use explicit first-page/continuation pagination rules and continuation headers for quote print output.
- Updated `supabase/functions/send-transactional-email/index.ts`, `vercel.json`, `scripts/sync_vercel_security_headers.mjs`, `scripts/check_lockfiles.mjs`, and `package.json` to tighten privileged email access, sync enforced security headers, and reject stray Bun lockfiles in the npm workflow.
- Key history links: [Fixed text cutoff & sidebar](https://github.com/classicitbb/optilens-1c39be6c/commit/505681e27f9c0cb1a1f92aa7918dc48047248e3b), [Added read-only FOB col](https://github.com/classicitbb/optilens-1c39be6c/commit/ea6e9e969d03bddbd2dd9efe43bdb368fa41b20a), [Fixed charge/line edit overwrites](https://github.com/classicitbb/optilens-1c39be6c/commit/4893620509a7b512a4749630bc823142d73ea0f1), [Merge DEV updates](https://github.com/classicitbb/optilens-1c39be6c/commit/01c0ef8d5b44e5fc360ae10b452d00feb4322bff).

## 2026-04-13 — LED PRO Public Lens Page + Admin Rendering Safeguards

### Plan
- Publish a dedicated public-facing LED PRO lens page and wire it into the shared public route system.
- Keep discovery surfaces synchronized so navigation, route metadata, knowledge-center content, and site search all resolve the same canonical URL.
- Close two admin runtime issues by normalizing PDF preview zoom initialization and sanitizing stored SLA rich-text before rendering.

### Release Notes
- Added a new public LED PRO lifestyle-lens page at `/lenses/led-pro`.
- LED PRO is now discoverable through public header navigation, the lens design guide, knowledge-center entries, and site search.
- The LED PRO hero now uses a live embedded demo at the watch section so the page does not depend on a locally merged video asset during runtime.
- Admin SLA policy descriptions now render through the shared rich-text sanitizer, and PDF preview opens with an explicit 100% manual zoom baseline.

### Technical Changelog
- Added `src/pages/lenses/LedProPage.tsx` as the canonical public page for LED PRO lens marketing content and media.
- Updated `src/routes/public/PublicRoutes.tsx` and `src/config/routeRegistry.ts` to register `/lenses/led-pro` through the centralized public routing system.
- Updated `src/components/Header.tsx`, `src/pages/LensDesignGuidePage.tsx`, `src/data/knowledgeCenter.ts`, and `src/lib/siteSearchIndex.ts` so shared navigation and discovery surfaces point to the new LED PRO page.
- Updated `src/tests/integration/publicRouteAccessibility.integration.test.ts` to enforce route-registry and runtime-route coverage for `/lenses/led-pro`.
- Updated `src/pages/admin/helpdesk/HelpdeskSlaPoliciesPage.tsx` to sanitize policy-description HTML before `dangerouslySetInnerHTML` rendering.
- Updated `src/components/admin/PdfPreviewShell.tsx` to initialize manual zoom at `1` instead of `null` for a stable preview baseline.

## 2026-04-06 — Companion Assistant (Public AI Floating Assistant)

### Plan
- Add a floating AI companion assistant accessible from all public pages.
- Back the assistant with a dedicated Supabase Edge Function (`companion-assistant`) using Claude as the model.
- Expose a full-screen assistant window page and integrate context sharing across public routes.

### Release Notes
- A floating companion assistant is now available on all public pages, providing AI-powered help for visitors.
- The assistant is model-backed via the new `companion-assistant` Edge Function.
- A dedicated full-screen assistant window is accessible at `/assistant`.
- Public search panel updated with improved assistant integration.

### Technical Changelog
- Added `src/components/assistant/CompanionAssistant.tsx` — floating assistant UI component.
- Added `src/features/assistant/CompanionAssistantContext.tsx` and `CompanionAssistantContext.shared.ts` — context and shared state.
- Added `src/features/assistant/companionAssistantEngine.ts` — assistant orchestration and engine logic.
- Added `src/features/assistant/assistantGeneration.ts` — model generation helpers.
- Added `src/pages/assistant/CompanionAssistantWindowPage.tsx` — full-screen assistant page.
- Added `supabase/functions/companion-assistant/index.ts` — Claude-backed Edge Function.
- Updated `src/routes/public/PublicRoutes.tsx` to register `/assistant` route.
- Updated `src/config/routeRegistry.ts` to include assistant window route.
- Added unit tests: `CompanionAssistant.test.tsx`, `companionAssistantEngine.unit.test.ts`.

## 2026-03-31 — PR Doc Symmetry Guardrail

### Plan
- Add a machine-readable module documentation index that maps code paths to required companion documentation updates.
- Enforce doc symmetry in pull requests by validating changed files against the mapping.
- Add a rationale-required override path for exceptional cases while keeping normal CI behavior blocking by default.

### Release Notes
- Added a new documentation symmetry guard for PR checks to block code-only changes that skip required docs updates.
- Added explicit override support through `docs/bugs/*doc-symmetry-exception*.md` or PR metadata labels with required rationale.
- Wired the doc symmetry check into the PR check pipeline and package scripts so CI can enforce it consistently.

### Technical Changelog
- Added `docs/ai/module-doc-index.json` to define module-to-doc requirements.
- Added `scripts/check_doc_symmetry.mjs` to inspect git diff changes and enforce companion docs.
- Updated `scripts/pr_checks.mjs` and `package.json` scripts to run the doc symmetry guard in PR checks.

## 2026-02-28 — Admin E2E Runtime Hardening (Lead Finder graceful fallback)

### Plan
- Run end-to-end admin checks across key pages and watch for runtime failures.
- Prevent Lead Finder from hard-failing when Edge Function connectivity is unavailable.
- Surface operator-friendly fallback messaging instead of destructive runtime behavior.

### Release Notes
- Lead Finder now degrades gracefully when the `lead-intelligence` Edge Function cannot be reached.
- Users receive a clear in-page warning and non-crashing diagnostics state instead of repeated fatal runtime failure behavior.
- Search action now catches unexpected failures and reports a controlled toast error.

### Technical Changelog
- Updated `src/features/admin/leads/hooks/useLeadFinder.ts` to return a safe fallback payload when function-invoke transport failures occur.
- Updated `src/pages/admin/leads/LeadFinderPage.tsx` to use `mutateAsync` with explicit try/catch and warning-surface handling.
- Retained existing diagnostics panel contract by providing fallback diagnostics values when providers are unreachable.

## 2026-02-28 — Contacts/CRM Location UX Upgrade (Country→State/City constrained dropdowns)

### Plan
- Replace free-text country/state/city fields with guided dropdowns in Contacts edit flow.
- Apply the same constrained location selection model to CRM Manual Opportunity Intake.
- Keep persistence backward compatible with existing contact/opportunity records.

### Release Notes
- Contacts edit dialog now shows Country first, with State and City dropdown options constrained by selected country.
- CRM Manual Opportunity Intake now uses Country, State, and City dropdowns with country-constrained options.
- Existing saved location values continue to display and remain selectable even if legacy/custom text was used previously.

### Technical Changelog
- Added `src/lib/locationOptions.ts` with country/state/city option helpers and backward-compatible option hydration (`ensureOption`).
- Updated `src/pages/admin/erp/ContactsPage.tsx` to swap address free-text fields for constrained `Select` controls and reorder country above state/city.
- Updated `src/pages/admin/crm/CrmPipelinePage.tsx` intake form to use constrained location dropdowns.
- Updated `src/features/admin/crm/hooks/useOpportunities.ts` to persist optional `state` into contact upsert payload during manual intake.

## 2026-02-28 — Product Catalog Regression Fix (Row Scroll + Working Filters)

### Plan
- Restore vertical row scrolling in product catalog segment tables while keeping headers visible.
- Fix the filter popover interaction regression so selections actually apply.
- Re-validate catalog behavior with credentialed UI checks and smoke tests.

### Release Notes
- Product catalog table rows now scroll again inside their table frames.
- Filter popovers now stay interactive after opening, so option selection and apply behavior work as expected.
- "Select All" in filter popovers is now directly clickable to clear narrowed selections quickly.

### Technical Changelog
- Updated `src/components/ui/table.tsx` table wrapper to fill available height (`h-full`) so internal row scrolling works in flex layouts.
- Updated `src/components/admin/MultiSelectFilter.tsx` to track both trigger and portal menu refs for outside-click handling, preventing immediate close on menu interaction.
- Wired the popover "Select All" row to call `selectAll` directly.

## 2026-02-28 — Product Catalog Table UX Fixes (Sticky Headers + Filter Overlay + Tab Counts)

### Plan
- Keep product catalog table headers pinned while row data scrolls underneath.
- Ensure column-filter dialogs render above table content instead of appearing hidden.
- Add filter-tab impact counts so users can see constrained record totals before switching tabs.

### Release Notes
- Product catalog segment tables now keep one sticky header layer, preventing header cells from drifting out of frame while rows scroll.
- Column filter popovers now render in a top-level portal with fixed positioning and stronger z-index stacking, so they appear above rows and sticky headers.
- Lens, Add-ons, and Supplies filter tabs now display live counts (e.g., `Active (42)`) based on the current search and column-filter context.

### Technical Changelog
- Updated `src/components/admin/AddonDataTable.tsx` and `src/components/admin/SupplyDataTable.tsx` to remove redundant per-column sticky classes and add computed tab-count labels.
- Updated `src/components/admin/LensDataTable.tsx` to compute status counts from base-filtered records and show count-bearing tab labels.
- Updated `src/components/admin/MultiSelectFilter.tsx` to use `createPortal` with dynamic fixed positioning for reliable popover layering.

## 2026-02-28 — E2E Stability Pass (Help Panel + Wiki Keying)

### Plan
- Execute credentialed end-to-end navigation across core admin surfaces.
- Fix runtime loops and React key warnings surfaced by browser-console checks.
- Re-run smoke harness to confirm regressions are closed.

### Release Notes
- Fixed an update-loop issue in Help Panel expansion state initialization.
- Fixed duplicate-key warning in wiki section table-of-contents generation for repeated headings.
- Re-validated core admin route smoke checks and credentialed browser flow.

### Technical Changelog
- `src/components/admin/HelpPanel.tsx`: guarded `setExpandedIds` to avoid unnecessary state updates that triggered maximum update-depth warnings.
- `src/components/admin/wikiFormatting.tsx`: added deterministic unique section IDs for duplicate heading labels.
- Added credentialed browser verification artifacts for wiki/admin navigation console-health.

## 2026-02-28 — Admin CRM Homepage + Wiki Markdown Visibility

### Plan
- Route admin homepage to CRM pipeline for users with CRM access.
- Make changelog, release notes, and delivery plan visible in Help/Wiki in markdown form.
- Improve wiki markdown rendering for clearer human-readable headings and code blocks.

### Release Notes
- `/admin` now redirects admins/operators/viewers to `/admin/crm/pipeline`.
- Help/Wiki now includes a dedicated **Release Ledger** section with markdown-backed Release Notes, Changelog, and Delivery Plan articles.
- Wiki content renderer now supports markdown headings (`#`, `##`, `###`) and fenced code blocks.

### Technical Changelog
- Added `src/components/admin/AdminHomeRedirect.tsx` and wired admin index route to it.
- Added raw markdown imports in `src/data/wikiContent.ts` from `CHANGELOG.md`, `docs/release-notes.md`, and `docs/phase2-phase3-delivery.md`.
- Added `docs/release-notes.md` and enhanced `src/components/admin/wikiFormatting.tsx` parsing/rendering logic.

## 2026-02-28 — Smoke Harness Reliability + Credentialed Login Validation

### Plan
- Prevent false-positive smoke passes when Vite reports transform/startup errors.
- Validate credentialed login flow and protected-route redirect behavior.
- Keep release ledger process synchronized between repo changelog and in-app wiki.

### Release Notes
- Smoke harness now fails when dev server emits pre-transform/syntax/startup errors.
- Verified login interaction on `/auth` with provided credentials and submit flow automation.
- Verified protected wiki route `/admin/knowledge/wiki` redirects to auth when not already authenticated in browser session.

### Technical Changelog
- Added dev-server diagnostic pattern capture and failure gating in `scripts/admin_smoke_and_error_checks.mjs`.
- Kept runtime logging format/wiring checks and auth/admin route smoke checks intact.
- Aligned date-stamped update governance across `CHANGELOG.md` and wiki ledger article.

## 2026-02-28 — Automated QA Harness + Runtime Logging Hardening

### Plan
- Strengthen smoke coverage for login/auth and high-traffic admin routes.
- Add stricter assertions for runtime error logging wiring across app/page surfaces.
- Enforce stable one-line runtime-error output contract for downstream automation.

### Release Notes
- Added `/auth` to automated smoke route checks.
- Added Auth page checks to ensure login UX strings remain present.
- Added/kept runtime logging checks for app wiring and one-line error format contract.

### Technical Changelog
- Updated `scripts/admin_smoke_and_error_checks.mjs` with additional route and snippet assertions.
- Preserved runtime log format contract checks for `[runtime-error] <timestamp> | <source> | <title> | <detail> | <route>`.
- Added this date-stamped changelog structure for future major updates.

## 2026-10-09 — Public support attachments (local source)

Contact us and Get support now allow public Iris requests to carry photos, documents and audio through browse, paste and drop. Chat attachments carry into the request. Local source only; migration/function/frontend release pending.

## 2026-10-09 — Public support form layout (local source)

### Release Notes
- Public support form sections retain their natural height and scroll when files exceed the available Iris window height, preventing attachment rows from overlapping fields.

### Technical Changelog
- Disabled shrinking on direct request-form sections and removed the zero-basis growing request-details container in `src/components/assistant/CompanionAssistant.tsx`.

## 2026-10-09 — Iris visitor guidance (local)

Fixed frame/policy prompts being treated as account lookups, automatic dispenser assumptions on public pages, and generated answers missing from follow-up history. Frame, coating and policy starters now answer directly with a relevant clarifying question and links. The guided lens flow retains the selected audience and gives use-specific guidance instead of promising an automatic Rx match. Search the site uses grounded site answers rather than the clipped, retrieval-free web endpoint. No backend deployment or data change. Local browser confirms the three starter replies and screen-use guide; live generated follow-ups from localhost returned a controlled fallback and remain unverified. Focused tests pass; full suite has unrelated admin credential-contract and Rx integration failures.

## 2026-10-09 — Portal ticket sends (local source)

### Release Notes
- Admin contact order questions default to notifying the selected contact, with the staff member as sender/owner and existing audience rules preserved.
- Failed support sends retain the draft and show an error; post-creation timeline/email failures warn without inviting duplicate tickets.
- Mobile forms have 16px input text, 44px buttons and a bounded scrolling admin dialog. Local source only; publication and named email verification require approval.
- Long portal ticket titles truncate with ellipsis inside their row; full text remains available on hover and when opening the ticket.

### Technical Changelog
- Guarded concurrent form sends; report skipped email recipients and preserve created ticket IDs after secondary failures.
- No Edge Function, migration, authorization or environment changes.

## 2026-10-26 — Private clearance catalogue (local, unpublished)

Prepared the unlisted /clearance route; the random capability token stays in the URL fragment.
No menu, sitemap or public search entry is added. Tokens are checked by the receiver and
stored hashed. Anyone holding a valid link can view its sale snapshot; expiry/revocation
hides availability. Stock, internal costs and write-off notes are never exposed.

Families group exact material/manufacturer/design/colour, with separate diameter matrices.
Sphere/cylinder grids sell single-vision eaches; base/add grids sell complete multifocal pairs.
The office calculates pair stock plus matching right/left and omits unmatched multifocal lenses.
All grid columns are fixed at 80px and all colours use host semantic theme tokens. Cells use plain quantity/price text without badges, inner borders, padding or margins.

Signed-in administrators get a discreet Manage catalogue footer link to /admin/clearance.
Hide/Show family is an app-owned visibility overlay applied server-side and preserved across
snapshot refreshes. It does not disable source catalogue lenses or change stock. Non-admin
link holders cannot change visibility.

A dedicated Edge Function and RLS-protected snapshot/visibility tables are prepared. The
publisher requires a scoped server-only catalog:write API key; ordinary link reads cannot
publish. Local migration, function and routes are not deployed/applied. Daily office publishing,
private-link provisioning and production publication remain subject to explicit approval.

## 2026-10-26 — Private clearance activation
The owner-approved unlisted catalogue and daily office feed are live. Grids use fixed
80px columns, plain quantity/price cells, larger table fonts, host theme tokens and a
compact sans-serif introduction. Admin-only family visibility survives refreshes.
Token-checked database RPCs keep private stock/cost tables inaccessible. Both scoped
migrations are applied. Daily 06:00 Barbados publication was exercised unattended and
positively accepted. Desktop and 360/390px checks passed without page overflow or
script errors. No source stock/order write, reservation, payment or email occurred.

Store checkout verification (2026-10-28): confirmed card and on-account stock orders follow the Gatekeeper automation setting; manual mode stages submissions. The obsolete assigned-pricelist rejection is removed. Rollback-only SQL fixtures verify automatic/manual queue eligibility without sending orders.
- Keep saved stock-order draft loading in the guarded edit route and pass it into the reusable panel, so ordinary order entry and panel integrations do not require an additional query provider.
## 2026-11-20 — Classic Visions MCP and Live

MCP 0.5.0 adds a bounded contact-organization review and anonymous connection diagnostics. Generated Edge Function is ready locally; no deployment or authenticated connection verified.
