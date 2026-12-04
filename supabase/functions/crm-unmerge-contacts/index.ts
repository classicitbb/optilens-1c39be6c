import { z } from "npm:zod@3.23.8";
import { requirePrivilegedAccess } from "../_shared/http/auth.ts";
import { createCorsPolicy, getCorsHeaders, handleCorsPreflight, rejectDisallowedOrigin } from "../_shared/http/cors.ts";

// Undo a contact merge. The database function runs replayed merge-log SQL with
// elevated rights, so it is server-only; this function checks the caller is CRM
// staff and passes their verified id as the actor.
const corsPolicy = createCorsPolicy({
  allowHeaders: "authorization, x-client-info, apikey, content-type",
  allowMethods: "POST, OPTIONS",
});

const Body = z.object({ logId: z.string().uuid() });

Deno.serve(async (req) => {
  const preflight = handleCorsPreflight(req, corsPolicy);
  if (preflight) return preflight;
  const rejected = rejectDisallowedOrigin(req, corsPolicy);
  if (rejected) return rejected;
  const headers = { ...getCorsHeaders(req, corsPolicy), "Content-Type": "application/json" };
  const reply = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers });
  if (req.method !== "POST") return reply(405, { error: "Method not allowed" });

  const auth = await requirePrivilegedAccess(req, headers, { allowedRoles: ["admin", "operator"], sourceFunction: "crm-unmerge-contacts" });
  if (auth instanceof Response) return auth;

  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return reply(400, { error: "Invalid request", fields: parsed.error.flatten().fieldErrors });

  const { data, error } = await auth.supabaseAdminClient.rpc("crm_unmerge_contacts", {
    p_log_id: parsed.data.logId,
    p_actor_user_id: auth.user.id,
  });
  if (error) {
    const known = ["CRM edit access required", "Merge log not found", "Already undone"].find((m) => error.message?.includes(m));
    console.error("crm-unmerge-contacts failed", { code: error.code });
    return reply(error.code === "42501" ? 403 : 400, { error: known ?? "The merge could not be undone." });
  }
  return reply(200, data);
});
