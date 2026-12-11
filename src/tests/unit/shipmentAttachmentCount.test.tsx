import { type PropsWithChildren } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useShipments } from "@/hooks/useShipments";

const select = vi.hoisted(() => vi.fn());
vi.mock("@/contexts/AuthContext", () => ({ useAuth: () => ({ user: { id: "staff" } }) }));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: { from: () => ({ select }) },
}));

function renderShipments(includeAttachmentCount: boolean) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return renderHook(() => useShipments(undefined, includeAttachmentCount), {
    wrapper: ({ children }: PropsWithChildren) =>
      <QueryClientProvider client={client}>{children}</QueryClientProvider>,
  });
}

describe("Import Costings attachment counts", () => {
  it("reads counts in the shipment list query and keeps shipments without documents", async () => {
    select.mockReturnValue({ order: async () => ({
      data: [
        { id: "with-documents", suppliers: { name: "Supplier" }, shipment_documents: [{ count: 3 }] },
        { id: "without-documents", suppliers: null, shipment_documents: [{ count: 0 }] },
      ],
      error: null,
    }) });
    const { result } = renderShipments(true);

    await waitFor(() => expect(result.current.data).toBeDefined());
    expect(select).toHaveBeenLastCalledWith("*, suppliers(name), shipment_documents(count)");
    expect(result.current.data?.map(({ id, attachmentCount }) => [id, attachmentCount]))
      .toEqual([["with-documents", 3], ["without-documents", 0]]);
    expect(result.current.data?.[0]).not.toHaveProperty("shipment_documents");
  });

  it("does not fetch document counts for callers that don't request them", async () => {
    select.mockReturnValue({ order: async () => ({ data: [{ id: "shipment" }], error: null }) });
    const { result } = renderShipments(false);
    await waitFor(() => expect(result.current.data).toBeDefined());
    expect(select).toHaveBeenLastCalledWith("*, suppliers(name)");
  });
});
