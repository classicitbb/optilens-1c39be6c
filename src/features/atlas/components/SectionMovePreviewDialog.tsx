import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from "@/components/ui/dialog";
import type { AtlasSectionMovePreview } from "../source/types";

interface Props {
  title: string;
  open: boolean;
  loading: boolean;
  preview?: AtlasSectionMovePreview;
  onClose: () => void;
}

export default function SectionMovePreviewDialog({ title, open, loading, preview, onClose }: Props) {
  return (
    <Dialog open={open} onOpenChange={(next) => { if (!next) onClose(); }}>
      <DialogContent className="max-w-md">
        <DialogTitle>Preview private move: {title}</DialogTitle>
        <DialogDescription>Review the impact of moving this section to your private space. This preview changes nothing.</DialogDescription>
        {loading ? (
          <p role="status">Checking the section and its descendants…</p>
        ) : preview ? (
          <>
            <dl className="grid grid-cols-[1fr_auto] gap-2 text-sm">
              <dt>Sections, including this one</dt><dd>{preview.sections}</dd>
              <dt>Pages you can read</dt><dd>{preview.pages}</dd>
              <dt>Published public pages</dt><dd>{preview.publishedPublicPages}</dd>
              <dt>Active share links</dt><dd>{preview.activeShareLinks}</dd>
            </dl>
            <p className="text-sm text-muted-foreground">
              A private move would remove access for the current audience unless individually authorized.
              Existing share links would need to be reviewed. It cannot take back downloaded copies.
            </p>
          </>
        ) : (
          <p role="status">The impact could not be verified. Nothing was moved.</p>
        )}
        <DialogFooter><Button variant="outline" onClick={onClose}>Close</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
