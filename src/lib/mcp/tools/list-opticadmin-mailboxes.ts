import { defineTool } from "@lovable.dev/mcp-js";
import { runMailRead } from "../mail-access";
import { accountCode } from "../mail-read";

export default defineTool({
  name: "list_opticadmin_mailboxes",
  title: "List OpticAdmin mailboxes or folders",
  description: "Staff-only. List authorized, enabled company mailboxes, or pass the exact account_code to list that mailbox's folders. Does not fetch messages or make any changes.",
  inputSchema: { account_code: accountCode.optional().describe("Exact account code returned by mailbox discovery. Omit to list mailboxes.") },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: (input, ctx) => runMailRead(ctx, "list", input),
});
