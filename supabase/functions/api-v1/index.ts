// External REST API v1 — keyed access to core domain data.
// touch: 2026-07-25 — catalog write allowlist matched to pricelist_catalog_rows
// Auth: x-api-key header. Verified via public.verify_api_key RPC.
// Routes: /api-v1/<resource>[/<id>]
//   GET  /<resource>           -> list (?limit=&offset=&order=)
//   GET  /<resource>/<id>      -> single
//   POST /<resource>           -> insert
//   PATCH /<resource>/<id>     -> update
import { createClient } from "npm:@supabase/supabase-js@2";
import { buildOpenApiSpec, SWAGGER_UI_HTML } from "./openapi.ts";

const corsHeaders: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-api-key",
  "Access-Control-Allow-Methods": "GET, POST, PATCH, OPTIONS",
};

type ResourceConfig = {
  table: string;
  readScope: string;
  writeScope: string;
  costFields?: string[]; // stripped from responses
  idType?: "uuid" | "int";
  insertable?: string[]; // allowlist of writable columns; default = none (writes rejected)
  updatable?: string[];
  idColumn?: string; // column used for GET /<resource>/<id>; default "id"
  filterable?: string[]; // query params applied as .eq() filters on list requests
  defaultOrder?: string; // "column.asc|desc" used when the caller passes no ?order; default "created_at.desc"
};

const RESOURCES: Record<string, ResourceConfig> = {
  catalog: {
    table: "catalog_live",
    readScope: "catalog:read",
    writeScope: "catalog:write",
    // Writes route to pricelist_catalog_rows (handled specially below), so the
    // allowlists below MUST track that table's real columns — not catalog_live's.
    // pricelist_catalog_rows: catalog_type, row_key, row_type, section,
    // display_description, bbd_price, item_id, sort_order
    // (row_key / row_type / section are NOT NULL with no default).
    insertable: [
      "catalog_type", "row_key", "row_type", "section",
      "display_description", "bbd_price", "item_id", "sort_order",
    ],
    updatable: [
      "catalog_type", "section", "display_description",
      "bbd_price", "item_id", "sort_order",
    ],
  },
  contacts: {
    table: "contacts",
    readScope: "contacts:read",
    writeScope: "contacts:write",
    insertable: [
      "name", "first_name", "last_name", "email", "phone", "mobile",
      "type", "is_company", "business_name", "parent_id",
      "address", "city", "state", "zip", "country",
      "status", "pipeline_stage", "notes",
    ],
    updatable: [
      "name", "first_name", "last_name", "email", "phone", "mobile",
      "type", "is_company", "business_name", "parent_id",
      "address", "city", "state", "zip", "country",
      "status", "pipeline_stage", "notes",
    ],
  },
  customers: {
    table: "customers",
    readScope: "customers:read",
    writeScope: "customers:write",
    idType: "int",
    insertable: [
      "name", "email", "phone", "address",
      "pipeline_stage", "contact_id", "assigned_pricelist_id",
    ],
    updatable: [
      "name", "email", "phone", "address",
      "pipeline_stage", "contact_id", "assigned_pricelist_id",
    ],
  },
  orders: {
    table: "orders",
    readScope: "orders:read",
    writeScope: "orders:write",
    // user_id, totals, payment fields are NOT writable via external API.
    insertable: [
      "status", "customer_name", "contact_email", "contact_phone",
      "shipping_address", "billing_address", "checkout_method",
    ],
    updatable: [
      "status", "customer_name", "contact_email", "contact_phone",
      "shipping_address", "billing_address",
    ],
  },
  // Read-only, ingested from Innovations (FinARStatements/FinARStatementItems/
  // CustomerBalances) via optilens-local -> innovations-sync. Real posted
  // statements, not derived from CV website orders. Invoice detail lives on
  // statement lines (?include=lines) — there's no separate invoices entity.
  balances: {
    table: "balances_public",
    readScope: "balances:read",
    writeScope: "balances:write", // ingested data — no write path planned
    idColumn: "customer_id", // no separate "id" column; keyed by customer
    filterable: ["customer_id", "account_number"],
    defaultOrder: "current_balance.desc",
  },
  statements: {
    table: "statements_public",
    readScope: "statements:read",
    writeScope: "statements:write", // ingested data — no write path planned
    filterable: ["customer_id", "account_number"],
    defaultOrder: "period_start.desc",
  },
  lenses: {
    table: "lenses",
    readScope: "products:read",
    writeScope: "products:write",
    costFields: ["base_price", "cost"],
    // base_price/cost are intentionally NOT in the allowlist.
    insertable: [
      "name", "supplier_id", "brand_id", "material_id", "mftype_id",
      "lenstype_id", "finishtype_id", "index_value", "sell_price",
      "sph_min", "sph_max", "cyl_min", "cyl_max", "add_min", "add_max",
      "is_active", "show_in_pricelist", "show_in_ws_pricelist", "show_on_website",
      "full_lab", "notes", "pricing_category", "pricing_index",
    ],
    updatable: [
      "name", "supplier_id", "brand_id", "material_id", "mftype_id",
      "lenstype_id", "finishtype_id", "index_value", "sell_price",
      "sph_min", "sph_max", "cyl_min", "cyl_max", "add_min", "add_max",
      "is_active", "show_in_pricelist", "show_in_ws_pricelist", "show_on_website",
      "full_lab", "notes", "pricing_category", "pricing_index",
    ],
  },
  supplies: {
    table: "supplies",
    readScope: "products:read",
    writeScope: "products:write",
    costFields: ["base_price", "cost"],
    insertable: [
      "name", "category", "description", "sku", "sell_price", "unit",
      "quantity_per_unit", "is_active", "show_on_website", "image_url",
      "notes", "supplier_id", "brand_id", "preferred", "stocked",
      "show_in_pricelist", "bin", "detail", "currency",
      "bb_item", "duty_added", "vat_paid", "labour_added", "stk_wspl",
    ],
    updatable: [
      "name", "category", "description", "sku", "sell_price", "unit",
      "quantity_per_unit", "is_active", "show_on_website", "image_url",
      "notes", "supplier_id", "brand_id", "preferred", "stocked",
      "show_in_pricelist", "bin", "detail", "currency",
      "bb_item", "duty_added", "vat_paid", "labour_added", "stk_wspl",
    ],
  },
  addons: {
    table: "addons",
    readScope: "products:read",
    writeScope: "products:write",
    costFields: ["cost"],
    insertable: [
      "name", "sku", "category", "description", "price",
      "is_active", "is_auto", "auto_rule", "show_on_website",
      "sort_order", "supplier_id",
    ],
    updatable: [
      "name", "sku", "category", "description", "price",
      "is_active", "is_auto", "auto_rule", "show_on_website",
      "sort_order", "supplier_id",
    ],
  },
  moonshot_rocks: { table: "rocks", readScope: "moonshot:read", writeScope: "moonshot:write" },
  moonshot_todos: { table: "todos", readScope: "moonshot:read", writeScope: "moonshot:write" },
};

// The CV catalog editor, the portal RPC (portal_assigned_pricelist_catalog) and
// the PDF generator all switch on these exact values. Anything else is written
// but never rendered, so reject it at the door rather than silently accept it.
const CATALOG_TYPES = new Set(["rx", "stock", "buysell"]);
const CATALOG_ROW_TYPES = new Set(["lens", "addon", "supply"]);

function pickFields(body: Record<string, any>, allowed?: string[]): Record<string, any> {
  // Fail closed: a resource without an explicit allowlist accepts no fields.
  if (!allowed || allowed.length === 0) return {};
  const allow = new Set(allowed);
  const out: Record<string, any> = {};
  for (const [k, v] of Object.entries(body)) {
    if (allow.has(k)) out[k] = v;
  }
  return out;
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function stripCost(rows: any, fields?: string[]): any {
  if (!fields || fields.length === 0) return rows;
  const strip = (r: any) => {
    if (!r || typeof r !== "object") return r;
    const out = { ...r };
    for (const f of fields) delete out[f];
    return out;
  };
  return Array.isArray(rows) ? rows.map(strip) : strip(rows);
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  const url = new URL(req.url);
  // strip /functions/v1/api-v1 prefix
  const parts = url.pathname.split("/").filter(Boolean);
  const apiIdx = parts.indexOf("api-v1");
  const segments = apiIdx >= 0 ? parts.slice(apiIdx + 1) : parts;
  const [resource, id] = segments;

  // Public docs endpoints — no API key required.
  const serverUrl = `${url.origin}/functions/v1/api-v1`;
  if (req.method === "GET" && resource === "openapi.json") {
    return new Response(JSON.stringify(buildOpenApiSpec(serverUrl)), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
  if (req.method === "GET" && resource === "docs") {
    return new Response(SWAGGER_UI_HTML, {
      headers: { ...corsHeaders, "Content-Type": "text/html; charset=utf-8" },
    });
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    { auth: { persistSession: false } },
  );

  if (!resource) {
    return json({
      name: "Classic Visions API",
      version: "v1",
      resources: Object.keys(RESOURCES),
    });
  }

  const cfg = RESOURCES[resource];
  if (!cfg) return json({ error: `Unknown resource '${resource}'.` }, 404);

  // Auth
  const token = req.headers.get("x-api-key") ?? "";
  if (!token) return json({ error: "Missing x-api-key header." }, 401);

  const { data: keyRows, error: keyErr } = await supabase.rpc("verify_api_key", { p_token: token });
  if (keyErr) return json({ error: "Auth failure", detail: keyErr.message }, 500);
  const key = Array.isArray(keyRows) ? keyRows[0] : keyRows;
  if (!key) return json({ error: "Invalid or revoked API key." }, 401);

  const scopes: string[] = key.scopes ?? [];
  const needsWrite = req.method === "POST" || req.method === "PATCH";
  const required = needsWrite ? cfg.writeScope : cfg.readScope;
  if (!scopes.includes(required)) {
    return json({ error: `Missing required scope: ${required}` }, 403);
  }

  let status = 200;
  let respBody: any = null;

  try {
    if (req.method === "GET" && !id) {
      const limit = Math.min(parseInt(url.searchParams.get("limit") ?? "50", 10) || 50, 500);
      const offset = parseInt(url.searchParams.get("offset") ?? "0", 10) || 0;
      const orderParam = url.searchParams.get("order");
      const orderProvided = !!orderParam;
      const order = orderParam ?? cfg.defaultOrder ?? "created_at.desc";
      const [col, dir] = order.split(".");
      const ascending = (dir || "desc") === "asc";
      const orderCol = col || "created_at";
      // Sorting by a hidden cost column would leak its relative values.
      if ((cfg.costFields ?? []).includes(orderCol) || /cost/i.test(orderCol)) {
        return json({ error: "Sorting by this field is not allowed." }, 400);
      }
      const runList = (oc: string) => {
        let q = supabase.from(cfg.table).select("*", { count: "exact" });
        for (const fcol of cfg.filterable ?? []) {
          const val = url.searchParams.get(fcol);
          if (val !== null) q = q.eq(fcol, val);
        }
        return q.range(offset, offset + limit - 1).order(oc, { ascending });
      };
      let { data, error, count } = await runList(orderCol);
      // Not every table has the default `created_at` column. If the caller did
      // not request an explicit order, fall back to the primary key.
      if (
        error &&
        !orderProvided &&
        (error.code === "42703" || /does not exist/i.test(error.message ?? ""))
      ) {
        ({ data, error, count } = await runList(cfg.idColumn ?? "id"));
      }
      if (error) throw error;
      // statements: ?include=lines nests each period's underlying invoices from
      // statement_lines_public, matched on the same synthetic statement id.
      if (resource === "statements" && url.searchParams.get("include") === "lines" && Array.isArray(data) && data.length) {
        const ids = data.map((r: any) => r.id);
        const { data: lines, error: linesErr } = await supabase
          .from("statement_lines_public")
          .select("*")
          .in("statement_id", ids);
        if (linesErr) throw linesErr;
        const byStatement = new Map<string, any[]>();
        for (const line of lines ?? []) {
          const arr = byStatement.get(line.statement_id) ?? [];
          arr.push(line);
          byStatement.set(line.statement_id, arr);
        }
        data = data.map((r: any) => ({ ...r, lines: byStatement.get(r.id) ?? [] }));
      }
      respBody = { data: stripCost(data, cfg.costFields), count, limit, offset };
    } else if (req.method === "GET" && id) {
      const { data, error } = await supabase.from(cfg.table).select("*").eq(cfg.idColumn ?? "id", id).maybeSingle();
      if (error) throw error;
      if (!data) { status = 404; respBody = { error: "Not found" }; }
      else if (resource === "statements" && url.searchParams.get("include") === "lines") {
        const { data: lines, error: linesErr } = await supabase
          .from("statement_lines_public")
          .select("*")
          .eq("statement_id", id);
        if (linesErr) throw linesErr;
        respBody = { data: { ...stripCost(data, cfg.costFields), lines: lines ?? [] } };
      } else respBody = { data: stripCost(data, cfg.costFields) };
    } else if (req.method === "POST") {
      const rawBody = await req.json().catch(() => null);
      if (!rawBody || typeof rawBody !== "object") return json({ error: "Invalid JSON body." }, 400);
      const body = pickFields(rawBody as Record<string, any>, cfg.insertable);
      if (Object.keys(body).length === 0) {
        return json({ error: "No writable fields present in request body." }, 400);
      }
      if (resource === "catalog") {
        // NOT NULL on the table, no defaults — reject with a readable error
        // instead of leaking a Postgres 23502.
        const missing = ["row_key", "row_type", "section"].filter(
          (f) => body[f] === undefined || body[f] === null || body[f] === "",
        );
        if (missing.length) {
          return json({
            error: `Missing required catalog field(s): ${missing.join(", ")}.`,
            detail: "pricelist_catalog_rows requires row_key, row_type and section.",
          }, 400);
        }
        const catalogType = body.catalog_type ?? "rx";
        if (!CATALOG_TYPES.has(catalogType)) {
          return json({
            error: `Invalid catalog_type '${catalogType}'.`,
            detail: `Expected one of: ${[...CATALOG_TYPES].join(", ")}.`,
          }, 400);
        }
        if (!CATALOG_ROW_TYPES.has(body.row_type)) {
          return json({
            error: `Invalid row_type '${body.row_type}'.`,
            detail: `Expected one of: ${[...CATALOG_ROW_TYPES].join(", ")}.`,
          }, 400);
        }
        const { data: draftId, error: draftErr } = await supabase.rpc(
          "api_get_or_create_catalog_draft",
          { p_api_key_id: key.id },
        );
        if (draftErr) throw draftErr;
        const row = { ...body, catalog_type: catalogType, pricelist_version_id: draftId };
        // Republishing the same pricelist must be idempotent — the table has
        // UNIQUE(pricelist_version_id, catalog_type, row_key), so a plain insert
        // would 409 on every row of the second run.
        const { data, error } = await supabase
          .from("pricelist_catalog_rows")
          .upsert(row, { onConflict: "pricelist_version_id,catalog_type,row_key" })
          .select()
          .maybeSingle();
        if (error) throw error;
        status = 201;
        respBody = { data, draft_pricelist_version_id: draftId };
      } else {
        const { data, error } = await supabase.from(cfg.table).insert(body).select().maybeSingle();
        if (error) throw error;
        status = 201;
        respBody = { data: stripCost(data, cfg.costFields) };
      }
    } else if (req.method === "PATCH" && id) {
      const rawBody = await req.json().catch(() => null);
      if (!rawBody || typeof rawBody !== "object") return json({ error: "Invalid JSON body." }, 400);
      const body = pickFields(rawBody as Record<string, any>, cfg.updatable ?? cfg.insertable);
      if (Object.keys(body).length === 0) {
        return json({ error: "No writable fields present in request body." }, 400);
      }
      if (resource === "catalog") {
        if (body.catalog_type !== undefined && !CATALOG_TYPES.has(body.catalog_type)) {
          return json({
            error: `Invalid catalog_type '${body.catalog_type}'.`,
            detail: `Expected one of: ${[...CATALOG_TYPES].join(", ")}.`,
          }, 400);
        }
        const { data: draftId, error: draftErr } = await supabase.rpc(
          "api_get_or_create_catalog_draft",
          { p_api_key_id: key.id },
        );
        if (draftErr) throw draftErr;
        const { data, error } = await supabase
          .from("pricelist_catalog_rows")
          .update(body)
          .eq("id", id)
          .eq("pricelist_version_id", draftId)
          .select()
          .maybeSingle();
        if (error) throw error;
        if (!data) { status = 404; respBody = { error: "Row not found in current draft." }; }
        else respBody = { data, draft_pricelist_version_id: draftId };
      } else {
        const { data, error } = await supabase.from(cfg.table).update(body).eq("id", id).select().maybeSingle();
        if (error) throw error;
        respBody = { data: stripCost(data, cfg.costFields) };
      }
    } else {
      status = 405;
      respBody = { error: "Method not allowed." };
    }
  } catch (err: any) {
    status = 400;
    respBody = { error: err?.message ?? "Request failed" };
  }

  // Audit (best-effort)
  await supabase.from("api_audit_log").insert({
    api_key_id: key.id,
    method: req.method,
    resource,
    resource_id: id ?? null,
    status,
    request_summary: { path: url.pathname, query: Object.fromEntries(url.searchParams) },
    response_summary: status >= 400 ? respBody : { ok: true },
    ip: req.headers.get("x-forwarded-for") ?? null,
  });

  return json(respBody, status);
});
