import { describe, expect, it, vi } from "vitest";
import { createMailReader, type ReadRoute } from "../lib/mcp/mail-read";

const account = { code: "orders", address: "orders@example.test", displayName: "Orders", isEnabled: true, lastError: "secret", members: ["private"], password: "secret" };
const folder = { folder_id: 1, account_code: "orders", display_name: "Inbox", special_use: null, path: "INBOX" };
const message = { message_id: 141, folder_id: 1, subject: "Report Dispatch", from_address: "dispatch@example.test", from_name: null, sent_at: null, has_attachments: true, body_html: "secret", snippet: "secret", to: ["private"] };
const fixture = { status: { user: "private", accounts: [account, { ...account, code: "disabled", isEnabled: false }] }, folders: { folders: [folder] }, messages: { messages: [message] } };
const request = { account_code: "orders", folder_id: 1, query: " Report Dispatch " };

function setup(responses = fixture) {
  const read = vi.fn(async (route: ReadRoute, _query?: Record<string, string>) => responses[route]);
  return { read, reader: createMailReader(read) };
}

describe("read-only OpticAdmin Mail", () => {
  it("lists only minimal enabled mailbox metadata", async () => {
    const { reader, read } = setup();
    expect(await reader.list({})).toEqual({ mailboxes: [{ account_code: "orders", address: "orders@example.test", name: "Orders" }], truncated: false });
    expect(read.mock.calls).toEqual([["status"]]);
  });

  it("discovers explicit folders for the selected mailbox only", async () => {
    const { reader, read } = setup();
    expect(await reader.list({ account_code: "orders" })).toEqual({ account_code: "orders", folders: [{ folder_id: 1, name: "Inbox", special_use: null }], truncated: false });
    expect(read.mock.calls).toEqual([["status"], ["folders", { account: "orders" }]]);
  });

  it("returns only bounded, trusted-shape metadata from an explicitly verified scope", async () => {
    const { reader, read } = setup({ ...fixture, messages: { messages: [message, { ...message, message_id: 142 }] } });
    expect(await reader.search({ ...request, limit: 1 })).toEqual({
      account_code: "orders", folder_id: 1, limit_reached: true,
      messages: [{ message_id: 141, subject: "Report Dispatch", from_address: "dispatch@example.test", from_name: null, sent_at: null, has_attachments: true }],
    });
    expect(read.mock.calls).toEqual([["status"], ["folders", { account: "orders" }], ["messages", { folder_id: "1", q: "Report Dispatch", limit: "1" }]]);
  });

  it.each(["unknown", "disabled"])("rejects unauthorized or disabled mailbox %s without searching", async (code) => {
    const { reader, read } = setup();
    await expect(reader.search({ ...request, account_code: code })).rejects.toThrow("not available");
    expect(read.mock.calls).toEqual([["status"]]);
  });

  it("does not search a folder not listed under the selected mailbox", async () => {
    const { reader, read } = setup();
    await expect(reader.search({ ...request, folder_id: 2 })).rejects.toThrow("not available");
    expect(read.mock.calls).toEqual([["status"], ["folders", { account: "orders" }]]);
  });

  it("rejects inconsistent foreign folders and messages without exposing raw payloads", async () => {
    await expect(setup({ ...fixture, folders: { folders: [{ ...folder, account_code: "elsewhere" }] } }).reader.search(request)).rejects.toThrow("Mail is unavailable");
    await expect(setup({ ...fixture, messages: { messages: [{ ...message, folder_id: 2 }] } }).reader.search(request)).rejects.toThrow("Mail is unavailable");
  });

  it.each([{ query: "%_" }, { query: "A[B" }, { query: "  " }, { limit: 21 }, { folder_id: 0 }, { url: "https://example.test" }])("rejects unsafe input %j before bridge I/O", async (data) => {
    const { reader, read } = setup();
    await expect(reader.search({ ...request, ...data })).rejects.toThrow("specific search phrase");
    expect(read).not.toHaveBeenCalled();
  });
});
