# Frontend Bug Reports

## 2026-12-22 — Rx jobs priced by the server at checkout

Fixed: an Rx job's checkout price was whatever line prices the browser saved, and the 2026-12-17 check compared against a header total that is always 0 on a customer's quote. Fixed: a customer could write an Rx job's saved lines directly, and could edit an ordered job into a dearer one without the order changing. Open: accounts with order prices hidden save lens lines at the pair price each and no surcharge lines; a job whose surcharges exceed one pair price is refused at checkout. Open: `place_customer_order` with no item list creates an empty order.

## 2026-12-17 — Checkout price check and sign-in-only guide text

Fixed: the text of the three sign-in-only technical guides was readable without signing in, from the page files and the public search index. Fixed for store, pricelist and variant items: checkout trusted the unit price sent by the browser. Open: Rx job totals are still the sum of line prices sent to `save_rx_order`; `/optical-retail-websites` is sign-in gated with its text in the page file; `place_customer_order` with no item list creates an empty order and clears the cart.

## Walk-in payments: selected B layout — 2026-11-26

The actual admin page now opens New payment in a compact modal with one form surface, four selectable collection methods and one explicit submit action. Optional fields collapse under More details. The register fills the available shell height; only the record viewport scrolls, with sticky headings and right-side actions. Customer, email, order reference, amount, method, status, dates, matching, reason and payment reference have separate compact columns. Existing staff access, signing, send, cash and settlement handlers remain in use. Reads now include all origins, including cash and direct card, limited to the latest 100 records and labelled as such. Receipt buttons open the existing settled receipt. Match payments opens the existing matching tool. No persistent drafts, email-delivery repairs, schema, auth changes or deployment are included.


Layout B was selected for further review. New payment and draft continuation now use a native modal popup over the register; Save draft closes it. Escape and the close button dismiss it, with native focus restoration. Browser checked opening, draft resume/save and Escape. Sample-only behavior remains unchanged.

## 2026-11-26 — Walk-in payment design review (proposal only)

The existing form obscures activity and does not present drafts, receipts and mail delivery as separate states. This branch adds a synthetic design bench, not production bug fixes. Source review found the request sender ignores managed-send failed/suppressed results, and token lookup failure falls back to the code-choice screen. Actual delivery and token failures need a separate authorized reproduction and implementation.
## 2026-11-26 — Public state recovery (published)

Release 0.39.0 / `8275278e` is live. Browser checks confirmed public search matches, no-result alternatives and clearing; retailer no-match guidance and reset; and the contact form's required name/email fields without submitting a request. Thirty focused tests pass. Broad-suite completion and the pre-existing Copilot-facts drift remain unresolved; neither is reported as a pass.

Browser review found the contact component was not mounted on the homepage and the Barbados page returned null when market data was missing. The homepage now mounts the contact entry point; the missing-market fallback preserves navigation and explains the next action. Anonymous contact requests now identify the person as a website visitor rather than implying they are signed in.

Public search previously only handed queries to Iris. It now distinguishes unloaded results from zero matches and offers retry, browse alternatives and offline guidance. The shared content-index loader no longer retains a rejected promise indefinitely. Public inquiry confirmation is enabled for validation attempts, with required/email errors beside fields; network loss retains current entries, and uncertain confirmations offer telephone checking to avoid encouraging duplicate requests. This does not add automatic mutation retries, reload-safe drafts or session recovery. Focused regressions: `publicWebsiteStates.test.tsx` and `publicRequestFeedback.test.tsx`; full validation status is recorded in `docs/agent/HANDOFF.md`.

## 2026-11-26 — Dependency security maintenance (local)

No frontend behavior defect was identified in this change. Dependency vulnerability fixes and audit-scope regressions are covered by the new dependencyAuditScope unit tests. Hosted exploitability is not established by a lockfile advisory.

## 2026-11-13 — Atlas subsections and homepage clean-up (no defect)

New feature and a presentation change; no bug fixed. Found while testing: a menu action that opens a text field lost keyboard focus to the menu button; the section menu now hands focus to the field. Known limits: the public Knowledge page still lists sections flat, and creating a top-level section named like a deleted one still does nothing. Reported the same day: "Add subsection" and dragging a section failed with "Try again in a moment". Cause: the build was running before the `wiki_headings.parent_id` change reached the live database, and the message hid the reason. The change is now applied and both actions were confirmed on live data; failure messages show the backend's reason.

## 2026-11-06 — Fragmented CRM outreach and premature sent status (local fix)

Contacts, leads, pipeline, tasks and Outbox lacked one guided handoff. The old Outbox marked a message sent after opening mailto/WhatsApp. Added a shared guided workspace and separated opening a composer from confirming sending. Company-send success and CRM recording failures are distinct; recording-only recovery prevents another send in the current wizard. Mocked workflow tests cover approval, delegation, outcomes, read-only behavior and partial send-recording failure. Real delivery and production writes are untested. See docs/crm-outreach-workspace.md.

## 2026-11-02 — Markdown pasted as plain paragraphs (local fix)

Reproduced with the actual editor clipboard path: Markdown headings, bold text, lists and a GFM table became plain paragraphs. The editor only handled image paste explicitly and had no Markdown conversion. Added a paste plugin using the existing GFM/canonical conversion, with regressions for formatted text, all 59 table rows, leading-zero SKUs, Undo, rich HTML, literal text, code blocks and the plain-paste shortcut. Six focused tests pass; TypeScript, lint and build pass. Two local browser attempts timed out. The full suite reported customer internal-data access, Rx keyboard and email recipient failures outside these changed files before it was stopped; no full-suite pass is claimed. Not deployed.

## 2026-11-01 - HR privacy filter (no defect)

New feature, no bug fixed. Known limits: the blur is visual only (figures are still in the page and downloads/PDFs are unaffected); leave decision notes are not blurred.

## 2026-11-01 - CRM email verification button (no defect)

New feature, no bug fixed. Not checked: the button against a live Reoon response or in a signed-in browser; the migration is not applied.

## 2026-11-01 - CRM outreach quality and lead profiles (no defect)

New features, no bug fixed. Not checked: the edge function under Deno, a live AI gateway call, or the pages in a signed-in browser.

## 2026-10-30 - HR phase 3 (no defect) and contact deletes

New features, no bug fixed. Behaviour change: deleting a contact that other records link to used to cascade or null those links silently; it is now refused (single delete shows why, bulk delete and purge skip linked contacts and list them). Known limits: leave days are counted Monday–Friday without public holidays (edit the days on the request); balances before `tracking_from` need an opening adjustment; the tax estimate projects remaining months from the latest payslip and needs pay from before the app entered per employee.

## 2026-10-30 - Payroll Delete draft / Approve / Mark paid did nothing

The payroll run page asked for confirmation with `window.confirm`, which embedded browsers (the Claude desktop browser pane) dismiss silently, so the click returned without acting. The page now uses an in-app `AlertDialog` for all three actions.
## 2026-10-30 - Confirm buttons did nothing in embedded browsers

Symptom: delete/approve/release buttons that asked "Are you sure?" did nothing in the Claude desktop browser pane. Cause: those embedded browsers dismiss `window.confirm`/`prompt` silently (returning false/null). Fix: all admin and portal call sites now use in-app dialogs; `no-alert` lint prevents regressions. Not converted: three unreachable `prompt` calls after an early `return` in legacy Doc Studio (saveLetter/saveSig/savePost).

## 2026-10-30 - HR phase 2 payroll (no defect)

New feature, no bug fixed. Known limits: only monthly salaries are calculated (hourly or other frequencies are left out of a run and listed); PAYE uses each employee's allowances in the app, which differ from the figures the 2026 workbook was keyed with, so HR should check allowances against TAMIS before the first live run.

## 2026-10-29 - HR phase 1 (no defect)

New feature, no bug fixed. Known gap: older SQL policies that hardcode `role IN ('admin','operator')` instead of calling `has_role`/`has_edit_role` do not yet admit office_admin; those surfaces behave like viewer access for that role until updated.

## 2026-10-28 - Blank admin stock rows and failed-order repair

Blank unsent test stock rows accumulated without a safe cleanup action, while failed admin-created stock rows had no route to reopen the saved lines and submit them again. The workspace now allows correction for eligible staged/failed internal orders and limits Delete blank to empty, zero-total, unsent rows without a website-order link or extra invoice. Captures also showed only the account name even when the extractor had identified the patient; both names now appear.

## 2026-10-28 - Market intel not reaching contact notes

Find business details only wrote notes when Google Places changed nothing, and the research prompt returned a thin contact-detail list, so users still went to ChatGPT for market intel. It now always appends a market-intel profile, and the contacts list can add it to up to 25 selected contacts. Edge functions deploy only on push to main, so crm-enrich-contacts must be deployed (with OPENAI_API_KEY) before the live button shows the new profile.

## 2026-10-28 - Red CI on codex/smart-customer-journey

PR Validation failed on dependency audit (zod, body-parser, undici), a stale public content search index, and six contract tests that asserted outdated strings after earlier refactors. Fixed with `npm audit fix`, `npm run search:index` and updated assertions; no product behavior changed.

## 2026-10-22 - PDF viewer limits and missing spreadsheet previews

The pdf.js viewer drew every PDF to canvas, so desktop users lost search, print and thumbnails; desktop now uses the browser viewer. Excel attachments had no preview at all and csv previews existed only in admin email; both formats now preview in email and helpdesk. Not browser-verified: the handbook and evidence pages require sign-in, so the native iframe path and the helpdesk dialog were covered by typecheck, unit tests and build only. Known limit: legacy .xls and files over the size caps download instead of previewing.

## 2026-10-22 - Red CI on main

PR Validation failed on a lint error (preserve-caught-error in the Rx workspace release path), release ledger drift (CHANGELOG entry used a hyphen instead of an em dash, so it was never parsed), and the dependency audit (vite, follow-redirects). Separately, the `/~oauth` rewrite had been lost from vercel.json in a later merge and the Rx workspace tests still expected the pre-2026-10-19 default tab, placeholder and an unmocked stock-release hook. All fixed; lint, tsc and the full test suite pass locally. Supersedes the 2026-10-20 note about remaining Rx workspace/OAuth failures.

## 2026-10-20 - Overlapping alert audio and portal request waterfalls

Attention previously played a jingle per outstanding item in every tab. Shared two-note playback now coalesces batches and serializes same-origin tabs with cooldown/storage. Portal list previously waited through independent reads and loaded signed-in-admin details without selection. Regression test reproduced sequential metadata loading before parallelization; idle detail reads now have a focused no-request test. Stock refresh has an eight-hour timer regression and cache-selection coverage. Admin/product pages render with live reads; bell controls and test button exercised. Actual audible multi-tab playback is covered synthetically, and the requested 5-10x speedup has no browser baseline. Existing Rx workspace/email recipient/OAuth test failures and Rx workspace lint error remain.


Signup lead capture (2026-10-20, local source): professional portal signups wrote straight to public_inquiries, so no owner email, ticket or CRM contact followed. They now go through contact-inquiry. Also fixed there: a duplicate-email ilike().maybeSingle() lookup could throw after the inquiry was saved and skip the owner email; secondary addresses in a contact's email list were never matched.

Portal controls (2026-10-20): replaced ambiguous three-state cycling with stable enabled/disabled switches, while retaining inherited settings for existing accounts. Both portal settings surfaces now link to the assigned editor. Browser connection timed out, so rendered verification is pending. New-account default trigger is staged, not applied.


Doc Studio dashboard/outer corners (2026-10-20): the tile previously hid its only sidebar entry and offered no direct section buttons. Feature-owned section links now open the exact tab/type and order recent sections first per browser/user. Invalid query targets are ignored and existing file/invitation links remain authoritative. Inherited 4px outer div radii are explicitly zeroed on structural Studio containers; the shared admin header is square. No blanket descendant-radius reset is used.


Local gateway CORS repair (2026-10-20): the hosted live-data function returned 403 Origin not allowed for http://127.0.0.1:5173 even though other local ports were allowed. The development proxy now provides a same-origin transport without production CORS changes. Node enterprise-root trust is resolved with the existing OS trust store, never insecure TLS. Signed-in localhost successfully imported invoice 81799; a mismatched account/invoice response still leaves the template intact.


Doc Studio invoice import (2026-10-20): missing invoice lines/amounts, account ambiguity, offline connector and edits during loading leave the current template intact with an explanatory message. Read-only shared files cannot import. Source-header/line differences are explicit adjustments because the existing connector does not expose their tax/discount breakdown. Invoices absent from statement sync require selecting the customer. Live read verification is recorded in docs/agent/HANDOFF.md; no production release.


Stock entry/pickers (2026-10-19, local source): repaired fresh stock URL routing, low-contrast segmented choices, and lens menus clipped by modal/form overflow. Authenticated browser verified both themes, actual catalog narrowing, power grid and a temporary local pair line removed without persistence. Search/keyboard and portal placement regression coverage pass; saved-stock editor contracts remain.

Stock form integration (2026-10-19, local source): replaced the old stock panel with the approved compact form; removed separate service order selection and exposed published service/addon items alongside supplies. Added explicit pair-to-lens conversion, chiral per-eye OPC checks, ambiguous product/diameter selection, exact-variant fallback for duplicate grid cells, account-remount isolation and an Rx-autosave guard in stock mode. Tests mock persistence and cover mixed services, pair quantities, required reference, failed-save/no-release, and unpriced scan refusal. Real catalog/selector/grid and local line handoff checked without saving or submitting. No migration, auth or publication.

Selected prototype design follow-up (2026-10-19): removed excess identification heading/help/spacing and all competing layouts/navigation. Direct workspace-token and font imports now replace the approximate prototype palette. Existing seeded order behavior and real shared Rx/store UI components remain. Production forms/data are untouched.

Prototype annotation follow-up (2026-10-19): duplicate supplies introduction removed, dropdown vision/eyes replaced by shared Rx toggles, sequential-only selectors replaced with actual searchable Rx components and pure any-order narrowing, and oversized matrix replaced with the store component. The shared grid gains only an optional action label; store behavior defaults remain unchanged. No real order or cart connection.

Stock / supplies design study (2026-10-19, local only): the requested workflow is captured in a separate seeded prototype rather than changing the live order forms. Browser checks cover category supply addition, gated lens variants, mixed totals, required reference, simulated sync/scanner and pricelist visibility. All 1,611 existing tests pass; full lint has zero errors; app and standalone builds pass. Camera decode/hardware, production pricing/availability, selling-unit mappings and real submission remain outside this design study. Existing uncommitted production-form edits predate this task and are preserved.

Rx sidebar displacement (2026-10-17, local source): retaining `sticky top-16` inside the bounded Rx content row pushed the menu down 64px. The Rx-only sidebar is now in normal flow with relative positioning for its collapse control. Browser comparison with Saved Drafts confirms the usual menu height below the header. Other routes retain their existing positioning.

Rx frame supply/introduction (2026-10-17, local source): uncut jobs incorrectly offered shipping/stock frame sources. They now show a disabled Uncut value, with matching loaded/saved/summary normalization. Full-glaze selection remains editable. The instruction sentence moved from the fixed header into the form scroller. Regression tests cover scope transitions and stale saved sources; browser checks used the no-write fixture for synthetic inputs.

Portal Rx scroll annotations (2026-10-17, local source): the shared page scroller let the title move away and sticky form panels overlap the account/frame boundary. A route-specific bounded form scroller and measured sticky group now hold the title, toolbar, steps, and desktop quote within their intended frame. The quote max-height subtracts bottom padding to avoid being pushed above the controls near the form end.

Pricelist education (2026-10-17, local source): reduced the retail pencil glyph/button while retaining an expanded tap area. Added design distinctions and treatment explanations grounded in existing lens pages; progressive/photochromic copy shares source data with the public guides. Unknown categories retain plain labels rather than invented traits. No pricing or authorization changes.

Pricelist display follow-up (2026-10-17, local source): reduced oversized details, added explicit touch dismissal and larger touch targets, and exposed EUR/XCD with estimate labels. Retail overrides now convert from their stored currency instead of being relabelled or displaying an incorrect euro dollar sign. Missing source rates hide an unconvertible override display without changing the stored value. Local browser and focused regression checks pass; physical tablet hardware was not exercised.

My Orders invoice totals (2026-10-17, local source): both invoice dialogs previously omitted a line total. The shared footer now shows it without multiplying extended amounts by quantity. Regression cases include both annotated examples, credits, zero lines, displayed rounding, missing amounts, and empty invoices. No source billing record was changed.

Pricelist popup follow-up (2026-10-17, local source): the old tooltip repeated a price-band intersection instead of actual orderable lens names. The popup now follows the editor-selected lens ID and its confirmed primary alias instead of listing all aliases sharing the band; missing/error catalog results cannot create a guessed selection. Retail edits stay separate from the account price. Local desktop/mobile popup verification and mocked draft/autosave checks pass. Full-suite unrelated failures: adminResourceColumns' stale description KNOWN_BROKEN entry, Atlas reader's stale 720px expectation, and emailRecipientInput's missing CRM option during the broad run.

Rx/pricelist annotations (2026-10-17, local source): customer printing was missing because the React form exposed its print action only in admin. A portal-only current-form print button now reuses the same sheet without an explicit save. Its price-visibility gate remains enforced. Existing form autosave is independent of printing; entering synthetic data in a live form created a draft during verification, which the user requested leaving for review. Remaining tests used the no-network fixture bench. No order was submitted.

Homepage annotations (2026-10-17, local source): requested wording corrected and browser checked in both audience views. Comment 7 supersedes Comment 6's mixed pronouns. Full-suite checks have two unrelated stale expectations: shared Atlas width expects 720px instead of 920px, and admin lens columns still list the removed description issue in KNOWN_BROKEN. No homepage test failure reported.

Atlas local source (2026-10-08): repaired browser preference synchronization and per-user sidebar isolation; width stays through Update/reload. New generated identifiers and explicit shared links remain stable through renames. Shared published pages require website sign-in, permit forwarded links, and record administrator-visible account/page/version/time access. Draft/unshared/inactive/locked/secret pages are denied by the audited RPC. Sharing migration and frontend are not released; see docs/agent/HANDOFF.md.

CRM follow-up (2026-10-07, local source): contact Places lookups now use Places API (New) searchText and details endpoints, header credentials and explicit field masks. Business-name similarity is scored separately from location search context; ambiguity thresholds stay intact. Manual research combines Google Places listing details with OpenAI cited web sources when configured, records one attempt per provider, and shows unavailable/failed providers alongside successful results. Google errors count as failed enrichment rather than Nothing new found, including responses from older deployments. Scheduled enrichment remains Google-only. Deployment, Places API (New) enablement/key restrictions and billable live lookup verification remain pending; no Google configuration or credential changes were made.

## 2026-10-15 — Email Previews resend (local source)

Known limits: the ERP-synced `customers` table is not updated, and an Innovations sync may restore a contact's old address. A suppressed corrected address is reported and leaves contacts unchanged. Migration and function deploy pending; no email was sent during development.

## 2026-10-07 — Lead Finder CRM matching and follow-up (local source)

Lead Finder previously upserted contacts by name, so a differently named existing contact produced a duplicate and customers were re-surfaced. Local source adds recognition, exclusion and an idempotent explicit save. Live behaviour of the new SQL is unverified until the migration is applied and exercised on a database.

## 2026-10-07 — CRM research provider replacement

Manual research depended on Firecrawl configuration. Local source now uses OpenAI Responses web_search with citation metadata, bounded calls and no automatic contact writes. Mocked tests cover unsafe/missing citations, incomplete and ungrounded responses, no-match, source bounds and private provider-error handling. Live configuration and deployed research behavior remain unverified.


## 2026-10-07 — Doc Studio recipient picker, signature portability and label layout

Local source repair: picker searches and dismisses without dropping selected addresses; signature no longer depends on SVG/data-URI logo or web fonts and has explicit copy/export fallbacks; square shipping/customer label layouts and editable headings are available. Email-client paste/delivery and publication are pending verification. No email was sent.

## 2026-10-07 — CRM contact editor comments

Replaced the unsearchable company picker, added validated email lists and distinct Save / Save & Close actions, and exposed broader public-web source suggestions separately from Google Places. Eight focused tests pass; authenticated browser verification on port 8081 confirms typing/filtering and Enter selection with the real dialog. The office contact query omits salesperson; inbound address fields already exist. Actual source metadata, blank-row dry-run evidence, revision-checked reverse integration, recipient audit and deployment verification remain outstanding. Port 8080 belongs to a different checkout.

## 2026-10-07 — Admin attention dropdown

The centered attention banner obscured dashboard content and had no direct close control. It is now a right-aligned vertical popover beside the bell, with explicit X and keyboard/outside dismissal. Eight focused tests pass; isolated browser checks confirm placement and dismissal. The full suite hit an untouched Rx domain timeout; authenticated dashboard inspection was blocked by browser URL policy.

## 2026-10-05 — Iris wiki Markdown displayed literally

The reply bubble rendered raw text, and selection acceptance flattened formatted proposals into a plain string, collapsing line breaks. Replies now use the shared wiki renderer, Markdown converts to canonical blocks through remark, and replacement inserts structured Tiptap content. Regression coverage checks rendered replies, accepted blocks and the editor round trip. Existing stored drafts are left untouched.

## 2026-10-05 — Atlas: slug rename bounce, hidden sidebar button, mixed wiki tree
- Area: Atlas (formerly Knowledge → Wiki / SOPs / Website → Content).
- Impact: (1) renaming a brand-new page changed its slug and the page vanished into the wiki home, because the URL moved before the page list knew the new slug (and the old URL was already unknown); (2) the "open sidebar" button sat under the sticky top bar, so a collapsed sidebar had no usable way back; (3) new pages did not open in edit mode; (4) the wiki tree listed public website articles alongside internal pages; (5) saving a page whose row had no stored slug wrote a slug derived from its title, changing its URL; (6) the Content Manager wrote `content` without `body_json` or history, diverging from the wiki.
- Resolution: the page stays pinned by id during a slug change and the list is refreshed before navigating; the button is raised and bordered; new pages open in edit mode; each space reads only its own rows; a `null` slug is left untouched; one editor and one write path serve all spaces and `ContentManagerPage` is deleted.
- Regression prevention: unit tests for space scopes and capabilities (a user who could not edit/publish website content before still cannot), the page tree, database view model, bulk publish validation, Iris proposals, import dry run, export and the manifest; a route accessibility test; and a guard that Atlas code has no business vocabulary and no database client outside the source adapter. Not verified: the install prompt and service worker (the in-app browser cannot register one), and a live Iris reply (the function enforces same-origin CORS and the deployed version grounds only on public articles until the source change is deployed).

## 2026-10-05 — Wiki deep links, publish metadata check and history-table failures
- Area: Knowledge → Wiki.
- Impact: opening an article URL on a fresh load could be redirected to the wiki home before articles had loaded; the publish build-version check ran against HTML and never matched `- **Build version:**` lines; saving a page failed (after the article itself was updated) when `help_article_versions` was missing on the hosted project.
- Resolution: the unknown-slug redirect waits for the article query to succeed; the check runs against the block text as Markdown; a missing history table is logged and the save completes. Move, rename and status changes no longer create versions.
- Regression prevention: unit tests cover the canonical/Tiptap round trip (including nested lists), validation, Markdown export, the autosave row builder and renderer parity for every block type; the renderer parity test now runs under Vitest. Applied to the hosted project on 2026-10-05: `20261005121000_help_article_versions_table.sql` (the structure from `20260308193000` without its slug and baseline rewrites, which would change 39 existing URLs) and `20261005120000_help_articles_draft_copy.sql`. A save still says when no version was recorded, for projects without the table. Autosave compares documents with `stableStringify`, because jsonb reorders keys and a plain `JSON.stringify` comparison re-saved every 800 ms.

## 2026-09-30 — Doc Studio email bar could not be dismissed

Fixed in local source: added a labelled SVG close control and tab-session dismissal. Dismissal leaves delivery polling/audit data intact and does not hide a newer attempt or status. Production release remains pending approval.


## 2026-09-30 — Preview toolbar icons and labels

The preview toolbar relied on remote font ligatures and a fixed-height, non-wrapping row. Inline SVG action icons now avoid font-load failures. Shared CSS lets controls and labels wrap; 640px browser QA exposed and resolved the long export-button overflow. No save/share/delete action was exercised during QA.

## 2026-09-30 — Stray letterhead lines and blank email text

Admin table-cell borders/padding/hover styles leaked into native Studio layout tables; a computed-style regression reproduced this and a scoped reset fixes it. Long letters no longer shrink body typography. Image-only HTML caused the managed text converter to return whitespace; a mocked provider reproduced `missing_parameter: text`, now prevented by readable fallback text. Deployed-code inspection was permission-denied; the historical send remains unverified. See the letterhead review and handoff.

Track frontend regressions and customer-facing issues.

## 2026-09-26 — Rx progression hid blockers and compressed summaries
- Area: portal Rx order form, section progression and Chemistrie configuration.
- Impact: Enter could leave the patient panel before the optional reference; completed headers folded unexpectedly; unlabelled summaries required reopening sections; Rx gates could stay locked without explaining the invalid value. Chemistrie offered unsupported options and a free-text reader power.
- Resolution: tie section folding to focus moving into another panel, render labelled frame/lens summaries and a selected shape preview, show missing/out-of-range Rx values, cap prism at 10Δ, and check fitting height against frame B. Replace Chemistrie controls with type-specific manufacturer choices.
- Regression prevention: focused integration tests cover collapse timing, summary content, Chemistrie choices, prism and fitting-height limits, and missing second-eye fields; a local browser check verified the Enter chain and frame layout.

## 2026-09-11 — Pricelist saves erased manual line prices
- Area: pricelist version dialogs and `materialize_pricelist_adjustments`.
- Impact: a rename, re-save, or 0% adjustment could delete every hand-entered override in an affected section.
- Root cause: the materialization function deleted overrides by child section without recording whether an operator or bulk operation created them.
- Resolution: add `manual`/`bulk_adjustment` provenance, avoid materialization for metadata-only saves, preserve manual keys by default, and reserve replace-all behavior for a separately confirmed action.
- Regression prevention: source and SQL tests cover unchanged metadata, 0%, generated replacement, manual preservation, and replace-all behavior without deduplicating existing keys.

## 2026-09-11 — Gatekeeper outages repeatedly failed status refresh
- Area: Gatekeeper connection, scheduled/manual status polling, and Rx dispatch.
- Impact: a stored staging connection returned repeated 503 responses, produced recurring alerts, and left lab status pulls unusable.
- Resolution: keep staging disabled, require a fresh production connection, add durable exponential backoff and one degraded-state warning, and allow service-only requeue to Innovations only before an Rx order POST starts.
- Regression prevention: policy and outcome tests distinguish pre-send Rx failures from stock and post-start failures; database guards prevent environment changes from silently enabling a route.

## 2026-09-11 — Supplier selection and attachment errors discarded successful work
- Area: shipment costing supplier defaults and assistant-created Helpdesk tickets.
- Impact: selecting a supplier could blank Type/Commodity; an attachment error could make a successfully created ticket look like a failed submission.
- Resolution: merge supplier history only into fields that remain blank and ignore stale requests. Preserve the existing post-ticket attachment guard and verify that the one created ticket still opens with a warning.
- Regression prevention: focused tests cover stale/default merges, five-file and size validation, storage failure, single ticket creation, navigation, and warning state.

## 2026-09-04 — Walk-in payment lacked customer email capture and print prompt
- Area: staff walk-in card payments at `/admin/settings/walk-in-payments` and receipt email delivery.
- Impact: staff could not record customer email for walk-in payments; receipt emails were only sent to the staff creator's profile, and staff were not prompted to print a receipt upon completion.
- Resolution: added `customer_email` column to `walk_in_payments`, updated `create_walk_in_payment` and `WalkInPaymentsPage` to capture and validate email, updated `sendWalkInPaymentReceipt` to deliver receipts to customer email, and added a print prompt dialog upon payment settlement.
- Regression prevention: `staffWalkInPayments.integration.test.ts` asserts customer email capture in migration, UI form, receipt display, email delivery, and print prompt modal.

## 2026-09-04 — Statement amount wrapping and missing safe payment confirmation
- Area: customer statement table, Scotia return flow, and Settings administration.
- Impact: BBD statement amounts could wrap onto two lines, and staff had no concise way to confirm a card-payment outcome without accessing gateway diagnostics.
- Resolution: keep Amount cells non-wrapping; add an admin-only, display-safe activity projection and page; request card saving before the provider-hosted checkout rather than after card entry.
- Regression prevention: the activity page is limited to the safe projection fields, while the settlement function remains idempotent and saves a token only after a signed approved callback.

## 2026-08-27 — Enrichment writes were silently reverted, and Enrich All did nothing
- Area: CRM contacts, the Innovations preserve trigger, and the Leads bulk-action bar.
- Impact: `Enrich All` had no click handler at all. Worse, any enrichment that corrected an existing value on an Innovations-linked contact would have reported success and changed nothing.
- Root cause: `preserve_populated_crm_fields_on_innovations_sync` reverts every service-role write over a non-blank admin-entered value, and it checks only `auth.role()`, so it could not tell an approved correction from an Innovations overwrite. Separately, `get_lead_provider_credentials` is gated on `has_role(auth.uid(),'admin')` and returns `{}` under the service role, which would have made every scheduled run a silent no-op.
- Resolution: give the trigger a transaction-local opt-in that only `apply_contact_enrichment` sets, read the provider credential table directly in both service-role callers, and wire the button.
- Regression prevention: `crmContactEnrichment.integration.test.ts` asserts the opt-in, the unchanged Innovations protection, both service-role guards, and that neither caller uses the admin-gated RPC.

## 2026-08-27 — Floating Copilot had no microphone choice and no memory of one
- Area: admin floating Portal Copilot composer and the shared push-to-talk hook.
- Impact: an admin with more than one input device could not choose which microphone the floating Copilot used, and any choice made in the full console was lost on the next mount.
- Root cause: `usePushToTalk` already enumerated devices and accepted a `deviceId`, but only `PortalCopilotPage` rendered a picker, and the setting lived in component state with no persistence.
- Resolution: share the picker through `VoiceSettingsMenu`, render it in the floating widget, and persist `deviceId` through `voicePreferences`.
- Regression prevention: `voiceEntrySurfaces.test.ts` asserts both surfaces import the shared menu and that the stored device is read and written by the hook.

## 2026-08-27 — Copilot could not describe the platform it runs in
- Area: Portal Copilot grounding context.
- Impact: the Copilot could not say which pages exist, which data it could change, or where the app is hosted, so it answered capability questions with generic manual instructions. The "Watching ..." label was cosmetic — the page was never sent to the server.
- Root cause: grounding was a hand-maintained module list in `systemContext.ts` with no capability or infrastructure detail, and `submitCopilotCommand` never forwarded the route.
- Resolution: generate the grounding context and a capability index from `apps.ts` and `adminResources.ts`, serve deeper detail through `get_platform_facts`, and forward a whitelisted page slug on every command.
- Regression prevention: `npm run qa:copilot-facts` fails a stale generated file inside `qa:pr-checks`, and an integration test asserts every slug `adminContexts` can emit exists in the generated route table.

## 2026-08-22 — Sitewide validation drift after portal refactors
- Area: anonymous storefront, Portal Copilot, and embedded Rx order verification.
- Impact: both Node validation jobs failed even though lint, typecheck, and production build succeeded, preventing sitewide releases.
- Root cause: one storefront test omitted the Query provider now required by `useUserRole`, while Copilot and Rx assertions still targeted pre-refactor component ownership, button copy, patient-name casing, and a removed duplicate settings control.
- Resolution: mount the real query runtime in the storefront test and update the Copilot/Rx contracts to verify the current accessible UI and component boundaries.
- Regression prevention: retain the focused five-file validation loop and the full `npm run test` gate on both supported Node versions.

## 2026-08-22 — Portal Copilot ticket creation and recording lifecycle
- Area: admin Portal Copilot, shared admin-resource tools, and voice transcription.
- Impact: Copilot could not create a Helpdesk ticket because `ticket_number` was absent and a named priority was sent to an integer column; browser speech recognition could also end immediately and hide the Stop action while the recorder remained open, and silent audio could echo the domain vocabulary hint into the composer.
- Root cause: the generic Helpdesk resource registry drifted from the actual table contract (`owner_user_id`, required `ticket_number`, integer priority), the optional Web Speech service incorrectly controlled the recording UI lifecycle, and prompt-echo responses were not filtered.
- Resolution: generate UUID-derived ticket numbers and AI-source metadata inside the shared dispatcher, normalize priority labels to 0-5, and make `MediaRecorder` run exclusively from explicit Start/Stop actions before server transcription.
- Regression prevention: retain the red-capable dispatcher and recorder lifecycle tests, plus external Chrome/Edge permission and deployed-function verification.

## 2026-08-22 — Portal persistence, previews, and assistant usability
- Area: customer portal profile, handbook, orders, drafts, Rx ordering, navigation and support assistant.
- Impact: organization edits could be overwritten, handbook PDF imports failed after bundling, draft/order contents were hard to inspect, price currency/authorization copy was ambiguous, and support entry was cramped and fragmented.
- Root cause: auth metadata was treated as profile authority, PDF.js was nested behind unresolved dynamic imports, several persisted records exposed only summary rows, and assistant forms/history shared message-list presentation instead of dedicated modes.
- Resolution: made profile-table edits durable, statically bundled/retried PDF.js, added draft/order detail interactions and explicit currency labels, passed server-derived price authorization into Rx rendering, and consolidated support/history into a movable full-height assistant.
- Regression prevention: retain focused profile/Rx tests, production bundle inspection, header checks, authenticated portal browser checks, and an external Chrome/Edge microphone-permission test.
- Follow-up: moved checkout-saved payment methods into My Profile, removed customer-side card creation and internal CRM badges, reduced the navigation divider control, and made request details fill the assistant form.
- Follow-up: moved saved addresses into My Profile, added Enter-to-apply for inline profile edits, and kept the multiline assistant composer rectangular with its controls anchored along the bottom.

## 2026-08-13 — Edge reported denied speech permission after microphone approval
- Area: Admin Portal Copilot push-to-talk
- Impact: approving microphone access could still immediately show **Microphone or speech permission was denied** and produce no transcript.
- Root cause: the hook awaited `getUserMedia` and device/meter setup before calling `SpeechRecognition.start()`, detaching Web Speech startup from the initiating user press.
- Resolution: configure and start recognition synchronously inside the press, then initialize the selected-device meter asynchronously.
- Regression prevention: retain the hook test that makes recognition emit `not-allowed` whenever startup loses the initiating gesture, plus external Edge activation verification.

## 2026-08-13 — Portal rollout lacked governed bulk operations
- Area: Admin portal-access operations
- Impact: staff had to identify ERP customers and provision invitations one at a time, with no consistent approval queue, ambiguity handling, or consolidated audit history.
- Root cause: existing portal-provisioning and email functions were transactional endpoints rather than a governed workflow spanning live selection, review, execution, and recovery.
- Resolution: added an admin-only Copilot workflow that deterministically prepares actions, requires approval for invitations, reuses existing provisioning/email boundaries, and records every transition.
- Regression prevention: retain admin authorization, deterministic recipient selection, idempotency keys, transcript confirmation, explicit level-4 approval, and partial-failure retry coverage.

## 2026-08-12 — Inconsistent outbound-order transport and preview behavior
- Area: Rx and Stock Order forms
- Impact: stock and Rx orders could diverge in rendered order text or transport routing, making the release result difficult to verify.
- Resolution: both forms now use the shared Hashref writer and select Innovations or Gatekeeper explicitly at release time; the preview is rendered by that same writer.

## 2026-08-11 — Stock order form discovery and draft recovery
- Area: Admin Website stock ordering and navigation
- Impact: the stock form was not a distinct header-launcher tile, newly registered routes were not consistently discoverable in global search, and staged stock orders had no drafts-page entry.
- Root cause: launcher deduplication collapsed the Website child route into the Website app, while global search depended on sidebar items and the stock outbox had no list/reopen surface.
- Resolution: added a permission-aware Stock Order Form shortcut, route-registry search fallback, lab-only account scope, explicit form title/action copy, and draft list/reopen links on Quotations.
- Regression prevention: keep concrete admin routes registered in `APP_ROUTE_REGISTRY`, preserve the `stock-order` navigation shortcut, and retain the stock route accessibility test plus the lab-tag migration guard.

## 2026-08-06 — Missing header launcher shortcuts
- Area: Admin header app launcher
- Impact: staff had to navigate through CRM or Website sidebars to reach Activities or the Rx Order Form.
- Resolution: added direct, permission-aware launcher tiles that open the existing canonical admin pages.
- Regression prevention: keep both shortcuts registry-driven and covered by the admin Rx route-accessibility integration test.

## 2026-08-06
- Area: customer portal Quote Requests and Helpdesk
- Impact: submitting a quote created only an editable quotation row, so the request was absent from the Helpdesk queue and follow-up replies had no shared conversation.
- Root cause: `QuoteFormSection` inserted directly into `quotes` without a transactional Helpdesk handoff or canonical record link.
- Resolution: atomically create and link the quote, ticket, and creation event; render the immutable request with ticket status and route all replies through the existing Helpdesk detail screen.
- Regression prevention: keep STOCK requests customer-immutable, preserve RX draft editing, and never split quote and ticket creation across browser writes.

## 2026-08-04 — Multi-account portal access
- Area: customer portal identity, live account data, and Deploy access
- Impact: one login could point to only one `profiles.crm_customer_id`; linking another customer replaced the first and the browser could not select a deliberate account context.
- Root cause: person identity, default account selection, and authorization were represented by the same profile column.
- Resolution: introduced active user/customer memberships, membership-scoped feature overrides, a visible account selector, and server-side membership enforcement for live-data requests. The profile customer remains a compatibility/default pointer only.
- Follow-up: keep carts, drafts, payments, orders, and future portal data explicitly customer-scoped. Never treat the browser's stored selection as authorization.

## 2026-08-04
- Area: customer portal assigned pricelists and Admin → Contacts tags
- Impact: selecting **Is Lab** on a valid CRM company could leave Stock Lenses and Lab Supplies hidden, and an already-open portal could preserve the denied result for five minutes.
- Root cause: authorization omitted the `contacts.linked_customer_id` customer relationship used by the CRM editor, while the client treated the false decision as fresh. The tag mutation also ignored an error while deleting prior links.
- Resolution: include the resolved CRM-company relationship, recheck access on portal return/focus, and surface failed tag-link replacement.
- Follow-up: deploy `20260804171342_fix_portal_lab_tag_resolution.sql` before validating production behavior.

## 2026-07-30
- Area: customer portal Helpdesk, operator Helpdesk, and assistant handoff
- Impact: ticket messages required a manual page refresh, so customers and operators could miss a new reply even while both were using the website.
- Root cause: the two screens performed one-time HTTP reads and client-side direct writes; no private live message signal existed to invalidate the affected ticket or office queue.
- Resolution: added database-authorized private Realtime broadcasts, an idempotent authenticated send RPC, targeted cache refreshes, operator notification, and exact-ticket navigation after assistant human-help confirmation.
- Follow-up: keep event payloads identifier-only and enforce access in `realtime.messages` policies. Do not add polling or a public/shared Helpdesk channel.
- Regression: the first RPC version exposed `ticket_id` as a return field and used the name unqualified in its write/duplicate path, producing Postgres error `42702`. The correction uses unambiguous table references; the reply component catches a rejected mutation after its toast is shown.
- Regression prevention: two-way messages must not share the same alignment. The outer message row owns left/right placement and must be full width. Automatic acknowledgements use `is_automated`, preventing reply loops and repeat notices after a human reply.

## 2026-07-24
- Area: Admin → Settings → Integrations / DHL Express
- Impact: there was no secure place to configure DHL Express credentials for tracking and landed-cost work; adding credentials to a browser client would expose the Basic Auth pair and storing DHL estimate responses would violate its service terms.
- Resolution: added an admin-only configuration card, encrypted credential storage, and a JWT-protected server endpoint limited to on-demand configuration testing, shipment tracking, and landed-cost requests. Estimate data is returned only for the immediate request and is not persisted.
- Follow-up: do not connect arbitrary customer tracking numbers to the DHL endpoint. First establish a server-side, customer-scoped shipment ownership mapping.

## 2026-07-24
- Area: Admin application navigation
- Impact: proposals, quotations, and web orders were split across a standalone Sales app even though their ownership belongs to CRM and Website.
- Resolution: removed Sales from the launcher and route shell; proposals now open under CRM, while quotations and website orders open under Website. Internal editor, print-preview, notification, permission, and help links now use the new canonical destinations.
- Follow-up: keep new links in CRM or Website only; do not restore `/admin/sales/**` or `/admin/orders` routes.

## 2026-07-22
- Area: staff networking and public contact sharing
- Impact: staff had no safe, event-ready way to share a digital business card, QR code, or one-click contact details; exposing the existing portal profile would also risk leaking private account/CRM fields.
- Resolution: added a separate opt-in public-card model and `/connect/:slug` surface, with publish control, email/WhatsApp actions, vCard download, profile-home QR sharing, and admin User-row preview/editor actions.
- Follow-up: keep public fields in `staff_public_cards` only. Do not add private portal fields or CRM identifiers to its public renderer or anonymous select policy.

## 2026-07-19
- Area: Admin → Contacts → Deploy access
- Impact: customer and staff access could require switching between Contacts, Users, and Website Portals, making it easy to miss an email, select the wrong account, or auto-link an existing sign-in without an explicit decision.
- Resolution: added a single Contacts-first deployment assistant with explicit account/login/role choices, verification and statement-tag guidance, contact-only no-match intake, safe training scenarios, and a context-preserving operations follow-up template.
- Follow-up: preserve the explicit-link confirmation whenever access provisioning changes; new exception patterns should become training prompts or Wiki guidance rather than extra manual navigation.

## 2026-07-18
- Area: Admin → Settings → Integrations
- Impact: gateway errors could remain visible after a configuration was repaired because the test operation did not persist its outcome; Innovations duplicate warnings had no manual refresh path.
- Resolution: gateway tests now record their success/failure state and time through an admin-only RPC, and the Innovations card provides a non-destructive on-demand recheck. Duplicate warnings clear only when the backing duplicate view is empty.

## 2026-07-16
- Area: customer portal Statements navigation and My Orders live panels
- Impact: an approved customer could still see Statements locked because the sidebar required a staff role, and local public-site testing on port 8081 showed generic Edge Function failures in both live order-status panels.
- Root cause: the sidebar bypassed the shared `statements` feature decision, while the shared Edge Function CORS policy did not recognize the local port-8081 origin. The browser therefore hid the CORS rejection as a transport failure.
- Resolution: Statements now follows `canAccessFeature("statements")`, and the shared CORS policy permits `localhost` and `127.0.0.1` on port 8081. Regression tests cover both access state and the CORS allowlist.

## 2026-07-14
- Area: Website Portals customer editing
- Impact: selecting a customer navigated admins away from Website Portals into a separate Contacts page, while the portal dialog duplicated profile/account edits and could display an empty email when the optional admin user-list request was unavailable.
- Resolution: Website Portals now opens the shared Contacts editor in place and reads the signup-synchronized profile email. The Website parent route now opens the Portals workspace first.
- Follow-up: keep customer identity, Innovations linkage, and optional portal access in the shared Customer Contact edit surface; do not add a competing editable portal profile.

## 2026-07-14
- Area: Website Portals row actions and shared customer editing
- Impact: portal settings were not visible after the contact editor became the in-place surface, and admins had no concise way to choose contact editing, portal editing, emulation, or account creation from a customer row.
- Resolution: moved portal operations, orders, addresses, payments, and support into the shared Contact modal's Portal Settings tab. Normal clicks select that tab; a right-click menu exposes the four account-specific actions.

## 2026-07-13
- Area: public lens navigation and mobile menu
- Impact: specialty lens information had no single discoverable public page, the branded-lens column used an outdated heading, and the mobile menu left a dark partial-screen scrim rather than matching the site's frosted mega-menu presentation.
- Resolution: added the accessible `/lenses/specialty` accordion page with typed content for Endless Pilot Progressive and OmniLux NAL, linked it under Lifestyle Lenses, renamed the heading to House Brands, and made the mobile sheet full-screen with the shared translucent blurred surface.
- Follow-up: if the pricing request or LabLink flow gains a lens-preselection API, consume the existing `selectedLens` URL value at the destination before removing the documented integration boundary.

## 2026-07-13
- Area: EFT statement payment routing
- Impact: the bank-payment directory was manual-only, so a newly configured Innovations EFT institution could leave a customer without a matching payment destination; forcing every source record to a URL also risked redirecting legacy placeholder values to an unrelated bank.
- Resolution: OptiLens Local now synchronizes `dbo.EFTInstitutions` by immutable ID while preserving the exact source display name. Verified retail sign-in URLs are seeded, source-managed names cannot be edited, and rows with no verified customer sign-in endpoint retain the existing support fallback.
- Follow-up: confirm a new source institution's customer login page before adding its URL; do not use a generic bank homepage as a payment redirect.

## 2026-07-13
- Area: admin settings email operations
- Impact: administrators previously had no single, safe interface to identify or inspect the authentication and transactional email templates configured by the application.
- Resolution: added `/admin/settings/email-previews` with a route-tested split list/preview workspace, source-path visibility, and sample-only personalization controls. No email is sent or altered from the review screen.
- Follow-up: keep this catalog synchronized when an auth template or the transactional template registry gains a new entry.

## 2026-07-13
- Area: public storefront product catalog
- Impact: a storefront data-source regression could query cost-bearing product tables directly, or a product-card change could render cost-shaped values to anonymous visitors.
- Root cause: public catalog access had drifted between views and direct base-table policies without an end-to-end DOM regression guard.
- Resolution: route storefront reads through safe RPCs and cover the anonymous page with a product payload containing sentinel cost values that must not render.
- Follow-up: retain the safe RPC boundary and update `anonStorefrontCostSafety.e2e.test.tsx` when product-card rendering changes.

## 2026-07-11 — Closed issues

### Account profile hid the ERP account number and required navigation to sign out
- Surface: customer My Account
- Symptom: customers could not confirm their linked ERP account from the profile form, and Sign out was only available through the account menu.
- Resolution: My Account now displays the source-managed account number (or `ACC#` until linked) and provides a Sign out button next to Save Changes.

### Portal order-status list did not match the lab WIP report
- Surface: customer My Orders
- Symptom: the portal returned broad historical order rows and exposed extra internal columns instead of the active WIP and valid same-day shipments in the lab report.
- Resolution: the local MSSQL connector now uses the report's active-job and valid-terminating-shipment filters for the identity-mapped customer, and sends only Rx number, patient, received date, and status to the portal.

### Sign-in form was visually dated and had no password visibility control
- Surface: `/auth?mode=signin`
- Symptom: the compact form made the sign-in flow feel disconnected from the current portal UI and required blind password entry.
- Resolution: rebuilt the sign-in presentation with a focused card, larger form controls, inline reset-password access, and a keyboard-accessible show/hide password button.

### Synthetic current-period statement presented as a posted statement
- Surface: customer Statements & Billing
- Symptom: the newest entry was calculated from balance data and had no source statement ID or line items.
- Resolution: portal selection now contains only posted Innovations statements; live balance remains separate.

### Shipment tracking used where live order status was required
- Surface: customer My Orders
- Symptom: the live panel showed shipment sessions rather than the current LMS order status.
- Resolution: added a separate MSSQL-backed Innovations Order Status table without removing shipment tracking.

### Older open shipment omitted from customer delivery status
- Surface: customer My Orders
- Symptom: the delivery panel applied a 90-day cutoff, hiding still-open shipment 10419 and preventing customers from expanding a shipment to inspect its work.
- Resolution: the live request now asks for all open shipments plus closed deliveries from the last 30 days; shipment rows expand to show supplied order/item details and a tracking link.

## 2026-06-24 — Closed issues

### Product cost columns readable through direct table SELECT
- Surface: Supabase RLS for `addons`, `lenses`, and `supplies`
- Symptom: authenticated viewer/customer roles could read base product tables that include cost-bearing fields.
- Resolution: replaced broad role SELECT policies with editor-role SELECT policies and preserved cost-free public views for customer-safe browsing.

### Public analytics tables accepted unrestricted insert payloads
- Surface: website analytics runtime tables
- Symptom: public INSERT policies accepted arbitrary rows with `WITH CHECK (true)`.
- Resolution: tightened INSERT policies with visitor ID, token, path, metric, rating, device, and value checks while leaving normal public analytics ingestion enabled.

### API v1 lint blocked by merge-conflict marker
- Surface: `supabase/functions/api-v1/index.ts`
- Symptom: lint failed on a leftover conflict marker in list ordering fallback logic.
- Resolution: resolved the conflict to a single fallback path that retries `id` ordering only when the caller did not provide an explicit order.

## 2026-04-13 — Closed issues

### SLA policy description HTML rendering risk
- Surface: `/admin/helpdesk/sla-policies`
- Symptom: saved rich-text descriptions were rendered directly into the table cell via `dangerouslySetInnerHTML`.
- Resolution: route description HTML through `sanitizeRichTextHtml` before render so published policy copy still displays but unsafe markup is filtered.

### PDF preview initial zoom ambiguity
- Surface: admin PDF preview shell
- Symptom: `manualZoom` started as `null`, leaving the first-load zoom state implicit.
- Resolution: initialize `manualZoom` to `1` so preview behavior starts from an explicit 100% baseline and downstream zoom logic reads a concrete value.

### Public LED PRO route coverage gap
- Surface: public lens pages
- Symptom: new lifestyle-lens content needed canonical routing, navigation discoverability, and route-accessibility coverage to avoid orphaned content.
- Resolution: added `/lenses/led-pro` route registration, shared discovery references, and integration assertions for the public route registry plus runtime route declaration.

### LED PRO page merge-conflict regression
- Surface: `/lenses/led-pro`
- Symptom: an interrupted merge left conflict markers in `src/pages/lenses/LedProPage.tsx`, which broke both lint and production build.
- Resolution: resolved the page to a single embedded-demo implementation and restored the page to valid TSX so validation can complete.

### Walk-in payments stored the wrong currency code
- Surface: `Settings → Walk-in Payments`, walk-in receipt emails
- Symptom: `walk_in_payments.currency` was CHECK-constrained to `'840'` (USD) while the Edge Function signed `'052'` (BBD) and the UI printed BBD, so the receipt email rendered the literal string `840 $482.00`.
- Resolution: corrected the constraint and default to `'052'` and backfilled existing rows in `20260917101500_customer_device_walk_in_payments.sql`. The gateway behaviour is unchanged; only the stored and displayed code was wrong.

### Card had to be handed across the counter to be charged
- Surface: `Settings → Walk-in Payments`
- Symptom: the only way to take a walk-in card payment was on the shop's own device, so customers who did not want to hand over their card, and customers who were not present at all, could not pay.
- Resolution: added assisted claim-code, emailed-link and self-service paths through a new `walkin-pay` Edge Function, leaving the existing on-device flow in place as a fallback.

### Self-serve payment could not have reached the gateway safely
- Surface: public `/pay`
- Symptom: `scotia-payment` requires a JWT and a staff role, and the shared rate limiter is per-isolate memory that resets on every cold start — so exposing form signing to anonymous callers through it would have risked a card-testing oracle across order, statement and walk-in flows alike.
- Resolution: anonymous signing lives in a separate `walkin-pay` function authenticated by hashed one-time token, with a database-backed per-IP limiter, database-enforced amount bounds, a fail-closed Turnstile check and an admin kill switch. `scotia-payment` is unchanged for existing flows.

Atlas release verification (2026-10-08): the scoped frontend and named sharing migration are deployed. The live Share dialog stays disabled until explicit enablement; administrator history loads empty, an unassigned token denies content, and sidebar width survives reload. No production page mutation, successful sharing/audit or signup test was performed. See docs/agent/HANDOFF.md for complete evidence and limits.

## 2026-10-09 — Public support attachments (local source)

Fixed locally: public customer_support requests hid file controls and discarded chat attachments because only portal tickets had an upload path. Public multipart ingestion now stores private ticket files; failed uploads warn without hiding the saved request. 27 focused tests pass. Real browser automation timed out; hosted upload/read checks remain pending.

Public support form follow-up (2026-10-09): request sections retain their natural height and the form scrolls when attachments exceed the available Iris window height. This prevents file rows from overlapping name, title and details fields.

## 2026-10-09 — Iris visitor guidance (local)

Fixed frame/policy prompts being treated as account lookups, automatic dispenser assumptions on public pages, and generated answers missing from follow-up history. Frame, coating and policy starters now answer directly with a relevant clarifying question and links. The guided lens flow retains the selected audience and gives use-specific guidance instead of promising an automatic Rx match. Search the site uses grounded site answers rather than the clipped, retrieval-free web endpoint. No backend deployment or data change. Local browser confirms the three starter replies and screen-use guide; live generated follow-ups from localhost returned a controlled fallback and remain unverified. Focused tests pass; full suite has unrelated admin credential-contract and Rx integration failures.

## 2026-10-09 — Portal ticket sends (local source)

Admin contact order questions now default to notifying the selected contact, retain the signed-in staff owner and existing account audience rules, and block missing recipients. Iris shows creation errors and retains the draft for retry. Timeline and email failures after ticket creation warn without failing the existing ticket; skipped email recipients are reported. Concurrent confirmations are guarded. Mobile forms use 16px input text, 44px buttons and a bounded scrolling admin dialog; life-buoy targets are 44px below the desktop breakpoint. No Edge Function, migration, authorization or environment changes. Frontend publication and named live email verification remain pending approval.

Ticket title follow-up (2026-10-09, local): portal Helpdesk list rows and their text flex child now allow shrinking. The title uses one-line ellipsis with a full-title hover attribute; stored text and ticket navigation stay unchanged. Status/date can wrap on narrow screens. This ships with the pending portal send repair.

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

Calls tab (2026-10-24, local source): no known defects; not exercised against hosted data or a real PBX. If Call reports no extension, add a `staff_extensions` row for that user.

## 2026-10-26 — Private clearance activation
The owner-approved unlisted catalogue and daily office feed are live. Grids use fixed
80px columns, plain quantity/price cells, larger table fonts, host theme tokens and a
compact sans-serif introduction. Admin-only family visibility survives refreshes.
Token-checked database RPCs keep private stock/cost tables inaccessible. Both scoped
migrations are applied. Daily 06:00 Barbados publication was exercised unattended and
positively accepted. Desktop and 360/390px checks passed without page overflow or
script errors. No source stock/order write, reservation, payment or email occurred.

## Admin mobile navigation and capture - 2026-10-28

Local source: admin dashboard links in the account drawer and profile; compact shared mobile admin header with profile overflow; closed-by-default overlay sidebar; repeated camera photos and multi-file Rx capture with larger touch targets and cross-device list refresh. Existing admin-area authorization and capture services are retained. See docs/agent/PROJECT_KNOWLEDGE.md and HANDOFF.md for validation and release limits.

Mobile admin search follow-up (2026-10-28, local source): GlobalSearch collapses to a search button below 768px. Opening focuses a 16px input and shows viewport-wide results beneath the topbar; labels wrap and results scroll within 60dvh. Outside tap, close button, Escape and navigation dismiss it; Escape/close restore button focus. Desktop retains its inline input and Ctrl+K. Search permissions and data sources are unchanged.

Order transmission and supplementary invoices (2026-10-28): unpriced published stock items carry price_pending and lab hold notes; account-only prices, Gatekeeper default and server-driven auto-transmit for new submissions, admin switch with manual mode, and staff-issued itemised BBD invoices payable separately from the customer cart. Website shipping transitions are blocked for unpaid extras/unquoted submissions. Test fixtures and historical drafts are not auto-sent. Existing payment settlement and access controls remain authoritative. See docs/order-transmission-and-extra-invoices.md for operational limits and verification.

Store checkout verification (2026-10-28): confirmed card and on-account stock orders follow the Gatekeeper automation setting; manual mode stages submissions. The obsolete assigned-pricelist rejection is removed. Rollback-only SQL fixtures verify automatic/manual queue eligibility without sending orders.
The editor now loads saved rows at the route and supplies them to the reusable panel, avoiding query-provider coupling in other panel contexts.

Fixed the homepage handle covering the hero text on phones. Restored its original rounded style with reserved spacing. Replaced acquisition prompts for approved portal customers with daily actions, using the same portal identity as the header.

Call panel (2026-10-30, local source): no known defects; not exercised against hosted data or a real PBX. Record shows "turned off on the PBX agent" until `PBX_ALLOW_RECORDING=1` is set, by design.

Call dial format (2026-10-30, local source): Barbados numbers were sent as `1246…`, which the PBX routes to the password-protected overseas route. Now sent as 7 digits. Not yet tested with a real call.
## 2026-11-20 — Classic Visions MCP and Live

MCP tools absent in this chat are not proof of an expired login or missing server. Anonymous endpoint checks pass; authenticated discovery and Live use remain unverified. The contact review avoids personal details and distinguishes reviewed rows from the visible total.

## 2026-12-22 — Edging comparison (new feature, pending release)

No existing order defect changed. Tests cover persistent account preferences shared across clinic logins with separate-clinic isolation, missing/zero/ambiguous assigned fee, currency and price units, non-lens rows, failed writes, staff-target isolation, and CSV/cart separation. Both migrations must be applied and authenticated RLS isolation checked in a test environment before production release.
