import { supabase } from "@/integrations/supabase/client";
import { resolveWalkInPayment } from "@/lib/payments/walkInPay";

export interface InvoicePayLinkInput {
  amount: number;
  customerName: string;
  customerEmail: string;
  reference?: string;
  reason?: string;
}

export async function verifyInvoicePayLink(input: InvoicePayLinkInput, link: string): Promise<void> {
  if (!/^https:\/\/(?:www\.)?classicvisions\.net\/pay\?token=[a-f0-9]{64}$/.test(link)) throw new Error("Invalid payment link.");
  const token = new URL(link).searchParams.get("token")!;
  const resolved = await resolveWalkInPayment({ token });
  if (!resolved.hasEmail || (resolved.currency !== "052" && resolved.currency !== "BBD") ||
      Math.round(resolved.amount * 100) !== Math.round(input.amount * 100) ||
      resolved.customerName !== input.customerName.trim() ||
      resolved.reason !== (input.reason?.trim() || null)) throw new Error("Payment details do not match the invoice.");
}

// Issue exactly once, then resolve the same token without redeeming it.
// The caller queues the email only after amount, recipient and reference are verified.
export async function createInvoicePayLink(input: InvoicePayLinkInput): Promise<string> {
  const { data, error } = await supabase.rpc("publish_walk_in_payment", {
    p_amount: input.amount,
    p_customer_name: input.customerName,
    p_origin: "email_request",
    p_customer_email: input.customerEmail,
    p_order_reference: input.reference || undefined,
    p_reason: input.reason || undefined,
  });
  if (error) throw new Error(error.message || "Could not create the payment link.");
  const issued = data as { id?: string; token?: string } | null;
  try {
    if (!issued?.id || !issued.token || !/^[a-f0-9]{64}$/.test(issued.token)) throw new Error("Invalid payment link.");
    const link = `https://classicvisions.net/pay?token=${encodeURIComponent(issued.token)}`;
    await verifyInvoicePayLink(input, link);
    return link;
  } catch {
    // Do not leave a payable but unverified link behind when the email is held.
    try {
      if (!issued?.id) throw new Error("Missing request ID.");
      const { error: cancelError } = await supabase.rpc("cancel_walk_in_payment", { p_payment_id: issued.id });
      if (cancelError) throw cancelError;
    } catch {
      throw Object.assign(new Error("The payment link could not be verified or cancelled. No email was sent. Check Walk-in Payments before retrying."), { verificationBlocked: true });
    }
    throw new Error("The payment link could not be verified, so it was cancelled. No email was sent. Please try again.");
  }
}
