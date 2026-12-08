import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const messages: Record<string, string> = {
  list_unmatched: "No Innovations list linked",
  list_unavailable: "Linked sell list unavailable",
  lens_unmatched: "No confirmed lens match",
  lens_ambiguous: "More than one lens match",
  lens_inactive: "Lens inactive in Innovations",
  rate_unmatched: "No direct Rx rate",
  multiple_rates: "Multiple Rx rates",
  rules_review: "Pricing rules need review",
  currency_unavailable: "Currency conversion unavailable",
};

const syncDate = new Intl.DateTimeFormat("en-BB", { dateStyle: "medium", timeZone: "America/Barbados" });

interface Props {
  versionId: number | null;
  lensId: string | null;
  draftPairBbd: number | null;
}

export default function InnovationsPriceReference({ versionId, lensId, draftPairBbd }: Props) {
  const query = useQuery({
    queryKey: ["innovations-rx-price-reference", versionId, lensId],
    queryFn: async ({ signal }) => {
      if (versionId == null || lensId == null) return null;
      const { data, error } = await (supabase.rpc as any)("get_innovations_rx_price_reference", {
        p_pricelist_version_id: versionId,
        p_lens_id: lensId,
      }).abortSignal(signal).maybeSingle();
      if (error) throw error;
      return data;
    },
    enabled: versionId != null && lensId != null,
    staleTime: 30_000,
    retry: false,
  });

  const rate = query.data;
  const amount = rate?.status === "matched" ? rate.price_per_pair_bbd : null;
  const usable = amount != null && Number.isFinite(amount) && !query.isError;
  const diffCents = usable && draftPairBbd != null ? Math.round(draftPairBbd * 100) - Math.round(amount * 100) : null;
  const synced = rate?.synced_at ? new Date(rate.synced_at) : null;
  const copied = synced && !Number.isNaN(synced.getTime()) ? syncDate.format(synced) : null;
  const message = versionId == null ? "Choose a website price list"
    : lensId == null ? "No lens selected"
    : query.isError ? "Couldn’t load reference"
    : query.isPending ? "Checking linked rate…"
    : messages[rate?.status ?? ""] ?? "Rate unavailable";

  return (
    <div className="min-w-0 rounded-md border bg-muted/20 px-2.5 py-2" aria-label="Innovations price reference" aria-live="polite">
      <p className="text-[11px] font-medium text-muted-foreground">Innovations list price</p>
      {usable ? (
        <>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="text-sm font-semibold tabular-nums">BBD {amount.toFixed(2)} / pair</span>
            {diffCents != null && (
              <span className="rounded bg-accent px-1.5 py-0.5 text-[10px] font-medium text-accent-foreground tabular-nums">
                {diffCents === 0 ? "Same as website" : `Website ${diffCents > 0 ? "+" : "−"}BBD ${(Math.abs(diffCents) / 100).toFixed(2)}`}
              </span>
            )}
          </div>
          <p className="mt-1 break-words text-[11px] text-muted-foreground">
            {rate?.source_list}{copied ? ` · Oldest source copy: ${copied}` : " · Copy date unavailable"}
          </p>
          <p className="mt-0.5 break-words text-[10px] text-muted-foreground">
            {rate?.source_price_per_eye != null && rate.source_currency
              ? `${rate.source_price_per_eye.toFixed(2)} ${rate.source_currency} / eye · `
              : ""}
            Mirrored Rx rate, not an order quote
          </p>
        </>
      ) : (
        <>
          <p className="mt-1 break-words text-xs font-medium">{message}</p>
          {!query.isError && rate?.source_list && <p className="mt-1 break-words text-[11px] text-muted-foreground">{rate.source_list}</p>}
        </>
      )}
    </div>
  );
}

