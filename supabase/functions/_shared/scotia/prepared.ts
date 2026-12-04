// ============================================================
// Scotia eCom+ — binding a signed form to its payment
// ------------------------------------------------------------
// The gateway's response hash covers approval code, amount, currency,
// txndatetime and store name, but NOT the oid. Without a binding, a valid
// signed response for one payment could be replayed with another oid.
// Every signed form is therefore recorded (oid, txndatetime, amount) before
// it is handed to the browser, and return/notify handlers settle only when
// the signed txndatetime and amount match the record for that oid.
// ============================================================

interface PreparedAdmin {
  from: (table: string) => any;
}

const toCents = (value: string | number) => Math.round(Number(value) * 100);

/** Must succeed before a signed form is released; throws otherwise. */
export async function recordPreparedTransaction(
  admin: unknown,
  form: { oid?: string; txndatetime?: string; chargetotal?: string },
): Promise<void> {
  if (!form.oid || !form.txndatetime || !form.chargetotal) {
    throw new Error("A signed payment form needs an order reference, time and amount.");
  }
  const { error } = await (admin as PreparedAdmin).from("scotia_prepared_transactions").insert({
    oid: form.oid,
    txndatetime: form.txndatetime,
    chargetotal: Number(form.chargetotal),
  });
  if (error) throw new Error("Could not record the payment request.");
}

/** True only when this oid was signed with exactly this txndatetime and amount. */
export async function matchesPreparedTransaction(
  admin: unknown,
  oid: string,
  txndatetime: string | null | undefined,
  chargetotal: string | null | undefined,
): Promise<boolean> {
  if (!oid || !txndatetime || !chargetotal || !Number.isFinite(Number(chargetotal))) return false;
  const { data, error } = await (admin as PreparedAdmin)
    .from("scotia_prepared_transactions")
    .select("chargetotal")
    .eq("oid", oid)
    .eq("txndatetime", txndatetime)
    .maybeSingle();
  if (error || !data) return false;
  return toCents(data.chargetotal) === toCents(chargetotal);
}
