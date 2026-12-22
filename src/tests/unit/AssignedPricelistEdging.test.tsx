import { render, screen, fireEvent, waitFor, within } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import AssignedPricelistsSection from "@/components/account/sections/AssignedPricelistsSection";

const mocks = vi.hoisted(() => ({
  customer: 11,
  user: "user-a",
  prices: new Map<number, boolean>(),
  save: vi.fn(),
  cart: vi.fn(),
  quote: vi.fn(),
  failSave: false,
  missingMigration: false,
  emulating: false,
  pricingAuthorized: true,
  getFee: (customer: number) => customer === 11 ? 10 : null,
}));
vi.mock("@/contexts/AuthContext", () => ({ useAuth: () => ({ user: { id: mocks.user, email: "portal@example.test" } }) }));
vi.mock("@/hooks/usePortalIdentity", () => ({ usePortalIdentity: () => ({
  identity: { crmCustomerId: mocks.customer, assignedPricelistId: mocks.customer },
  canAccessFeature: (feature: string) => feature !== "pricelists" || mocks.pricingAuthorized,
  portalSessionEmulation: mocks.emulating ? { mode: "signed-in-as" } : null,
  isStaff: false,
}) }));
vi.mock("@/hooks/useUserPriceOverrides", () => ({
  useUserPriceOverrides: () => ({ overrides: new Map(), setOverride: { mutate: vi.fn(), isPending: false }, clearOverride: { mutate: vi.fn() } }),
}));
vi.mock("@/hooks/useUserCurrencyPreference", () => ({
  useUserCurrencyPreference: () => ({ preferredCurrency: "USD", setPreference: { mutate: vi.fn() } }),
}));
vi.mock("@/hooks/usePortalRxPricingStructure", () => ({
  usePortalRxPricingStructure: () => ({ structure: [{ id: "g", key: "clear", name: "Clear", categories: [{ id: "sv", key: "sv", name: "Single vision" }] }], isLoading: false }),
}));
vi.mock("@/features/rx-order/hooks/useInnovationsCatalog", () => ({
  useInnovationsCatalogAliases: () => ({ data: [], isLoading: false }),
  usePricelistLensAliasLinks: () => ({ data: [], isLoading: false }),
}));
vi.mock("@/contexts/CartContext", () => ({ useOptionalCartContext: () => ({ addToCart: mocks.cart }) }));
vi.mock("@/features/assistant/CompanionAssistantContext", () => ({ useOptionalCompanionAssistant: () => ({ openAssistant: mocks.quote }) }));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: { signInWithPassword: async () => ({ error: null }) },
    rpc: async (fn: string, args: Record<string, any>) => {
      const customer = args?.p_customer_id ?? 11;
      if (fn === "set_portal_customer_edging_preference") {
        mocks.save(args);
        if (mocks.failSave) return { error: new Error("Save failed") };
        mocks.prices.set(customer, args.p_include_edging);
        return { error: null };
      }
      if (fn === "portal_assigned_pricelist_matrix") return { data: [{ category: "sv", treatment_type: "clear", material_index: "1.50", allocated_price_bbd: 100 }], error: null };
      if (fn === "portal_pricing_currency_settings") return { data: [{ currency_code: "USD", bbd_per_unit: 2, is_default: true }], error: null };
      if (fn === "can_access_customer_lab_pricing") return { data: true, error: null };
      if (fn === "portal_assigned_pricelist_details") return { data: [{ name: "My pricing", updated_at: null }], error: null };
      if (fn === "portal_assigned_pricelist_addons") {
        const fee = mocks.getFee(customer);
        return { data: fee == null ? [] : [{ row_key: "edging", section: "add-ons", catalog_type: "rx", row_type: "addon", display_description: "Edging Fee", bbd_price: fee, sort_order: 0, item_id: null }], error: null };
      }
      if (fn === "portal_assigned_pricelist_catalog") {
        const stock = args.p_catalog_type === "stock";
        return { data: [{ row_key: "r", section: stock ? "Stock" : "Supplies", catalog_type: args.p_catalog_type, row_type: stock ? "lens" : "supply", display_description: stock ? "Stock lens" : "Supply item", bbd_price: 40, sort_order: 0, item_id: "item1" }], error: null };
      }
      return { data: [], error: null };
    },
    from: (table: string) => {
      if (table !== "portal_customer_edging_preferences") throw new Error("Unexpected table " + table);
      const params: Record<string, string> = {};
      const query = {
        select: () => query,
        eq: (name: string, val: string) => { params[name] = val; return query; },
        maybeSingle: async () => mocks.missingMigration ? { data: null, error: new Error("schema cache: missing relation") } : ({ data: { include_edging: mocks.prices.get(Number(params.customer_id)) }, error: null }),
      };
      return query;
    },
  },
}));
const view = (staff = false, qc = new QueryClient({ defaultOptions: { queries: { retry: false } } })) => {
  const component = () => <QueryClientProvider client={qc}><MemoryRouter><AssignedPricelistsSection staffTarget={staff ? { userId: "other", crmCustomerId: 11, assignedPricelistId: 11 } : undefined} /></MemoryRouter></QueryClientProvider>;
  return { ...render(component()), component, qc };
};
describe("assigned customer price list edging switch (portal entry point)", () => {
  beforeEach(() => {
    mocks.customer = 11; mocks.user = "user-a"; mocks.prices.clear(); mocks.save.mockClear(); mocks.cart.mockClear(); mocks.failSave = false; mocks.missingMigration = false; mocks.emulating = false; mocks.pricingAuthorized = true;
  });
  it("defaults off, adds the assigned rate in the selected currency and persists across remount", async () => {
    const opened = view();
    const toggle = await screen.findByRole("switch", { name: "Always include edging" });
    await waitFor(() => expect(toggle).toBeEnabled());
    expect(toggle).not.toBeChecked();
    expect(screen.getByText("Edging not included in wholesale lens prices.")).toBeVisible();
    fireEvent.click(toggle);
    await waitFor(() => expect(toggle).toBeChecked());
    expect(screen.getByText("Edging included in wholesale lens prices (standard edging, per pair).")).toBeVisible();
    expect(mocks.save).toHaveBeenCalledWith({ p_customer_id: 11, p_include_edging: true });
    fireEvent.click(screen.getByRole("button", {name: "Show prices"}));
    expect(await screen.findByText("$55.00")).toBeVisible();
    opened.unmount();
    view();
    await waitFor(() => expect(screen.getByRole("switch")).toBeChecked());
  });
  it("shares preferences across clinic logins and isolates different clinics, including missing fee", async () => {
    const opened = view();
    await waitFor(() => expect(screen.getByRole("switch")).toBeEnabled());
    fireEvent.click(screen.getByRole("switch"));
    await waitFor(() => expect(screen.getByRole("switch")).toBeChecked());
    mocks.customer = 22;
    opened.rerender(opened.component());
    await waitFor(() => expect(screen.getByRole("switch")).toBeEnabled());
    expect(screen.getByRole("switch")).not.toBeChecked();
    fireEvent.click(screen.getByRole("switch"));
    await waitFor(() => expect(screen.getByRole("switch")).toBeChecked());
    expect(screen.getByText(/Edging rate unavailable on your assigned pricelist/)).toBeVisible();
    mocks.user = "user-b";
    opened.unmount();
    const second = view();
    await waitFor(() => expect(screen.getByRole("switch")).toBeChecked());
    // A second authorized login at the same clinic sees and can change the
    // account-level default. Clinic 11 remains independent of clinic 22.
    fireEvent.click(screen.getByRole("switch"));
    await waitFor(() => expect(screen.getByRole("switch")).not.toBeChecked());
    mocks.customer = 11;
    second.rerender(second.component());
    await waitFor(() => expect(screen.getByRole("switch")).toBeChecked());
    mocks.user = "user-a";
    mocks.customer = 22;
    second.unmount();
    view();
    await waitFor(() => expect(screen.getByRole("switch")).toBeEnabled());
    expect(screen.getByRole("switch")).not.toBeChecked();
  });
  it("displays adjusted stock pricing without adding edging to cart or supply prices", async () => {
    mocks.prices.set(11, true);
    view();
    await waitFor(() => expect(screen.getByRole("switch")).toBeChecked());
    const stock = await screen.findByRole("tab", { name: "Stock Lenses" });
    fireEvent.mouseDown(stock, { button: 0, ctrlKey: false });
    fireEvent.click(stock);
    const row = (await screen.findByText("Stock lens")).closest("tr")!;
    fireEvent.click(screen.getByRole("button", { name: "Show prices" }));
    expect(within(row).getByText("$25.00")).toBeVisible();
    fireEvent.click(row);
    expect(mocks.cart).toHaveBeenCalledWith(expect.objectContaining({ price: 40, priceUnit: "pair" }));
    const supplies = screen.getByRole("tab", { name: "Supplies" });
    fireEvent.mouseDown(supplies, { button: 0, ctrlKey: false });
    fireEvent.click(supplies);
    const supply = (await screen.findByText("Supply item")).closest("tr")!;
    expect(within(supply).getByText("$20.00")).toBeVisible();
  });
  it("exports comparison amounts with explicit edging status, keeping non-lens rows unchanged", async () => {
    mocks.prices.set(11, true);
    let downloaded: Blob | null = null;
    const create = vi.fn((blob: Blob) => { downloaded = blob; return "blob:test"; });
    const oldCreate = URL.createObjectURL;
    const oldRevoke = URL.revokeObjectURL;
    URL.createObjectURL = create;
    URL.revokeObjectURL = vi.fn();
    const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
    try {
      view();
      await waitFor(() => expect(screen.getByRole("switch")).toBeChecked());
      expect(await screen.findByText(/Edging included in wholesale lens prices/)).toBeVisible();
      fireEvent.click(screen.getByRole("button", { name: "Save to CSV" }));
      fireEvent.change(screen.getByLabelText("Password"), { target: { value: "test-only" } });
      fireEvent.click(screen.getByRole("button", { name: "Confirm & download" }));
      await waitFor(() => expect(create).toHaveBeenCalled());
      const csv = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader(); reader.onload = () => resolve(String(reader.result)); reader.onerror = reject; reader.readAsText(downloaded!);
      });
      expect(csv).toContain("Price (USD),Edging,Price unit");
      expect(csv).toContain("55.00,Edging included,pair");
      expect(csv).toContain("5.00,Not applicable,");
      expect(csv).toContain("25.00,Edging included,pair");
      expect(csv).toContain("20.00,Not applicable,");
    } finally {
      URL.createObjectURL = oldCreate; URL.revokeObjectURL = oldRevoke; click.mockRestore();
    }
  });
  it("does not pretend a failed preference save succeeded", async () => {
    view();
    await waitFor(() => expect(screen.getByRole("switch")).toBeEnabled());
    mocks.failSave = true;
    fireEvent.click(screen.getByRole("switch"));
    expect(await screen.findByRole("alert")).toHaveTextContent("Couldn't save your preference");
    expect(screen.getByRole("switch")).not.toBeChecked();
  });
  it("safely falls back to lens-only and disables the switch if the migration has not reached the database", async () => {
    mocks.missingMigration = true;
    view();
    expect(await screen.findByRole("alert")).toHaveTextContent("Couldn't load your saved preference");
    expect(screen.getByRole("switch")).toBeDisabled();
    expect(screen.getByRole("switch")).not.toBeChecked();
    fireEvent.click(screen.getByRole("button", { name: "Show prices" }));
    expect(await screen.findByLabelText("Lens details: Single vision · Material: 1.50 · Colour / treatment: Clear")).toHaveTextContent("$50.00");
    expect(mocks.save).not.toHaveBeenCalled();
  });
  it("does not expose the shared preference in emulation or without pricing authorization", async () => {
    mocks.emulating = true;
    const first = view();
    expect(screen.queryByRole("switch")).not.toBeInTheDocument();
    first.unmount();
    mocks.emulating = false;
    mocks.pricingAuthorized = false;
    view();
    expect(screen.queryByRole("switch")).not.toBeInTheDocument();
    expect(mocks.save).not.toHaveBeenCalled();
  });
  it("keeps staff-target view read-only without applying the viewer's preference", async () => {
    mocks.prices.set(11, true);
    view(true);
    expect(await screen.findByText(/Assigned wholesale pricing for this customer/)).toBeVisible();
    expect(screen.queryByRole("switch")).not.toBeInTheDocument();
    expect(mocks.save).not.toHaveBeenCalled();
  });
});
