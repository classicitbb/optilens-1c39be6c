# Project Knowledge

Customer assigned pricelist edging display: src/components/account/pricelistEdging.ts resolves only an unambiguous ordinary Edging Fee in the account's scoped RX add-on feed (not Specialty Edging, generic catalog rates or order surcharge rules). Display-only calculations and CSV retain the existing pair pricing and currency conversion. Preference is shared by active pricing-authorized logins of the same customer account; cache remains per login and account. No row defaults OFF.

Test runner: `scripts/run-tests.mjs` removes `--runInBand` and always adds coverage. Use `npm run test -- --maxWorkers=2` to bound Windows worker load; passing `--coverage=false` to this wrapper conflicts with its existing coverage argument. Direct focused `npx vitest run --coverage=false ...` remains supported.

## Walk-in payments: selected B layout — 2026-11-26

The actual admin page now opens New payment in a compact modal with one form surface, four selectable collection methods and one explicit submit action. Optional fields collapse under More details. The register fills the available shell height; only the record viewport scrolls, with sticky headings and right-side actions. Customer, email, order reference, amount, method, status, dates, matching, reason and payment reference have separate compact columns. Existing staff access, signing, send, cash and settlement handlers remain in use. Reads now include all origins, including cash and direct card, limited to the latest 100 records and labelled as such. Receipt buttons open the existing settled receipt. Match payments opens the existing matching tool. No persistent drafts, email-delivery repairs, schema, auth changes or deployment are included.


Layout B was selected for further review. New payment and draft continuation now use a native modal popup over the register; Save draft closes it. Escape and the close button dismiss it, with native focus restoration. Browser checked opening, draft resume/save and Escape. Sample-only behavior remains unchanged.

## Walk-in payment design bench — 2026-11-26

Development only: `/admin/finance/walk-in-payments?design=1&variant=A` renders
the sample-only `WalkInPaymentsPrototype` via a DEV-gated lazy import in
`src/main.tsx`. A/B/C compare workspace, register-first and task-focus layouts.
Run `npm run dev -- --host 127.0.0.1 --port 5173 --strictPort`.
Production App rendering, guards and payment integration remain unchanged.
See `src/features/admin/walk-in-payments/CONTEXT.md` for simulation boundaries.
Release-note structure: the ledger reads user-facing bullets under `### Release Notes`. Once a dated entry exists in `docs/release-notes.md`, that entry takes precedence over the same CHANGELOG entry, even when empty; update the release-notes entry and run `release-ledger:sync` to refresh the manifest without changing the dated heading/version key.

Public-state publication (2026-11-26): release 0.39.0 / `8275278e` is live from `codex/public-website-states`. Existing website-only Vercel MCP Git deployment works without local CLI login or new credentials. The same repository also deploys QuickBooks gateway projects, so production publication must select the website explicitly. Incorporate the release branch before future main-branch frontend publication. Live search, retailer recovery and unsent contact form were verified; no backend or auth change.

Release metadata synchronization (2026-11-26): if `release-ledger:sync` advances package.json, synchronize package-lock.json metadata through `npm version <version> --no-git-tag-version --ignore-scripts --allow-same-version`, then review that only the intended version fields changed. The public-state release aligns both to 0.39.0 without dependency upgrades.

Public website states (2026-11-26): `src/components/public-states` owns section messages, offline notices, loading and native inline validation. PublicSearchPanel reuses the generated index and existing matcher through `usePublicPageSearch`; rejected loader promises are cleared for retry. Browser connectivity is advisory; loaded public index/listings stay available offline. `public-states.html` is a development-only gallery, excluded from the production build entry and runtime route registry. Start: `npm run dev -- --host 127.0.0.1 --port 5185 --strictPort`. Checks and limits: `docs/public-website-states.md`. No draft persistence or auth change.

## Dependency security remediation — 2026-11-26

Security overrides pin Effect 3.22.1, Hono 4.13.22, the Hono Node adapter 2.1.11, minimatch 11.0.9 and the selector parser's v6 line to 6.1.6. The MCP SDK accepts adapter v2; selector-parser stays on its existing major. Keep package.json and package-lock.json synchronized through npm. `scripts/dependency-audit-scope.mjs` reports optional/development lock metadata without claiming deployed reachability; high/critical findings still fail regardless of scope. npm overrides govern npm installs, not independently resolved Deno Edge dependencies. Do not claim these pins update an already deployed function or its Deno dependency graph.

CRM verification (2026-11-06): `SMOKE_EXISTING_SERVER=1` makes `npm run qa:smoke` reuse the listener selected by the existing `SMOKE_PORT`, leaving it running; reuse mode cannot inspect startup output. This avoids a second dev server replacing the active preview's optimized dependency cache. If a lockfile/optimizer refresh produces 504 Outdated Optimize Dep module responses, restart the owning local preview with `--force` and reload after dependency optimization completes. The CRM release is based on the currently deployed Git commit, preserving production changes newer than this checkout's main; deploy its scoped branch through the existing Vercel connection, without a main push/all-functions release.

CRM practice uses the existing dashboard query practice=1, separate Outreach practice activities, and generated_by=practice outbox drafts. Saved briefs/emails are reusable; sending, sample replies and outcomes are rehearsed in local state. Outbox also blocks practice delivery. Normal outreach records and customer stages remain separate. See docs/crm-outreach-workspace.md.

Guided CRM outreach (2026-11-06): existing dashboard route owns the five-step workspace. Ordinary activities own plans/delegation/reminders; a human-readable footer links one exact outbox message and recipient. Mail composer supplies confirmed-send notification; external sends require explicit recording. Replies/outcomes are manually recorded using mailbox history. Iris handoff is bounded editable router state with no auto-submit. See docs/crm-outreach-workspace.md. Focused check: `npx vitest run src/tests/unit/crmOutreachJourney.test.tsx --coverage=false`.

## Helpdesk tickets and overview panel - 2026-11-02

The admin Helpdesk landing route is `/admin/helpdesk/tickets`; the old separate Overview navigation item is removed. Tickets' **Overview** button toggles the main surface between the queue and existing board/list experience; **Pop out overview** opens `/admin/helpdesk/overview?popup=1` in the reusable window name `classic-visions-helpdesk-overview`, carrying current search/team filters. Popup mode is detected by `AdminLayout` and renders only the route plus the ticket dialog mount, without AdminTopBar or AdminSidebar. The overview page fills that window and includes a Fullscreen API toggle; listen for `fullscreenchange` so Escape/native exit keeps control state accurate, and announce when fullscreen is unsupported/blocked. Popup placement and taskbar/window behavior belong to the browser/OS. On a blocked popup, leave the user on Tickets and announce that popups must be allowed. Keep the standalone overview route available. No new service or environment variable.

The ticket queue uses a flex-bounded card: its title/count stays visible while the card content scrolls vertically and horizontally. In overview List mode, stage headers collapse/expand their ticket rows; keep table heading and data cell corners square (`rounded-none`) because workspace theme rules can override radius utilities. No backend or data contract changes.

## Admin mobile handle edge - 2026-10-29

The unlayered `.admin-tool button` rule in `src/styles/workspace.css` overrides Tailwind radius utilities. Set `borderTopLeftRadius` and `borderBottomLeftRadius` inline on the viewport-edge handle to make its left corners square; keep the right-side rounding.

## Admin mobile handle contrast - 2026-10-29

To keep the 17px mobile edge handle visible in both themes, its icon and border use `--admin-sidebar-fg` rather than the low-contrast `--admin-border` line token; emphasize the exposed right edge at 2px and retain a stronger shadow plus keyboard focus ring. The left edge stays flush with the viewport.

## Admin mobile handle width - 2026-10-29

Mobile `AdminSidebar` edge trigger is 17px wide (30% less than the initial 24px) with a 14px vertical-ellipsis icon and unchanged 44px height. The narrow hit area reduces obstruction of content icons/text in the first column while retaining the same handle placement and touch height.

## Admin mobile drawer and local run actions - 2026-10-29

`src/components/admin/AdminSidebar.tsx` uses the existing Radix Sheet on mobile. Its trigger is flush to the left viewport edge with its left border removed and uses `EllipsisVertical`; the panel and `SheetOverlay` start at `top-11`, matching the 44px `AdminTopBar`. The overlay uses black at 25% opacity and the panel keeps a square left edge plus the shared theme-aware admin border. Keep the top bar outside both layers. Codex `.codex/environments/environment.toml` Run and Dev Preview actions both use `npm run dev -- --host 127.0.0.1 --port 5173 --open`; npm runs `scripts/check-runtime.mjs` before Vite. Vite automatically selects the next available port when 5173 is occupied and opens the actual server URL.

## Alert bell, stock refresh and portal loading - 2026-10-20

`features/admin/notifications/alertSound.ts` owns a reusable Web Audio context and two-note bell. NotificationBell unlocks audio on pointer/key interaction and offers browser-local mute/test controls. Newly observed notification IDs ring; the initial backlog stays silent. Operator attention retains its reminder window but rings once per batch and waits for snooze loading. Web Locks serializes playback against a shared localStorage timestamp with a six-second cooldown and bounded 24-hour event receipts; older browsers use a short storage election. Only unlocked tabs can ring. Audio/storage failures are quiet. Coordination is limited to the same origin and browser profile, not devices/private sessions.

`useProductVariants` reads all grid variants using the existing RPC on mount/focus/reconnect and every eight hours while mounted, including background tabs. Browser throttling can delay timers; closed browsers do not run schedules. This reads current database stock, not an office inventory import or stock write. Active-only selection is now part of the cache key; existing prefix invalidations still match.

Portal user loading overlaps admin metadata with profile/role reads. WebsitePortalsPage overlaps CRM-contact resolution with cart/presence/membership reads, keys the list by users, and reuses one-minute caches. useOrders/useCustomerAddresses/useCustomerPaymentMethods accept optional `{ enabled }`; this page enables them only after account selection, avoiding signed-in-admin detail reads on list load. Other callers retain their current-user fallback. Removed the duplicate address/payment refetch effect. No backend/schema/auth change. Focused tests: `npx vitest run --coverage=false src/tests/unit/alertSound.test.ts src/tests/unit/notificationBellSound.test.tsx src/tests/unit/productStockRefresh.test.tsx src/tests/unit/portalLoadingPerformance.test.tsx src/tests/unit/portalDeferredDetails.test.tsx`.


Git TLS on Windows: if OpenSSL cannot find the local issuer, a temporary CA bundle combining Node built-in roots and tls.getCACertificates("system") can be supplied per command with git -c http.sslCAInfo=<temporary-bundle>. Keep verification enabled; no global Git or certificate-store change is necessary.

## Portal operations controls — 2026-10-20

WebsitePortalsPage uses shared two-state switches in both the embedded contact settings and fallback portal dialog. Switches write explicit true/false overrides; existing unset rows retain approval/tag inheritance, and existing Rx/order-price opt-ins remain off. Clear conflicting override is retained separately. The assigned-pricelist Edit link uses buildPricelistEditorPath(id, "rx") and is disabled without an assignment.

Migration 20261020214927_new_portal_features_disabled.sql initializes nine false feature rows only after a new profiles INSERT, including auto-notifications. It never backfills existing profiles or overwrites a pre-existing override. The internal trigger uses fixed search_path, fully qualified objects and revoked public execution; existing staff bypass and sensitive pricing/statement tag checks remain. Applying this migration is an authorization/default change and needs explicit approval; commit/push authorization alone is not a database apply. No new service or environment variable.


## Doc Studio section shortcuts — 2026-10-20

`src/features/admin/doc-studio/navigation.ts` defines the allowlisted section deep links on the canonical /admin/docs/studio route (tab plus billing-only billType). The dashboard shows four recently used sections followed by the existing more link. Browser-local docstudio-recent-tools:<user-id> stores only module keys, isolated by signed-in user, with defaults when unavailable. The established runtime applies incoming section queries without billing autosave/type conversion of the open saved document, while billingDocument/staffInvite handoffs retain precedence. A mount-scoped ds:navigation listener updates the canonical query and recent order; it cleans up at unmount. NATIVE_CSS overrides inherited outer div radii only on Studio structural surfaces. AdminTopBar owns the shared square admin header. No new routes, access rules, backend or environment variables.


## Localhost development data transport — 2026-10-20

`src/lib/supabaseDevTransport.ts` supplies the shared Supabase fetch transport and Doc Studio function base. In Vite development on localhost, 127.0.0.1 or IPv6 loopback it routes configured-project HTTP APIs through `/__supabase`. `scripts/vite-supabase-proxy.ts` fixes the upstream to VITE_SUPABASE_URL, limits paths to Supabase HTTP API families, rejects nonloopback/cross-origin sessions, retains caller auth and verifies TLS using Node plus system roots when available. The real Supabase URL remains the client URL, preserving session storage keys and OAuth configuration. No auth/RLS override. Repro: unauthenticated POST to the local proxy live-data-gateway returns upstream 401, while the original hosted preflight at port 5173 returned Origin not allowed. Focused command: `npx vitest run --coverage=false src/tests/unit/supabaseDevTransport.test.ts src/tests/unit/liveDataGateway.unit.test.ts src/tests/unit/docStudioCloudBridge.test.ts`. Preserve this shared transport when regenerating the extended Supabase client.


## Doc Studio Innovations invoice import — 2026-10-20

`innovationsInvoice.ts` resolves invoice-to-account through statement_lines → statements, or uses the explicitly selected account; customers supplies the current customer name/address. Item details must come from `innovations.customer_invoice` through `requestLiveData`, never statement ledger entries. The native mount exposes the loader to the established studio runtime and aborts on unmount. Import preserves item amounts in BBD, disables additional VAT, resets prior document charges, and labels any source-header/line-total difference as an adjustment without inferring its tax/discount breakdown. Missing line amounts fail without changing the template. `innovationsSourceInvoiceNumber` is saved in content; original invoices retain their source number on explicit save, while quotations keep the existing Doc Studio sequence. No new dependencies, service, env variable, schema or permission. Focused command: `npx vitest run --coverage=false src/tests/unit/docStudioInnovationsInvoice.test.ts`.


## Local dependency recovery — 2026-10-19

If Vite reports a missing import already declared in both package.json and package-lock.json, check `npm ls <package>` before editing source. The stock camera scanner's ZXing packages were absent from node_modules after the camera commit; `npm ci` restored the locked dependencies. On Windows, stop all Vite processes using this checkout (including the standalone stock prototype) before `npm ci`: either can hold the Lightning CSS native module open and cause EPERM unlink. Restore the app with `npm run dev -- --strictPort` and the prototype with `npm exec -- vite --config src/features/rx-order/prototype/vite.config.mjs`. This is local dependency maintenance, with no deployment or schema change.

Recovery reverified 2026-10-20: both ZXing packages were again absent locally while declared in the unchanged manifest/lockfile. The roaming npm shim selected npm 12 even with Node 22 active; `Get-Command npm.cmd` and `npm --version` reveal this mismatch. In PowerShell, use `$env:Path='C:\nvm4w\nodejs;'+$env:Path` for the current session before `node scripts/check-runtime.mjs` and npm commands. This selects the installed npm 10 without changing global tools or user settings. `npm ci --no-audit --no-fund` restored the locked install; build and scanner-module HTTP checks pass. No source, dependency version or lockfile change was required.

Stock entry (2026-10-19): AdminRoutes StockOrderEntry redirects fresh /admin/orders/stock-orders visits to /admin/orders/rx/new?type=stock, retaining other query parameters; quote/highlight links keep StockOrderBuilderPage for saved drafts/product tunnels. RxOrderEditPage passes initialOrderType only for new orders and keys by entry mode. ComboBox uses installed Radix Popover portal/anchor, trigger width, collision padding and available-height scrolling. Search/arrow/Enter/Tab/Escape keep input focus. Shared rx-segment styling in index.css supplies explicit light/dark selection. No permission or persistence changes.

## Integrated stock ordering — 2026-10-19

`form/StockServicePanel.tsx` is now the runtime implementation of the approved prototype. It keeps one required patient/order reference (20 chars), optional PO (15), and optional instructions. StockItemBrowser handles both supply and addon/service catalog rows; StockLensBrowser imports actual Rx selectors/catalog logic and the store LensVariantGrid. `useStockLensIdentities` reads existing safe lens identity fields and reference tables/option links; no name-parsed or seeded product selection enters production. Multiple products/diameters sharing a triple need explicit selection; duplicate grid cells fall back to exact-variant lists. Existing stock catalog membership and server pricing govern everything.

`stockOrderModel.ts` maps selling-unit pairs to individual-lens server quantities. Symmetric pairs double quantity; chiral pairs split into right/left items and require both eye OPCs. Single-eye/scanned individual lenses retain their quantities. Pair line limit 49 and individual limit 99 respect the existing server bound. Mixed service items remain ordinary addon items without marking the entire order as a collection request. The Service request menu option is removed while legacy marker helpers remain for compatibility. Account-keyed remounting clears old prices/draft IDs; Rx autosave is suspended in stock mode. No stock autosave is introduced. Review is local; Save draft and Submit explicitly call the existing RPCs. USB/typed scan entry is supported; no camera implementation or hardware proof.

## Isolated stock / supplies prototype — 2026-10-19

Annotation refinement: the default host is the preferred Rx supplies layout with order details directly followed by order lines; the duplicate supplies demonstration card was removed. `prototype/LensPicker.tsx` imports the real Rx `Seg`, `ComboBox`, `comboOptions` and `repairTriple`, plus the store `LensVariantGrid`; no production order hooks are imported. Vision/eyes are segmented controls, the searchable selector works in any order, and the store grid uses its compact descending axes. `LensVariantGrid.addButtonLabel` is an optional presentation prop with the existing store wording as default. Prototype-only Tailwind sources and scoped CSS render these components without the app shell. The prototype imports styles/workspace.css directly for admin tokens, mapped to semantic Rx component colours.

`src/features/rx-order/prototype/` is a standalone Vite root, launched with `npx vite --config src/features/rx-order/prototype/vite.config.mjs`. It has seeded catalogs, one selected layout, customer/admin presentation, shared supplies rendering, gated power matrices, barcode keyboard entry and a simulated slim camera target. No app routes, environment loading, API clients, storage or real order operations are used. The regular app build excludes this entrypoint; standalone build output goes under `node_modules/.cache/stock-order-prototype`. Refresh clears all state. The merged required patient/order reference and per-pair prices are prototype assumptions to review before production integration. See its README for seeded scenarios and limits.

RX stock/supplies ordering shares the existing stock catalog, draft and release hooks with `/admin/orders/stock-orders`; the standalone builder has not been replaced. Runtime pair/eye conversion is described above. `metadata.opc_by_eye` supplies chiral side-specific OPCs. Only item selection and review are modal; identification and lines stay visible.

`useStockOrderCatalog(accountId)` supplies published, account-priced stock lenses, supplies and addon/service products. Patient/name and tracking reference are now merged into one required field; no independent optional patient value is stored in instructions.

Rx sidebar alignment (2026-10-17): AccountLayout uses normal-flow `relative` positioning for the sidebar only on `/profile/rx-order`. The bounded content row is already stationary; inheriting other routes' `sticky top-16` makes its overflow container push the menu down 64px. Other routes keep that sticky offset. Form scrolling remains owned by RxForm.

## Uncut frame supply and Rx introduction — 2026-10-17

`form/types.ts` exports `frameSourceForScope`: uncut jobs use `Uncut`; other scopes preserve a meaningful supplied-by value or default to customer shipping. Default values, job-scope transitions, loaded orders, built orders and folded summaries use that rule. FrameCard renders a disabled Uncut field for uncut jobs and the normal supply selector for full glaze; remote retains its hidden supply field. `PortalRxOrderForm` passes the introduction to RxForm so it scrolls with the form while LensAssistantSection keeps only the fixed page title.

## Portal Rx scroll frame — 2026-10-17

`AccountLayout.tsx` bounds only `/profile/rx-order` to the viewport; `LensAssistantSection.tsx` holds the title above the scrollable RxForm root. Portal toolbar and steps form one sticky group. `form/RxStickyLayout.tsx` uses ResizeObserver for the actual frame/control heights, setting `--rx-controls-height`, `--rx-quote-top`, and `--rx-quote-max-height`. QuotePanel uses those values at `lg` and above, with internal scrolling for long quotes; section jump margins clear the pinned group. Admin falls back to its existing offset and phones retain their fixed total bar. The layout observer never changes form values or initiates saving.

Pricelist education ownership (2026-10-17): `src/data/progressiveProducts.ts` and `photochromicProfiles.ts` are shared by their public guides and `components/account/pricelistEducation.ts`. `PricelistDesignInfo.tsx` owns click/keyboard design popovers with guide links; the assigned grid wraps treatment accordion triggers in tooltips. The pencil is a 10px glyph in a 28px visual button with a 44px pseudo-element hit area; Save/Cancel keep their existing touch sizing. Shared public data stays under `src/data` so the existing search-index generator follows it.

Pricelist tablet/currency ownership (2026-10-17): `RxPricelistCell.tsx` owns compact/tap behavior, `PriceOverrideCell.tsx` increases editor touch targets only with controlsVisible, and `pricelistCurrencies.ts` merges the safe configured-rate RPC with existing indicative EUR/XCD constants. Display conversion uses amount * source BBD-per-unit / target BBD-per-unit; CSV uses numeric converted amounts. Configured rates win, estimates are labelled, transaction currency and business-wide rates remain unchanged.

## My Orders invoice line totals — 2026-10-17

`MyOrdersSection.tsx` uses the same `InvoiceLines` table in lab-order and delivery-invoice dialogs. Total (BBD) adds the displayed line amounts once in integer cents, including credits/zero lines, and shows a dash if any amount is unavailable/non-finite. It is a line sum, not the invoice-header balance. Focused regression command: `npx vitest run --coverage=false src/tests/unit/orderInvoiceLines.test.tsx src/tests/integration/portalMultiAccountAccess.integration.test.ts`.

## Pricelist lens popup and draft handoff — 2026-10-17

The matrix uses `components/account/RxPricelistCell.tsx` for hover/tap/keyboard details, actual Rx picker labels, retail-price editing and a gated Start Rx order action. `pricing/pricelistLenses.ts` resolves each matrix row's selected `lens_id` through confirmed `lens_alias_map` links, preferring its primary alias. It never broadens to other lenses sharing the band. Unresolved or ambiguous mappings remain unavailable; the Rx form's canonical tie-break is retained. The existing catalog hook is queried once for the pricelist, not per cell. `/profile/rx-order?lens=<alias>` seeds a fresh form through `prefill/pricelistLens.ts`; account pricing is loaded normally, never trusted from the link or retail override. Existing saved-order parameters win; absent catalog matches show a notice. The ordinary 1.5-second autosave creates the draft, so browser verification of the live start action needs an approved hosted-draft write.

## Rx/pricelist annotation ownership — 2026-10-17

The active form is `src/features/rx-order/form/RxForm.tsx`. Its portal Print order action mounts `PrintSheet` without explicitly saving; admin Save & print still saves first. Its independent 1.5-second autosave creates a hosted draft from typed live inputs, so use `/admin/orders/rx-test` in Fixtures (no network) mode for synthetic browser checks. `QuotePanel` mounts the client-only gross-margin estimate only when price is visible, ready and fully priced. `AssignedPricelistsSection` owns the teal `secondary` accordion headers and matrix tooltips; the data has no reason code for missing combinations, so tooltip reasons remain conditional.

## Homepage wording ownership — 2026-10-17

`src/components/home/HomePage.tsx` owns section headings and audience-specific introductions. `src/components/home/homeContent.ts` owns `lensExplorer`; `patientLensExplorer` is its first two entries, so category-title edits apply to both homepage views. Keep the existing responsive heading/grid styles for copy edits. Regenerate public search prose with `npm run search:index`, then verify with `npm run qa:search-index`.

## Codex one-click dev preview — 2026-10-13

The project menu action `Dev Preview` is configured in `.codex/environments/environment.toml` to run `npm run dev -- --host 127.0.0.1 --port 5173 --strictPort --open`. It serves the current worktree, opens the local browser, and does not build or deploy. Port 5173 must be available.

## Atlas standard page width — 2026-10-13

Standard-width Atlas headers and article bodies use `max-w-[920px]` with `sm:px-[5px]`; below `sm`, the existing 24px horizontal inset remains. The authenticated shared-page reader follows the same rule. Full-width page behavior is unchanged. Layout classes are owned by `AtlasWorkspace.tsx`, `components/PageHeader.tsx`, and `components/SharedPageViewer.tsx`.

## Email reply quote — 2026-10-13

`EmailPage.tsx` builds both sanitized HTML and plain-text quotes from the selected message. `ComposeDialog.tsx` previews the HTML in the sandboxed `EmailBody` iframe and `emailHtml.ts` appends it after the response and signature when sending. The current message's embedded prior correspondence survives; separate messages are not fetched as a thread. Inline `cid:` images still lack outgoing attachment rewriting. No bridge API or permission change.
## Email search and ribbon — 2026-10-13

On `/admin/email`, `GlobalSearch.tsx` searches accessible inboxes through the existing authenticated mail bridge `status` / `folders` / `messages?q=` endpoints and places those results ahead of site results. The ribbon's search still targets the selected folder. `EmailPage.tsx` uses a ResizeObserver to keep folder search and Sync on the same ribbon row and expose overflow actions only at narrower widths. No new bridge API, environment variable, permission, or storage path is involved.

## Pricelist readiness email boundary — 2026-10-13

`admin-user-management` invokes `customer-onboarding` to assign the default template pricelist after create/invite. Normal onboarding returns assignment status and never queues the welcome-pricelist email. The template and scoped email-pipeline smoke path remain available, but a customer-facing pricing announcement requires a separate explicit request after the intended list is assigned. The invite email is a distinct Supabase Auth message.

## Atlas page identity and launcher favorites — 2026-10-07

Title changes own the stored slug; published draft title edits defer the URL until Update. Null legacy slugs remain unfilled. Rename transitions start before refetch. The host registers LauncherFavorite; saved pins use the existing legacy admin wiki URL with articleId as stable identity, and launcher display resolves current page data through AtlasSource. Browser titles and shared ID-bearing links now track the saved page. Old slug-only links lack durable aliases. No new service, environment variable or schema.


CRM follow-up (2026-10-07, local source): contact Places lookups now use Places API (New) searchText and details endpoints, header credentials and explicit field masks. Business-name similarity is scored separately from location search context; ambiguity thresholds stay intact. Manual research combines Google Places listing details with OpenAI cited web sources when configured, records one attempt per provider, and shows unavailable/failed providers alongside successful results. Google errors count as failed enrichment rather than Nothing new found, including responses from older deployments. Scheduled enrichment remains Google-only. crm-enrich-contacts was deployed through the user-authorized Lovable chat; server logs verify version 94 live. Lovable sandbox edge-smoke passed all 47 functions and 3 probes; the local command failed to connect throughout. The authenticated Specs Optical research request reached Places API (New) but returned three equally named matches and HTTP 502 without contact changes. OPENAI_API_KEY is not configured, so no OpenAI call ran. One earlier UI preparation click reached the old legacy endpoint and was denied. No further lookup, Google configuration or credential changes were made. Frontend publication and successful combined-provider verification remain pending.


## Doc Studio established runtime — 2026-10-07

The exact established layout is public/ds/studio.html + precompiled studio-logic.js mounted by DocStudioEmbed, separate from the native v2 gateway. Generic shell div radii affect label children, so square labels must explicitly reset descendants. Signatures use inline email tables, hosted signature-logo.png, dual clipboard formats and dependency-free 3x canvas exports. Publish the new PNG asset with the app before external HTML use; clients may block remote images. No new service/connector/environment variable. Port 8081 serves this checkout. See src/features/admin/doc-studio/CONTEXT.md and docs/doc-studio-signature-compatibility.md.

## CRM editor additions (2026-10-07, local source)

Editable company selection and email-list normalization live in `src/features/admin/crm/CompanyCombobox.tsx` and `src/lib/contactEmails.ts`. Save preserves the editor and persisted ERP links; Save & Close closes after the whole pipeline. `PublicWebResearch.tsx` calls manual `mode: research` on `crm-enrich-contacts`, with server-only `OPENAI_API_KEY` and source suggestions. No automatic person-profile writes occur. Innovations remains one-way; salesperson producer mapping and reverse writes are pending. See `docs/crm-contact-editor-follow-up.md` before release or integration changes.

- Repository: `classicitbb/optilens-1c39be6c`
- Default branch: `main`
- Last verified: 2026-09-11
- Role: Active Classic Visions / OptiLens hosted web platform
- Business owner and production approver: Russell Hunte
- Current-work source: `STATUS.md`

## Verified identity and purpose

This repository is the source synchronized to the connected Lovable **Classic Visions** project and is linked to the hosted application on Vercel.

It contains the public wholesale website, store, customer portal, administration, pricing/catalog, CRM, helpdesk, knowledge, document, and copilot surfaces. Customer-safe cloud features may integrate with OptiLens Local through controlled contracts; hosted code must not directly access private on-premise databases.

## Verified stack

Evidence: `package.json`, `.nvmrc`, repository configuration, and project documentation.

- Node 20 or 22; contributor default 22.
- npm 10 and `package-lock.json`.
- React, TypeScript, Vite, React Router.
- Tailwind CSS and shadcn/Radix UI.
- TanStack Query, Zustand, React Hook Form, Zod, Tiptap, Recharts.
- Supabase database/auth/storage/functions.
- Lovable synchronization and Vercel hosting.

## Commands

| Purpose | Command |
|---|---|
| Runtime | `nvm use` |
| Install | `npm ci` |
| Develop | `npm run dev` |
| Double-click local preview | `launch-site.bat` (legacy alias: `launchsite.bat`) |
| Build | `npm run build` |
| Lint | `npm run lint` |
| Test | `npm test` |
| PR checks | `npm run qa:pr-checks` |
| Unit tests | `npm run test:unit` |
| Integration tests | `npm run test:integration` |
| End-to-end tests | `npm run test:e2e` |
| Smoke checks | `npm run qa:smoke` |
| Edge smoke | `npm run qa:edge-smoke` |
| Seedance 2.5 example | `npm run higgsfield:seedance` |
| Create a migration | `supabase migration new <descriptive_name>` |

Use the more specific validation matrix in `AGENTS.md`.

The local-preview launcher selects the supported Node 22/npm 10 toolchain,
builds the checkout, and serves a strict local port (8080 by default). Set the
`PORT` environment-variable name before launch only when an alternate local
port is needed.

## Sources of truth

- Admin attention alerts mount once inside `AdminTopBar`, beside `NotificationBell`, for both AdminLayout and AtlasAdminFrame. The compact count opens a right-aligned Radix popover; dismissal only closes local presentation state. Existing alert qualification, polling, sound and persisted Snooze are owned by `useOperatorAttentionAlerts`.

- Work status and unfinished functionality: `STATUS.md`.
- Router: `src/App.tsx`; route modules: `src/routes/**`.
- Route metadata: `src/config/routeRegistry.ts`.
- Admin navigation: `src/features/admin/core/config/apps.ts`.
- Feature context: `src/features/<name>/CONTEXT.md`.
- Database and functions: `supabase/**`.
- Hosting behavior: `vercel.json`.
- Detailed architecture: `docs/architecture/README.md`.

## Current work

Do not duplicate or freeze the active list here. Read and update `STATUS.md`; it currently records partly finished portal copilot, deployment, MCP, and catalog-editor work as well as known catalog/preview defects.

## Durable constraints

- Branch reviews must distinguish merge-base diffs from the actual resulting tree: several October feature heads contain equivalent commits already on main. Preserve newer schema/function configuration when reconciling ancestry. `qa:smoke` reads the modular admin router; its Windows server cleanup must terminate only the spawned process tree.

- Doc Studio's preview toolbar uses inline SVG action icons and shared `public/ds/preview-toolbar.css`, loaded by both `studio.html` and the native mount. Keep labels, status and action groups wrapping; do not restore fixed toolbar height or font ligatures for its icons.

- Profile statements and Admin > Finance > Statement Delivery share
  `StatementPrintDocument` for their statement layout. Keep the admin preview
  bound to the selected statement and its `statement_lines_public` rows; keep
  transaction rows and closing blocks intact across print page breaks.

- Doc Studio mounts natively through `DocStudioEmbed.tsx`. Admin grid styles must not reach its presentation tables. Letter header/footer builders serve preview and Word; `ltRule` and `ltSpacing` belong in Studio and Copilot content keys. Letter typography stays fixed while spacing is selectable. Focused command: `npx vitest run --coverage=false src/tests/unit/docStudioLetterhead.test.ts src/tests/unit/managedEmailPayload.test.ts`.

- Native ordering direction (plan only): custom prescription lenses enter at
  `/profile/rx-order`; stock lenses and all other catalogued products enter at
  `/store`. The access and customer-ownership work required to make the Rx form
  available to every signed-up customer with an authorized membership is in
  `docs/lablink-to-native-ordering-plan.md`. The current approved-customer gate
  and linked-account requirement remain in force until approved implementation.

- The portal Rx form is owned by `src/features/rx-order/embed/` (markup, CSS,
  engine); `src/components/account/AccountLayout.tsx` owns the portal page's
  outer width. The dev-only `/dev/rx-order` route mounts the same engine with
  fixture catalog data for read-only local UI review. Persisted `cv.rxorder/1`
  Chemistrie clips must be normalized when options change so drafts remain
  editable. Until a priced catalogue and fulfillment contract exist, selected
  Chemistrie clips travel as lab instructions in `delivery.notes` and the
  quote's `notes_customer`; they do not create SKU or quote lines or change the
  live quote total.

- Privileged routes require the correct guard.
- Viewer/customer paths must not expose product cost.
- Website pricing source changes must be explicit.
- AI cannot invent prices, approve commercial terms, promise delivery, or send unapproved customer messages.
- AI spend source uses an admin-only ledger and manual billing snapshots; it
  has no historical request-cost data before migration and Edge deployment.
  Keep Lovable editor credits distinct from Lovable AI gateway charges. See
  `docs/ai-spend-monitoring-plan.md` before adding a balance or forecast.
- Keep route declarations, metadata, navigation, authorization, and tests synchronized.
- Pricing editors are version-scoped: select a version at
  `/admin/pricing/pricelists`, then edit `rx`, `stock`, or `supplies` at
  `/admin/pricing/pricelists/:versionId/:section`. Generic/legacy pricing URLs
  are compatibility redirects to the selection table and must not silently
  choose a version.
- Maintain one shared wiki renderer.
- Record environment-variable names only; values remain in approved secret stores.
- The server-only Higgsfield Seedance example loads `HF_CREDENTIALS` from the
  ignored `.env.local` file. Its execution creates a billable generation and
  must never be moved into browser-delivered code.
- Price overrides declare their owner through `override_source`: operator edits are `manual`; only percentage materialization writes `bulk_adjustment`. Metadata-only pricelist saves must not call materialization.
- Gatekeeper route/polling state is database-controlled and production-only. Only pre-POST Rx failures can return to the Innovations queue; stock or ambiguous post-start failures require review.
- Rx mount payloads use `plastic`, `metal`, `grooved`, or `rimless`. Restore
  compatibility maps historical `full` to `plastic` and `supra` to `grooved`;
  assistant handoffs must emit only the current values.

- Doc Studio email-health dismissal is local to a tab session (`docstudio-email-health-dismissed`). Polling continues while hidden; status/latest-attempt/rate-limit changes show the banner again. Only attempt identity is stored, without recipient/error text.

## Iris wiki formatting

Atlas parses generated Markdown with unified / remark-parse / remark-gfm into canonical wiki blocks. Iris replies and proposal previews use WikiArticleRenderer; accepting a selection inserts structured Tiptap content and retains marks. Never flatten accepted proposals into a plain string. Existing malformed drafts require a separate approved hosted edit. On Windows, regenerating platform facts and the public search index can resolve CRLF-only drift without a semantic Git diff.

## Atlas layout and sharing contract — 2026-10-08 (production release)

Title edits no longer change page identifiers: new UUID slugs, unchanged existing slugs, stable ID fallback for null-slug rows, and separate generated shared-link tokens. AtlasSource owns explicit sharing state and administrator access history. Website route /shared/pages/:token is sign-in-only and read-only; an audited database RPC returns only active published content for an enabled token. Forwarded links work for any registered authenticated account; no recipient assignment or profile listing. Draft, inactive, locked and secret-bearing pages are denied. Existing help_articles policies remain unchanged. The named sharing migration is applied and hosted grants/RLS are verified.

Atlas browser preferences now write synchronously and merge the latest stored snapshot across consumers/tabs. Sidebar keys include user ID and never import ownerless legacy values. Sidebar settings are browser-local; page width uses the prepared nullable full_width column after migration, with browser-local fallback beforehand. Native storage events refresh other tabs. Email confirmation uses getAuthEmailRedirect, which validates same-origin destinations; Auth passes the existing requested route to signUp.

SQL regression command: node scripts/test_atlas_sharing_sql.mjs, using PGlite 0.5.8 installed separately and ATLAS_SQL_TEST_MODULE_PATH for module resolution. It checks actual migration SQL in a minimal isolated PostgreSQL fixture, not the full hosted schema. No new service or credential. The approved Atlas migration/frontend release is complete; target-specific live sharing/signup checks and provider redirect-allowlist verification remain unperformed.


Production release (2026-10-08): Atlas-only commit 7f2b3d0a was built from the previously deployed main commit cab43199 in an isolated release checkout, preserving the original feature branch and its unrelated commits. Vercel preview and production builds reached READY; the custom-domain production alias serves the Atlas release. Only migration 20261008183727_atlas_shared_pages.sql was applied and recorded in migration history. Hosted metadata confirms nullable boolean full_width, RLS on both new tables, fixed-search-path definer functions, authenticated execution only, no anonymous table reads or direct authenticated writes, and unchanged help_articles policies. No Edge Function source/config changed, no all-functions deployment or email smoke was triggered, and no page sharing was enabled. The sharing and access tables remain empty.

Hosted browser checks: the existing signed-in account opens Atlas and a published page; Share loads explicit Enable sharing and an empty Recent access table without a write. An unassigned token returns unavailable without content or an audit row. Sidebar resize from 244 to 260 pixels survives a reload; the original 244-pixel preference was restored. Local release-checkout validation passes 111 focused Atlas/routing/auth tests, 41 isolated PostgreSQL checks, TypeScript, lint (0 errors), build, qa:smoke and qa:pr-checks. Generated-file checks required CRLF normalization with no semantic source diff. The earlier full-suite snapshot has one unrelated unchanged Copilot source-string assertion failure; no full-suite pass is claimed.

## Iris visitor conversations — 2026-10-09 (production release)

Public starter prompts now give contextual frame/coating/policy guidance and a relevant follow-up instead of account counts or weak product matches. Account lookup requires a record-specific intent; sign-in alone does not identify a public visitor as a dispenser. Generated answers are included in subsequent conversation context. The lens guide retains audience and supplies use-specific education, prescription/measurement limits and retailer links without promising an automated prescription match. Search the site uses the existing grounded companion-assistant path; legacy web action types remain compatible but no longer call the retrieval-free, 400-character companion-web-search endpoint. No new service, environment variable, schema or authorization change. User approved publication; main commit 631870c6 reached Vercel READY and the custom-domain production aliases. Live browser confirms contextual starters, guide, site-search scope and a generated frame conversation with a simplified follow-up. Generated replies can still add unrequested product suggestions and citation-number mismatches; the server endpoint was not changed.

## Portal support sends — 2026-10-09 (local source)

CustomerOrdersPanel life-buoy questions use the signed-in staff owner and the selected contact as partner_contact_id; notification now defaults on. Person/company audience rules remain unchanged. Ticket creation writes helpdesk_tickets directly, followed by a timeline event; helpdesk-email handles optional staff-to-contact notifications. A failed event or notification must not turn a persisted ticket into a failed submission or encourage duplicate creation. Notification errors and skipped recipients now warn visibly. Iris retains failed request drafts, exposes submissionError inline and guards concurrent form sends. Both forms use mobile input text and 44px send controls; the admin dialog bounds height with dynamic viewport units and scrolls.

Hosted read-only inspection confirms ticket/event grants and RLS allow existing staff and eligible self-owned portal creation. No schema, authorization, Edge Function or environment-variable change. The exact original production failure remains unconfirmed without a named approved send; frontend release and actual email delivery still require approval.


## Admin mobile navigation and capture - 2026-10-28

Local source: AccountTopBar shows an admin-only dashboard link beside the mobile-sheet username; MyAccountSection makes the admin role a dashboard link. Shared AdminTopBar keeps applications, branding, back, search, notifications, operator attention and avatar below 768px; New, annotation, contextual help and settings move to the avatar menu, which already contains themes and account actions. AdminSidebar uses the existing accessible Sheet on mobile, initially closed, with an edge tab, no pinned state, and dismissal on outside tap, Escape, link click, navigation or viewport change. Desktop behavior is retained.

RxCapturePage adds a rear-camera input and repeated-photo action alongside the existing multi-file picker/drop/paste intake. Each file creates its own capture; customers must be selected first. Touch controls are larger and filenames wrap. Idle lists poll every 15 seconds (three seconds while reading) for captures from another device. Existing admin route guards, data permissions, storage and extraction APIs are retained. No new service, environment variable or database change.

Mobile admin search follow-up (2026-10-28, local source): GlobalSearch collapses to a search button below 768px. Opening focuses a 16px input and shows viewport-wide results beneath the topbar; labels wrap and results scroll within 60dvh. Outside tap, close button, Escape and navigation dismiss it; Escape/close restore button focus. Desktop retains its inline input and Ctrl+K. Search permissions and data sources are unchanged.

Order transmission and supplementary invoices (2026-10-28): unpriced published stock items carry price_pending and lab hold notes; account-only prices, Gatekeeper default and server-driven auto-transmit for new submissions, admin switch with manual mode, and staff-issued itemised BBD invoices payable separately from the customer cart. Website shipping transitions are blocked for unpaid extras/unquoted submissions. Test fixtures and historical drafts are not auto-sent. Existing payment settlement and access controls remain authoritative. See docs/order-transmission-and-extra-invoices.md for operational limits and verification.

Homepage quick-start and returning-customer presentation are documented in src/components/home/CONTEXT.md. Keep its 44px handle spacer aligned below the existing 64px public header; portal identity affects presentation only.

### CRM country, activity and stage contracts

The Contacts editor sets both `country` and the existing country-name field `country_code` when a country is selected. Contacts and ERP Accounts offer a country filter and exact account number search. The CRM board stores Dormant as `contacts.stage = 'dormant'` under the existing pipeline requirement. Apply the Dormant constraint migration before enabling the board's new stage in a hosted environment.

MCP task creation maps the task label to the existing note channel with a planned state. The title is stored in `activities.activity_type`. Scheduled activities use `planned` and keep their timezone-aware due date. Unscheduled notes use `inbox`. Activity list filters accept the legacy open/done aliases. MCP search accepts an exact account number or country and returns identity and location fields for filtered requests.
## 2026-11-20 — Classic Visions MCP and Live

MCP 0.5.0: 28 tools, bounded review_crm_organization and tests for OAuth metadata/anonymous challenge. `npm run mcp:check` uses MCP_SERVER_URL; `npm run mcp:generate` uses existing SUPABASE_PROJECT_REF. Caller OAuth/RLS and existing approval policy remain unchanged. See docs/classic-visions-mcp.md.
