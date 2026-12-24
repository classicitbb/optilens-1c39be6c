import { supabase } from '@/integrations/supabase/client';
import { requestLiveData } from '@/lib/liveDataGateway';

export interface InnovationsInvoice {
  invoice: { id: number; invoice_date?: string | null; patient?: string | null; total?: number | null } | null;
  lines: Array<{ description: string | null; quantity: number | null; unit_price: number | null; amount: number | null }>;
  source_status?: string;
  customer?: { innovations_customer_id: number; account_number: string; name: string };
}

export function invoiceBillingFields(data: InnovationsInvoice, invoiceId: number) {
  if (!data.invoice || Number(data.invoice.id) !== invoiceId) throw new Error('Invoice not found.');
  if (!data.lines?.length) throw new Error('No itemized invoice lines are available. The template has not changed.');
  const roundingNotes: string[] = [];
  const rows = data.lines.map((line, index) => {
    if (line.amount == null || !Number.isFinite(Number(line.amount))) throw new Error('An invoice line has no amount. The template has not changed.');
    const amount = Math.round(Number(line.amount) * 100) / 100;
    if (data.source_status === 'live') {
      const quantity = line.quantity, sourceUnit = line.unit_price;
      if (quantity == null || sourceUnit == null || !Number.isFinite(quantity) || !Number.isFinite(sourceUnit) ||
          Math.abs(quantity * sourceUnit - amount) > 0.005001) {
        throw new Error('Invoice line quantity, unit price or amount could not be reconciled. The template has not changed.');
      }
      // Studio computes extended prices from qty × unit without per-line rounding.
      // Preserve the source quantity and cent amount; disclose any effective rate
      // normalization due solely to SQL decimal rounding, rather than losing cents.
      const unit = quantity !== 0 && Math.abs(quantity * sourceUnit - amount) > 0.0000001 ? amount / quantity : sourceUnit;
      if (unit !== sourceUnit) roundingNotes.push(`Line ${index + 1}: source unit price ${sourceUnit}, effective unit price ${unit} preserves source amount ${amount.toFixed(2)}.`);
      return { id: `innovations-${invoiceId}-${index}`, code: '', desc: line.description ?? '', qty: String(quantity), unit: String(unit), taxable: false };
    }
    const quantity = line.quantity != null && Number.isFinite(Number(line.quantity)) && Number(line.quantity) !== 0 ? Number(line.quantity) : 1;
    const unit = line.unit_price != null && Number.isFinite(Number(line.unit_price)) && Math.abs(quantity * Number(line.unit_price) - amount) < 0.0000001
      ? Number(line.unit_price) : amount / quantity;
    return { id: `innovations-${invoiceId}-${index}`, code: '', desc: line.description || 'Invoice item', qty: String(quantity), unit: String(unit), taxable: false };
  });
  const lineCents = data.lines.reduce((sum, line) => sum + Math.round(Number(line.amount) * 100), 0);
  let note = `Imported from Innovations invoice ${invoiceId}. Amounts are copied from the source; VAT is not added again.`;
  if (data.invoice.patient) note += ` Patient: ${data.invoice.patient}.`;
  if (roundingNotes.length) note += ` Source rounding: ${roundingNotes.join(' ')}`;
  if (data.invoice.total != null) {
    if (!Number.isFinite(Number(data.invoice.total))) throw new Error('The invoice total is invalid. The template has not changed.');
    const adjustmentCents = Math.round(Number(data.invoice.total) * 100) - lineCents;
    if (adjustmentCents !== 0) {
      rows.push({ id: `innovations-${invoiceId}-adjustment`, code: '', desc: 'Innovations invoice total adjustment', qty: '1', unit: (adjustmentCents / 100).toFixed(2), taxable: false });
      note += ' The adjustment is the source invoice total less its itemized amounts; its tax/discount breakdown is unavailable.';
    }
  } else note += ' Source invoice total is unavailable; total is the sum of the imported lines.';
  return { blRows: rows, blDate: data.invoice.invoice_date?.slice(0, 10) || '', blDue: '', blPO: '', blToName: '', blToAttn: '', blCurrency: 'BBD', blVatEnabled: false, blDiscount: '', blShipping: '', blAmountPaid: '', blPaidRef: '', blNotes: note };
}

// Staff gateway resolves the exact source invoice and billed account directly.
 // Existing portal customer_invoice remains account-scoped and unchanged.
export async function loadInnovationsInvoice(rawNumber: string, _account: string, signal?: AbortSignal) {
  if (!/^\d+$/.test(rawNumber.trim()) || !Number.isSafeInteger(Number(rawNumber)) || Number(rawNumber) <= 0) throw new Error('Enter a positive Innovations invoice number.');
  const invoiceId = Number(rawNumber);
  const data = await requestLiveData<InnovationsInvoice>('innovations.staff_invoice_by_number', { invoice_id: invoiceId }, { signal });
  if (data.source_status !== 'live') throw new Error('The private invoice source is unavailable. The template has not changed.');
  const fields = invoiceBillingFields(data, invoiceId);
  const billed = data.customer;
  if (!billed || !Number.isSafeInteger(billed.innovations_customer_id) || billed.innovations_customer_id <= 0 || !billed.account_number || !billed.name) {
    throw new Error('The invoice billed customer could not be identified. The template has not changed.');
  }
  // Optional address enrichment only on exact dual identity. No portal profile required,
  // and never use a previously selected account to identify or overwrite the billed party.
  const { data: customer } = await supabase.from('customers').select('address')
    .eq('innovations_customer_id', billed.innovations_customer_id).eq('account_number', billed.account_number).maybeSingle();
  return { ...fields, blToCompany: billed.name, blToAddr: customer?.address || '', selectedBillingCustomer: billed.account_number };
}
