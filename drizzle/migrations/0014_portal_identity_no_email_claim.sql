DO $mig$
DECLARE
  v_def text := pg_get_functiondef('public.sync_customer_portal_identity(uuid)'::regprocedure);
  v_new text;
BEGIN
  v_new := replace(v_def,
    E'WHERE lower(COALESCE(email, \'\')) = lower(v_email)\n',
    E'WHERE lower(COALESCE(email, \'\')) = lower(v_email)\n          AND public.portal_contact_is_unclaimed(id)\n');
  v_new := replace(v_new,
    E'WHERE is_company = true AND lower(name) = lower(BTRIM(v_profile.organization_name))\n',
    E'WHERE is_company = true AND lower(name) = lower(BTRIM(v_profile.organization_name))\n      AND public.portal_contact_is_unclaimed(id)\n');
  IF (length(v_new) - length(v_def)) <> 2 * length(E'          AND public.portal_contact_is_unclaimed(id)\n') - 4 THEN
    RAISE EXCEPTION 'sync_customer_portal_identity did not match the expected definition (delta %)', length(v_new) - length(v_def);
  END IF;
  EXECUTE v_new;
END
$mig$;