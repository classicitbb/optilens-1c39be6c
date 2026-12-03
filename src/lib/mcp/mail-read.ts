import { z } from "zod";

export const accountCode = z.string().min(1).max(60).regex(/^[a-zA-Z0-9_-]+$/);
export const folderId = z.number().int().min(1).max(2147483647);
export const queryText = z.string().trim().min(2).max(120).refine((query) => !/[%_\[\p{Cc}]/u.test(query), {
  message: "Search with at least two characters and no SQL wildcard or control characters.",
});
export const resultLimit = z.number().int().min(1).max(20);

const accountSchema = z.object({
  code: accountCode,
  address: z.string().max(254),
  displayName: z.string().max(254),
  isEnabled: z.boolean(),
});
const folderSchema = z.object({
  folder_id: folderId,
  account_code: accountCode,
  display_name: z.string().max(254),
  special_use: z.string().max(80).nullable(),
});
const messageSchema = z.object({
  message_id: z.number().int().min(1).max(Number.MAX_SAFE_INTEGER),
  folder_id: folderId,
  subject: z.string().nullable(),
  from_address: z.string().nullable(),
  from_name: z.string().nullable(),
  sent_at: z.string().max(64).nullable(),
  has_attachments: z.boolean(),
});

const roots = {
  status: z.object({ accounts: z.array(z.unknown()) }),
  folders: z.object({ folders: z.array(z.unknown()) }),
  messages: z.object({ messages: z.array(z.unknown()) }),
};

export type ReadRoute = keyof typeof roots;
type Reader = (route: ReadRoute, query?: Record<string, string>) => Promise<unknown>;

export const unavailable = "OpticAdmin Mail is unavailable. Try again or check the Mail app in OpticAdmin.";
export class MailReadError extends Error {}

function invalidReply(): never {
  throw new MailReadError(unavailable);
}

async function accountsFrom(read: Reader) {
  const root = roots.status.safeParse(await read("status"));
  if (!root.success) return invalidReply();
  return root.data.accounts.map((row) => {
    const account = accountSchema.safeParse(row);
    if (!account.success) return invalidReply();
    return account.data;
  }).filter((account) => account.isEnabled);
}

async function foldersFrom(read: Reader, account: string) {
  const root = roots.folders.safeParse(await read("folders", { account }));
  if (!root.success) return invalidReply();
  return root.data.folders.map((row) => {
    const folder = folderSchema.safeParse(row);
    if (!folder.success || folder.data.account_code !== account) return invalidReply();
    return folder.data;
  });
}

const discoveryCap = 40;
const listInput = z.object({ account_code: accountCode.optional() }).strict();
const searchInput = z.object({ account_code: accountCode, folder_id: folderId, query: queryText, limit: resultLimit.optional() }).strict();
const notAvailable = "That mailbox or folder is not available to your OpticAdmin account.";

export function createMailReader(read: Reader) {
  return {
    async list(input: unknown) {
      const parsed = listInput.safeParse(input);
      if (!parsed.success) throw new MailReadError("Provide an authorized account code, or omit it to list mailboxes.");
      const { account_code: account } = parsed.data;
      const accounts = await accountsFrom(read);
      if (account === undefined) {
        return {
          mailboxes: accounts.slice(0, discoveryCap).map(({ code, address, displayName }) => ({ account_code: code, address, name: displayName })),
          truncated: accounts.length > discoveryCap,
        };
      }
      if (!accounts.some(({ code }) => code === account)) throw new MailReadError(notAvailable);
      const folders = await foldersFrom(read, account);
      return {
        account_code: account,
        folders: folders.slice(0, discoveryCap).map(({ folder_id, display_name, special_use }) => ({ folder_id, name: display_name, special_use })),
        truncated: folders.length > discoveryCap,
      };
    },

    async search(input: unknown) {
      const parsed = searchInput.safeParse(input);
      if (!parsed.success) throw new MailReadError("Supply an authorized account code, explicit folder ID, and a specific search phrase.");
      const { account_code: account, folder_id: folder, query, limit = 10 } = parsed.data;
      const accounts = await accountsFrom(read);
      if (!accounts.some(({ code }) => code === account)) throw new MailReadError(notAvailable);
      const folders = await foldersFrom(read, account);
      if (!folders.some((row) => row.folder_id === folder)) throw new MailReadError(notAvailable);
      const root = roots.messages.safeParse(await read("messages", { folder_id: String(folder), q: query, limit: String(limit) }));
      if (!root.success) return invalidReply();
      const messages = root.data.messages.slice(0, limit).map((row) => {
        const message = messageSchema.safeParse(row);
        if (!message.success || message.data.folder_id !== folder) return invalidReply();
        const { message_id, subject, from_address, from_name, sent_at, has_attachments } = message.data;
        return {
          message_id, sent_at, has_attachments,
          subject: subject?.slice(0, 300) ?? null,
          from_address: from_address?.slice(0, 254) ?? null,
          from_name: from_name?.slice(0, 120) ?? null,
        };
      });
      return { account_code: account, folder_id: folder, messages, limit_reached: root.data.messages.length >= limit };
    },
  };
}
