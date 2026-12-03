import { readFileSync } from "node:fs";
import vm from "node:vm";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { EMPTY_DRAFT } from "@/features/admin/email/format";
import type { EmailAccount } from "@/lib/emailBridge";
import { brandedMailEml, buildBrandedMail, newBrandedMailDraft, safeButtonUrl, stageStudioMailDraft, takeStudioMailDraft } from "@/features/admin/email/brandedMailDraft";
import { ComposeDialog } from "@/features/admin/email/ComposeDialog";

const { sent } = vi.hoisted(() => ({ sent: vi.fn() }));
vi.mock("@/features/admin/email/useEmail", () => ({
  useSendEmail: () => ({ mutateAsync: sent, isPending: false }),
  useSignatures: () => ({ data: [] }),
  useContactSearch: () => ({ data: [], isFetching: false }),
}));
const account = { code: "test", address: "from@example.com", displayName: "Fixture Mail", canSend: true } as EmailAccount;

beforeEach(() => { sent.mockReset(); sent.mockResolvedValue({ savedToSent: true }); takeStudioMailDraft(); });

describe("one-off branded email", () => {
  it("hands off the actual Doc Studio renderer without recipients or saving the source template", () => {
    const dispatchEvent = vi.fn();
    const win = {
      __dcLogicBase: class {},
      __dcLogicClasses: {} as Record<string, new () => {
        state: Record<string, unknown>; openOpticAdminMailDraft: () => void; toast: (message: string) => void;
      }>,
      dispatchEvent,
    };
    vm.runInNewContext(readFileSync("public/ds/studio-logic.js", "utf8"), { window: win, document, CustomEvent });
    const app = new win.__dcLogicClasses.studio();
    Object.assign(app.state, { emHeading: "Fixture Studio title", emBody: "<p>Fixture Studio body.</p>", emCta: "Open store", emCtaUrl: "https://example.com/store", emailTo: "must-not-transfer@example.com" });
    app.openOpticAdminMailDraft();
    const event = dispatchEvent.mock.calls[0][0] as CustomEvent;
    expect(event.type).toBe("ds:mail-draft");
    expect(Object.keys(event.detail).sort()).toEqual(["html", "subject"]);
    expect(stageStudioMailDraft(event.detail)).toBe(true);
    expect(takeStudioMailDraft()?.draft).toMatchObject({ heading: "Fixture Studio title", buttonLabel: "Open store", buttonUrl: "https://example.com/store" });
    expect(event.detail.html).toContain('width="100%"');
    app.state.staffInviteDraft = true;
    app.toast = vi.fn();
    app.openOpticAdminMailDraft();
    expect(dispatchEvent).toHaveBeenCalledTimes(1);
  });

  it("takes a single in-memory Doc Studio copy without retaining recipients and rejects invalid markup", () => {
    const source = newBrandedMailDraft("Fixture message");
    expect(stageStudioMailDraft({ subject: "A\nSubject", html: source.sourceHtml, to: "ignored@example.com" })).toBe(true);
    const draft = takeStudioMailDraft();
    expect(draft).toMatchObject({ subject: "A Subject" });
    expect(draft).not.toHaveProperty("to");
    expect(draft?.draft.bodyHtml).toContain("Fixture message");
    expect(takeStudioMailDraft()).toBeNull();
    expect(stageStudioMailDraft({ subject: "bad", html: "<p>No layout</p>" })).toBe(false);
  });

  it("edits body and button while leaving the table shell, and strips unsafe or blank actions", () => {
    const source = newBrandedMailDraft("Fixture message");
    const updated = buildBrandedMail({ ...source, heading: "Friendly <note>", bodyHtml: "<p>Hello <b>lab</b></p><script>alert(1)</script>", buttonLabel: "Review your order", buttonUrl: "https://example.com/order" });
    expect(updated.html).toContain("CLASSIC VISIONS");
    expect(updated.html).toContain('role="presentation"');
    expect(updated.html).toContain("Friendly &lt;note&gt;");
    expect(updated.html).toContain("<b>lab</b>");
    expect(updated.html).toContain('href="https://example.com/order"');
    expect(updated.html).not.toContain("data-cv-draft-");
    expect(updated.html).not.toContain("alert(1)");
    expect(updated.text).toContain("Review your order (https://example.com/order)");
    expect(safeButtonUrl("javascript:pay()")).toBe("");
    expect(safeButtonUrl("https://username@example.com/")).toBe("");
    expect(buildBrandedMail({ ...source, buttonLabel: "Wrong", buttonUrl: "javascript:pay()" }).html).not.toContain("Wrong");
    expect(source.bodyHtml).toContain("Fixture message");
  });

  it("exports an unsent UTF-8 MIME draft without recipient headers or subject injection", () => {
    const eml = brandedMailEml("Café\r\nBcc: bad@example.com", { html: "<b>Bonjour é</b>", text: "Bonjour é" });
    expect(eml).toMatch(/^X-Unsent: 1\r\nTo:\r\nSubject: =\?UTF-8\?B\?/);
    expect(eml).toContain("multipart/alternative");
    expect(eml).not.toContain("\r\nBcc:");
    expect(eml).toContain("Qm9uam91ciDDqQ==");
  });

  it("opens a new branded mode in normal Mail without a Doc Studio visit", () => {
    render(<ComposeDialog draft={{ ...EMPTY_DRAFT, account: "test" }} accounts={[account]} onClose={vi.fn()} onManageSignatures={vi.fn()} />);
    expect(screen.getByRole("button", { name: "Send" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Use Classic Visions layout" }));
    expect(screen.getByRole("heading", { name: "Branded email draft" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Review draft" })).toBeDisabled();
    expect(screen.queryByRole("button", { name: "Send" })).not.toBeInTheDocument();
    expect(sent).not.toHaveBeenCalled();
  });

  it("reviews styled handoff, invalidates on edit and only sends the last exact reviewed version", async () => {
    const branded = newBrandedMailDraft("Hello from the lab.");
    const onClose = vi.fn();
    render(<ComposeDialog draft={{ ...EMPTY_DRAFT, account: "test", to: "recipient@example.com", subject: "A quick note", branded }} accounts={[account]} onClose={onClose} onManageSignatures={vi.fn()} />);
    expect(screen.queryByRole("button", { name: "Send" })).not.toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Button label (optional)"), { target: { value: "Read the update" } });
    expect(screen.getByRole("button", { name: "Review draft" })).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Button link (HTTPS)"), { target: { value: "https://example.com/update" } });
    fireEvent.click(screen.getByRole("button", { name: "Review draft" }));
    expect(screen.getByRole("region", { name: "Reviewed branded email" })).toBeInTheDocument();
    expect(screen.getByTitle("Email message").getAttribute("srcdoc")).toContain("Read the update");
    expect(sent).not.toHaveBeenCalled();
    fireEvent.change(screen.getByLabelText("Button label (optional)"), { target: { value: "See the update" } });
    expect(screen.queryByRole("button", { name: "Send" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Review draft" }));
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    await waitFor(() => expect(sent).toHaveBeenCalledTimes(1));
    expect(sent.mock.calls[0][0].html).toContain("See the update");
    expect(sent.mock.calls[0][0].html).not.toContain("Read the update");
    expect(sent.mock.calls[0][0].html).toContain("border-collapse:collapse");
    expect(onClose).toHaveBeenCalled();
  });
});

