-- A display preference, not an assigned-pricelist or order-pricing mutation.
-- One signed-in user may access several customer accounts; keep each
-- preference independent. No row means the default lens-only display.
CREATE TABLE IF NOT EXISTS public.portal_pricelist_edging_preferences (
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  customer_id integer NOT NULL REFERENCES public.customers(id) ON DELETE CASCADE,
  include_edging boolean NOT NULL DEFAULT false,
  PRIMARY KEY (user_id, customer_id)
);

ALTER TABLE public.portal_pricelist_edging_preferences ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.portal_pricelist_edging_preferences FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON public.portal_pricelist_edging_preferences TO authenticated;

CREATE POLICY "Read own customer edging preference"
  ON public.portal_pricelist_edging_preferences FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) AND public.can_access_portal_account(customer_id));

CREATE POLICY "Insert own customer edging preference"
  ON public.portal_pricelist_edging_preferences FOR INSERT TO authenticated
  WITH CHECK (user_id = (SELECT auth.uid()) AND public.can_access_portal_account(customer_id));

CREATE POLICY "Update own customer edging preference"
  ON public.portal_pricelist_edging_preferences FOR UPDATE TO authenticated
  USING (user_id = (SELECT auth.uid()) AND public.can_access_portal_account(customer_id))
  WITH CHECK (user_id = (SELECT auth.uid()) AND public.can_access_portal_account(customer_id));

NOTIFY pgrst, 'reload schema';
