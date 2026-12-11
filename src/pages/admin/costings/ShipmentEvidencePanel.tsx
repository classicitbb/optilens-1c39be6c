import { ChangeEvent, DragEvent, type ReactNode, useEffect, useRef, useState } from "react";

import { useQueryClient } from "@tanstack/react-query";
import { ChevronDown, ChevronUp, FileText, ImageIcon, Link2, Upload, Unlink, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import PdfViewer from "@/components/pdf/PdfViewer";

export type EvidenceTarget = { key: string; label: string; value: string; category: "invoice" | "freight" | "reference" };
type DocumentRecord = { id: string; original_file_name: string; mime_type: string; storage_path: string };
type EvidenceLink = { id: string; document_id: string; target_key: string };

const colour: Record<EvidenceTarget["category"], string> = { invoice: "border-sky-400 bg-sky-400/15", freight: "border-amber-400 bg-amber-400/15", reference: "border-violet-400 bg-violet-400/15" };

export const acceptedShipmentDocuments = (files: FileList | File[]) =>
  Array.from(files).filter((file) => ["application/pdf", "image/png", "image/jpeg"].includes(file.type) && file.size <= 25 * 1024 * 1024);

export const uploadShipmentDocuments = async (shipmentId: string, userId: string, files: File[]) => {
  for (const file of files) { const name = `${shipmentId}/${userId}/${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`; const { error: storageError } = await supabase.storage.from("shipment-costing-documents").upload(name, file, { contentType: file.type, upsert: false }); if (storageError) throw storageError; const { error } = await (supabase.from("shipment_documents") as any).insert({ shipment_id: shipmentId, source_kind: "upload", original_file_name: file.name, mime_type: file.type, byte_size: file.size, storage_path: name, uploaded_by_user_id: userId }); if (error) throw error; }
};

/** Each mapping is explicitly approved by an operator; this component has no OCR write path. */
const ShipmentEvidencePanel = ({
  shipmentId,
  targets,
  readOnly = false,
  coverSheet,
  expanded: controlledExpanded,
  onExpandedChange,
}: {
  shipmentId: string | null;
  targets: EvidenceTarget[];
  readOnly?: boolean;
  coverSheet?: ReactNode;
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
}) => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const inputRef = useRef<HTMLInputElement>(null);
  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const [links, setLinks] = useState<EvidenceLink[]>([]);
  const [selected, setSelected] = useState<DocumentRecord | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewError, setPreviewError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{ shipmentId: string; document: DocumentRecord } | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const deleteInFlight = useRef(false);
  const [uncontrolledExpanded, setUncontrolledExpanded] = useState(true);
  const expanded = controlledExpanded ?? uncontrolledExpanded;
  const toggleExpanded = () => {
    const nextExpanded = !expanded;
    if (onExpandedChange) onExpandedChange(nextExpanded);
    else setUncontrolledExpanded(nextExpanded);
  };
  const refresh = async () => {
    if (!shipmentId) return;
    const [{ data: docs }, { data: evidence }] = await Promise.all([(supabase.from("shipment_documents") as any).select("*").eq("shipment_id", shipmentId).order("created_at"), (supabase.from("shipment_evidence_links") as any).select("*").eq("shipment_id", shipmentId)]);
    const next = (docs ?? []) as DocumentRecord[];
    setDocuments(next); setLinks((evidence ?? []) as EvidenceLink[]);
    // The costing sheet is the useful default binder front page. Documents only
    // replace it when an operator explicitly selects one from the source list.
    setSelected((current) => current && next.some((d) => d.id === current.id) ? current : null);
  };
  useEffect(() => { void refresh(); }, [shipmentId]);
  useEffect(() => {
    if (!selected) { setPreviewUrl(null); setPreviewError(null); return; }
    let active = true;
    setPreviewUrl(null);
    setPreviewError(null);
    void supabase.storage.from("shipment-costing-documents").createSignedUrl(selected.storage_path, 600).then(({ data, error }) => {
      if (!active) return;
      if (error || !data?.signedUrl) {
        setPreviewError(error?.message ?? "A secure preview link could not be created.");
        return;
      }
      setPreviewUrl(data.signedUrl);
    });
    return () => { active = false; };
  }, [selected]);
  const addFiles = async (files: FileList | File[]) => {
    if (!shipmentId || !user || readOnly) return;
    const accepted = acceptedShipmentDocuments(files);
    if (!accepted.length) return;
    setUploading(true);
    try { await uploadShipmentDocuments(shipmentId, user.id, accepted); await refresh(); } finally { void queryClient.invalidateQueries({ queryKey: ["shipments"] }); setUploading(false); }
  };
  const onDrop = (event: DragEvent<HTMLDivElement>) => { event.preventDefault(); void addFiles(event.dataTransfer.files); };
  const onSelect = (event: ChangeEvent<HTMLInputElement>) => { if (event.target.files) void addFiles(event.target.files); event.target.value = ""; };
  const approveLink = async (target: EvidenceTarget) => { if (!shipmentId || !selected || !user || readOnly) return; await (supabase.from("shipment_evidence_links") as any).insert({ shipment_id: shipmentId, document_id: selected.id, target_kind: "header", target_key: target.key, page_number: 1, bounds: { x: .05, y: .05, width: .9, height: .1 }, source_text: target.value, approved_by_user_id: user.id }); await refresh(); };
  const unlink = async (link: EvidenceLink) => {
    if (readOnly) return;
    const { error } = await (supabase.from("shipment_evidence_links") as any).delete().eq("id", link.id);
    if (!error) await refresh();
  };
  const confirmDelete = async () => {
    const request = deleteTarget;
    if (!request || !user || !shipmentId || request.shipmentId !== shipmentId || readOnly || deleteInFlight.current) return;
    deleteInFlight.current = true;
    setDeleting(true);
    setDeleteError(null);
    try {
      // The foreign key removes just this document's evidence links in the same transaction.
      // Do not remove the stored object: this action removes it from the shipment binder.
      const { data, error } = await (supabase.from("shipment_documents") as any)
        .delete()
        .eq("shipment_id", request.shipmentId)
        .eq("id", request.document.id)
        .select("id")
        .maybeSingle();
      if (error || data?.id !== request.document.id) {
        setDeleteError("The document could not be removed. Check your permissions or reload the shipment before trying again.");
        return;
      }
      void queryClient.invalidateQueries({ queryKey: ["shipments"] });
      setDocuments((current) => current.filter((doc) => doc.id !== request.document.id));
      setLinks((current) => current.filter((link) => link.document_id !== request.document.id));
      setSelected((current) => current?.id === request.document.id ? null : current);
      setDeleteTarget(null);
    } catch {
      setDeleteError("Removal wasn’t confirmed. Reload the shipment before trying again.");
    } finally {
      deleteInFlight.current = false;
      setDeleting(false);
    }
  };
  const linked = (target: EvidenceTarget) => links.find((link) => link.target_key === target.key);
  const isImage = selected?.mime_type.startsWith("image/");
  return <section id="document-review" className={`shipment-evidence-panel flex min-w-0 flex-1 flex-col rounded-lg border border-border bg-card shadow-sm`}>
    <div className="flex items-center justify-between gap-2 border-b px-3 py-2"><div className="min-w-0"><h2 className="text-xs font-semibold">Document review</h2>{expanded ? <p className="text-[10px] text-muted-foreground">Manual evidence links only; documents never overwrite costing values.</p> : <p className="truncate text-[10px] text-muted-foreground">{selected ? `Selected: ${selected.original_file_name}` : "Costing sheet selected"}</p>}</div><div className="flex shrink-0 items-center gap-1">{shipmentId && !readOnly && <Button type="button" size="sm" variant="outline" className="h-6 gap-1 px-2 text-[10px]" disabled={uploading} onClick={() => inputRef.current?.click()}><Upload className="h-3 w-3" /> {uploading ? "Uploading…" : "Add document"}</Button>}<Badge variant="outline" className="text-[9px]">PDF reader</Badge><Button type="button" variant="ghost" size="icon" className="h-6 w-6" onClick={toggleExpanded} aria-label={expanded ? "Minimize document review" : "Expand document review"}>{expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}</Button></div></div>
    {expanded && <div className="shipment-evidence-body grid min-h-0 flex-1 overflow-auto"><div className="shipment-evidence-preview min-w-0 p-2">
      {!shipmentId ? <div className="flex h-full min-h-[260px] items-center justify-center rounded border border-dashed p-4 text-center text-xs text-muted-foreground">Create the shipment to attach evidence.</div> : !selected ? <div onDragOver={(e) => e.preventDefault()} onDrop={onDrop} className="relative min-h-[260px] rounded border border-dashed p-2">{coverSheet ?? <div className="flex h-full min-h-[260px] flex-col items-center justify-center p-4 text-center"><Upload className="mb-2 h-5 w-5 text-muted-foreground"/><p className="text-xs font-medium">Drop PDF, PNG, or JPEG</p></div>}</div> : <div className="shipment-evidence-document flex min-h-[260px] flex-col gap-1"><div className="flex items-center gap-1 text-[10px] font-medium">{isImage ? <ImageIcon className="h-3 w-3"/> : <FileText className="h-3 w-3"/>}<span className="truncate">{selected.original_file_name}</span></div><div className="shipment-evidence-viewer relative min-h-0 overflow-hidden rounded border bg-muted/20">{previewError ? <div className="flex min-h-[260px] items-center justify-center p-4 text-center text-xs text-destructive">{previewError}</div> : !previewUrl ? <div className="flex min-h-[260px] items-center justify-center p-4 text-xs text-muted-foreground">Preparing secure preview…</div> : isImage ? <img src={previewUrl} className="mx-auto block h-full max-w-full object-contain" alt={selected.original_file_name} onError={() => setPreviewError("The image preview could not be displayed.")}/> : <PdfViewer url={previewUrl} title={selected.original_file_name} downloadName={selected.original_file_name} pageMode="single" className="h-full" />}{links.some((link) => link.document_id === selected.id) && <div className="pointer-events-none absolute left-[5%] top-[5%] h-[10%] w-[90%] border-2 border-sky-400 bg-sky-400/10"/>}</div></div>}
      <input ref={inputRef} type="file" className="hidden" accept="application/pdf,image/png,image/jpeg" multiple onChange={onSelect}/></div>
      <aside className="shipment-evidence-sources min-w-0 border-t bg-muted/20 p-2"><div className="mb-2 flex items-center gap-1 text-[10px] font-semibold"><Link2 className="h-3 w-3"/> Reviewed sources</div><div className="space-y-1.5">{targets.map((target) => { const link = linked(target); return <div key={target.key} className={`rounded border p-1.5 ${colour[target.category]}`}><div className="flex items-center justify-between gap-1"><button type="button" onClick={() => link ? setSelected(documents.find((doc) => doc.id === link.document_id) ?? null) : void approveLink(target)} disabled={readOnly || (!link && !selected)} className="min-w-0 flex-1 text-left disabled:opacity-60"><div className="flex justify-between gap-1"><span className="text-[10px] font-semibold">{target.label}</span><span className="text-[9px]">{link ? "Linked" : "Link"}</span></div><div className="truncate font-mono text-[10px]">{target.value}</div></button>{link && !readOnly && <Button type="button" variant="ghost" size="icon" className="h-6 w-6 shrink-0" onClick={() => void unlink(link)} aria-label={`Unlink ${target.label}`}><Unlink className="h-3 w-3"/></Button>}</div></div>; })}</div><div className="mt-3 border-t pt-2"><button type="button" onClick={() => setSelected(null)} className={`block w-full truncate rounded px-1 py-1 text-left text-[10px] ${!selected ? "bg-background font-medium" : ""}`}>Costing sheet</button>{documents.map((doc) => (
        <div key={doc.id} className={`flex items-center gap-1 rounded ${selected?.id === doc.id ? "bg-background font-medium" : ""}`}>
          <button type="button" onClick={() => setSelected(doc)} className="min-w-0 flex-1 truncate px-1 py-1 text-left text-[10px]" title={doc.original_file_name}>
            {doc.original_file_name}
          </button>
          {shipmentId && user && !readOnly && (
            <Button type="button" variant="ghost" size="icon" className="h-7 w-7 shrink-0 text-destructive"
              aria-label={`Delete ${doc.original_file_name}`} title="Delete document from shipment" disabled={deleting || uploading}
              onClick={() => { setDeleteError(null); setDeleteTarget({ shipmentId, document: doc }); }}>
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      ))}</div></aside>
    </div>}
    <AlertDialog
      open={!!user && !readOnly && !!deleteTarget && deleteTarget.shipmentId === shipmentId}
      onOpenChange={(open) => { if (!open && !deleteInFlight.current) { setDeleteTarget(null); setDeleteError(null); } }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete document from shipment?</AlertDialogTitle>
          <AlertDialogDescription>
            “{deleteTarget?.document.original_file_name}” and its evidence links will be removed from this shipment.
            Costing values and other documents won’t change. This does not erase the stored file.
          </AlertDialogDescription>
        </AlertDialogHeader>
        {deleteError && <p role="alert" className="text-sm text-destructive">{deleteError}</p>}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
          <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90" disabled={deleting}
            onClick={(event) => { event.preventDefault(); void confirmDelete(); }}>
            {deleting ? "Deleting…" : "Delete document"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  </section>;
};
export default ShipmentEvidencePanel;
