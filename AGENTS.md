# AGENTS.md

## Start here — orientation sequence

Read in order.

1. **`STATUS.md`** (root) — always read this first. Current work, known bugs, do-not-touch zones.
2. **`src/features/<name>/CONTEXT.md`** — read the CONTEXT.md for the specific
   feature you are working in. Each one is ~30 lines.
3. **Deeper docs** — fetch only if the task requires it:

| Need | File |
|---|---|
| Catalog editor full behavior spec | `docs/catalog-editor-current-behavior.md` |
| Routing architecture | `plan.md` |
| Route registry (source of truth) | `src/config/routeRegistry.ts` |
| Design constraints | `classicvisions_design_philosophy.md` |
| AI assistant architecture | `docs/ai-knowledge-assistant-architecture.md` |
| Architecture overview | `docs/architecture/README.md` |
| Module doc index | `docs/ai/module-doc-index.json` |
| Office↔cloud ERP sync (innovations-sync): auth contract, entity checklist, deploy gotchas | `supabase/functions/innovations-sync/AGENTS.md` |

## Scope discipline

- Only read files in the feature folder you are tasked with.
- Rx workspace joins separate outboxes; stock uses its release RPC. Preview never sends.
- If a task touches multiple features, read both CONTEXT.md files, then stop
  unless you hit a gap.
- For explicit repo-wide repair, dependency cleanup, build stabilization, or
  app-wide smoke/debug requests, agents may inspect and edit across feature
  boundaries as needed. Still start with `STATUS.md`, avoid unrelated refactors,
  and preserve the protected wiki/routing rules below unless the task directly
  requires coordinated changes there.

## Environment

- npm only (never switch package managers); install with `npm ci`; update `package.json`/`package-lock.json` together via npm.
- Node `20.x`/`22.x`, npm `10.x` (`nvm use`; `.nvmrc` pins 22); respect `scripts/check-runtime.mjs` and fix version drift before app code.
- On the deprecated `http-proxy` env warning, use `./scripts/npm-clean.sh <npm-args>`. The repo must work from a clean checkout.

## Validation

- Run `npm run qa:pr-checks` (or `npm run ci:pr-checks`) when your change can affect lockfile policy, doc symmetry, release-ledger state, Vercel headers, wiki build-version validation, or product-cost RLS audit coverage
- Run `npm run lint`
- Run `npm run test -- --runInBand`
- Run `npm run build`
- Run `npm run qa:vercel-headers` and `npm run test:headers` when touching `security/http-header-policy.json`, `vercel.json`, or the header sync scripts/tests
- Run `npm run qa:smoke` when touching admin routing, legacy redirects, or runtime error logging wiring
- Run `npm run qa:edge-smoke` after **any** Supabase edge function deploy, including manual redeploys triggered outside `git push` (e.g. via the Lovable chat/dashboard) — that path does not go through `.github/workflows/edge-function-release.yml`'s automatic gate, so nothing else verifies it. See `supabase/functions/innovations-sync/AGENTS.md` for the incident this rule comes from.
- Run `npm run security:product-cost-rls-audit` when touching product-cost RLS migrations or the audit script; include service-role credentials before shared-environment database-security applies

## Browser verification

- See `docs/contributing/browser-verification.md`.

## Rules

- Fix dependency and environment issues before changing app code
- Do not bypass failing checks by removing scripts
- If `qa:pr-checks` fails on release-ledger drift, run `npm run release-ledger:sync`, review the generated changes, then rerun the checks
- If `qa:wiki-build-version` fails on Windows path handling, inspect `scripts/validate_wiki_build_versions.mjs` and keep `fileURLToPath(import.meta.url)`-based path resolution intact
- Report exact failing command and root cause

# Repository agent rules

- Subdirectories have their own `AGENTS.md`; read it first. Wiki rules: `docs/wiki/AGENTS.md`.
- Stock scans share resolution; close stops camera.

## Frontend architecture and routing governance

- Treat `src/App.tsx` as the frontend shell entrypoint and keep domain split explicit: public, portal, admin, moonshot, ops.
- Centralize routes in `src/routes/**`; synchronize `src/config/routeRegistry.ts`. Each runtime page has one canonical route; aliases only redirect.
- Proxy Vercel `/~oauth/**` to `classicvisions.lovable.app` before SPA fallback to avoid OAuth 404s.
- Keep privileged areas (`/admin/**`, `/admin/moonshot/**`, `/ops/**`) behind explicit admin authorization guards.
- Keep `src/features/admin/core/config/apps.ts` synchronized with admin route assignments (no dead sidebar links).
- Do not run parallel active route systems for the same runtime surface without a migration plan and deprecation path.
- Keep website content management (Atlas, `/atlas/website`; `/admin/website/content` only redirects) and website product/store operations (`/admin/website/store`) as separate surfaces. Atlas rules live in `src/features/atlas/CONTEXT.md`.
- New routes must ship with: route registration, navigation placement, auth decision, and route accessibility tests.

- CRM public web research calls the Lovable AI Gateway via `npm:@lovable.dev/ai-gateway` (`_shared/enrichment/publicWebResearchGateway.ts`); no OPENAI_API_KEY env fallback. Why: one managed key and billing.
- WhatsApp: staff send from the one shared company number via `whatsapp-send` (connector gateway); every attempt is logged in `whatsapp_messages` (written only by the function). Inbound replies are not received. Why: connector supports one business number, outbound-only here.
- Scotia: every signed gateway form is recorded in `scotia_prepared_transactions` (oid, txndatetime, amount) via `_shared/scotia/prepared.ts`; scotia-return/notify settle only on a match. Why: the response hash does not cover oid.
- Contact undo-merge runs only via the `crm-unmerge-contacts` edge function (staff check, service-role RPC). Why: the RPC replays merge-log SQL with definer rights.
- Checkout: `place_customer_order` rejects customer cart lines priced below the server's own price (`_checkout_price_floors`, variant price, and for an Rx job `_rx_order_server_price`, a SQL port of `priceOrder`/`cellForAlias` that must change with them); staff and server code are exempt. A new way to price a cart item must be added there. Customers write Rx job rows only through `save_rx_order`. Why: prices sent by the browser are not trusted.
- Sign-in-only guides keep their text in `gated_guide_content` (signed-in read only) and render through `GatedGuide`; the page file holds layout only. Why: page files are downloadable without signing in.
