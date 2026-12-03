import { fireEvent, screen } from "@testing-library/dom";
import { render } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { beforeEach, describe, expect, it, vi } from "vitest";
import LineOverrideDialog from "@/components/admin/LineOverrideDialog";

const { rpc, from } = vi.hoisted(() => ({ rpc: vi.fn(), from: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { rpc, from } }));

const rate = {
  status: "matched", source_list: "Test sell list", source_price_per_eye: 12.5,
  source_currency: "USD", price_per_pair_bbd: 50, synced_at: "2026-12-01T12:00:00Z",
};

const reply = (data: unknown, error: unknown = null) => rpc.mockReturnValue({
  abortSignal: () => ({ maybeSingle: async () => ({ data, error }) }),
});
const defaults = {
  open: true, onOpenChange: vi.fn(), versionId: 8, sectionType: "RX Lens Prices",
  referenceType: "matrix_allocation", referenceId: "allocation-19", matrixLensId: "lens-27",
  itemName: "Fixture Lens", cost: null, currentPrice: 60,
};
const show = (props: Partial<typeof defaults> = {}) => render(
  <QueryClientProvider client={new QueryClient()}>
    <LineOverrideDialog {...defaults} {...props} />
  </QueryClientProvider>
);

beforeEach(() => {
  vi.resetAllMocks();
  from.mockReturnValue({ select: () => ({ eq: () => ({ eq: async () => ({ data: [] }) }) }) });
});

describe("Innovations reference in the Rx Price Editor", () => {
  it("loads exact selected lens and website version, then compares the draft without saving", async () => {
    reply(rate);
    show();
    expect(await screen.findByText("BBD 50.00 / pair")).toBeInTheDocument();
    expect(screen.getByText("Website +BBD 10.00")).toBeInTheDocument();
    expect(screen.getByText(/Test sell list · Oldest source copy:/)).toBeInTheDocument();
    const input = screen.getByRole("spinbutton", { name: /website price/i });
    fireEvent.change(input, { target: { value: "50" } });
    expect(screen.getByText("Same as website")).toBeInTheDocument();
    fireEvent.change(input, { target: { value: "47" } });
    expect(screen.getByText("Website −BBD 3.00")).toBeInTheDocument();
    expect(rpc).toHaveBeenCalledExactlyOnceWith("get_innovations_rx_price_reference", {
      p_pricelist_version_id: 8,
      p_lens_id: "lens-27",
    });
    expect(from).toHaveBeenCalledExactlyOnceWith("pricelist_child_sections");
  });

  it.each([
    ["list_unmatched", "No Innovations list linked"],
    ["lens_unmatched", "No confirmed lens match"],
    ["multiple_rates", "Multiple Rx rates"],
    ["rules_review", "Pricing rules need review"],
  ])("does not invent a price for %s", async (status, text) => {
    reply({ ...rate, status, source_price_per_eye: null, price_per_pair_bbd: null });
    show();
    expect(await screen.findByText(text)).toBeInTheDocument();
    expect(screen.queryByText(/BBD 0\.00|Website \+/)).not.toBeInTheDocument();
    expect(screen.getByRole("spinbutton", { name: /website price/i })).toBeEnabled();
  });

  it("uses the lens list-line reference rather than an old matrix selection", async () => {
    reply(rate);
    show({ referenceType: "lens", referenceId: "lens-43" });
    expect(await screen.findByText("BBD 50.00 / pair")).toBeInTheDocument();
    expect(rpc).toHaveBeenCalledWith("get_innovations_rx_price_reference", {
      p_pricelist_version_id: 8,
      p_lens_id: "lens-43",
    });
  });

  it("does not query the Rx reference for a stock price", () => {
    show({ sectionType: "Stock Lens Prices", referenceType: "lens" });
    expect(screen.queryByText("Innovations list price")).not.toBeInTheDocument();
    expect(rpc).not.toHaveBeenCalled();
  });

  it("handles missing mirror endpoint or access without blocking the editor", async () => {
    reply(null, { message: "Endpoint unavailable" });
    show();
    expect(await screen.findByText("Couldn’t load reference")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /save override/i })).toBeEnabled();
  });
});

