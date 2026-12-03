import type { ToolContext } from "@lovable.dev/mcp-js";
import { createMailReader, MailReadError, unavailable, type ReadRoute } from "./mail-read";
import { fail, notAuthenticated, ok, runtimeEnv, supabaseForUser, supabaseProjectUrl, supabasePublishableKey } from "./supabase";

export async function runMailRead(ctx: ToolContext, operation: "list" | "search", input: unknown) {
  if (!ctx.isAuthenticated()) return notAuthenticated;
  if (runtimeEnv("OPTICADMIN_MCP_MAIL_READ_ENABLED") !== "true") {
    return fail("OpticAdmin Mail is not enabled for this connector.");
  }

  try {
    const token = ctx.getToken();
    const userId = ctx.getUserId();
    if (!token || !userId) return notAuthenticated;
    // A fresh RLS-backed staff check before contacting the office. The office
    // bridge independently authenticates this same token and checks membership.
    const { data: staffRoles, error } = await supabaseForUser(ctx)
      .from("user_roles")
      .select("role")
      .eq("user_id", userId)
      .in("role", ["admin", "operator"])
      .limit(2);
    if (error || !staffRoles?.some(({ role }) => role === "admin" || role === "operator")) {
      return fail("OpticAdmin Mail is available to authorized staff only.");
    }

    const read = async (route: ReadRoute, query: Record<string, string> = {}) => {
      const base = new URL(supabaseProjectUrl());
      if (base.protocol !== "https:" || base.username || base.password) throw new MailReadError(unavailable);
      const url = new URL(`/functions/v1/email-bridge/api/email/${route}`, base);
      url.search = new URLSearchParams(query).toString();
      const response = await fetch(url, {
        method: "GET",
        redirect: "error",
        cache: "no-store",
        headers: { Authorization: `Bearer ${token}`, apikey: supabasePublishableKey(), Accept: "application/json" },
        signal: AbortSignal.timeout(6000),
      });
      if (!response.ok) {
        await response.body?.cancel();
        if ([401, 403, 404].includes(response.status)) {
          throw new MailReadError("OpticAdmin did not authorize access to the requested mailbox or folder.");
        }
        throw new MailReadError(unavailable);
      }
      if (!response.headers.get("content-type")?.toLowerCase().includes("application/json")) {
        await response.body?.cancel();
        throw new MailReadError(unavailable);
      }
      return response.json() as Promise<unknown>;
    };

    const result = await createMailReader(read)[operation](input);
    return ok(result, result);
  } catch (e) {
    return fail(e instanceof MailReadError ? e.message : unavailable);
  }
}
