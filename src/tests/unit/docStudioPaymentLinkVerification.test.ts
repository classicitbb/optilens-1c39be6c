import { beforeEach, describe, expect, it, vi } from 'vitest';
const mocks = vi.hoisted(() => ({ rpc: vi.fn(), resolve: vi.fn() }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { rpc: mocks.rpc } }));
vi.mock('@/lib/payments/walkInPay', () => ({ resolveWalkInPayment: mocks.resolve }));
import { createInvoicePayLink, verifyInvoicePayLink } from '@/features/admin/doc-studio/paymentLink';
const token = 'b'.repeat(64);
const request = { amount: 226, customerName: 'Sample Optical', customerEmail: 'sample@example.invalid', reference: '96769-TEST', reason: 'Invoice 96769-TEST' };
const summary = { amount: 226, customerName: 'Sample Optical', currency: '052', reason: request.reason, hasEmail: true };
beforeEach(() => { vi.resetAllMocks(); mocks.rpc.mockResolvedValue({ data: { id: 'synthetic-id', token }, error: null }); mocks.resolve.mockResolvedValue(summary); });
describe('invoice payment request verification', () => {
  it('publishes once, then resolves the actual token without redeeming it', async () => {
    const link = await createInvoicePayLink(request);
    expect(link).toBe(`https://classicvisions.net/pay?token=${token}`);
    expect(mocks.rpc).toHaveBeenCalledTimes(1);
    expect(mocks.rpc).toHaveBeenCalledWith('publish_walk_in_payment', expect.objectContaining({p_amount:226,p_customer_email:request.customerEmail,p_order_reference:request.reference}));
    expect(mocks.resolve).toHaveBeenCalledExactlyOnceWith({token});
  });
  it('cancels a new request if the actual link returns a different amount', async () => {
    mocks.resolve.mockResolvedValue({...summary,amount:226.01});
    await expect(createInvoicePayLink(request)).rejects.toThrow('cancelled. No email was sent');
    expect(mocks.rpc).toHaveBeenLastCalledWith('cancel_walk_in_payment',{p_payment_id:'synthetic-id'});
  });
  it('blocks further retries when cancellation cannot be verified', async () => {
    mocks.resolve.mockRejectedValue(new Error('Unavailable'));
    mocks.rpc.mockResolvedValueOnce({data:{id:'synthetic-id',token},error:null}).mockResolvedValueOnce({error:{message:'cancel failed'}});
    await expect(createInvoicePayLink(request)).rejects.toMatchObject({verificationBlocked:true});
  });
  it('checks a previously issued token without publishing another', async () => {
    await verifyInvoicePayLink(request,`https://classicvisions.net/pay?token=${token}`);
    expect(mocks.rpc).not.toHaveBeenCalled(); expect(mocks.resolve).toHaveBeenCalledExactlyOnceWith({token});
  });
  it('rejects a non-Classic Visions or incomplete link without resolving it', async () => {
    await expect(verifyInvoicePayLink(request,'https://other.example/pay?token='+token)).rejects.toThrow('Invalid payment link'); expect(mocks.resolve).not.toHaveBeenCalled();
  });
});
