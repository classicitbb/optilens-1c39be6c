import { escapeHtml, htmlToPlainText, sanitizeEmailHtml, textToHtml } from "./emailHtml";

const BODY = "[data-cv-draft-body]";
const HEADING = "[data-cv-draft-heading]";
const ACTION = "[data-cv-draft-action]";
const MAX_HTML = 400_000;

export type BrandedDraft = {
  sourceHtml: string;
  heading: string;
  originalHeading: string;
  bodyHtml: string;
  originalBodyHtml: string;
  buttonLabel: string;
  buttonUrl: string;
};

let pending: { draft: BrandedDraft; subject: string; expiresAt: number } | undefined;

function parse(html: string) {
  return new DOMParser().parseFromString(html, "text/html");
}

export function safeButtonUrl(value: string): string {
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
  } catch {
    return "";
  }
}

/** Keep existing inline email markup. Remove interactive and non-email-only attributes. */
function clean(html: string): string {
  const doc = parse(sanitizeEmailHtml(html));
  const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_COMMENT);
  const comments: Node[] = [];
  while (walker.nextNode()) comments.push(walker.currentNode);
  for (const comment of comments) comment.parentNode?.removeChild(comment);
  for (const element of doc.body.querySelectorAll("*")) {
    for (const attr of [...element.attributes]) {
      if (/^(srcset|accesskey|tabindex|contenteditable|autofocus|background|ping|name|id)$/i.test(attr.name)) {
        element.removeAttribute(attr.name);
      }
    }
  }
  return doc.body.innerHTML;
}

function extract(html: string): BrandedDraft | null {
  if (!html || html.length > MAX_HTML) return null;
  const sourceHtml = clean(html);
  const doc = parse(sourceHtml);
  const body = doc.body.querySelector(BODY);
  const heading = doc.body.querySelector(HEADING);
  const action = doc.body.querySelector<HTMLAnchorElement>(ACTION);
  if (!body || !heading || !action) return null;
  return {
    sourceHtml,
    heading: heading.textContent ?? "",
    originalHeading: heading.textContent ?? "",
    bodyHtml: body.innerHTML,
    originalBodyHtml: body.innerHTML,
    buttonLabel: action.textContent ?? "",
    buttonUrl: safeButtonUrl(action.getAttribute("href") ?? ""),
  };
}

/** Handoff is same tab and memory-only. Recipients are deliberately never transferred. */
export function stageStudioMailDraft(input: unknown): boolean {
  if (!input || typeof input !== "object" || !("html" in input) || !("subject" in input)) return false;
  const { html, subject } = input;
  if (typeof html !== "string" || typeof subject !== "string") return false;
  const draft = extract(html);
  if (!draft) return false;
  pending = { draft, subject: subject.replace(/[\r\n]/g, " ").slice(0, 200), expiresAt: Date.now() + 120_000 };
  return true;
}

export function takeStudioMailDraft() {
  const result = pending;
  pending = undefined;
  return result && Date.now() <= result.expiresAt ? result : null;
}

/** Mail-native starter: no Studio visit needed for a one-off Classic Visions message. */
export function newBrandedMailDraft(message = ""): BrandedDraft {
  return extract(`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#F4F2ED" style="width:100%;background:#F4F2ED;border-collapse:collapse"><tr><td align="center" style="padding:10px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="width:100%;max-width:600px;border-collapse:collapse">
    <tr><td bgcolor="#0B1E35" style="background:#0B1E35;color:#ffffff;font:700 17px Arial,sans-serif;padding:22px 24px;border-bottom:3px solid #C89130">CLASSIC VISIONS</td></tr>
    <tr><td style="padding:24px;color:#1c2b3a;font:15px/1.55 Arial,sans-serif"><h1 data-cv-draft-heading style="margin:0 0 16px;color:#0B1E35;font:700 25px/1.15 Arial,sans-serif"></h1><div data-cv-draft-body>${textToHtml(message)}</div><table role="presentation" data-cv-draft-action-wrap cellpadding="0" cellspacing="0" style="margin:18px 0 0"><tr><td bgcolor="#C89130" style="background:#C89130;border-radius:5px;mso-padding-alt:12px 18px"><a data-cv-draft-action href="#" style="display:inline-block;padding:12px 18px;color:#0B1E35;font:700 14px Arial,sans-serif;text-decoration:none"></a></td></tr></table></td></tr>
    <tr><td bgcolor="#F4F2ED" style="padding:18px 24px;color:#0B1E35;font:12px/1.45 Arial,sans-serif">Classic Visions · Barbados<br><a style="color:#136c79" href="https://www.classicvisions.net">classicvisions.net</a></td></tr></table></td></tr></table>`)!;
}

export function buildBrandedMail(draft: BrandedDraft) {
  const doc = parse(draft.sourceHtml);
  const heading = doc.body.querySelector(HEADING);
  const body = doc.body.querySelector(BODY);
  const button = doc.body.querySelector(ACTION);
  if (heading && draft.heading !== draft.originalHeading) heading.textContent = draft.heading;
  if (heading && !heading.textContent?.trim()) heading.remove();
  if (body && draft.bodyHtml !== draft.originalBodyHtml) {
    const updated = parse(clean(draft.bodyHtml));
    const styles = new Map<string, string>();
    for (const element of body.querySelectorAll("[style]")) {
      if (!styles.has(element.tagName)) styles.set(element.tagName, element.getAttribute("style")!);
    }
    for (const element of updated.body.querySelectorAll("*")) {
      const style = styles.get(element.tagName);
      if (style && !element.hasAttribute("style")) element.setAttribute("style", style);
    }
    body.innerHTML = updated.body.innerHTML;
  }
  const buttonUrl = safeButtonUrl(draft.buttonUrl);
  if (button && draft.buttonLabel.trim() && buttonUrl) {
    button.textContent = draft.buttonLabel.trim();
    button.setAttribute("href", buttonUrl);
  } else {
    (button?.closest("[data-cv-draft-action-wrap]") ?? button)?.remove();
  }
  for (const link of doc.body.querySelectorAll('a[href="#"]')) {
    // Don't ship unconfigured Studio footer placeholders as working actions.
    if (/^(unsubscribe|view in browser)$/i.test(link.textContent?.trim() ?? "")) {
      const group = link.parentElement;
      if (group?.tagName === "DIV") group.remove();
      else link.remove();
    }
  }
  for (const node of doc.body.querySelectorAll(`${BODY}, ${HEADING}, ${ACTION}, [data-cv-draft-action-wrap]`)) {
    for (const attr of [...node.attributes]) if (attr.name.startsWith("data-cv-draft-")) node.removeAttribute(attr.name);
  }
  const html = clean(doc.body.innerHTML);
  return { html, text: htmlToPlainText(html) };
}

const toBase64 = (value: string) => {
  const bytes = new TextEncoder().encode(value);
  let encoded = "";
  for (let i = 0; i < bytes.length; i += 8192) encoded += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(encoded);
};
const wrap = (value: string) => toBase64(value).match(/.{1,76}/g)?.join("\r\n") ?? "";

/** Unsigned, never addressed automatically; Outlook can reopen the file as a draft. */
export function brandedMailEml(subject: string, message: { html: string; text: string }) {
  const boundary = "cv-draft-" + crypto.randomUUID();
  const safeSubject = subject.replace(/[\r\n]+/g, " ").slice(0, 120);
  // Encode non-ASCII as multiple short encoded words; RFC 2047 words stay <=75 chars.
  const words: string[] = [];
  let part = "";
  for (const ch of safeSubject) {
    if (new TextEncoder().encode(part + ch).length > 42) {
      words.push(`=?UTF-8?B?${toBase64(part)}?=`);
      part = "";
    }
    part += ch;
  }
  if (part) words.push(`=?UTF-8?B?${toBase64(part)}?=`);
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(safeSubject)}</title></head><body style="margin:0;padding:0">${message.html}</body></html>`;
  return [
    "X-Unsent: 1", "To:", "Subject: " + words.join("\r\n "), "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${boundary}"`, "",
    "--" + boundary, "Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: base64", "", wrap(message.text), "",
    "--" + boundary, "Content-Type: text/html; charset=UTF-8", "Content-Transfer-Encoding: base64", "", wrap(html), "",
    "--" + boundary + "--", "",
  ].join("\r\n");
}

