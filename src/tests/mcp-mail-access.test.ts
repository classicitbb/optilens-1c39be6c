import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ToolContext } from "@lovable.dev/mcp-js";
import { runMailRead } from "../lib/mcp/mail-access";
import { runtimeEnv, supabaseForUser } from "../lib/mcp/supabase";

vi.mock("../lib/mcp/supabase", async (original) => ({
  ...await original<typeof import("../lib/mcp/supabase")>(),
  runtimeEnv: vi.fn(),
  supabaseForUser: vi.fn(),
  supabaseProjectUrl: () => "https://test-project.supabase.co",
  supabasePublishableKey: () => "fixture-public-key",
}));

const staffCtx = { isAuthenticated: () => true, getToken: () => "fixture-caller-jwt", getUserId: () => "fixture-user-id" } as ToolContext;
const fetchMock = vi.fn<typeof fetch>();

function mockRole(role: string, error: unknown = null) {
  const chain = { select: vi.fn(), eq: vi.fn(), in: vi.fn(), limit: vi.fn() };
  chain.select.mockReturnValue(chain);
  chain.eq.mockReturnValue(chain);
  chain.in.mockReturnValue(chain);
  chain.limit.mockResolvedValue({ data: [{ role }], error });
  vi.mocked(supabaseForUser).mockReturnValue({ from: () => chain } as unknown as ReturnType<typeof supabaseForUser>);
  return chain;
}

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
  vi.mocked(runtimeEnv).mockReturnValue("true");
  vi.mocked(supabaseForUser).mockReset();
});
afterEach(() => vi.unstubAllGlobals());

describe("OpticAdmin Mail connector auth and transport", () => {
  it("does not resolve roles without an authenticated actor or feature flag", async () => {
    expect(await runMailRead({ ...staffCtx, isAuthenticated: () => false } as ToolContext, "list", {})).toMatchObject({ isError: true });
    vi.mocked(runtimeEnv).mockReturnValue(undefined);
    expect(await runMailRead(staffCtx, "list", {})).toMatchObject({ isError: true });
    expect(supabaseForUser).not.toHaveBeenCalled();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each(["customer", "owner"])("prevents %s accounts reaching the mail bridge", async (role) => {
    mockRole(role);
    expect(await runMailRead(staffCtx, "list", {})).toMatchObject({ isError: true });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("fails closed on role lookup errors", async () => {
    mockRole("operator", {});
    expect(await runMailRead(staffCtx, "list", {})).toMatchObject({ isError: true });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("uses fixed GET paths, caller bearer, public key, no stored sessions or redirects", async () => {
    const chain = mockRole("operator");
    fetchMock.mockResolvedValue(Response.json({ accounts: [] }));
    expect(await runMailRead(staffCtx, "list", {})).toMatchObject({ structuredContent: { mailboxes: [] } });
    expect(chain.eq).toHaveBeenCalledWith("user_id", "fixture-user-id");
    expect(chain.in).toHaveBeenCalledWith("role", ["admin", "operator"]);
    const [url, options] = fetchMock.mock.calls[0];
    expect(String(url)).toBe("https://test-project.supabase.co/functions/v1/email-bridge/api/email/status");
    expect(options).toMatchObject({ method: "GET", redirect: "error", cache: "no-store", headers: { Authorization: "Bearer fixture-caller-jwt", apikey: "fixture-public-key" } });
  });

  it("does not expose error text from the office", async () => {
    mockRole("admin");
    fetchMock.mockResolvedValue(Response.json({ error: "Secret path and password" }, { status: 500 }));
    const result = await runMailRead(staffCtx, "list", {});
    expect(result).toMatchObject({ isError: true });
    expect(JSON.stringify(result)).not.toContain("password");
  });
});
