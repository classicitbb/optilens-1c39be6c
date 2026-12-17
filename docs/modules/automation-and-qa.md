# Automation and QA Module Docs

## 2026-12-17 — Checkout price check and sign-in-only guide text

`scripts/generate_public_content_index.mjs` skips the three sign-in-only guide routes. `src/tests/unit/gatedGuides.unit.test.ts` fails if guide text returns to those page files or the index; `src/tests/unit/checkoutServerPrices.unit.test.ts` checks the order routine validates prices before its first write.

## 2026-11-26 — Dependency security maintenance (local)

The dependency audit uses scripts/dependency-audit-scope.mjs for lockfile classification. Optional-or-dev is not proof of deployed use. High/critical findings continue to fail for every scope; unit tests exercise the CLI failure gate with synthetic advisory output.


## 2026-10-30 — Payroll engine tests and workbook parity

`src/tests/unit/payrollEngine.test.ts` pins the engine to BRA Policy Note OGC No. 001/2026 worked examples ($335.42 and $1,052.09 monthly PAYE), the NIS ceiling, R&R exemption, loan caps and net pay splits. `payrollWorkbookParity.test.ts` is skipped unless `HR_PARITY_JSON` points to an export from `scripts/hr/export_workbook_parity.py`; it requires NIS to match the workbook exactly and R&R within one cent, and writes a PAYE gap report to `HR_PARITY_REPORT` when set.

## 2026-10-29 — Salary workbook importer

`scripts/hr/import_salary_xlsx.py <workbook> <out.sql> --year YYYY` reads each employee sheet by label (sheet layouts differ), emits idempotent inserts keyed on `employee_no` CV-NN, and records the PAYMENTS columns and loan figures as an HR-only note instead of guessing pay items. It stubs numpy before importing openpyxl so a broken numpy install does not block it. Stdout lists only employee numbers and amounts.

Local Supabase development proxy (2026-10-20): scripts/vite-supabase-proxy.ts configures the fixed upstream and loopback/origin/path guard. TLS uses trusted Node/system roots and remains verified. Source tests cover forwarding, guards, session-token retention and cancellation. Live no-token proxy checks must return upstream 401; an Origin not allowed transport failure is a regression.


## 2026-10-05 — Branch integration smoke verification

The admin smoke harness reads route declarations from `src/routes/admin/AdminRoutes.tsx` and separately checks the protected shell in `src/App.tsx`. Canonical CRM pages, compatibility redirects, runtime logging and role guards remain asserted. JSX assertions ignore layout whitespace. Windows cleanup terminates only the spawned server tree; `--strictPort` prevents a leftover process from substituting for the build under review.

## 2026-08-27 — Enrichment capability in the generated platform facts

- `scripts/generate_copilot_platform_facts.mjs` also reads the tool names in `supabase/functions/_shared/copilot/enrichmentTools.ts` and advertises them in the always-on tier-1 context, separately from the read-only lookups because they write.
- If the Copilot stops offering to enrich a contact, check that line first: the tool list is read from source, so a renamed tool silently drops out of the prompt until `npm run copilot:facts` is re-run. `npm run qa:copilot-facts` fails the PR when the committed artifact is stale.

## 2026-08-27 — Copilot platform-facts generation

- `scripts/generate_copilot_platform_facts.mjs` builds `supabase/functions/_shared/copilot/platformFacts.generated.ts` from `src/features/admin/core/config/apps.ts`, `supabase/functions/_shared/copilot/adminResources.ts` and the hand-maintained `platformFacts.source.ts`.
- It bundles those modules with esbuild rather than parsing them, stubbing `lucide-react` as CommonJS so `apps.ts` can be imported without its icons.
- Its route slugs deliberately mirror `buildContextOptions()` in `src/lib/adminContexts.ts`. If that transform changes, page context silently stops resolving — an integration test compares the two tables.
- The always-on tier-1 context is capped at 6000 characters. The cap is a drift guard, not a target: when it trips, move detail into `PLATFORM_RESOURCE_DETAIL` and let the `get_platform_facts` tool serve it, rather than trimming real content.
- `npm run copilot:facts` regenerates; `npm run qa:copilot-facts` fails when the committed file is stale and runs inside `npm run qa:pr-checks`.

## 2026-08-13 — Windows admin smoke process launch

- `scripts/admin_smoke_and_error_checks.mjs` starts npm through the active Node executable and `npm_execpath` when available, avoiding Windows `spawn npm ENOENT` and `.cmd` `EINVAL` failures.
- The smoke route matrix includes `/admin/copilot`, so a production preview must return the admin shell for the new route before source assertions run.

## 2026-08-12 — MCP deployment artifact generation

- `scripts/generate_mcp_function.mjs` bundles `src/lib/mcp/index.ts` into the portable `supabase/functions/mcp/index.ts` artifact for the explicit `SUPABASE_PROJECT_REF` target.
- Run `SUPABASE_PROJECT_REF=<target> npm run mcp:generate` before a manual MCP deployment. The normal Vite build and Vitest configuration intentionally do not generate this file.
- `scripts/deploy_supabase_functions.mjs` and the edge-function GitHub workflow generate the artifact immediately before deploying MCP, preventing a local test run from producing an unusable filesystem import.

## Purpose
This module covers repository automation scripts in `scripts/**`, including PR checks and quality gates.

## Documentation update requirements
When changing automation behavior, update:
- `CHANGELOG.md`
- `docs/release-notes.md`
- `docs/help/dev-workflow-help.md`
- `docs/bugs/automation-bug-reports.md`

## Guard reference
- `scripts/check_doc_symmetry.mjs`
- `docs/ai/module-doc-index.json`

## 2026-07-13 — Product-cost RLS migration audit

- `npm run security:product-cost-rls-audit` scans migrations added after `20260713150000_product_cost_rpc_access_and_audit.sql` and fails on direct `SELECT` grants for `anon`/`authenticated` or SELECT policies that do not require `has_edit_role()` on `addons`, `lenses`, or `supplies`.
- The command is part of `npm run qa:pr-checks`, which is required by the PR validation workflow.
- With `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` set, it also invokes the live `audit_product_cost_rls()` database RPC; it must return no rows.

## 2026-05-27 — npm lockfile and Vercel header sync checks

- `scripts/check_lockfiles.mjs` enforces the npm-only repository contract by requiring `package-lock.json` and rejecting both `bun.lock` and `bun.lockb`.
- `scripts/sync_vercel_security_headers.mjs --check` validates that `vercel.json` edge headers match `security/http-header-policy.json`.
- `npm run qa:pr-checks` now includes the Vercel header sync check so deployment config drift is caught before merge.
- To intentionally refresh Vercel headers after editing the security policy, run `node scripts/sync_vercel_security_headers.mjs`, review `vercel.json`, then run `npm run qa:vercel-headers`.

## 2026-04-13 — Wiki build-version validator Windows path fix

- `scripts/validate_wiki_build_versions.mjs` must resolve its own script directory through `fileURLToPath(import.meta.url)` rather than `new URL(import.meta.url).pathname`.
- On Windows, using `.pathname` can duplicate the drive prefix and produce invalid paths such as `C:\C:\...`, which breaks `qa:wiki-build-version`.
- Expected behavior: `npm run qa:pr-checks` should validate wiki build metadata successfully on Windows and POSIX environments without path normalization workarounds.

Atlas sharing SQL regression (local only): scripts/test_atlas_sharing_sql.mjs executes the actual migration in isolated PostgreSQL WASM (PGlite 0.5.8) with minimal auth/table/policy fixtures. Install PGlite separately and set ATLAS_SQL_TEST_MODULE_PATH to its directory package.json for module resolution; then run node scripts/test_atlas_sharing_sql.mjs. No hosted connector or data write is involved. Focused frontend command: npx.cmd vitest run --coverage=false src/tests/unit/atlas src/tests/integration/atlasRouteAccessibility.integration.test.ts. See docs/agent/HANDOFF.md for release gates and verification limits.

PBX agent (2026-10-24, local source): `scripts/pbx-agent/pbx_agent.py` polls `pbx-agent` over HTTPS, starts click-to-call via `asterisk -rx` and uploads recordings made after its first start. `edge_functions_smoke.mjs` treats `pbx-agent` as a no-CORS function. Verified against a stub server and fake `asterisk` only; install and settings in `docs/pbx-calls-setup.md`.

2026-10-28 QA maintenance: retain the legacy admin lens-assistant URL as a redirect to Rx Rules; the smoke harness now checks the current Forgot password button text. Route/source contract tests follow the current explicit aliases and live-data field projections, while launcher pins now forward context-menu trigger props and are found by their disambiguated accessible link names. Validation remains enabled; no gates were removed.

PBX call panel (2026-10-30, local source): the agent reports website calls with the `sync` action (`ringing`, `calling`, `connected`, `ended`) and applies staff controls it receives in the reply. Verified with a fake `asterisk` and stubbed function calls only.
## CRM release smoke verification — 2026-11-06

The admin smoke harness now verifies the current admin-only pricing publisher and its existing legacy redirect after the CRM proposal editor retirement. Optional SMOKE_EXISTING_SERVER=1 reuses the running listener chosen by SMOKE_PORT; it never starts or stops that listener. All route, wiring, redirect and role checks still run. Startup/transform output is captured only when the harness starts its own server. This prevents a parallel smoke server from replacing the active preview's optimized dependency cache.


PBX agent over AMI (2026-11-09, local source): the agent talks to Asterisk's manager interface on port 5038 instead of `asterisk -rx`, so it can run on a LAN machine. Settings may come from `pbx-agent.env` beside the script (gitignored). Exercised against a fake AMI server speaking the wire protocol; not run against the real PBX.
## 2026-11-20 — Classic Visions MCP and Live

`npm run mcp:check` uses MCP_SERVER_URL for anonymous HTTPS metadata and 401 challenge checks. `mcp:generate` no longer prints the project reference. Neither command proves user authorization; deployment requires approval and subsequent qa:edge-smoke.
