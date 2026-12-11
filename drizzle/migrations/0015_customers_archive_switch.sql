ALTER TABLE public.customers
  ADD COLUMN IF NOT EXISTS is_archived boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS archived_at timestamptz NULL;

CREATE OR REPLACE FUNCTION public.customers_set_archived_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.is_archived THEN
      NEW.archived_at := COALESCE(NEW.archived_at, now());
    ELSE
      NEW.archived_at := NULL;
    END IF;
  ELSIF NEW.is_archived IS DISTINCT FROM OLD.is_archived THEN
    NEW.archived_at := CASE WHEN NEW.is_archived THEN now() ELSE NULL END;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS customers_set_archived_at ON public.customers;
CREATE TRIGGER customers_set_archived_at
BEFORE INSERT OR UPDATE OF is_archived ON public.customers
FOR EACH ROW EXECUTE FUNCTION public.customers_set_archived_at();