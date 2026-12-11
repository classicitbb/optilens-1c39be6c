import "./shipment-workbench.css";
import { useParams, useNavigate, useLocation } from "react-router";
import { useEffect, useState, useMemo, useRef, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useShipmentCharges, useShipmentLines, computeShipmentTotals, computeLineCosts, type Shipment, type ShipmentCharge, type ShipmentLine } from "@/hooks/useShipments";
import { usePricingEngine } from "@/hooks/usePricingEngine";
import { useShipmentTypes, useChargeTypes } from "@/hooks/useImportCostingRefs";
import { useReferenceData } from "@/hooks/useReferenceData";
import { useLenses } from "@/hooks/useLenses";
import { useSupplies } from "@/hooks/useSupplies";
import { useAddons } from "@/hooks/useAddons";
import { useRolePermissions } from "@/hooks/useRolePermissions";
import { useUserRole } from "@/hooks/useUserRole";
import { useAuditLog } from "@/hooks/useAuditLog";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { mergeSupplierShipmentDefaults } from "@/features/shipments/supplierShipmentDefaults";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@/components/ui/command";
import { ArrowLeft, Save, Plus, Trash2, Download, Check, ChevronsUpDown, Lock, CircleAlert, CircleCheck, FileText, PenLine, Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { computeChargeRowTotal, computeShipmentDerivedTotals, formatMoney } from "@/lib/importCostings";
import ShipmentEvidencePanel, { acceptedShipmentDocuments, uploadShipmentDocuments } from "./ShipmentEvidencePanel";
import ShipmentCostingCoverSheet from "./ShipmentCostingCoverSheet";
import { deriveChargeProfiles, type ChargeProfile } from "@/features/shipments/chargeProfiles";
import { getChargeAdvance, type ChargeField } from "@/features/shipments/chargeKeyboard";

const fmt = formatMoney;

const shipmentFxfFields = (shipment: Shipment, charges: ShipmentCharge[], settings: Parameters<typeof computeShipmentTotals>[2]) => {
  const computed = computeShipmentTotals(shipment, charges, settings);
  return {
    settlement_method: shipment.settlement_method ?? "BBD Funded - Wire",
    fxf_applicability: computed.fxfApplicable
      ? (shipment.fxf_applicability === "manual_override" ? "manual_override" : "applicable")
      : "exempt",
    fxf_rate: computed.fxfRate,
    fxf_basis_bbd: computed.fxfBasisBbd,
    fxf_expected_bbd: computed.expectedFxfBbd,
    fxf_actual_bbd: computed.actualFxfBbd,
    fxf_variance_bbd: computed.fxfVarianceBbd,
  };
};

/** A text input for numeric values that only saves on blur */
const NumericInput = ({
  value,
  onChange,
  disabled,
  className,
  onAdvance,
  suggestion,
  onAcceptSuggestion,
  suggestionDescription,
  focusTarget,
}: {
  value: number;
  onChange: (v: number) => void;
  disabled?: boolean;
  className?: string;
  onAdvance?: () => void;
  suggestion?: number;
  onAcceptSuggestion?: () => void;
  suggestionDescription?: string;
  focusTarget?: string;
}) => {
  const [local, setLocal] = useState(String(value));
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (document.activeElement !== ref.current) {
      setLocal(String(value));
    }
  }, [value]);

  const commit = () => {
    const parsed = parseFloat(local);
    if (!isNaN(parsed) && parsed !== value) {
      onChange(parsed);
    } else if (local === "" || isNaN(parseFloat(local))) {
      setLocal(String(value));
    }
  };

  return (
    <div className="relative">
    <Input
      ref={ref}
      type="text"
      inputMode="decimal"
      className={className}
      value={local}
      disabled={disabled}
      onChange={(e) => setLocal(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          commit();
          onAdvance?.();
        }
      }}
      data-charge-focus={focusTarget}
    />
    {suggestion != null && Math.abs(suggestion - value) > 0.004 && (
      <Tooltip>
        <TooltipTrigger asChild>
          <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={onAcceptSuggestion}
            className="absolute right-1 top-1/2 -translate-y-1/2 rounded border border-primary/30 bg-background px-1 py-0.5 text-[9px] font-medium text-primary hover:bg-primary/10">
            Use BBD${suggestion.toFixed(2)}
          </button>
        </TooltipTrigger>
        <TooltipContent className="max-w-64 text-xs">{suggestionDescription}</TooltipContent>
      </Tooltip>
    )}
    </div>
  );
};

/** A text input that only saves on blur */
const TextInput = ({
  value,
  onChange,
  disabled,
  className,
  onAdvance,
  focusTarget,
}: {
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
  className?: string;
  onAdvance?: () => void;
  focusTarget?: string;
}) => {
  const [local, setLocal] = useState(value);
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (document.activeElement !== ref.current) {
      setLocal(value);
    }
  }, [value]);

  const commit = () => {
    if (local !== value) onChange(local);
  };

  return (
    <Input
      ref={ref}
      type="text"
      className={className}
      value={local}
      disabled={disabled}
      onChange={(e) => setLocal(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          commit();
          onAdvance?.();
        }
      }}
      data-charge-focus={focusTarget}
    />
  );
};

/** Searchable product combobox */
const ProductCombobox = ({
  options,
  value,
  onSelect,
  disabled,
}: {
  options: { id: string; label: string }[];
  value: string;
  onSelect: (id: string) => void;
  disabled?: boolean;
}) => {
  const [open, setOpen] = useState(false);
  const selected = options.find((o) => o.id === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          className="h-7 text-xs w-44 justify-between font-normal px-2"
        >
          <span className="truncate">{selected?.label ?? "Select…"}</span>
          <ChevronsUpDown className="ml-1 h-3 w-3 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-56 p-0" align="start">
        <Command>
          <CommandInput placeholder="Search products…" className="h-8 text-xs" />
          <CommandList>
            <CommandEmpty className="py-2 text-xs">No results</CommandEmpty>
            <CommandGroup>
              {options.map((o) => (
                <CommandItem
                  key={o.id}
                  value={o.label}
                  onSelect={() => {
                    onSelect(o.id);
                    setOpen(false);
                  }}
                  className="text-xs"
                >
                  <Check className={cn("mr-1 h-3 w-3 shrink-0", value === o.id ? "opacity-100" : "opacity-0")} />
                  <span className="truncate">{o.label}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

const focusChargeField = (chargeId: string, field: "type" | "amount" | "vat" | "duty" | "reclaimable" | "notes") => {
  window.setTimeout(() => {
    document.querySelector<HTMLElement>(`[data-charge-focus="${chargeId}:${field}"]`)?.focus();
  }, 0);
};

const ShipmentDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { hash } = useLocation();
  const isNew = !id;
  const navigate = useNavigate();
  const { toast } = useToast();
  const { logChange } = useAuditLog();
  const { canEditFeature } = useRolePermissions();
  const { isAdmin } = useUserRole();
  const canEdit = canEditFeature("costings");
  const qc = useQueryClient();
  const { user } = useAuth();

  const defaultShipment: Shipment = {
    id: "", type: "lens", supplier_id: "", commodity: "", date_ordered: null,
    po_ref: "", date_received: new Date().toISOString().split("T")[0],
    invoice_number: "", invoice_date: new Date().toISOString().split("T")[0],
    currency: "USD", exchange_rate: 2, fob_foreign: 0, invoice_total_foreign: 0, freight_provider: "dhl",
    settlement_method: "BBD Funded - Wire", fxf_applicability: "applicable", fxf_rate: 0.02,
    status: "draft", version: 1, parent_id: null, created_by: user?.id ?? "",
    created_at: "", updated_at: "",
  };

  const [shipment, setShipment] = useState<Shipment | null>(isNew ? defaultShipment : null);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [buildingBinder, setBuildingBinder] = useState(false);
  const [invoiceTouched, setInvoiceTouched] = useState(false);
  const [chargeSuggestions, setChargeSuggestions] = useState<Record<string, ChargeProfile>>({});
  const [documentReviewExpanded, setDocumentReviewExpanded] = useState(true);
  const loadedShipmentId = shipment?.id;
  useEffect(() => {
    if (hash !== "#document-review" || !loadedShipmentId) return;
    setDocumentReviewExpanded(true);
    const frame = requestAnimationFrame(() => {
      document.getElementById("document-review")?.scrollIntoView({ block: "nearest" });
    });
    return () => cancelAnimationFrame(frame);
  }, [hash, loadedShipmentId]);
  // New shipments start with a choice: manual entry (the original form) or
  // documents first, where source files are queued and uploaded on Create.
  const [entryMode, setEntryMode] = useState<"manual" | "documents" | null>(isNew ? null : "manual");
  const [queuedDocuments, setQueuedDocuments] = useState<File[]>([]);
  const supplierLookupRequestRef = useRef(0);

  const { data: suppliers } = useReferenceData("suppliers");
  const { settings } = usePricingEngine();
  const { data: shipmentTypes = [] } = useShipmentTypes();
  const { data: chargeTypes = [] } = useChargeTypes();
  const activeChargeTypes = chargeTypes.filter(ct => ct.is_active);
  const { data: lenses = [] } = useLenses();
  const { data: supplies = [] } = useSupplies();
  const { data: addons = [] } = useAddons();
  const realId = isNew ? null : (id ?? null);
  const { data: charges = [], upsertMutation: upsertCharge, deleteMutation: deleteCharge } = useShipmentCharges(realId);
  const { data: lines = [], upsertMutation: upsertLine, deleteMutation: deleteLine } = useShipmentLines(realId);

  useEffect(() => {
    if (isNew || !id) return;
    (async () => {
      const { data, error } = await (supabase.from("shipments") as any).select("*").eq("id", id).single();
      if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
      const s = data as Shipment;
      setShipment(s);
      if (s.invoice_total_foreign !== s.fob_foreign) setInvoiceTouched(true);
      setLoading(false);
    })();
  }, [id]);

  useEffect(() => {
    if (!shipment?.supplier_id) { setChargeSuggestions({}); return; }
    let active = true;
    void (async () => {
      const { data: supplierShipments } = await (supabase.from("shipments") as any).select("id").eq("supplier_id", shipment.supplier_id).order("created_at", { ascending: false }).limit(30);
      const shipmentIds = (supplierShipments ?? []).map((row: { id: string }) => row.id);
      if (!shipmentIds.length) return;
      const { data } = await (supabase.from("shipment_charges") as any).select("shipment_id, charge_type, amount_bbd, vat_bbd, duty_bbd, vat_reclaimable, notes").in("shipment_id", shipmentIds);
      if (!active) return;
      setChargeSuggestions(deriveChargeProfiles(data ?? [], shipmentIds));
    })();
    return () => { active = false; };
  }, [shipment?.supplier_id]);

  const isLocked = shipment?.status === "locked";
  const editable = canEdit && !isLocked;
  const LENS_CODES = ["lens", "stklens", "osrxlens", "stock lens", "outsource lens"];
  const isLensShipment = LENS_CODES.includes(shipment?.type ?? "");

  const totals = useMemo(() => {
    if (!shipment) return computeShipmentDerivedTotals({}, []);
    return computeShipmentTotals(shipment, charges, settings);
  }, [shipment, charges, settings]);

  const updateField = (field: string, value: any) => {
    if (!shipment) return;
    if (field === "fob_foreign" && !invoiceTouched) {
      setShipment({ ...shipment, fob_foreign: value, invoice_total_foreign: value } as Shipment);
    } else {
      setShipment({ ...shipment, [field]: value } as Shipment);
    }
  };

  const handleSupplierSelect = async (supplierId: string) => {
    const requestId = ++supplierLookupRequestRef.current;
    setShipment((current) => current ? { ...current, supplier_id: supplierId } as Shipment : current);

    // Defaults are a convenience only: they always remain editable and only use
    // the supplier's most recently created shipment.
    const { data, error } = await (supabase.from("shipments") as any)
      .select("type, commodity").eq("supplier_id", supplierId).order("created_at", { ascending: false }).limit(1);
    if (error || requestId !== supplierLookupRequestRef.current) return;
    const previous = data?.[0];
    setShipment((current) => current ? mergeSupplierShipmentDefaults(current, supplierId, previous) : current);
  };

  const handleSave = async () => {
    if (!shipment) return;
    if (!shipment.supplier_id) {
      toast({ title: "Validation", description: "Supplier is required", variant: "destructive" });
      return;
    }
    if (!shipment.invoice_number) {
      toast({ title: "Validation", description: "Invoice Number is required", variant: "destructive" });
      return;
    }
    setSaving(true);
    try {
      const persistedFxf = shipmentFxfFields(shipment, charges, settings);
      if (isNew) {
        const { id: _, created_at, updated_at, supplier_name, ...form } = shipment as any;
        const { data, error } = await (supabase.from("shipments") as any)
          .insert({ ...form, ...persistedFxf, created_by: user?.id })
          .select()
          .single();
        if (error) throw error;
        logChange({ table_name: "shipments", record_id: data.id, action: "create", new_data: data });
        toast({ title: "Shipment created" });
        if (queuedDocuments.length && user) {
          try {
            await uploadShipmentDocuments(data.id, user.id, queuedDocuments);
          } catch (uploadError: any) {
            toast({ title: "Some documents did not upload", description: `${uploadError.message} Add them again from Document review.`, variant: "destructive" });
          }
        }
        navigate(`/admin/finance/costings/${data.id}`, { replace: true });
      } else {
        const { id: _, created_at, updated_at, supplier_name, ...form } = shipment as any;
        const { error } = await (supabase.from("shipments") as any).update({ ...form, ...persistedFxf }).eq("id", id);
        if (error) throw error;
        logChange({ table_name: "shipments", record_id: id!, action: "update", new_data: form });
        toast({ title: "Saved" });
        qc.invalidateQueries({ queryKey: ["shipments"] });
      }
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    }
    setSaving(false);
  };

  const handleStatusChange = async (newStatus: string) => {
    if (!shipment || !id || isNew) return;
    if (newStatus === "locked") {
      const lineTotal = lines.reduce((sum, line) => sum + (line.line_fob_foreign || 0), 0);
      if (Math.abs(lineTotal - shipment.invoice_total_foreign) >= 0.005) {
        toast({ title: "Cannot lock", description: "Reconcile invoice lines before locking.", variant: "destructive" });
        return;
      }
    }
    const oldStatus = shipment.status;
    try {
      let fxfFields: ReturnType<typeof shipmentFxfFields> | undefined;
      if (newStatus === "locked") {
        // Lock the corrected fee with the saved header, not unsaved form edits.
        const { data: saved, error: readError } = await (supabase.from("shipments") as any).select("*").eq("id", id).single();
        if (readError) throw readError;
        if (Math.abs(lines.reduce((sum, line) => sum + (line.line_fob_foreign || 0), 0) - saved.invoice_total_foreign) >= 0.005) {
          throw new Error("Save and reconcile the invoice before locking.");
        }
        // Keep legacy records without settlement data untouched unless explicitly saved.
        if (saved.settlement_method != null || saved.fxf_applicability != null || saved.fxf_rate != null || saved.fxf_actual_bbd != null) {
          fxfFields = shipmentFxfFields(saved, charges, settings);
        }
      }
      const { error } = await (supabase.from("shipments") as any).update({ status: newStatus, ...fxfFields }).eq("id", id);
      if (error) throw error;
      if (newStatus === "locked") {
        const { error: binderError } = await supabase.functions.invoke("shipment-binder", { body: { shipmentId: id } });
        if (binderError) {
          await (supabase.from("shipments") as any).update({ status: "reviewed" }).eq("id", id);
          throw new Error("Binder generation failed; shipment remains reviewed.");
        }
      }
      setShipment({ ...shipment, ...fxfFields, status: newStatus as Shipment["status"] } as Shipment);
      logChange({ table_name: "shipments", record_id: id, action: "update", change_summary: { status: { old: oldStatus, new: newStatus } } });
      toast({ title: `Status → ${newStatus}` });
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    }
  };

  const addCharge = async () => {
    if (!id || isNew) return;
    await upsertCharge.mutateAsync({ shipment_id: id, charge_type: activeChargeTypes[0]?.name ?? "Miscellaneous", amount_bbd: 0, sort_order: charges.length });
  };

  const addLine = async () => {
    if (!id || isNew) return;
    await upsertLine.mutateAsync({ shipment_id: id, product_type: isLensShipment ? "lens" : "free", description: "", quantity: 1, unit_fob_foreign: 0, line_fob_foreign: 0, markup_percent: 30, sort_order: lines.length });
  };

  const addLineAndFocusProduct = async () => {
    await addLine();
    // The mutation invalidates the row query; wait one paint so the blank row's
    // product selector exists before focusing it. This is keyboard-only and
    // does not depend on browser clipboard behaviour.
    window.setTimeout(() => {
      const selectors = Array.from(document.querySelectorAll<HTMLButtonElement>("button[role='combobox']"));
      selectors[selectors.length - 1]?.focus();
    }, 0);
  };

  const exportCSV = (data: Record<string, any>[], filename: string) => {
    if (data.length === 0) return;
    const headers = Object.keys(data[0]);
    const csv = [headers.join(","), ...data.map((r) => headers.map((h) => `"${r[h] ?? ""}"`).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
  };

  // Product selector options — for non-lens, combine supplies + addons
  const dedup = (items: { id: string; label: string }[]) => {
    const seen = new Set<string>();
    return items.filter(i => { if (seen.has(i.label)) return false; seen.add(i.label); return true; });
  };
  const lensOptions = useMemo(() => dedup(lenses.filter(l => l.is_active && l.supplier_id === shipment?.supplier_id).map(l => ({ id: l.id, label: l.name }))), [lenses, shipment?.supplier_id]);
  const supplyOptions = useMemo(() => dedup(supplies.filter(s => s.is_active && s.supplier_id === shipment?.supplier_id).map(s => ({ id: s.id, label: s.name }))), [supplies, shipment?.supplier_id]);
  const addonOptions = useMemo(() => dedup(addons.filter(a => a.is_active && a.supplier_id === shipment?.supplier_id).map(a => ({ id: a.id, label: a.name }))), [addons, shipment?.supplier_id]);

  const getProductOptions = (type: string) => {
    switch (type) {
      case "lens": return lensOptions;
      case "supply": return supplyOptions;
      case "addon": return addonOptions;
      default: return [];
    }
  };

  const getProductId = (line: ShipmentLine) => line.lens_id || line.supply_id || line.addon_id || "";

  const handleProductSelect = (line: ShipmentLine, productId: string) => {
    const updates: Partial<ShipmentLine> = { id: line.id, lens_id: null, supply_id: null, addon_id: null };
    if (line.product_type === "lens") updates.lens_id = productId;
    else if (line.product_type === "supply") updates.supply_id = productId;
    else if (line.product_type === "addon") updates.addon_id = productId;

    const opts = getProductOptions(line.product_type);
    const match = opts.find(o => o.id === productId);
    if (match) updates.description = match.label;

    upsertLine.mutate(updates);
  };

  const handleProductTypeChange = (line: ShipmentLine, newType: string) => {
    upsertLine.mutate({ id: line.id, product_type: newType as any, lens_id: null, supply_id: null, addon_id: null });
  };

  // Charge field updater (blur-based) — send only the changed field to avoid
  // stale-closure spreads clobbering values saved by other cells.
  const updateCharge = useCallback((charge: ShipmentCharge, field: string, value: any) => {
    upsertCharge.mutate({ id: charge.id, [field]: value } as Partial<ShipmentCharge>);
  }, [upsertCharge]);

  const applyChargeProfile = useCallback((charge: ShipmentCharge, profile: ChargeProfile) => {
    upsertCharge.mutate({
      id: charge.id,
      amount_bbd: profile.amount_bbd,
      vat_bbd: profile.vat_bbd,
      duty_bbd: profile.duty_bbd,
      vat_reclaimable: profile.vat_reclaimable,
      notes: profile.notes,
    });
  }, [upsertCharge]);

  const addChargeAndFocusType = async () => {
    await addCharge();
    window.setTimeout(() => {
      const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-charge-focus$=':type']"));
      targets[targets.length - 1]?.focus();
    }, 0);
  };

  const exportBinder = async () => {
    if (!id || shipment.status !== "reviewed") return;
    setBuildingBinder(true);
    try {
      const { data, error } = await supabase.functions.invoke("shipment-binder", { body: { shipmentId: id } });
      if (error || !data?.path) throw error ?? new Error("Binder generation returned no file.");
      const { data: signed, error: signedError } = await supabase.storage.from("shipment-costing-documents").createSignedUrl(data.path, 600);
      if (signedError || !signed?.signedUrl) throw signedError ?? new Error("Could not prepare the binder download.");
      window.open(signed.signedUrl, "_blank", "noopener,noreferrer");
      toast({ title: "Binder generated", description: "The costing cover and uploaded documents are ready to archive." });
    } catch (error: any) {
      toast({ title: "Binder export failed", description: error.message, variant: "destructive" });
    } finally {
      setBuildingBinder(false);
    }
  };

  const advanceCharge = useCallback((chargeId: string, field: ChargeField) => {
    const next = getChargeAdvance(charges.map((charge) => charge.id), chargeId, field);
    if (next.kind === "create") {
      void addChargeAndFocusType();
      return;
    }
    focusChargeField(next.chargeId, next.field);
  }, [charges]);

  // Line field updater (blur-based) — partial update by id only.
  const updateLine = useCallback((line: ShipmentLine, updates: Partial<ShipmentLine>) => {
    upsertLine.mutate({ id: line.id, ...updates });
  }, [upsertLine]);

  // Link a lens line to an Innovations order: its lens-only sell total fixes Sell (BBD) and markup is derived.
  const linkInnovationsOrder = useCallback(async (line: ShipmentLine, raw: string) => {
    const text = raw.trim();
    if (!text) {
      upsertLine.mutate({ id: line.id, innovations_order_id: null, linked_sell_total_bbd: null });
      return;
    }
    if (!/^\d+$/.test(text)) {
      toast({ title: "Order number not valid", description: "Enter the numeric Innovations order number.", variant: "destructive" });
      return;
    }
    const { data, error } = await (supabase.rpc as any)("lookup_innovations_order_lens_total", { p_order_id: Number(text) });
    const result = Array.isArray(data) ? data[0] : data;
    if (error || !result || !result.lens_lines) {
      toast({ title: "No lens lines found", description: error?.message ?? `Innovations order ${text} has no lens lines.`, variant: "destructive" });
      return;
    }
    const total = Number(result.lens_total_bbd);
    const { markupPercent } = computeLineCosts({ ...line, linked_sell_total_bbd: total }, totals.exchangeRate || shipment?.exchange_rate || 1, totals.multiplier);
    upsertLine.mutate({
      id: line.id,
      innovations_order_id: Number(text),
      linked_sell_total_bbd: total,
      markup_percent: Math.round(markupPercent * 100) / 100,
    });
  }, [upsertLine, toast, totals.exchangeRate, totals.multiplier, shipment?.exchange_rate]);

  if (loading || !shipment) return <div className="p-4 text-sm text-muted-foreground">Loading…</div>;

  const xr = totals.exchangeRate || shipment.exchange_rate || 1;
  const currencyMark = shipment.currency === "USD" ? "US$" : `${shipment.currency}$`;
  const insuranceFreightAmount = totals.insuranceFreightBbd;
  const freightProvider = shipment.freight_provider ?? "dhl";
  const fxfRateLabel = (totals.fxfRate * 100).toFixed(2);
  const fxfLabel = totals.usesSavedFxf
    ? "FXF (saved)"
    : !totals.fxfApplicable
      ? "FXF (not applied)"
      : shipment.fxf_applicability === "manual_override"
        ? "FXF (manual override)"
        : `FXF @ ${fxfRateLabel}% of invoice total`;
  const otherLandedChargesBbd = Math.max(0, totals.chargeSubtotalExcludingVatBbd - insuranceFreightAmount);
  const supplierLinesTotal = lines.reduce((sum, line) => sum + (line.line_fob_foreign || 0), 0);
  const invoiceVariance = supplierLinesTotal - shipment.invoice_total_foreign;
  const invoiceReconciled = Math.abs(invoiceVariance) < 0.005;

  if (isNew && !entryMode) {
    return (
      <div className="min-w-0 space-y-4 p-4">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={() => navigate(-1)} aria-label="Back to shipment list">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-lg font-semibold text-foreground">New Shipment</h1>
        </div>
        <div className="mx-auto grid max-w-3xl gap-3 pt-6 md:grid-cols-2">
          <button type="button" onClick={() => setEntryMode("documents")} className="rounded-lg border border-border bg-card p-5 text-left shadow-sm transition-colors hover:border-primary">
            <Upload className="mb-3 h-5 w-5 text-primary" />
            <div className="text-sm font-semibold text-foreground">Start from documents</div>
            <p className="mt-1 text-xs text-muted-foreground">Drop the supplier invoice, customs entry, freight bill and other supporting documents first, then complete the costing.</p>
          </button>
          <button type="button" onClick={() => setEntryMode("manual")} className="rounded-lg border border-border bg-card p-5 text-left shadow-sm transition-colors hover:border-primary">
            <PenLine className="mb-3 h-5 w-5 text-muted-foreground" />
            <div className="text-sm font-semibold text-foreground">Enter manually</div>
            <p className="mt-1 text-xs text-muted-foreground">Type every field by hand, exactly as before. Documents can still be attached after saving.</p>
          </button>
        </div>
      </div>
    );
  }

  const queueDocuments = (files: FileList) => {
    const accepted = acceptedShipmentDocuments(files);
    if (accepted.length < files.length) toast({ title: "Some files skipped", description: "Only PDF, PNG or JPEG files up to 25MB are accepted." });
    setQueuedDocuments((current) => [...current, ...accepted]);
  };

  return (
    <div className="shipment-workbench min-w-0 space-y-4 p-4">
      {/* Header */}
      <div className="sticky top-0 z-20 -mx-4 border-b border-border bg-background/95 px-4 py-2 shadow-sm backdrop-blur">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={() => navigate(-1)} aria-label="Back to shipment list">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex min-w-0 flex-1 basis-48 items-center gap-2">
            <h1 className="truncate text-lg font-semibold text-foreground">
              {isNew ? "New Shipment" : `Shipment: ${shipment.invoice_number || "Untitled"}`}
            </h1>
            {!isNew && <Badge variant="outline" className="shrink-0 capitalize">{shipment.status}</Badge>}
            {!isNew && <span className="shrink-0 text-xs text-muted-foreground">v{shipment.version}</span>}
          </div>
          <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
          {!isNew && editable && shipment.status === "draft" && (
            <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => handleStatusChange("reviewed")}>Mark Reviewed</Button>
          )}
          {!isNew && editable && shipment.status === "reviewed" && (
            <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => handleStatusChange("locked")}>Lock</Button>
          )}
          {!isNew && isAdmin && shipment.status === "reviewed" && (
            <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => handleStatusChange("draft")}>Back to Draft</Button>
          )}
          {editable && (
            <Button size="sm" className="h-7 text-xs gap-1" onClick={handleSave} disabled={saving}>
              <Save className="h-3 w-3" /> {isNew ? "Create" : "Save"}
            </Button>
          )}
          </div>
        </div>
      </div>

      {isNew && entryMode === "documents" && (
        <section
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); queueDocuments(e.dataTransfer.files); }}
          className="rounded-lg border border-dashed border-border bg-card p-4 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-foreground">Source documents</h2>
              <p className="text-xs text-muted-foreground">Drop the supplier invoice, customs entry and any other landing-cost documents. They are attached when you click Create.</p>
            </div>
            <label className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md border border-input bg-background px-3 text-xs font-medium hover:bg-accent">
              <Upload className="h-3 w-3" /> Choose documents
              <input type="file" className="hidden" accept="application/pdf,image/png,image/jpeg" multiple onChange={(e) => { if (e.target.files) queueDocuments(e.target.files); e.target.value = ""; }} />
            </label>
          </div>
          {queuedDocuments.length > 0 ? (
            <ul className="mt-3 flex flex-wrap gap-2">
              {queuedDocuments.map((file, index) => (
                <li key={`${file.name}-${index}`} className="flex items-center gap-1 rounded border border-border bg-muted/40 py-0.5 pl-2 pr-0.5 text-xs">
                  <FileText className="h-3 w-3 text-muted-foreground" />
                  <span className="max-w-[220px] truncate">{file.name}</span>
                  <Button type="button" variant="ghost" size="icon" className="h-5 w-5" onClick={() => setQueuedDocuments((current) => current.filter((_, i) => i !== index))} aria-label={`Remove ${file.name}`}>
                    <X className="h-3 w-3" />
                  </Button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-3 flex min-h-[80px] items-center justify-center rounded border border-dashed text-xs text-muted-foreground">Drop PDF, PNG or JPEG files here</div>
          )}
        </section>
      )}

      <div className="shipment-workbench-grid grid min-w-0 gap-3">
        <div className="shipment-workbench-context grid min-w-0 gap-3">

      {/* Shipment fields, with the invoice check beside the figures it verifies */}
      <div className="shipment-workbench-details flex min-w-0 flex-col gap-3">
      <div className="shipment-workbench-fields grid min-w-0 grid-cols-1 gap-x-2 gap-y-1.5 rounded-lg border border-border bg-card p-3 shadow-sm">
        <h2 className="col-span-full text-sm font-semibold text-foreground">Shipment details</h2>
        <Field label="Supplier *">
          <Select value={shipment.supplier_id} onValueChange={handleSupplierSelect} disabled={!editable}>
            <SelectTrigger className="h-7 text-xs"><SelectValue placeholder="Select supplier…" /></SelectTrigger>
            <SelectContent>
              {(suppliers ?? []).filter((s) => s.is_active).map((s) => (
                <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field label="Type *">
          <Select value={shipment.type} onValueChange={(v) => updateField("type", v)} disabled={!editable}>
            <SelectTrigger className="h-7 text-xs"><SelectValue placeholder="Select…" /></SelectTrigger>
            <SelectContent>
              {shipmentTypes.filter(t => t.is_active).map(t => (
                <SelectItem key={t.id} value={t.code}>{t.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field label="Commodity *">
          <Input className="h-8 text-xs" value={shipment.commodity} onChange={(e) => updateField("commodity", e.target.value)} disabled={!editable} />
        </Field>
        <Field label="PO / Order Ref/AWB#">
          <Input className="h-8 text-xs" value={shipment.po_ref} onChange={(e) => updateField("po_ref", e.target.value)} disabled={!editable} />
        </Field>
        <Field label="Date Ordered">
          <Input type="date" className="h-8 text-xs" value={shipment.date_ordered ?? ""} onChange={(e) => updateField("date_ordered", e.target.value || null)} disabled={!editable} />
        </Field>
        <Field label="Date Received *">
          <Input type="date" className="h-8 text-xs" value={shipment.date_received} onChange={(e) => updateField("date_received", e.target.value)} disabled={!editable} />
        </Field>
        <Field label="Invoice Number *">
          <Input className="h-8 text-xs" value={shipment.invoice_number} onChange={(e) => updateField("invoice_number", e.target.value)} disabled={!editable} />
        </Field>
        <Field label="Invoice Date *">
          <Input type="date" className="h-8 text-xs" value={shipment.invoice_date} onChange={(e) => updateField("invoice_date", e.target.value)} disabled={!editable} />
        </Field>
        <Field label="Currency">
          <Select value={shipment.currency} onValueChange={(v) => updateField("currency", v)} disabled={!editable}>
            <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="USD">USD</SelectItem>
              <SelectItem value="EUR">EUR</SelectItem>
              <SelectItem value="GBP">GBP</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field label="Exchange Rate (BBD per 1 FX) *">
          <div
            className="flex h-8 items-center justify-between rounded-md border border-input bg-muted/50 px-3 text-xs"
            title="This fixed rate is controlled in Import Costing FX Rates."
            aria-label="Fixed exchange rate from Import Costing FX Rates"
          >
            <span className="font-mono tabular-nums">{totals.exchangeRate.toFixed(4)}</span>
            <span className="flex items-center gap-1 text-muted-foreground"><Lock className="h-3 w-3" /> Fixed</span>
          </div>
        </Field>
        <Field label={`FOB (${currencyMark}) *`}>
          <NumericInput value={shipment.fob_foreign} onChange={(v) => updateField("fob_foreign", v)} disabled={!editable} className="h-8 text-xs text-right" />
        </Field>
        <Field label={`Invoice Total (${currencyMark}) *`}>
          <NumericInput value={shipment.invoice_total_foreign} onChange={(v) => { setInvoiceTouched(true); updateField("invoice_total_foreign", v); }} disabled={!editable} className="h-8 text-xs text-right" />
        </Field>
        <Field label="Freight Provider">
          <div className="flex h-8 items-center justify-between rounded-md border border-input bg-background px-3">
            <span className="text-xs font-medium text-foreground">DHL / non-DHL</span>
            <Switch
              checked={(shipment.freight_provider ?? "dhl") === "dhl"}
              disabled={!editable}
              onCheckedChange={(checked) => updateField("freight_provider", checked ? "dhl" : "non-dhl")}
              aria-label="Toggle freight provider between DHL and non-DHL"
            />
          </div>
        </Field>
        <Field label="Settlement Method">
          <Select value={shipment.settlement_method ?? "BBD Funded - Wire"} onValueChange={(value) => updateField("settlement_method", value)} disabled={!editable}>
            <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="BBD Funded - Wire">BBD Funded - Wire</SelectItem>
              <SelectItem value="BBD Funded - Card">BBD Funded - Card</SelectItem>
              <SelectItem value="BBD Converted to Foreign Currency">BBD Converted to Foreign Currency</SelectItem>
              <SelectItem value="FCA">Foreign Currency Account (FCA)</SelectItem>
              <SelectItem value="Supplier Credit / Unsettled">Supplier Credit / Unsettled</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </SelectContent>
          </Select>
        </Field>
      </div>

      <div className={`rounded-lg border p-3 shadow-sm ${invoiceReconciled ? "border-emerald-500/30 bg-emerald-500/5" : "border-destructive/40 bg-destructive/5"}`}>
        <div className="flex items-center gap-2 text-xs font-semibold">
          {invoiceReconciled ? <CircleCheck className="h-4 w-4 text-emerald-600" /> : <CircleAlert className="h-4 w-4 text-destructive" />}
          {invoiceReconciled ? "Invoice reconciled" : "Invoice mismatch"}
        </div>
        <div className="mt-2 space-y-1 text-xs">
          <CostCheck label="Lines" value={`${shipment.currency} ${fmt(supplierLinesTotal)}`} />
          <CostCheck label="Invoice" value={`${shipment.currency} ${fmt(shipment.invoice_total_foreign)}`} />
          <CostCheck label="Variance" value={`${invoiceVariance < 0 ? "-" : ""}${shipment.currency} ${fmt(Math.abs(invoiceVariance))}`} emphasize />
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">FXF is separate from the supplier invoice and never resolves a line mismatch.</p>
      </div>
      </div>

      {/* Computed summary */}
        <details open className="shipment-workbench-story min-w-0 space-y-2 self-start rounded-lg border border-border bg-card p-3 shadow-sm">
        <summary className="flex cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">
          <div>
            <h2 className="text-sm font-semibold text-foreground">Landed cost story</h2>
            <p className="text-xs text-muted-foreground">The calculation is visible before it becomes a final costing record.</p>
          </div>
          <Badge variant="outline" className="text-[10px]">FXF model preview</Badge>
        </summary>
        <div className="mt-2 grid gap-2">
          <div className="divide-y rounded-md border bg-muted/20 px-3">
            <CostStoryRow label="Supplier invoice total" value={fmt(totals.invoiceBbd)} suffix="BBD" />
            <CostStoryRow label="Insurance & freight" value={fmt(insuranceFreightAmount)} suffix="BBD" />
            {freightProvider === "dhl" && <CostStoryRow label="DHL charity contribution (10% of insurance & freight)" value={fmt(totals.charityAllocationBbd)} suffix="BBD" />}
            <CostStoryRow label="Invoice + insurance & freight" value={fmt(totals.invoicePlusFreightBbd)} suffix="BBD" strong />
            <CostStoryRow label={fxfLabel} value={fmt(totals.actualFxfBbd)} suffix="BBD" strong icon={<Lock className="h-3 w-3" />} />
            <CostStoryRow label="Other landed charges excl. recoverable VAT" value={fmt(otherLandedChargesBbd)} suffix="BBD" />
            <CostStoryRow label="Current total landed" value={fmt(totals.totalLandedBbd)} suffix="BBD" strong />
            <CostStoryRow label="Current landed multiplier" value={totals.multiplier.toFixed(4)} suffix="×" strong />
          </div>
        </div>
        <p className="text-[11px] text-muted-foreground">{totals.usesSavedFxf ? "This locked shipment shows its saved fee." : "FXF is saved from the supplier invoice total at the configured rate. FCA settlement is exempt."}</p>
      </details>
      </div>

      {!isNew && (
        <div className="shipment-workbench-record min-w-0 grid gap-3">
        <section
          className={cn(
            "shipment-workbench-evidence relative flex min-w-0 self-start",
            documentReviewExpanded && "shipment-workbench-evidence-expanded",
          )}
        >
          <ShipmentEvidencePanel
            shipmentId={id ?? null}
            readOnly={!editable}
            expanded={documentReviewExpanded}
            onExpandedChange={setDocumentReviewExpanded}
            targets={[
              { key: "invoice_total_foreign", label: "Supplier invoice", value: `${currencyMark} ${fmt(shipment.invoice_total_foreign)}`, category: "invoice" },
              { key: "invoice_number", label: "Invoice number", value: shipment.invoice_number || "Not entered", category: "invoice" },
              { key: "insurance_freight", label: "Freight & insurance", value: `BBD$ ${fmt(insuranceFreightAmount)}`, category: "freight" },
              { key: "po_ref", label: "PO / AWB reference", value: shipment.po_ref || "Not entered", category: "reference" },
            ]}
            coverSheet={<ShipmentCostingCoverSheet
              shipmentNumber={shipment.invoice_number}
              supplier={suppliers?.find((supplier) => supplier.id === shipment.supplier_id)?.name ?? shipment.supplier_id}
              reference={shipment.po_ref}
              receivedOn={shipment.date_received}
              currency={shipment.currency}
              invoiceBbd={totals.invoiceBbd}
              freightBbd={insuranceFreightAmount}
              charityAllocationBbd={totals.charityAllocationBbd}
              freightProvider={freightProvider}
              invoicePlusFreightBbd={totals.invoicePlusFreightBbd}
              fxfBbd={totals.actualFxfBbd}
              otherChargesBbd={otherLandedChargesBbd}
              totalLandedBbd={totals.totalLandedBbd}
              multiplier={totals.multiplier}
              status={shipment.status}
            />}
          />
        </section>

      {/* On wide desktops, working tabs span all three columns. */}
        <Tabs
          defaultValue="lines"
          className="shipment-workbench-tabs min-w-0 border-t pt-3"
        >
          <TabsList className="h-8">
            <TabsTrigger value="lines" className="text-xs">Invoice items ({lines.length})</TabsTrigger>
            <TabsTrigger value="charges" className="text-xs">Landed charges ({charges.length})</TabsTrigger>
            <TabsTrigger value="exports" className="text-xs">Export bundle</TabsTrigger>
          </TabsList>

          <TabsContent value="charges" className="space-y-2 pt-2">
            <div className="flex items-center justify-between rounded-md border border-violet-500/30 bg-violet-500/5 px-3 py-2 text-xs">
              <div className="flex items-center gap-2"><Lock className="h-3.5 w-3.5 text-violet-700" /><span className="font-medium">Foreign Exchange Fee</span><Badge variant="outline" className="text-[9px]">{totals.usesSavedFxf ? "Saved" : "Calculated"}</Badge></div>
              <Tooltip><TooltipTrigger asChild><span tabIndex={0} className="cursor-help font-mono underline decoration-dotted underline-offset-2">{fmt(totals.actualFxfBbd)} BBD</span></TooltipTrigger><TooltipContent className="text-xs">{fxfLabel}: {totals.fxfApplicable && !totals.usesSavedFxf ? `BBD ${fmt(totals.fxfBasisBbd)} × ${fxfRateLabel}% = BBD ${fmt(totals.expectedFxfBbd)} expected` : `BBD ${fmt(totals.actualFxfBbd)}`}</TooltipContent></Tooltip>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">All amounts in BBD</span>
              {editable && <Button size="sm" variant="outline" className="h-7 text-xs gap-1" onClick={addCharge}><Plus className="h-3 w-3" /> Add Charge</Button>}
            </div>
            <div className="border rounded overflow-hidden">
              <Table className="table-fixed">
                <TableHeader>
                  <TableRow className="text-xs">
                    <TableHead className="h-8 w-[160px]">Charge Type</TableHead>
                    <TableHead className="h-8 text-right w-[96px]">Amount</TableHead>
                    <TableHead className="h-8 text-right w-[96px]">VAT</TableHead>
                    <TableHead className="h-8 text-right w-[96px]">Duty</TableHead>
                    <TableHead className="h-8 w-[100px]">VAT Reclaimable</TableHead>
                    <TableHead className="h-8 w-[140px]">Notes</TableHead>
                    <TableHead className="h-8 text-right w-[96px]">Row Total</TableHead>
                    {editable && <TableHead className="h-8 w-10" />}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {charges.map((c) => {
                    const rowTotal = computeChargeRowTotal(c);
                    const suggestion = chargeSuggestions[c.charge_type];
                    return (
                      <TableRow key={c.id} className="text-xs">
                        <TableCell className="py-1">
                          <Select value={c.charge_type} disabled={!editable} onValueChange={(v) => { updateCharge(c, "charge_type", v); focusChargeField(c.id, "amount"); }}>
                            <SelectTrigger data-charge-focus={`${c.id}:type`} className="h-7 text-xs border-0 shadow-none"><SelectValue /></SelectTrigger>
                            <SelectContent>{activeChargeTypes.map((ct) => <SelectItem key={ct.id} value={ct.name}>{ct.name}</SelectItem>)}</SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell className="py-1">
                          <NumericInput value={c.amount_bbd} disabled={!editable} className="h-7 text-xs text-right w-full pr-20" focusTarget={`${c.id}:amount`}
                            suggestion={suggestion?.amount_bbd} suggestionDescription={suggestion ? `Most common ${c.charge_type} profile for this supplier: used ${suggestion.count} times in the latest 30 shipments. Applies amount, VAT, duty, reclaimable state, and notes.` : undefined} onAcceptSuggestion={() => suggestion && applyChargeProfile(c, suggestion)} onChange={(v) => updateCharge(c, "amount_bbd", v)} onAdvance={() => advanceCharge(c.id, "amount")} />
                        </TableCell>
                        <TableCell className="py-1">
                          <NumericInput value={c.vat_bbd ?? 0} disabled={!editable} className="h-7 text-xs text-right w-full" focusTarget={`${c.id}:vat`}
                            onChange={(v) => updateCharge(c, "vat_bbd", v)} onAdvance={() => advanceCharge(c.id, "vat")} />
                        </TableCell>
                        <TableCell className="py-1">
                          <NumericInput value={c.duty_bbd ?? 0} disabled={!editable} className="h-7 text-xs text-right w-full" focusTarget={`${c.id}:duty`}
                            onChange={(v) => updateCharge(c, "duty_bbd", v)} onAdvance={() => advanceCharge(c.id, "duty")} />
                        </TableCell>
                        <TableCell className="py-1">
                          <Switch checked={c.vat_reclaimable} disabled={!editable} data-charge-focus={`${c.id}:reclaimable`}
                            onCheckedChange={(v) => updateCharge(c, "vat_reclaimable", v)} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); advanceCharge(c.id, "reclaimable"); } }} />
                        </TableCell>
                        <TableCell className="py-1">
                          <TextInput value={c.notes ?? ""} disabled={!editable} className="h-7 text-xs w-full" focusTarget={`${c.id}:notes`}
                            onChange={(v) => updateCharge(c, "notes", v)} onAdvance={() => advanceCharge(c.id, "notes")} />
                        </TableCell>
                        <TableCell className="py-1 text-right"><AlignedMoney value={rowTotal} /></TableCell>
                        {editable && (
                          <TableCell className="py-1">
                            <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={() => deleteCharge.mutate(c.id)}>
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </TableCell>
                        )}
                      </TableRow>
                    );
                  })}
                  {charges.length > 0 && (
                    <TableRow className="bg-muted/60 text-xs font-semibold">
                      <TableCell className="py-2">Totals</TableCell>
                      <TableCell className="py-2 text-right"><AlignedMoney value={totals.amountTotal} /></TableCell>
                      <TableCell className="py-2 text-right"><AlignedMoney value={totals.vatTotal} /></TableCell>
                      <TableCell className="py-2 text-right font-mono">{fmt(totals.dutyTotal)}</TableCell>
                      <TableCell className="py-2" />
                      <TableCell className="py-2 text-[11px] text-muted-foreground">Insurance &amp; Freight: <span className="font-mono text-foreground">{fmt(insuranceFreightAmount)}</span></TableCell>
                      <TableCell className="py-2 text-right"><AlignedMoney value={totals.totalChargesIncludingVatBbd} /></TableCell>
                      {editable && <TableCell className="py-2" />}
                    </TableRow>
                  )}
                  {charges.length === 0 && (
                    <TableRow><TableCell colSpan={8} className="text-center text-xs py-4 text-muted-foreground">No charges added</TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
            <div className="flex items-center justify-between">
              <div>
                {editable && <Button size="sm" variant="outline" className="h-7 text-xs gap-1" onClick={addCharge}><Plus className="h-3 w-3" /> Add Charge</Button>}
              </div>
              <div className="space-y-1 text-right">
                <ChargeTotal label="Charges subtotal (excl. VAT)" value={totals.chargeSubtotalExcludingVatBbd} />
                <ChargeTotal label="Total VAT" value={totals.vatTotal} />
                <ChargeTotal label="VAT-inclusive charges" value={totals.totalChargesIncludingVatBbd} emphasize />
              </div>
            </div>
          </TabsContent>

          {/* Line Items Tab */}
          <TabsContent value="lines" className="space-y-2 pt-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Multiplier: {totals.multiplier.toFixed(4)}</span>
              {editable && <Button size="sm" variant="outline" className="h-7 text-xs gap-1" onClick={addLine}><Plus className="h-3 w-3" /> Add Line</Button>}
            </div>
            <div className="border rounded overflow-auto">
              <Table className="table-fixed">
                <TableHeader>
                  <TableRow className="text-xs">
                    <TableHead className="h-8 w-[80px]">Type</TableHead>
                    <TableHead className="h-8 w-[160px]">Product</TableHead>
                    <TableHead className="h-8 w-[150px]">Description</TableHead>
                    <TableHead className="h-8 w-[110px]">Innovations order</TableHead>
                    <TableHead className="h-8 text-right w-[60px]">Qty</TableHead>
                    <TableHead className="h-8 text-right w-[100px]">Unit FOB ({shipment.currency})</TableHead>
                    <TableHead className="h-8 text-right w-[100px]">Line FOB ({shipment.currency})</TableHead>
                    <TableHead className="h-8 text-right w-[100px]">Line FOB (BBD)</TableHead>
                    <TableHead className="h-8 text-right w-[100px]">Landed/Unit (BBD)</TableHead>
                    <TableHead className="h-8 text-right w-[100px]">Landed/Unit (USD)</TableHead>
                    <TableHead className="h-8 text-right w-[70px]">Markup %</TableHead>
                    <TableHead className="h-8 text-right w-[90px]">Sell (BBD)</TableHead>
                    <TableHead className="h-8 text-right w-[90px]">Sell (USD)</TableHead>
                    {editable && <TableHead className="h-8 w-10" />}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lines.map((l) => {
                    const computed = computeLineCosts(l, xr, totals.multiplier);
                    const productOpts = getProductOptions(l.product_type);
                    const selectedProductId = getProductId(l);
                    return (
                      <TableRow key={l.id} className="text-xs">
                        <TableCell className="py-1">
                          <Select value={l.product_type} disabled={!editable} onValueChange={(v) => handleProductTypeChange(l, v)}>
                            <SelectTrigger className="h-7 text-xs border-0 shadow-none w-full"><SelectValue /></SelectTrigger>
                            <SelectContent>
                              {isLensShipment && <SelectItem value="lens">Lens</SelectItem>}
                              <SelectItem value="supply">Supply</SelectItem>
                              <SelectItem value="addon">Add-On</SelectItem>
                              <SelectItem value="free">Free</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell className="py-1">
                          {l.product_type !== "free" && productOpts.length > 0 ? (
                            <ProductCombobox
                              options={productOpts}
                              value={selectedProductId}
                              onSelect={(pid) => handleProductSelect(l, pid)}
                              disabled={!editable}
                            />
                          ) : (
                            <span className="text-muted-foreground text-xs">—</span>
                          )}
                        </TableCell>
                        <TableCell className="py-1">
                          <TextInput value={l.description} disabled={!editable} className="h-7 text-xs w-full"
                            onChange={(v) => updateLine(l, { description: v })} />
                        </TableCell>
                        <TableCell className="py-1">
                          {l.product_type === "lens" ? (
                            <TextInput value={l.innovations_order_id != null ? String(l.innovations_order_id) : ""} disabled={!editable} className="h-7 text-xs w-full"
                              onChange={(v) => { void linkInnovationsOrder(l, v); }} />
                          ) : (
                            <span className="text-muted-foreground text-xs">—</span>
                          )}
                        </TableCell>
                        <TableCell className="py-1">
                          <NumericInput value={l.quantity} disabled={!editable} className="h-7 text-xs text-right w-full"
                            onChange={(qty) => updateLine(l, { quantity: qty, line_fob_foreign: l.unit_fob_foreign * qty })} />
                        </TableCell>
                        <TableCell className="py-1">
                          <NumericInput value={l.unit_fob_foreign} disabled={!editable} className="h-7 text-xs text-right w-full"
                            onChange={(unitFob) => updateLine(l, { unit_fob_foreign: unitFob, line_fob_foreign: unitFob * l.quantity })} />
                        </TableCell>
                        <TableCell className="py-1 text-right font-mono">{fmt(l.line_fob_foreign)}</TableCell>
                        <TableCell className="py-1 text-right font-mono">{fmt(computed.lineFobBbd)}</TableCell>
                        <TableCell className="py-1 text-right font-mono">{fmt(computed.landedUnitBbd)}</TableCell>
                        <TableCell className="py-1 text-right font-mono text-muted-foreground">{fmt(computed.landedUnitUsd)}</TableCell>
                        <TableCell className="py-1">
                          {computed.linked ? (
                            <Tooltip>
                              <TooltipTrigger asChild><span tabIndex={0} className="block cursor-help text-right font-mono underline decoration-dotted underline-offset-2">{computed.markupPercent.toFixed(1)}</span></TooltipTrigger>
                              <TooltipContent className="max-w-64 text-xs">Derived from the linked Innovations order's lens total (BBD {fmt(l.linked_sell_total_bbd ?? 0)}) against landed cost per unit. Clear the order number to enter markup by hand.</TooltipContent>
                            </Tooltip>
                          ) : (
                            <NumericInput value={l.markup_percent} disabled={!editable} className="h-7 text-xs text-right w-full"
                              onChange={(v) => updateLine(l, { markup_percent: v })} onAdvance={() => { void addLineAndFocusProduct(); }} />
                          )}
                        </TableCell>
                        <TableCell className="py-1 text-right font-mono">{fmt(computed.sellBbd)}</TableCell>
                        <TableCell className="py-1 text-right font-mono text-muted-foreground">{fmt(computed.sellUsd)}</TableCell>
                        {editable && (
                          <TableCell className="py-1">
                            <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={() => deleteLine.mutate(l.id)}>
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </TableCell>
                        )}
                      </TableRow>
                    );
                  })}
                  {lines.length === 0 && (
                    <TableRow><TableCell colSpan={14} className="text-center text-xs py-4 text-muted-foreground">No line items</TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
            {editable && (
              <div>
                <Button size="sm" variant="outline" className="h-7 text-xs gap-1" onClick={addLine}><Plus className="h-3 w-3" /> Add Line</Button>
              </div>
            )}
          </TabsContent>

          {/* Exports Tab */}
          <TabsContent value="exports" className="space-y-3 pt-3">
            <p className="text-xs text-muted-foreground">Export data as CSV, or generate the binder front page with all uploaded source documents.</p>
            <div className="flex flex-wrap gap-2">
              {editable && shipment.status === "reviewed" && <Button size="sm" className="h-8 text-xs gap-1" onClick={() => void exportBinder()} disabled={buildingBinder}><Download className="h-3 w-3" /> {buildingBinder ? "Building binder…" : "Export binder PDF"}</Button>}
              <Button size="sm" variant="outline" className="h-8 text-xs gap-1" onClick={() => {
                const { fobBbd, invoiceBbd, totalLandedBbd, multiplier } = totals;
                exportCSV([{
                  invoice_number: shipment.invoice_number, type: shipment.type, supplier_id: shipment.supplier_id,
                  commodity: shipment.commodity, po_ref: shipment.po_ref, date_ordered: shipment.date_ordered,
                  date_received: shipment.date_received, invoice_date: shipment.invoice_date,
                  currency: shipment.currency, exchange_rate: shipment.exchange_rate,
                  fob_foreign: shipment.fob_foreign, freight_provider: shipment.freight_provider ?? "dhl", fob_bbd: fobBbd.toFixed(2),
                  invoice_total_foreign: shipment.invoice_total_foreign, invoice_total_bbd: invoiceBbd.toFixed(2),
                  charges_subtotal_excluding_vat_bbd: totals.chargeSubtotalExcludingVatBbd.toFixed(2), total_vat_bbd: totals.vatTotal.toFixed(2), total_charges_including_vat_bbd: totals.totalChargesIncludingVatBbd.toFixed(2), charity_allocation_bbd: totals.charityAllocationBbd.toFixed(2), total_shipment_cost_bbd: totals.totalShipmentCostBbd.toFixed(2), total_landed_bbd: totalLandedBbd.toFixed(2),
                  multiplier: multiplier.toFixed(4), status: shipment.status, version: shipment.version,
                }], `shipment-${shipment.invoice_number}.csv`);
              }}><Download className="h-3 w-3" /> Shipment</Button>
              <Button size="sm" variant="outline" className="h-8 text-xs gap-1" onClick={() => {
                exportCSV(charges.map((c) => ({
                  charge_type: c.charge_type, amount_bbd: c.amount_bbd, vat_bbd: c.vat_bbd,
                  duty_bbd: c.duty_bbd, vat_reclaimable: c.vat_reclaimable, notes: c.notes,
                  row_total_bbd: ((c.amount_bbd || 0) + (c.vat_bbd || 0) + (c.duty_bbd || 0)).toFixed(2),
                })), `charges-${shipment.invoice_number}.csv`);
              }}><Download className="h-3 w-3" /> Charges</Button>
              <Button size="sm" variant="outline" className="h-8 text-xs gap-1" onClick={() => {
                exportCSV(lines.map((l) => {
                  const c = computeLineCosts(l, xr, totals.multiplier);
                  return {
                    product_type: l.product_type, description: l.description, quantity: l.quantity,
                    unit_fob_foreign: l.unit_fob_foreign, line_fob_foreign: l.line_fob_foreign,
                    line_fob_bbd: c.lineFobBbd.toFixed(2), landed_unit_bbd: c.landedUnitBbd.toFixed(2),
                    landed_unit_usd: c.landedUnitUsd.toFixed(2), innovations_order_id: l.innovations_order_id ?? "", markup_percent: c.markupPercent.toFixed(2),
                    sell_bbd: c.sellBbd.toFixed(2), sell_usd: c.sellUsd.toFixed(2),
                  };
                }), `lines-${shipment.invoice_number}.csv`);
              }}><Download className="h-3 w-3" /> Lines</Button>
            </div>
          </TabsContent>
        </Tabs>
        </div>
      )}

      {isNew && (
        <div className="text-center py-8 text-xs text-muted-foreground border border-border rounded bg-muted col-span-full">
          Save the shipment first to add Charges and Line Items.
        </div>
      )}
      </div>
    </div>
  );
};

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="space-y-1">
    <label className="text-[11px] font-medium text-muted-foreground">{label}</label>
    {children}
  </div>
);

const CostStoryRow = ({ label, value, suffix, strong = false, icon }: { label: string; value: string; suffix: string; strong?: boolean; icon?: React.ReactNode }) => (
  <div className={cn("flex items-center justify-between gap-4 py-2 text-xs", strong && "font-semibold")}>
    <span className="flex items-center gap-1.5 text-muted-foreground">{icon}{label}</span>
    <span className="font-mono tabular-nums text-foreground">{suffix === "×" ? `${suffix}${value}` : `${value} ${suffix}`}</span>
  </div>
);

const CostCheck = ({ label, value, emphasize = false }: { label: string; value: string; emphasize?: boolean }) => (
  <div className={cn("flex items-center justify-between gap-3", emphasize && "font-semibold")}>
    <span className="text-muted-foreground">{label}</span>
    <span className="font-mono tabular-nums">{value}</span>
  </div>
);

const ChargeTotal = ({ label, value, emphasize = false }: { label: string; value: number; emphasize?: boolean }) => (
  <div className="flex min-w-[245px] items-baseline justify-end gap-3 text-xs">
    <span className={cn("text-muted-foreground", emphasize && "font-medium text-foreground")}>{label}</span>
    <AlignedMoney value={value} className={cn(emphasize && "text-sm font-semibold text-foreground")} />
  </div>
);

const AlignedMoney = ({ value, className }: { value: number; className?: string }) => {
  const fixed = Math.abs(value).toFixed(2);
  const [whole, cents] = fixed.split(".");
  const sign = value < 0 ? "-" : "";

  return (
    <span className={cn("inline-flex min-w-[88px] items-baseline justify-end font-mono tabular-nums", className)}>
      <span>{sign}{Number(whole).toLocaleString()}</span>
      <span className="w-[2.5ch] text-right">.{cents}</span>
    </span>
  );
};

export default ShipmentDetailPage;
