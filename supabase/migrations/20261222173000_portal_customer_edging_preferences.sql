-- Account-scoped shared display setting. Preserve the old user-scoped table
-- intact for recovery, and do not modify any price, order or profile data.
CREATE TABLE IF NOT EXISTS public.portal_customer_edging_preferences (
  customer_id integer PRIMARY KEY REFERENCES public.customers(id) ON DELETE CASCADE,
  include_edging boolean NOT NULL DEFAULT false
);

ALTER TABLE public.portal_customer_edging_preferences ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.portal_customer_edging_preferences FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT ON public.portal_customer_edging_preferences TO authenticated;
-- The primary key remains immutable even to a login with two memberships.
GRANT UPDATE (include_edging) ON public.portal_customer_edging_preferences TO authenticated;

-- Only active clinic members authorized to view the assigned pricelist can
-- read or change its shared display default; internal staff emulation remains
-- read-only. The matching UPDATE check prevents moving a preference row to
-- another clinic where the actor lacks authorization.
CREATE POLICY "Read authorized customer edging preference"
  ON public.portal_customer_edging_preferences FOR SELECT TO authenticated
  USING (public.can_access_portal_account_feature(customer_id, 'pricelists') AND NOT public.has_edit_role((SELECT auth.uid())));

CREATE POLICY "Insert authorized customer edging preference"
  ON public.portal_customer_edging_preferences FOR INSERT TO authenticated
  WITH CHECK (public.can_access_portal_account_feature(customer_id, 'pricelists') AND NOT public.has_edit_role((SELECT auth.uid())));

CREATE POLICY "Update authorized customer edging preference"
  ON public.portal_customer_edging_preferences FOR UPDATE TO authenticated
  USING (public.can_access_portal_account_feature(customer_id, 'pricelists') AND NOT public.has_edit_role((SELECT auth.uid())))
  WITH CHECK (public.can_access_portal_account_feature(customer_id, 'pricelists') AND NOT public.has_edit_role((SELECT auth.uid())));

-- A narrow invoker RPC avoids PostgREST's default upsert updating the
-- primary key. RLS and the caller's column privileges still govern every row.
CREATE OR REPLACE FUNCTION public.set_portal_customer_edging_preference(
  p_customer_id integer, p_include_edging boolean
)
RETURNS void
LANGUAGE sql
SECURITY INVOKER
SET search_path = ''
AS $$
  INSERT INTO public.portal_customer_edging_preferences (customer_id, include_edging)
  VALUES (p_customer_id, p_include_edging)
  ON CONFLICT (customer_id) DO UPDATE SET include_edging = EXCLUDED.include_edging;
$$;

REVOKE ALL ON FUNCTION public.set_portal_customer_edging_preference(integer, boolean) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.set_portal_customer_edging_preference(integer, boolean) TO authenticated;

-- Carry forward explicit preferences from members who still have pricing
-- access. If saved members disagree, select the conservative OFF default;
-- the original rows remain untouched for audit/recovery. Never overwrite an
-- existing shared preference if migration is retried.
INSERT INTO public.portal_customer_edging_preferences (customer_id, include_edging)
SELECT old.customer_id, bool_and(old.include_edging)
FROM public.portal_pricelist_edging_preferences old
WHERE public.can_access_portal_account_feature(old.customer_id, 'pricelists', old.user_id)
  AND NOT public.has_edit_role(old.user_id)
GROUP BY old.customer_id
ON CONFLICT (customer_id) DO NOTHING;

NOTIFY pgrst, 'reload schema';
