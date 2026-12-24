import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { describe, expect, it, vi } from 'vitest';

const token = 'a'.repeat(64);
const url = `https://classicvisions.net/pay?token=${token}`;
const script = readFileSync('public/ds/studio-logic.js', 'utf8');
function fixture() {
  const win = { __dcLogicBase: class {}, __dcLogicClasses: {} as Record<string, new () => any>, __docStudioCreatePayLink: vi.fn().mockResolvedValue(url), __docStudioVerifyPayLink: vi.fn().mockResolvedValue(undefined), __docStudioPreviewPayment: vi.fn(), dispatchEvent: vi.fn() };
  vm.runInNewContext(script, { window: win, document, clearTimeout, setTimeout, CustomEvent });
  const studio = new win.__dcLogicClasses.studio();
  studio.setState = (patch: any, done?: () => void) => { Object.assign(studio.state, typeof patch === 'function' ? patch(studio.state) : patch); done?.(); };
  studio.syncActive = vi.fn(); studio.refreshTinyContent = vi.fn(); studio.toast = vi.fn(); studio.copyRich = vi.fn(); studio.downloadFile = vi.fn();
  studio.docApi = vi.fn().mockResolvedValue({}); studio.findCustomer = vi.fn().mockReturnValue({ email: 'billed@example.invalid' });
  Object.assign(studio.state, { billType: 'invoice', blNumber: 'SYNTHETIC-123', blToCompany: 'Synthetic', blRows: [{qty:'2',unit:'123',taxable:false}], blAmountPaid:'20', blCurrency:'BBD', blVatEnabled:false, selectedBillingCustomer:'SYNTHETIC', selectedStatementCustomer:'OLD', emailTo:'old@example.invalid', emailCc:'oldcc@example.invalid', emailBcc:'oldbcc@example.invalid', emailDefaultReplyTo:'staff@example.invalid', emailReplyTo:'staff@example.invalid', emailContacts:[{}] });
  return {studio,win};
}
describe('Doc Studio invoice payment links', () => {
  it('opens a read-only customer preview for the exact draft without creating or sending a payment link', async () => {
    const {studio,win}=fixture(); await studio.emailInvoice(); studio.previewInvoicePayment();
    expect(win.__docStudioPreviewPayment).toHaveBeenCalledExactlyOnceWith({amount:226,customerName:'Synthetic',reason:'Invoice SYNTHETIC-123',currency:'052',hasEmail:true});
    expect(win.__docStudioCreatePayLink).not.toHaveBeenCalled(); expect(studio.docApi).not.toHaveBeenCalled();
  });
  it('previews a non-clickable pending link, clears stale recipients, and sends the exact balance and valid link', async () => {
    const {studio,win}=fixture(); await studio.emailInvoice();
    expect(studio.state.emailTo).toBe('billed@example.invalid'); expect(studio.state.emailCc).toBe(''); expect(studio.state.emailBcc).toBe('');
    const preview=studio.buildEmail(); expect(preview).toContain('BBD 226.00'); expect(preview).toContain('will be generated'); expect(preview).not.toContain('__PAY_TOKEN__'); expect(win.__docStudioCreatePayLink).not.toHaveBeenCalled();
    await studio.sendEmailNow(); expect(win.__docStudioCreatePayLink).toHaveBeenCalledExactlyOnceWith({amount:226, customerName:'Synthetic',reference:'SYNTHETIC-123',reason:'Invoice SYNTHETIC-123',customerEmail:'billed@example.invalid'});
    const sent=studio.docApi.mock.calls[0][1].body; expect(sent.html).toContain(url); expect(sent.html).not.toContain('__PAY_TOKEN__'); expect(sent.to).toEqual(['billed@example.invalid']);
  });
  it('refuses to send an orphaned or reopened draft before requesting a payment or dispatching email', async () => {
    const {studio}=fixture(); await studio.emailInvoice(); const restored=fixture(); Object.assign(restored.studio.state,studio.state);
    await restored.studio.sendEmailNow(); expect(restored.studio.state.emailSendError).toContain('no longer active'); expect(restored.win.__docStudioCreatePayLink).not.toHaveBeenCalled(); expect(restored.studio.docApi).not.toHaveBeenCalled();
  });
  it('blocks the mail handoff, HTML and EML export, clipboard, and preview from leaking the sentinel', async () => {
    const {studio,win}=fixture(); await studio.emailInvoice(); studio.openOpticAdminMailDraft(); studio.dlHtml(); studio.dlEml(); studio.copyNow();
    expect(win.dispatchEvent).not.toHaveBeenCalled(); expect(studio.downloadFile).not.toHaveBeenCalled(); expect(studio.copyRich).not.toHaveBeenCalled(); expect(studio.buildEmail(true)).not.toContain('__PAY_TOKEN__');
  });
  it('reuses the issued token after a failed delivery rather than minting a duplicate', async () => {
    const {studio,win}=fixture(); await studio.emailInvoice(); studio.docApi.mockRejectedValueOnce(new Error('Mail unavailable')); await studio.sendEmailNow(); expect(studio.state.emailSendError).toBe('Mail unavailable'); await studio.sendEmailNow(); expect(win.__docStudioCreatePayLink).toHaveBeenCalledTimes(1); expect(studio.docApi).toHaveBeenCalledTimes(2);
  });
  it('rejects a placeholder or invalid payment URL returned by the gateway', async () => {
    const {studio,win}=fixture(); await studio.emailInvoice(); win.__docStudioCreatePayLink.mockResolvedValueOnce('https://classicvisions.net/pay?token=__PAY_TOKEN__'); await studio.sendEmailNow(); expect(studio.docApi).not.toHaveBeenCalled(); expect(studio.state.emailSendError).toContain('Could not verify');
  });
});
