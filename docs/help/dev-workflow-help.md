# Developer Workflow Help

## 2026-12-17 — Checkout price check and sign-in-only guide text

After adding a sign-in-only page whose text must stay private, add its route to `SKIP_PATHS` in `scripts/generate_public_content_index.mjs` and run `npm run search:index`. A new way of pricing a cart item must be added to `_checkout_price_floors`, or checkout will refuse the line for customers.

## 2026-11-26 — Dependency security maintenance (local)

Use npm ci, npm run security:audit and npx vitest run --coverage=false src/tests/unit/dependencyAuditScope.test.ts to verify the patched dependency tree and severity gate. npm overrides do not control independently resolved hosted Deno dependencies.


## 2026-10-30 — Checking payroll against the salary workbook

Run `python scripts/hr/export_workbook_parity.py "<workbook.xlsx>" "<path outside the repo>.json"`, then `HR_PARITY_JSON=<that file> HR_PARITY_REPORT=<report path> npx vitest run --coverage=false src/tests/unit/payrollWorkbookParity.test.ts`. Both files hold pay figures: keep them outside the repo and delete them afterwards.

## 2026-10-29 — Seeding HR from the salary workbook

Apply both HR migrations live first (git push does not run them). Then `pip install --user openpyxl`, run `python scripts/hr/import_salary_xlsx.py "<workbook.xlsx>" "<path outside the repo>.sql" --year 2026`, apply the SQL through the Lovable MCP `query_database` tool, and delete the file: it contains NRN/NIS numbers and pay.

Local data access (2026-10-20): run `npm run dev -- --host 127.0.0.1 --port 5173` and sign in normally. Supabase HTTP traffic uses the local same-origin proxy on any loopback port, forwarding only your existing session permissions. VITE_SUPABASE_URL remains the configured project; do not paste keys into source or disable TLS verification. Node 22 can add the OS trust store when a trusted enterprise CA is installed. Static production builds retain their direct backend URLs.


## 2026-10-05 — Reviewing branch integration

Run `npm run qa:smoke` with the lockfile dependencies installed and its selected port free. It verifies the modular admin router and exits after cleaning up its own preview process tree. On a Windows CRLF checkout, regenerate platform facts, public search index and release ledger before drift checks; review Git diffs before committing generated output. See `docs/agent/OPEN_BRANCH_REVIEW.md` for integration evidence and publication boundaries.

## Contact enrichment scheduling

The two pg_cron jobs in `20260827140500_crm_contact_enrichment_schedule.sql` stay dormant until both vault secrets exist:

```bash
psql -c "SELECT vault.create_secret('<random-secret>', 'crm_enrich_scheduler_secret');"
```

Also create `crm_enrich_function_url` pointing at the deployed function, and set the same secret value as `CRM_ENRICH_SCHEDULER_SECRET` on `crm-enrich-contacts`. Run the first sweep with `?dryRun=1` and review `contact_enrichment_findings` before letting it write.

## Copilot platform facts

`supabase/functions/_shared/copilot/platformFacts.generated.ts` is generated — never edit it by hand. After changing admin routes in `src/features/admin/core/config/apps.ts`, the resource registry in `adminResources.ts`, or the hand-maintained `platformFacts.source.ts`, regenerate it with `npm run copilot:facts` and commit the result. `npm run qa:pr-checks` fails if the committed file is stale.

## Windows admin smoke check

Run `npm run qa:smoke` from the supported Node/npm toolchain. The script now launches the preview through the active npm CLI on Windows and checks `/admin/copilot` with the other admin routes before running source assertions.

## PR quality guardrails
Run the PR checks locally before opening a pull request:

```bash
npm run qa:pr-checks
```

This includes lockfile policy, documentation symmetry, release-ledger drift, Vercel security-header sync, and wiki build-version validation.

## Product-cost RLS audit

Run the migration and optional live-database policy audit with:

```bash
npm run security:product-cost-rls-audit
```

The migration audit always runs. To include the live database check, provide both `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`; the service-role RPC must return no violations.

## Lockfile policy

- This repository standardizes on npm.
- Keep `package-lock.json`.
- Do not commit `bun.lock` or `bun.lockb`; `npm run qa:lockfiles` fails when either Bun lockfile exists.

## Vercel header sync

- Run `npm run qa:vercel-headers` to confirm `vercel.json` matches `security/http-header-policy.json`.
- After changing the security header policy, run `node scripts/sync_vercel_security_headers.mjs` to regenerate the Vercel header block.

## Doc symmetry guard
The doc symmetry guard validates mapped documentation changes for code updates.

### Allowed override
Use only for exceptional cases with mandatory rationale:
- Add a changed file under `docs/bugs/` with filename containing `doc-symmetry-exception` and include:
  - `Doc-Symmetry-Override: true`
  - `Rationale: <required explanation>`
- Or set PR label `docs-exception` and include `Doc-Symmetry-Rationale: ...` in PR body metadata.

## Wiki build-version validator

- The wiki build-version validation step runs inside `npm run qa:pr-checks` via `npm run qa:wiki-build-version`.
- On Windows, the validator must derive its local path from `fileURLToPath(import.meta.url)`; if you see a path like `C:\C:\...`, the script is using URL pathname semantics incorrectly.
- When this check fails, inspect `scripts/validate_wiki_build_versions.mjs` first, then verify `src/data/wikiContent.ts` still contains valid `Build version` metadata for non-draft wiki articles.

## Editing ERP-synced CRM fields (silent no-op guard)

Direct SQL writes to protected CRM fields on `customers` and `contacts` **silently do nothing** when run from an admin connection such as Lovable MCP `query_database`. The statement reports success and `RETURNING` hands back the *old* value, so the failure is invisible unless you re-read the row.

Protected fields (preserved on both tables): `name`, `email`, `phone`, `notes`, plus `account_number`, `address`, `country_code`, `pay_by_card`, `pay_by_eft`, `eft_institution_name`, `default_payment_type` on `customers`, and `business_name`, `street`, `street2`, `city`, `state`, `zip`, `country`, `is_company`, `status`, `pipeline_stage`, `type` on `contacts`.

### Why it happens

`preserve_populated_crm_fields_on_innovations_sync()` (see `supabase/migrations/20260721190000_fix_shared_crm_sync_trigger_cross_table_field_access.sql`) exists to stop the Innovations sync from overwriting values curated in the CRM. It opens with:

```sql
IF auth.role() <> 'service_role' THEN RETURN NEW; END IF;
```

On an admin connection `current_user` is `postgres` and `auth.role()` returns **NULL**, so the comparison evaluates to NULL rather than true. The early return never fires, execution falls through into the preserve block, and `NEW.pay_by_card := COALESCE(OLD.pay_by_card, NEW.pay_by_card)` pins every already-populated field to its existing value.

Only rows carrying `innovations_customer_id` / `innovations_contact_id` are affected — i.e. anything mirrored from the ERP, which is most real accounts. Rows created directly in the CRM update normally.

### How to make the write land

Set the JWT role claim for the duration of the transaction so the guard's early return fires:

```sql
begin;
select set_config('request.jwt.claims', '{"role":"authenticated"}', true);
update customers set pay_by_card = true where id = 776;
commit;
```

Then confirm with a **separate** `SELECT` after the commit. The `UPDATE`'s own `RETURNING` clause is not proof — it reports the trigger-rewritten row.

Do not disable the trigger to force a write. If an Innovations sync runs while it is off, curated CRM values are overwritten wholesale from the ERP.

Application code is unaffected: authenticated admin/staff sessions carry a real role claim, so the Contacts and Customers screens write normally. This only bites out-of-band SQL.

Atlas sharing SQL regression (local only): scripts/test_atlas_sharing_sql.mjs executes the actual migration in isolated PostgreSQL WASM (PGlite 0.5.8) with minimal auth/table/policy fixtures. Install PGlite separately and set ATLAS_SQL_TEST_MODULE_PATH to its directory package.json for module resolution; then run node scripts/test_atlas_sharing_sql.mjs. No hosted connector or data write is involved. Focused frontend command: npx.cmd vitest run --coverage=false src/tests/unit/atlas src/tests/integration/atlasRouteAccessibility.integration.test.ts. See docs/agent/HANDOFF.md for release gates and verification limits.

PBX agent (2026-10-24, local source): to install or debug the FreePBX agent, follow `docs/pbx-calls-setup.md`. Check `journalctl -u pbx-agent`; the dialplan context, dial prefix and recording file names must be confirmed on the real PBX.

2026-10-28 QA maintenance: retain the legacy admin lens-assistant URL as a redirect to Rx Rules; the smoke harness now checks the current Forgot password button text. Route/source contract tests follow the current explicit aliases and live-data field projections, while launcher pins now forward context-menu trigger props and are found by their disambiguated accessible link names. Validation remains enabled; no gates were removed.

PBX call panel (2026-10-30, local source): apply `20261030120000_pbx_call_controls.sql` after the first PBX migration, redeploy `pbx-calls` and `pbx-agent`, and copy the new `pbx_agent.py` to the PBX. Website recording stays off until `PBX_ALLOW_RECORDING=1` in `/etc/pbx-agent.env`.
## Reuse an active preview for smoke checks — 2026-11-06

Set SMOKE_EXISTING_SERVER=1 and SMOKE_PORT to the existing local preview port, then run `npm run qa:smoke`. The listener is left running. This mode runs route/wiring/access checks but cannot inspect startup output from a server it did not launch. Omit SMOKE_EXISTING_SERVER for the normal standalone smoke run.


PBX agent over AMI (2026-11-09, local source): create the AMI user in FreePBX Settings > Asterisk Manager Users (permit the agent machine only; read call,reporting; write originate,call,reporting), then follow `docs/pbx-calls-setup.md` steps 5-7. Keep secrets in `pbx-agent.env`, never in git or chat.
## 2026-11-20 — Classic Visions MCP and Live

To diagnose the MCP connection, configure MCP_SERVER_URL outside Git and run `npm run mcp:check`. A pass covers endpoint discovery only. Then connect through the host OAuth flow and verify whoami and a harmless read. See docs/classic-visions-mcp.md.
