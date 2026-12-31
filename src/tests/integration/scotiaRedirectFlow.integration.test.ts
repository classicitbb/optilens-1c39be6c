import { describe, expect, it, vi } from "vitest";
import { createHmac, webcrypto } from "node:crypto";
import { baseSaleParams, computeExtendedHash } from "../../../supabase/functions/_shared/scotia/ipgConnect";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const read = (relativePath: string) => readFileSync(resolve(process.cwd(), relativePath), "utf8");

describe("Scotia redirect payment flow", () => {
  it("requires an authenticated owner before signing a gateway form", () => {
    const config = read("supabase/config.toml");
    const source = read("supabase/functions/scotia-payment/index.ts");

    expect(config).toMatch(/\[functions\.scotia-payment\]\s+verify_jwt = true/);
    expect(source).toContain("requireAuthenticatedUser");
    expect(source).toContain("assertPaymentOwnership");
    expect(source).toContain("order.checkout_method !== \"scotia_ecom\"");
    expect(source).toContain("amountsMatch(order.total_amount, chargetotal)");
  });

  it("settles only a signed callback whose order id and amount match", () => {
    const callback = read("supabase/functions/scotia-return/index.ts");
    const migration = read("supabase/migrations/20260724110000_harden_scotia_payment_outcomes.sql");

    expect(callback).toContain("chargetotal: result.chargetotal");
    expect(callback).toContain('const CHECKOUT_RETURN_PATH = "/order-complete"');
    expect(migration).toContain("Gateway order reference does not match this order.");
    expect(migration).toContain("Gateway amount does not match the order payment.");
    expect(migration).toContain("A settled payment cannot be changed by a later gateway result.");
    expect(migration).toContain("place_customer_order_with_shipping");
    expect(migration).toContain("REVOKE ALL ON FUNCTION public.place_customer_order");
  });

  it("uses the required hosted-form language and BBD currency, in redirect mode only", () => {
    const prepare = read("supabase/functions/scotia-payment/index.ts");
    const config = read("supabase/functions/_shared/scotia/config.ts");
    const ipgConnect = read("supabase/functions/_shared/scotia/ipgConnect.ts");
    const walkInPay = read("supabase/functions/walkin-pay/index.ts");
    const checkout = read("src/pages/CheckoutPage.tsx");

    // The signed sale fields live in one shared builder so that staff checkout
    // and the customer-device walk-in flows cannot drift apart on currency.
    expect(ipgConnect).toContain('currency: "052"');
    expect(ipgConnect).toContain('language: "en_GB"');
    expect(prepare).toContain("baseSaleParams(cfg");
    expect(walkInPay).toContain("baseSaleParams(cfg");
    expect(prepare).toContain("formParams.transactionNotificationURL = notificationURL");
    expect(prepare).not.toContain("formParams.notificationURL = notificationURL");
    expect(config).toContain('currency: "052"');
    // Scotia's hosted page refuses framing (frame-ancestors 'self'), so
    // checkout must POST a freshly-signed form as a top-level navigation and
    // never mount an iframe.
    expect(checkout).not.toContain("ScotiaPaymentFrame");
    expect(checkout).toContain("prepareScotiaPayment");
    expect(checkout).toContain("redirectToScotiaPayment(prepared)");
    expect(read("src/lib/payments/scotiaConnect.ts")).toContain('form.target = "_top"');
  });

  it("transmits the 02 challenge preference in the signed sale form without disabling 3DS", async () => {
    // jsdom does not consistently provide Web Crypto subtle; use Node's
    // standards-compliant implementation locally, and restore after the test.
    vi.stubGlobal("crypto", webcrypto);
    try {
      const fields = baseSaleParams({ storeId: "fixture-store", timezone: "America/Barbados" }, {
        chargetotal: "1.00",
        responseSuccessURL: "https://example.test/success",
        responseFailURL: "https://example.test/fail",
      });
      const secret = "test-fixture-not-a-real-secret";
      expect(fields.threeDSRequestorChallengeIndicator).toBe("02");
      expect(fields).not.toHaveProperty("authenticateTransaction");
      const form: Record<string, string> = { ...fields, oid: "TEST-NO-REQUEST" };
      const independentPayload = ["1.00", "combinedpage", "052", "HMACSHA256", "en_GB",
        "TEST-NO-REQUEST", "https://example.test/fail", "https://example.test/success",
        "fixture-store", "02", "America/Barbados", fields.txndatetime, "sale"].join("|");
      const hashExtended = await computeExtendedHash(form, secret);
      expect(hashExtended).toBe(createHmac("sha256", secret).update(independentPayload).digest("base64"));
      expect(await computeExtendedHash({ ...form, threeDSRequestorChallengeIndicator: "01" }, secret)).not.toBe(hashExtended);
      const withoutPreference = { ...form };
      delete withoutPreference.threeDSRequestorChallengeIndicator;
      expect(await computeExtendedHash(withoutPreference, secret)).not.toBe(hashExtended);

      // The probe uses URLSearchParams; the browser forwards every formParams
      // entry verbatim. Verify serialization without making a gateway request.
      const encoded = new URLSearchParams({ ...form, hashExtended });
      expect(encoded.get("threeDSRequestorChallengeIndicator")).toBe("02");
      expect(encoded.get("hashExtended")).toBe(hashExtended);
      expect(encoded.has("authenticateTransaction")).toBe(false);
      const scotia = read("supabase/functions/scotia-payment/index.ts");
      const walkin = read("supabase/functions/walkin-pay/index.ts");
      const client = read("src/lib/payments/scotiaConnect.ts");
      expect(scotia).toContain("new URLSearchParams({ ...formParams, hashExtended })");
      expect(scotia).toContain("formParams: { ...formParams, hashExtended }");
      expect(walkin).toContain("formParams.hashExtended = await computeExtendedHash(formParams, cfg.sharedSecret)");
      expect(walkin).toContain("return { gatewayUrl: GATEWAY_URLS[cfg.env], formParams }");
      expect(client).toContain("Object.entries(prepared.formParams)");
      expect(client).toContain("input.name = name");
      expect(client).toContain("input.value = value");
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("uses an RLS-backed completion page instead of trusting query parameters", () => {
    const page = read("src/pages/OrderCompletePage.tsx");

    expect(page).toContain('.from("orders")');
    expect(page).toContain('.from("order_payments")');
    expect(page).toContain('orderData.status === "confirmed" && paymentData.status === "settled"');
    expect(page).toContain("MAX_POLL_ATTEMPTS");
    expect(page).toContain("Order unavailable");
  });
});
