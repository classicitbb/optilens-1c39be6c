import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, Link2, Mail, Search, ShieldAlert, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAdminUsers } from "@/hooks/useAdminUsers";
import { type Contact } from "@/hooks/useContacts";
import { type AppRole, useUserRole } from "@/hooks/useUserRole";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { hasCompletedAccessDeploymentTraining } from "@/components/admin/AccessDeploymentTrainingDialog";
import { resolveCompatibleCustomerAccounts, type AccessDeploymentCustomerOption } from "@/lib/accessDeployment";
import { detectFeatureOverrideConflicts, tagsGrantFeatureAccess } from "@/lib/portalFeatureConflicts";

type CustomerOption = AccessDeploymentCustomerOption;

type DeploymentKind = "portal" | "staff";
type ProvisioningMethod = "link" | "invite" | "password" | null;

type AccessDeploymentAssistantDialogProps = {
  contacts: Contact[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreateContact: (initial: { name: string; email: string }) => void;
  onEditContact: (contact: Contact) => void;
  onOpenTraining: () => void;
  /**
   * When set, the dialog opens locked to this customer account for adding
   * another person (portal kind, customer pre-chosen and not editable). Used
   * by the "Add another person here" shortcut so onboarding extra staff at an
   * existing account only needs name + email.
   */
  lockedCustomerId?: number | null;
};

const normalize = (value: string | null | undefined) => value?.trim().toLowerCase() ?? "";

const roleLabels: Record<Exclude<AppRole, "customer">, string> = {
  admin: "Admin — full control",
  operator: "Operator — day-to-day work",
  office_admin: "Office admin — operator work plus HR & payroll",
  accountant: "Accountant — shops like a customer, plus the Finance module only",
  viewer: "Viewer — read-only",
};

export function AccessDeploymentAssistantDialog({ contacts, open, onOpenChange, onCreateContact, onEditContact, onOpenTraining, lockedCustomerId = null }: AccessDeploymentAssistantDialogProps) {
  const { toast } = useToast();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { isAdmin } = useUserRole();
  const { users, isLoading: usersLoading, inviteUser, createUser, assignRole, linkCustomerPortalAccount } = useAdminUsers();
  const [query, setQuery] = useState("");
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerOption | null>(null);
  const [kind, setKind] = useState<DeploymentKind>("portal");
  const [method, setMethod] = useState<ProvisioningMethod>(null);
  const [password, setPassword] = useState("");
  const [staffRole, setStaffRole] = useState<Exclude<AppRole, "customer">>("operator");
  const [approvePortal, setApprovePortal] = useState(false);
  const [clearConflictingOverrides, setClearConflictingOverrides] = useState(false);
  const [isDeploying, setIsDeploying] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [deploymentError, setDeploymentError] = useState<string | null>(null);
  const [showFirstUsePrompt, setShowFirstUsePrompt] = useState(() => !hasCompletedAccessDeploymentTraining());

  const { data: customers = [], isLoading: customersLoading } = useQuery({
    queryKey: ["access-deployment-customers"],
    queryFn: async () => {
      const { data, error } = await (supabase.from("customers") as any)
        .select("id,name,account_number,email,contact_id,innovations_customer_id")
        .eq("is_archived", false)
        .order("name");
      if (error) throw error;
      return (data ?? []) as CustomerOption[];
    },
  });

  const lockedCustomer = useMemo(
    () => (lockedCustomerId != null ? customers.find((customer) => customer.id === lockedCustomerId) ?? null : null),
    [customers, lockedCustomerId],
  );
  // In locked mode the account is fixed: force portal kind and keep the
  // customer pre-selected so the admin only supplies the person + sign-in.
  useEffect(() => {
    if (open && lockedCustomer) {
      setKind("portal");
      setSelectedCustomer(lockedCustomer);
    }
  }, [open, lockedCustomer]);

  const contactMatches = useMemo(() => {
    const term = normalize(query);
    if (term.length < 2) return [];
    // A login always belongs to a person, never to a company contact — search
    // by company name still works because a person's business_name carries
    // their employer's name.
    return contacts
      .filter((contact) => !contact.is_company)
      .filter((contact) => [contact.name, contact.email, contact.phone, contact.business_name].some((value) => normalize(value).includes(term)))
      .slice(0, 8);
  }, [contacts, query]);
  const customerMatches = useMemo(() => {
    const term = normalize(query);
    if (term.length < 2) return [];
    return customers
      .filter((customer) =>
        [
          customer.name,
          customer.email,
          customer.account_number,
          customer.innovations_customer_id != null ? String(customer.innovations_customer_id) : null,
        ].some((value) => normalize(value).includes(term))
      )
      .slice(0, 8);
  }, [customers, query]);
  const contactCustomers = useMemo(() => {
    return resolveCompatibleCustomerAccounts(selectedContact, customers);
  }, [customers, selectedContact]);
  const email = selectedContact?.email?.trim() ?? "";
  const existingLogin = useMemo(() => users.find((user) => normalize(user.email) === normalize(email)), [email, users]);
  const canDeploy = Boolean(selectedContact && method && (kind === "staff" || selectedCustomer) && (method !== "password" || password.length >= 12));

  // Tag-based access (see can_access_customer_pricing/can_access_customer_statement)
  // checked independently of portal_access_status, since this dialog runs
  // before that status is set to approved_customer. Mirrors those RPCs: the
  // granting tag can live on the person contact, its parent company contact,
  // or the company contact directly linked to the selected customer account.
  const tagLookupContactIds = useMemo(
    () => Array.from(new Set([selectedContact?.id, selectedContact?.parent_id, selectedCustomer?.contact_id].filter((id): id is string => !!id))),
    [selectedContact?.id, selectedContact?.parent_id, selectedCustomer?.contact_id],
  );
  const { data: contactTagNames = [] } = useQuery({
    queryKey: ["access-deployment-contact-tags", tagLookupContactIds],
    enabled: tagLookupContactIds.length > 0,
    queryFn: async () => {
      const { data, error } = await (supabase.from("contact_tag_links") as any)
        .select("contact_tags(name)")
        .in("contact_id", tagLookupContactIds);
      if (error) throw error;
      return ((data ?? []) as any[])
        .map((row) => row.contact_tags?.name as string | undefined)
        .filter((name): name is string => !!name);
    },
  });
  // A pre-existing login (the "link" path) may already carry a disabled
  // feature override from an earlier deployment. That override silently
  // blocks the feature even if this contact is now tagged for it.
  const { data: existingLoginFeatureOverrides = {} } = useQuery({
    queryKey: ["access-deployment-feature-overrides", existingLogin?.user_id],
    enabled: !!existingLogin?.user_id,
    queryFn: async () => {
      const { data, error } = await (supabase.from("customer_portal_feature_overrides") as any)
        .select("feature_key,enabled")
        .eq("user_id", existingLogin!.user_id);
      if (error) throw error;
      const map: Record<string, boolean> = {};
      for (const row of (data ?? []) as any[]) map[row.feature_key] = row.enabled;
      return map;
    },
  });
  const featureConflicts = useMemo(
    () =>
      detectFeatureOverrideConflicts(existingLoginFeatureOverrides, {
        pricelists: tagsGrantFeatureAccess(contactTagNames, "pricelists"),
        statements: tagsGrantFeatureAccess(contactTagNames, "statements"),
      }),
    [existingLoginFeatureOverrides, contactTagNames],
  );

  const reset = () => {
    setQuery(""); setSelectedContact(null); setSelectedCustomer(null); setKind("portal"); setMethod(null); setPassword(""); setStaffRole("operator"); setApprovePortal(false); setClearConflictingOverrides(false); setSuccess(null); setDeploymentError(null);
  };
  const close = (nextOpen: boolean) => {
    if (!nextOpen) reset();
    onOpenChange(nextOpen);
  };
  const selectContact = (contact: Contact | null) => {
    setSelectedContact(contact);
    // Keep the locked account selected across person changes; otherwise reset.
    setSelectedCustomer(lockedCustomer ?? null);
    setMethod(null);
    setClearConflictingOverrides(false);
    setSuccess(null);
    setDeploymentError(null);
  };
  const selectCustomer = (customer: CustomerOption) => {
    setSelectedCustomer(customer);
    setMethod(null);
    setSuccess(null);
    setDeploymentError(null);
  };

  const deploy = async () => {
    if (!selectedContact || !method || !canDeploy) return;
    if (!isAdmin) {
      toast({ title: "Admin approval required", description: "Only an admin can create or link logins. Use the operations follow-up in Access training to preserve this case.", variant: "destructive" });
      return;
    }
    try {
      setIsDeploying(true);
      let userId = existingLogin?.user_id;
      if (kind === "portal") {
        if (!selectedCustomer) return;
        if (method === "link") {
          if (!existingLogin) throw new Error("Choose an existing login before linking it.");
          await linkCustomerPortalAccount.mutateAsync({ userId: existingLogin.user_id, customerId: selectedCustomer.id, contactId: selectedContact.id, displayName: selectedContact.name });
        } else if (method === "invite") {
          const result = await inviteUser.mutateAsync({ email, customerId: selectedCustomer.id, contactId: selectedContact.id, displayName: selectedContact.name });
          userId = result.userId;
        } else {
          const result = await createUser.mutateAsync({ email, password, customerId: selectedCustomer.id, contactId: selectedContact.id, displayName: selectedContact.name });
          userId = result.userId;
        }
        if (clearConflictingOverrides && featureConflicts.length > 0 && userId) {
          const { error: clearError } = await (supabase.from("customer_portal_feature_overrides") as any)
            .delete()
            .eq("user_id", userId)
            .in("feature_key", featureConflicts.map((conflict) => conflict.featureKey));
          if (clearError) throw clearError;
        }
        if (approvePortal && userId) {
          const { error } = await (supabase as any).from("profiles").upsert({
            user_id: userId,
            portal_access_approved_override: true,
            portal_access_approved_at: new Date().toISOString(),
            portal_access_approved_note: "Approved from the Contacts deployment assistant.",
          }, { onConflict: "user_id" });
          if (error) throw error;
          const { error: syncError } = await (supabase.rpc as any)("sync_customer_portal_identity", { p_user_id: userId });
          if (syncError) throw syncError;
        }
        await Promise.all([
          queryClient.invalidateQueries({ queryKey: ["contacts"] }),
          queryClient.invalidateQueries({ queryKey: ["contacts-by-parent"] }),
          queryClient.invalidateQueries({ queryKey: ["contact-linked-portal-profile"] }),
          queryClient.invalidateQueries({ queryKey: ["website-portals-customers"] }),
          queryClient.invalidateQueries({ queryKey: ["access-deployment-feature-overrides"] }),
        ]);
        setSuccess(method === "link" ? "Existing login linked to the selected customer." : method === "invite" ? "Invitation sent and linked to the selected customer." : "Portal login created and linked to the selected customer.");
      } else {
        if (method === "link") {
          if (!existingLogin) throw new Error("Choose an existing login before using it.");
        } else if (method === "invite") {
          const result = await inviteUser.mutateAsync({ email, displayName: selectedContact.name });
          userId = result.userId;
        } else {
          const result = await createUser.mutateAsync({ email, password, displayName: selectedContact.name });
          userId = result.userId;
        }
        if (!userId) throw new Error("The login was created but could not be identified for role assignment. Refresh Users and complete the role assignment there.");
        await assignRole.mutateAsync({ userId, role: staffRole });
        setSuccess(`Internal ${roleLabels[staffRole].split(" — ")[0].toLowerCase()} access is ready.`);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Access deployment failed.";
      setDeploymentError(message);
      toast({ title: "Deployment needs attention", description: `${message} Open Access training > Exceptions to create an operations follow-up with this search context.`, variant: "destructive" });
    } finally {
      setIsDeploying(false);
    }
  };

  const noMatchName = query.includes("@") ? "" : query.trim();
  const noMatchEmail = query.includes("@") ? query.trim() : "";
  const draftInviteEmail = () => {
    if (!selectedContact || method !== "password" || !email || !password) return;
    // A password must never appear in the route, browser history, or referrer.
    // The embedded, same-origin Studio consumes this tab-scoped payload once.
    const handoff = typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    sessionStorage.setItem(`cv_doc_studio_staff_invite:${handoff}`, JSON.stringify({ name: selectedContact.name, email, password }));
    close(false);
    navigate(`/admin/docs/studio?staffInvite=${encodeURIComponent(handoff)}`);
  };

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2"><UserPlus className="h-5 w-5" /> {lockedCustomer ? `Add a person at ${lockedCustomer.name}` : "Deploy access"}</DialogTitle>
          <DialogDescription>{lockedCustomer ? `The account is fixed${lockedCustomer.account_number ? ` (${lockedCustomer.account_number})` : ""}. Find or create the person and choose how they sign in.` : "Search first. The assistant shows what it found and asks for only the decisions it cannot safely make."}</DialogDescription>
        </DialogHeader>
        {success ? (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950">
            <div className="flex items-center gap-2 font-medium"><CheckCircle2 className="h-4 w-4" /> {success}</div>
            <p className="mt-1 text-emerald-800">The contact, login, and customer link were kept as one deployment record.</p>
            {method === "password" ? <Button size="sm" className="mt-3" onClick={draftInviteEmail}><Mail className="mr-1.5 h-3.5 w-3.5" />Draft Invite Email</Button> : null}
          </div>
        ) : (
          <div className="space-y-5 py-1">
            {showFirstUsePrompt ? <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-sky-200 bg-sky-50 p-3 text-sm text-sky-950"><div><p className="font-medium">First deployment?</p><p className="mt-1">Practise the seven safe scenarios before changing a live login, contact, or customer account.</p></div><div className="flex gap-2"><Button size="sm" variant="outline" className="border-sky-300 bg-white" onClick={() => { close(false); onOpenTraining(); }}>Start training</Button><Button size="sm" variant="ghost" onClick={() => setShowFirstUsePrompt(false)}>Continue</Button></div></div> : null}
            {deploymentError ? <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-950"><div><p className="font-medium">Deployment needs an operations follow-up</p><p className="mt-1">{deploymentError}</p></div><Button size="sm" variant="outline" onClick={() => { close(false); onOpenTraining(); }}>Open exception help</Button></div> : null}
            <section className="space-y-2">
              <Label htmlFor="access-search">1. Who are you deploying?</Label>
              <div className="relative"><Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" /><Input id="access-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by person, email, or account number" className="pl-9" autoFocus /></div>
              {query.trim().length >= 2 && !selectedContact ? (
                <div className="grid gap-2 sm:grid-cols-2">
                  <div className="space-y-1"><p className="text-xs font-medium text-muted-foreground">Contacts</p>{contactMatches.length ? contactMatches.map((contact) => <Button key={contact.id} variant="outline" className="h-auto w-full justify-start p-2 text-left" onClick={() => selectContact(contact)}><span><span className="block text-sm font-medium">{contact.name}</span><span className="block text-xs text-muted-foreground">{contact.email || "No email"}</span></span></Button>) : <p className="text-xs text-muted-foreground">No contact match.</p>}</div>
                  <div className="space-y-1"><p className="text-xs font-medium text-muted-foreground">Customer accounts</p>{customerMatches.length ? customerMatches.map((customer) => <Button key={customer.id} variant="outline" className="h-auto w-full justify-start p-2 text-left" onClick={() => setSelectedCustomer(customer)}><span><span className="block text-sm font-medium">{customer.name}</span><span className="block text-xs text-muted-foreground">{customer.account_number || "No account number"}</span></span></Button>) : <p className="text-xs text-muted-foreground">No customer account match.</p>}</div>
                </div>
              ) : null}
              {query.trim().length >= 2 && !contactMatches.length && !customerMatches.length && !selectedContact ? <div className="rounded-md border border-dashed p-3 text-sm"><p className="font-medium">No matching record</p><p className="mt-1 text-muted-foreground">Create the contact only, then reopen Deploy access when you are ready to link a customer or login.</p><Button size="sm" className="mt-3" onClick={() => { onCreateContact({ name: noMatchName, email: noMatchEmail }); close(false); }}>Create contact only</Button></div> : null}
            </section>

            {selectedContact ? <section className="space-y-3 rounded-lg border p-3"><div className="flex items-start justify-between gap-3"><div><p className="font-medium">{selectedContact.name}</p><p className="text-xs text-muted-foreground">{email || "No email on this contact"}</p></div><Button variant="ghost" size="sm" onClick={() => selectContact(null)}>Change</Button></div>
              {!email ? <div className="rounded-md bg-amber-50 p-3 text-sm text-amber-950"><div className="flex gap-2 font-medium"><ShieldAlert className="h-4 w-4" /> An email is needed before a login can be created.</div><Button variant="link" className="h-auto p-0 text-amber-950" onClick={() => { onEditContact(selectedContact); close(false); }}>Add the email in this contact</Button></div> : <>
                {lockedCustomer ? null : <div className="space-y-2"><Label>2. What access should they have?</Label><div className="flex gap-2"><Button variant={kind === "portal" ? "default" : "outline"} onClick={() => { setKind("portal"); setMethod(null); }}>Customer portal</Button><Button variant={kind === "staff" ? "default" : "outline"} onClick={() => { setKind("staff"); setMethod(null); }}>Internal staff</Button></div></div>}
                {kind === "portal" ? (lockedCustomer ? <div className="space-y-1"><Label>Account</Label><div className="rounded-md border bg-muted/40 p-2 text-sm"><span className="font-medium">{lockedCustomer.name}</span>{lockedCustomer.account_number ? <span className="text-muted-foreground"> ({lockedCustomer.account_number})</span> : null}<span className="ml-2 text-xs text-muted-foreground">— fixed for this shortcut</span></div></div> : <div className="space-y-2"><Label>3. Which account should this person access?</Label>{contactCustomers.length > 1 ? <p className="text-xs text-amber-700">More than one linked account was found. Choose the primary account; the assistant will not choose for you.</p> : null}<Select value={selectedCustomer?.id?.toString() ?? ""} onValueChange={(value) => selectCustomer(customers.find((customer) => customer.id === Number(value))!)}><SelectTrigger><SelectValue placeholder={customersLoading ? "Loading accounts…" : "Choose a customer account"} /></SelectTrigger><SelectContent>{(contactCustomers.length ? contactCustomers : customerMatches).map((customer) => <SelectItem key={customer.id} value={String(customer.id)}>{customer.name} {customer.account_number ? `(${customer.account_number})` : ""}</SelectItem>)}</SelectContent></Select>{!selectedCustomer && !contactCustomers.length ? <p className="text-xs text-amber-700">No compatible customer link was found. Select a customer from the search results above, or link the contact to a customer before deploying portal access.</p> : null}</div>) : <div className="space-y-2"><Label htmlFor="staff-role">3. Choose the internal role</Label><Select value={staffRole} onValueChange={(value) => setStaffRole(value as Exclude<AppRole, "customer">)}><SelectTrigger id="staff-role"><SelectValue /></SelectTrigger><SelectContent>{(Object.keys(roleLabels) as Array<Exclude<AppRole, "customer">>).map((role) => <SelectItem key={role} value={role}>{roleLabels[role]}</SelectItem>)}</SelectContent></Select></div>}
                {(kind === "staff" || selectedCustomer) ? <div className="space-y-2"><Label>4. How should they sign in?</Label>{usersLoading ? <p className="text-sm text-muted-foreground">Checking for an existing login…</p> : existingLogin ? <div className="rounded-md border p-3 text-sm"><p className="font-medium">An existing login uses this email.</p><p className="mt-1 text-muted-foreground">{existingLogin.email_confirmed_at ? "The email is verified." : "This person has not verified their email. Access will unlock after verification."}</p><div className="mt-3 flex flex-wrap gap-2"><Button size="sm" variant={method === "link" ? "default" : "outline"} onClick={() => setMethod("link")}><Link2 className="mr-1 h-3.5 w-3.5" />{kind === "portal" ? "Link this login" : "Use this login"}</Button><Button size="sm" variant="ghost" onClick={() => { setMethod(null); toast({ title: "Login left unchanged", description: "No records were linked or changed." }); }}>Leave unchanged</Button></div></div> : <div className="flex flex-wrap gap-2"><Button size="sm" variant={method === "invite" ? "default" : "outline"} onClick={() => setMethod("invite")}><Mail className="mr-1 h-3.5 w-3.5" />Send invite</Button><Button size="sm" variant={method === "password" ? "default" : "outline"} onClick={() => setMethod("password")}>Set temporary password</Button>{method === "password" ? <Input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 12 characters" className="max-w-xs" /> : null}</div>}</div> : null}
                {kind === "portal" && selectedCustomer && featureConflicts.length > 0 ? (
                  <div className="rounded-md border border-amber-300 bg-amber-50 p-3 text-sm text-amber-950">
                    <div className="flex gap-2 font-medium"><ShieldAlert className="h-4 w-4" /> Conflicting portal settings found</div>
                    <ul className="mt-1 list-disc space-y-1 pl-5 text-amber-900">
                      {featureConflicts.map((conflict) => (
                        <li key={conflict.featureKey}>
                          {selectedContact.name} is tagged for {conflict.requiredTagLabel}, but this login already has {conflict.label} explicitly turned off in Portal Settings. That override will keep blocking {conflict.label} even after you approve access here.
                        </li>
                      ))}
                    </ul>
                    <label className="mt-2 flex items-start gap-2">
                      <Checkbox checked={clearConflictingOverrides} onCheckedChange={(checked) => setClearConflictingOverrides(checked === true)} />
                      <span>Clear the conflicting override(s) now, so the tag takes effect.</span>
                    </label>
                  </div>
                ) : null}
                {kind === "portal" && selectedCustomer && method ? <label className="flex items-start gap-2 rounded-md bg-muted p-3 text-sm"><Checkbox checked={approvePortal} onCheckedChange={(checked) => setApprovePortal(checked === true)} /><span><span className="font-medium">Approve portal access now</span><span className="block text-muted-foreground">Use this only after confirming the customer and contact link. Pricing and statement access still require the matching access tag, unless the contact is tagged CEO.</span></span></label> : null}
              </>}
            </section> : null}
          </div>
        )}
        <DialogFooter>{success ? <><Button variant="outline" onClick={reset}>Deploy another</Button><Button onClick={() => close(false)}>Done</Button></> : <><Button variant="outline" onClick={() => close(false)}>Cancel</Button><Button onClick={deploy} disabled={!canDeploy || isDeploying}>{isDeploying ? "Deploying…" : "Deploy access"}</Button></>}</DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
