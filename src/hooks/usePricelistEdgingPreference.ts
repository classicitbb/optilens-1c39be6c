import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

// Per-login customer-account preference; never shared across accounts a
// single login can view. Do not write when staff view/emulate a customer.
const key = (userId: string | null, customerId: number | null) =>
  ["portal-pricelist-edging-preference", userId, customerId] as const;

export const usePricelistEdgingPreference = (customerId: number | null, enabled: boolean) => {
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const qc = useQueryClient();
  const query = useQuery<boolean>({
    queryKey: key(userId, customerId),
    enabled: enabled && !!userId && customerId != null,
    queryFn: async () => {
      const { data, error } = await (supabase as any).from("portal_pricelist_edging_preferences")
        .select("include_edging")
        .eq("user_id", userId)
        .eq("customer_id", customerId)
        .maybeSingle();
      if (error) throw error;
      return data?.include_edging === true;
    },
  });

  const mutation = useMutation({
    mutationFn: async (input: { userId: string; customerId: number; include: boolean }) => {
      if (!enabled || input.userId !== userId || input.customerId !== customerId)
        throw new Error("The active customer account changed.");
      const { error } = await (supabase as any).from("portal_pricelist_edging_preferences")
        .upsert({ user_id: input.userId, customer_id: input.customerId, include_edging: input.include },
          { onConflict: "user_id,customer_id" });
      if (error) throw error;
      return input;
    },
    onSuccess: (input) => {
      qc.setQueryData(key(input.userId, input.customerId), input.include);
      void qc.invalidateQueries({ queryKey: key(input.userId, input.customerId) });
    },
  });

  // Hide stale error/pending states on an account switch, but serialize the
  // previous account's in-flight save until it ends.
  const errorForAccount = mutation.variables?.userId === userId && mutation.variables?.customerId === customerId && mutation.isError;
  return {
    includeEdging: enabled && !query.isError && query.data === true,
    isLoading: enabled && query.isPending,
    loadFailed: enabled && query.isError,
    isSaving: mutation.isPending,
    saveFailed: errorForAccount,
    setIncludeEdging: (include: boolean) => {
      if (enabled && userId && customerId != null && !query.isError && !query.isPending && !mutation.isPending)
        mutation.mutate({ userId, customerId, include });
    },
  };
};
