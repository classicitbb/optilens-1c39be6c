import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ from: vi.fn(), request: vi.fn() }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { from: mocks.from } }));
vi.mock('@/lib/liveDataGateway', () => ({ requestLiveData: mocks.request }));
import { invoiceBillingFields, loadInnovationsInvoice, type InnovationsInvoice } from '@/features/admin/doc-studio/innovationsInvoice';

const invoice = (): InnovationsInvoice => ({ invoice: { id: 123, total: 117.5, invoice_date: '2026-10-20', patient: 'Example' }, lines: [{ description: 'Lens', quantity: 2, unit_price: 50, amount: 100 }] });
const studioFixture = () => {
  const win = { __dcLogicBase: class {}, __dcLogicClasses: {} as Record<string, new () => any>, __docStudioLoadInvoice: vi.fn() };
  vm.runInNewContext(readFileSync('public/ds/studio-logic.js', 'utf8'), { window: win, document, clearTimeout });
  const studio = new win.__dcLogicClasses.studio();
  studio.setState = (patch: object, callback?: () => void) => { Object.assign(studio.state, patch); callback?.(); };
  studio.persist = vi.fn();
  studio.state.innovationsInvoiceNumber = '123';
  return { win, studio };
};

describe('Innovations invoice import', () => {
  it('keeps quantities, reconciles to the source total without inventing VAT, and resets prior charges', () => {
    const fields = invoiceBillingFields(invoice(), 123);
    expect(fields.blRows[0]).toMatchObject({ qty: '2', unit: '50', taxable: false });
    expect(fields.blRows[1]).toMatchObject({ desc: 'Innovations invoice total adjustment', unit: '17.50' });
    expect(fields).toMatchObject({ blCurrency: 'BBD', blVatEnabled: false, blDiscount: '', blShipping: '', blDue: '', blAmountPaid: '' });
    expect(fields.blNotes).toContain('breakdown is unavailable');
  });
  it('preserves credits and source line amounts when unit price rounding differs', () => {
    const data = invoice();
    data.lines = [{ description: 'Credit', quantity: 3, unit_price: -3.33, amount: -10 }];
    data.invoice!.total = -10;
    const fields = invoiceBillingFields(data, 123);
    expect(fields.blRows).toHaveLength(1);
    expect(Number(fields.blRows[0].unit) * 3).toBe(-10);
  });
  it('rejects wrong invoices, unavailable lines and missing prices instead of filling zero amounts', () => {
    expect(() => invoiceBillingFields(invoice(), 456)).toThrow('not found');
    expect(() => invoiceBillingFields({ invoice: { id: 123 }, lines: [] }, 123)).toThrow('No itemized');
    const data = invoice(); data.lines[0].amount = null;
    expect(() => invoiceBillingFields(data, 123)).toThrow('no amount');
  });
  it('finds an unsynced invoice by number alone using the staff gateway, no statement queries', async () => {
    const accountQuery = { select: vi.fn(), eq: vi.fn(), maybeSingle: vi.fn().mockResolvedValue({ data: { address: 'Address' } }) };
    accountQuery.select.mockReturnValue(accountQuery);
    accountQuery.eq.mockReturnValue(accountQuery);
    mocks.from.mockClear().mockReturnValue(accountQuery);
    mocks.request.mockClear().mockResolvedValue({ ...invoice(), source_status: 'live', customer: { innovations_customer_id: 7, account_number: 'AONE', name: 'Example Optical' } });
    const result = await loadInnovationsInvoice('123', '');
    expect(mocks.request).toHaveBeenCalledWith('innovations.staff_invoice_by_number', { invoice_id: 123 }, { signal: undefined });
    expect(mocks.from.mock.calls).toEqual([['customers']]);
    expect(accountQuery.eq.mock.calls).toEqual([['innovations_customer_id', 7], ['account_number', 'AONE']]);
    expect(result).toMatchObject({ blToCompany: 'Example Optical', blToAddr: 'Address', selectedBillingCustomer: 'AONE' });
    expect(result.blRows[0]).toMatchObject({ desc: 'Lens', qty: '2', unit: '50' });
    expect(await loadInnovationsInvoice('123', 'STALE')).toMatchObject({ selectedBillingCustomer: 'AONE' });
  });
  it('allows a portal-less or unmapped billed customer without guessing an address', async () => {
    const query = { select: () => query, eq: () => query, maybeSingle: async () => ({ data: null }) };
    mocks.from.mockReturnValue(query);
    mocks.request.mockResolvedValue({ ...invoice(), source_status: 'live', customer: { innovations_customer_id: 7, account_number: 'AONE', name: 'Example Optical' } });
    expect(await loadInnovationsInvoice('123', '')).toMatchObject({ blToCompany: 'Example Optical', blToAddr: '', selectedBillingCustomer: 'AONE' });
  });
  it('rejects invalid identifiers, unavailable source and an unposted order before any document changes', async () => {
    await expect(loadInnovationsInvoice('123x', '')).rejects.toThrow('positive');
    mocks.request.mockResolvedValueOnce({ source_status: 'offline', invoice: null, lines: [] });
    await expect(loadInnovationsInvoice('123', '')).rejects.toThrow('unavailable');
    mocks.request.mockResolvedValueOnce({ source_status: 'live', invoice: null, lines: [] });
    await expect(loadInnovationsInvoice('123', '')).rejects.toThrow('not found');
    mocks.request.mockResolvedValueOnce({ ...invoice(), source_status: 'live' });
    await expect(loadInnovationsInvoice('123', '')).rejects.toThrow('billed customer');
  });
  it('preserves the exact source quantity and unit price without representing a missing value as a line', () => {
    const data = { ...invoice(), source_status: 'live' };
    data.lines = [{ description: 'Item', quantity: 0, unit_price: 50, amount: 0 }];
    data.invoice!.total = 0;
    expect(invoiceBillingFields(data, 123).blRows[0]).toMatchObject({ qty: '0', unit: '50' });
    data.lines[0].quantity = null;
    expect(() => invoiceBillingFields(data, 123)).toThrow('reconciled');
  });
  it('preserves rounded line totals and discloses original unit price without inventing a line', () => {
    const data = { ...invoice(), source_status: 'live' };
    data.lines = [{ description: 'Item', quantity: 3, unit_price: 3.335, amount: 10.01 }];
    data.invoice!.total = 10.01;
    const fields = invoiceBillingFields(data, 123);
    expect(fields.blRows).toHaveLength(1);
    expect(Number(fields.blRows[0].unit) * 3).toBeCloseTo(10.01);
    expect(fields.blNotes).toContain('source unit price 3.335');
  });
  it.each(['invoice', 'quote'])('fills a separate %s draft and leaves the existing saved document detached', async (type) => {
    const { studio, win } = studioFixture();
    studio.state.billType = type;
    studio.state.currentBillingDocumentId = 'saved-file';
    win.__docStudioLoadInvoice.mockResolvedValue(invoiceBillingFields(invoice(), 123));
    await studio.importInnovationsInvoice();
    expect(studio.state.currentBillingDocumentId).toBe('');
    expect(studio.state.blNumber).toBe(type === 'invoice' ? '123' : 'QTE-0001');
    expect(studio.billTotals().total).toBe(117.5);
    expect(studio.persist).toHaveBeenCalledOnce();
  });
  it('leaves the existing document unchanged on connector failure or concurrent edits', async () => {
    const { studio, win } = studioFixture();
    const original = studio.billingSnapshot();
    win.__docStudioLoadInvoice.mockRejectedValueOnce(new Error('Connector offline'));
    await studio.importInnovationsInvoice();
    expect(studio.billingSnapshot()).toEqual(original);
    expect(studio.state.innovationsInvoiceMessage).toBe('Connector offline');
    win.__docStudioLoadInvoice.mockImplementationOnce(async () => { studio.state.blToCompany = 'Edited'; return invoiceBillingFields(invoice(), 123); });
    await studio.importInnovationsInvoice();
    expect(studio.state.blToCompany).toBe('Edited');
    expect(studio.state.innovationsInvoiceMessage).toContain('document changed');
  });
  it('does not import into a read-only shared document', async () => {
    const { studio, win } = studioFixture();
    studio.state.currentBillingAccess = 'view';
    await studio.importInnovationsInvoice();
    expect(win.__docStudioLoadInvoice).not.toHaveBeenCalled();
  });
  it('preserves the original invoice number on explicit save and persists its source reference', async () => {
    const { studio, win } = studioFixture();
    win.__docStudioLoadInvoice.mockResolvedValue(invoiceBillingFields(invoice(), 123));
    await studio.importInnovationsInvoice();
    studio.reserveBillingNumber = vi.fn();
    studio.docApi = vi.fn().mockResolvedValue({ document: { id: 'new-file' } });
    studio.applyBillingDocument = vi.fn();
    studio.loadBillingFiles = studio.loadMyFiles = studio.closeFileSaveDialog = studio.toast = vi.fn();
    await studio.saveBillingFile({ name: 'Imported invoice' });
    expect(studio.reserveBillingNumber).not.toHaveBeenCalled();
    expect(studio.docApi.mock.calls[0][1].body).toMatchObject({ billingNumber: '123', content: { innovationsSourceInvoiceNumber: '123' } });
  });
});
