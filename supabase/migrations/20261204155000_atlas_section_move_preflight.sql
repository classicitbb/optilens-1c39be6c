-- Read-only preflight. This does not add a write path or change existing access.
-- Invoker rights are deliberate: neither private page counts nor bodies bypass RLS.
CREATE FUNCTION public.atlas_preview_section_to_personal(p_section_id uuid)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY INVOKER SET search_path = '' AS $$
DECLARE result jsonb;
BEGIN
  IF auth.uid() IS NULL OR public.has_role(auth.uid(), 'admin') IS NOT TRUE THEN
    RAISE EXCEPTION 'Atlas administrator permission required' USING ERRCODE = '42501';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM public.wiki_headings h WHERE h.id = p_section_id AND h.is_active
  ) THEN
    RAISE EXCEPTION 'Atlas section unavailable' USING ERRCODE = 'P0002';
  END IF;

  WITH RECURSIVE sections(id) AS (
    SELECT p_section_id
    UNION
    SELECT h.id FROM public.wiki_headings h JOIN sections s ON s.id = h.parent_id
  ), shared_pages AS (
    SELECT a.id, a.parent_id, a.section_id, a.visibility, a.status, a.is_active
    FROM public.help_articles a
    WHERE a.owner_id IS NULL AND a.space IS DISTINCT FROM 'personal'
  ), branch(id) AS (
    SELECT a.id FROM shared_pages a JOIN sections s ON a.section_id = s.id::text
    UNION
    SELECT a.id FROM shared_pages a JOIN branch b ON a.parent_id = b.id
  )
  SELECT jsonb_build_object(
    'sections', (SELECT count(*) FROM sections),
    'pages', count(*),
    'published_public_pages', count(*) FILTER (WHERE a.visibility = 'public' AND a.status = 'published' AND a.is_active),
    'active_share_links', count(*) FILTER (WHERE share.enabled)
  )
  INTO result
  FROM branch b JOIN shared_pages a ON a.id = b.id
  LEFT JOIN public.atlas_page_shares share ON share.page_id = b.id;
  RETURN result;
END;
$$;
REVOKE ALL ON FUNCTION public.atlas_preview_section_to_personal(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.atlas_preview_section_to_personal(uuid) TO authenticated;
NOTIFY pgrst, 'reload schema';
