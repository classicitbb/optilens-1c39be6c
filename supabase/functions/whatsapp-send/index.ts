import { z } from "npm:zod@3.23.8";
import { requirePrivilegedAccess } from "../_shared/http/auth.ts";
import { createCorsPolicy, getCorsHeaders, handleCorsPreflight, rejectDisallowedOrigin } from "../_shared/http/cors.ts";

// Staff send WhatsApp messages from the shared company number. Every attempt,
// failed ones included, is logged in whatsapp_messages. Replies are not received.
const GATEWAY_URL = "https://connector-gateway.lovable.dev/whatsapp";
const SENDER_ROLES = ["admin", "operator", "office_admin", "accountant"];

const corsPolicy = createCorsPolicy({
  allowHeaders: "authorization, x-client-info, apikey, content-type",
  allowMethods: "POST, OPTIONS",
});

const Body = z.object({
  contactId: z.string().uuid().nullable().optional(),
  to: z.string().trim().min(5).max(32),
  message: z.string().trim().min(1).max(4096),
});

/** E.164 digits without "+"; 7-digit Barbados numbers get the 1-246 prefix. */
export function normalizeWhatsAppNumber(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  const full = digits.length === 7 ? `1246${digits}` : digits.length === 10 ? `1${digits}` : digits;
  return /^\d{8,15}$/.test(full) ? full : null;
}

Deno.serve(async (req) => {
  const preflight = handleCorsPreflight(req, corsPolicy);
  if (preflight) return preflight;
  const rejected = rejectDisallowedOrigin(req, corsPolicy);
  if (rejected) return rejected;
  const headers = { ...getCorsHeaders(req, corsPolicy), "Content-Type": "application/json" };
  const reply = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers });
  if (req.method !== "POST") return reply(405, { error: "Method not allowed" });

  const auth = await requirePrivilegedAccess(req, headers, { allowedRoles: SENDER_ROLES, sourceFunction: "whatsapp-send" });
  if (auth instanceof Response) return auth;
  const db = auth.supabaseAdminClient;

  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return reply(400, { error: "Invalid request", fields: parsed.error.flatten().fieldErrors });
  const to = normalizeWhatsAppNumber(parsed.data.to);
  if (!to) return reply(400, { error: "Enter the phone number with its country code, e.g. +1 246 555 1234." });

  const lovableKey = Deno.env.get("LOVABLE_API_KEY");
  const waKey = Deno.env.get("WHATSAPP_API_KEY");
  if (!lovableKey || !waKey) return reply(503, { error: "WhatsApp is not connected." });

  const { data: profile } = await db.from("profiles").select("full_name").eq("id", auth.user.id).maybeSingle();
  const senderName = (profile?.full_name as string | undefined)?.trim() || auth.user.email || null;

  let status: "sent" | "failed" = "failed";
  let waId: string | null = null;
  let error: string | null = null;
  try {
    const response = await fetch(`${GATEWAY_URL}/messages`, {
      method: "POST",
      headers: { Authorization: `Bearer ${lovableKey}`, "X-Connection-Api-Key": waKey, "Content-Type": "application/json" },
      body: JSON.stringify({ messaging_product: "whatsapp", to, type: "text", text: { body: parsed.data.message } }),
    });
    const text = await response.text();
    if (response.ok) {
      status = "sent";
      waId = JSON.parse(text)?.messages?.[0]?.id ?? null;
    } else {
      console.error(`WhatsApp send failed [${response.status}]: ${text}`);
      let detail = "";
      try { detail = JSON.parse(text)?.error?.message ?? ""; } catch { /* not JSON */ }
      error = /re-engagement|24 hours|131047/i.test(text)
        ? "This customer hasn't messaged the business number in the last 24 hours, so WhatsApp only allows an approved template."
        : `WhatsApp rejected the message (${response.status})${detail ? `: ${detail.slice(0, 200)}` : ""}`;
    }
  } catch (e) {
    error = e instanceof Error ? e.message : "WhatsApp request failed";
  }

  const { data: row, error: logError } = await db.from("whatsapp_messages").insert({
    contact_id: parsed.data.contactId ?? null, to_phone: to, body: parsed.data.message,
    status, wa_message_id: waId, error, sent_by: auth.user.id, sent_by_name: senderName,
  }).select("*").single();
  if (logError) console.error("whatsapp_messages insert failed", logError.message);

  return reply(status === "sent" ? 200 : 502, { ok: status === "sent", error: error ?? undefined, message: row ?? null });
});
