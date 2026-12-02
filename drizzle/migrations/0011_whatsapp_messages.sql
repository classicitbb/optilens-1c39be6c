CREATE TABLE public.whatsapp_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_id uuid REFERENCES public.contacts(id) ON DELETE SET NULL,
  to_phone text NOT NULL,
  direction text NOT NULL DEFAULT 'outbound' CHECK (direction IN ('outbound')),
  body text NOT NULL,
  status text NOT NULL CHECK (status IN ('sent', 'failed')),
  wa_message_id text,
  error text,
  sent_by uuid NOT NULL,
  sent_by_name text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX whatsapp_messages_contact_idx ON public.whatsapp_messages (contact_id, created_at DESC);
CREATE INDEX whatsapp_messages_created_idx ON public.whatsapp_messages (created_at DESC);
GRANT SELECT ON public.whatsapp_messages TO authenticated;
GRANT ALL ON public.whatsapp_messages TO service_role;
ALTER TABLE public.whatsapp_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Staff can read WhatsApp messages" ON public.whatsapp_messages
  FOR SELECT TO authenticated
  USING (
    (SELECT public.has_staff_role((SELECT auth.uid())))
    OR EXISTS (SELECT 1 FROM public.user_roles ur WHERE ur.user_id = (SELECT auth.uid()) AND ur.role IN ('office_admin'::public.app_role, 'accountant'::public.app_role))
  );