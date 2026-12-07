import { createClient } from "npm:@supabase/supabase-js@2";
import { createHash, timingSafeEqual } from "node:crypto";

function response(body: object, status = 200) {
  return Response.json(body, { status, headers: { "cache-control": "no-store" } });
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return response({ error: "Method not allowed" }, 405);
  const secret = Deno.env.get("LAB_ORDER_AGING_SECRET");
  const supplied = req.headers.get("x-lab-aging-key");
  const digest = (s: string) => createHash("sha256").update(s).digest();
  if (!secret || !supplied || !timingSafeEqual(digest(secret), digest(supplied))) {
    return response({ error: "Unauthorized" }, 401);
  }
  let body;
  try {
    const raw = await req.text();
    if (raw.length > 65536) return response({ error: "Request too large" }, 413);
    body = JSON.parse(raw);
  } catch {
    return response({ error: "Invalid JSON" }, 400);
  }
  if (![true, false].includes(body?.dry_run) || !Array.isArray(body?.orders)
    || body.orders.length > 500 || !body.orders.every((order: unknown) => {
      if (!order || typeof order !== "object" || Array.isArray(order)) return false;
      const r = order as Record<string, unknown>;
      return Object.keys(r).length === 2 && typeof r.order_id === "number"
        && Number.isSafeInteger(r.order_id) && r.order_id > 0
        && typeof r.received_at === "string"
        && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(r.received_at)
        && Number.isFinite(Date.parse(r.received_at));
    })) {
    return response({ error: "Expected up to 500 order references and an explicit dry_run flag" }, 400);
  }
  if (!body.dry_run && Deno.env.get("LAB_ORDER_AGING_APPLY") !== "true") {
    return response({ error: "Live ticket creation is disabled" }, 409);
  }
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const teamId = Deno.env.get("LAB_ORDER_AGING_TEAM_ID")?.trim() ?? "";
  const mappedTeamId = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(teamId) ? teamId : null;
  const { data, error } = await db.rpc("lab_order_aging_create_tickets", {
    p_orders: body.orders, p_team_id: mappedTeamId, p_apply: !body.dry_run,
  });
  if (error) {
    console.error("lab-order-aging RPC failed", error.code);
    return response({ error: "Unable to process aged orders" }, 500);
  }
  if (typeof data?.team_ready !== "boolean") return response({ error: "Invalid receiver acknowledgement" }, 500);
  if (!body.dry_run && !data.team_ready) {
    return response({ error: "The configured internal Lab team is missing, inactive, public or in another tenant" }, 409);
  }
  return response({ ok: true, dry_run: body.dry_run, counts: data });
});
