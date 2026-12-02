import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FunctionsHttpError } from "@supabase/supabase-js";
import { MessageCircle, Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

type WhatsAppMessage = {
  id: string; contact_id: string | null; to_phone: string; body: string; status: "sent" | "failed";
  error: string | null; sent_by_name: string | null; created_at: string;
  contacts?: { name: string | null } | null;
};

// Messages go out from the shared company WhatsApp number via the whatsapp-send
// function, which logs every attempt. Customer replies stay on the business phone.
export function WhatsAppMessages({ contactId, phone }: { contactId?: string; phone?: string | null }) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [to, setTo] = useState(phone ?? "");
  const [message, setMessage] = useState("");
  const key = ["whatsapp-messages", contactId ?? "all"];

  const history = useQuery({
    queryKey: key,
    queryFn: async () => {
      let query = (supabase as any).from("whatsapp_messages")
        .select("id,contact_id,to_phone,body,status,error,sent_by_name,created_at,contacts(name)")
        .order("created_at", { ascending: false }).limit(200);
      if (contactId) query = query.eq("contact_id", contactId);
      const { data, error } = await query;
      if (error) throw error;
      return (data ?? []) as WhatsAppMessage[];
    },
  });

  const send = useMutation({
    mutationFn: async () => {
      const { data, error } = await supabase.functions.invoke("whatsapp-send", { body: { contactId: contactId ?? null, to, message } });
      if (error) {
        const details = error instanceof FunctionsHttpError ? await error.context.json().catch(() => null) : null;
        throw new Error(details?.error ?? error.message);
      }
      return data;
    },
    onSuccess: () => { setMessage(""); toast({ title: "WhatsApp message sent" }); },
    onError: (error) => toast({ title: "WhatsApp message not sent", description: error instanceof Error ? error.message : String(error), variant: "destructive" }),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["whatsapp-messages"] }),
  });

  const items = history.data ?? [];
  return (
    <div className="space-y-3">
      <form className="space-y-2 border border-[hsl(var(--admin-border))] p-3"
        onSubmit={(event) => { event.preventDefault(); if (to.trim() && message.trim()) send.mutate(); }}>
        <div className="flex items-center gap-2 text-xs font-semibold"><MessageCircle className="h-4 w-4" /> WhatsApp from the company number</div>
        <Input aria-label="WhatsApp number" placeholder="+1 246 555 1234" value={to} onChange={(e) => setTo(e.target.value)} className="h-8 text-xs" />
        <Textarea aria-label="WhatsApp message" placeholder="Write a message…" value={message} maxLength={4096} onChange={(e) => setMessage(e.target.value)} className="min-h-20 text-xs" />
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] text-muted-foreground">Free-form messages only reach customers who messaged the business number in the last 24 hours. Replies arrive on the business phone, not here.</p>
          <Button type="submit" size="sm" disabled={send.isPending || !to.trim() || !message.trim()}><Send className="mr-1 h-3.5 w-3.5" />{send.isPending ? "Sending…" : "Send"}</Button>
        </div>
      </form>

      {history.isLoading ? <p className="text-xs text-muted-foreground">Loading WhatsApp messages…</p>
        : history.isError ? <p className="text-xs text-destructive">WhatsApp messages are unavailable.</p>
        : !items.length ? <p className="text-xs text-muted-foreground">No WhatsApp messages yet.</p>
        : (
          <ul className="divide-y divide-[hsl(var(--admin-border))] border border-[hsl(var(--admin-border))]">
            {items.map((item) => (
              <li key={item.id} className="space-y-1 p-2 text-xs">
                <div className="flex flex-wrap items-center gap-x-2 text-muted-foreground">
                  <span className="font-medium text-foreground">{contactId ? `To +${item.to_phone}` : `${item.contacts?.name ?? "No contact"} · +${item.to_phone}`}</span>
                  <span>by {item.sent_by_name ?? "staff"}</span>
                  <span>{new Date(item.created_at).toLocaleString()}</span>
                  <span className={item.status === "sent" ? "text-emerald-600" : "text-destructive"}>{item.status === "sent" ? "Sent" : "Failed"}</span>
                </div>
                <p className="whitespace-pre-wrap">{item.body}</p>
                {item.error ? <p className="text-destructive">{item.error}</p> : null}
              </li>
            ))}
          </ul>
        )}
    </div>
  );
}
