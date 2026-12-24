import { useCallback, useEffect, useRef, useState } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import PayPage from "@/pages/PayPage";
import type { WalkInPaymentSummary } from "@/lib/payments/walkInPay";
import { createInvoicePayLink, verifyInvoicePayLink } from "./paymentLink";
import DocStudioFileManager from "./files/FileManager";
import { loadInnovationsInvoice } from "./innovationsInvoice";
import { supabaseRequestUrl } from "@/lib/supabaseDevTransport";
import { useNavigate } from "react-router";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { rememberStudioTool, studioToolForState } from "./navigation";
import { stageStudioMailDraft } from "@/features/admin/email/brandedMailDraft";
import { toast } from "@/hooks/use-toast";

/**
 * DocStudioEmbed — mounts the Doc Studio dc-runtime natively in the admin page
 * (no iframe). It loads the same assets public/ds/studio.html loads, injects
 * the studio's <x-dc> template into this page's DOM, and boots the runtime
 * against it via window.__dcBoot().
 *
 * The runtime (public/ds/support.js) is generated and untouched; it resolves
 * the root component name from location.pathname — /admin/docs/studio ends in
 * "studio", matching the precompiled logic registered as
 * window.__dcLogicClasses.studio by public/ds/studio-logic.js.
 *
 * Handoffs (staffInvite / billingDocument query params, sessionStorage
 * password handoff) keep working unchanged: same origin, same tab, same
 * location.search.
 */

// Links placed in outgoing documents must use the public site, not the admin host.
const DS_BASE = "/ds";
const DESIGN_SYSTEM_CSS = `${DS_BASE}/_ds/classic-visions-design-system-e309148b-2428-4341-97fd-7a73961abd15/styles.css`;
const MATERIAL_SYMBOLS_CSS = "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200";
const DOC_STUDIO_SUPABASE_REF = (() => {
  try {
    return new URL(import.meta.env.VITE_SUPABASE_URL).hostname.split(".")[0] ?? "";
  } catch {
    return "";
  }
})();

const SCRIPT_SOURCES = [
  `${DS_BASE}/cloud-bridge.js`,
  `${DS_BASE}/react.production.min.js`,
  `${DS_BASE}/react-dom.production.min.js`,
  `${DS_BASE}/vendor/tinymce/tinymce.min.js`,
  `${DS_BASE}/support.js`,
  `${DS_BASE}/letter-word-export.js`,
  `${DS_BASE}/in-app-dialog.js`,
  `${DS_BASE}/studio-logic.js`,
];

const STYLESHEET_HREFS = [DESIGN_SYSTEM_CSS, MATERIAL_SYMBOLS_CSS, `${DS_BASE}/preview-toolbar.css`];

/**
 * Scoped replacement for studio.html's <style> block. The original targets
 * body.embedded; here everything is scoped to .ds-native-host so the admin
 * shell is untouched.
 */
const NATIVE_CSS = `
.ds-native-host{display:flex;flex-direction:column;min-height:0;flex:1;background:#e9e5da;color-scheme:light;font-family:'Plus Jakarta Sans',sans-serif}
.ds-native-host #dc-root,.ds-native-host #dc-root>.sc-host{height:100%!important}
.ds-native-host #dc-root>.sc-host>div{height:100%!important}
.ds-native-host .ds-topbar{display:none!important}
.ds-native-host #embedded-tabbar{display:flex!important;align-items:flex-end!important;height:44px!important;padding-top:6px!important;gap:2px!important;box-shadow:inset 0 -1px 0 #243951}
.ds-native-host #embedded-tabbar>div{align-self:center}
.ds-native-host #embedded-tabbar [role="tab"][aria-selected="false"]:hover{background:rgba(255,255,255,.13)!important;color:#fff!important}
.ds-native-host [contenteditable]:empty:before{content:attr(data-ph);color:#a7aeb6}
.ds-native-host [contenteditable]:focus{border-color:#1A8A9C !important}
.ds-native-host .cv-in:focus{border-color:#1A8A9C !important;box-shadow:0 0 0 3px rgba(26,138,156,.12)}
.ds-native-host .cv-scroll::-webkit-scrollbar{width:10px;height:10px}
.ds-native-host .cv-scroll::-webkit-scrollbar-thumb{background:#cdc8ba;border-radius:8px;border:3px solid transparent;background-clip:content-box}
/* Document layout tables carry their own inline styles, not admin data-grid rules. */
.ds-native-host table[role="presentation"]{background:transparent;color:inherit}
.ds-native-host table[role="presentation"] td,.ds-native-host table[role="presentation"] th{padding:0;border:0;font:inherit;color:inherit;background:transparent;letter-spacing:normal;text-transform:none}
.ds-native-host table[role="presentation"] tr:hover td{background:transparent}
/* Studio chrome is always light: the admin dark theme never reaches inputs or the sidebar. */
.ds-native-host :is(input,textarea,select){background-color:#fff!important;color:#0B1E35!important;border-color:#d9d7cf!important}
.ds-native-host :is(input,textarea)::placeholder{color:#8a93a0!important}
.ds-native-host :is(input,textarea,select):disabled{background-color:#f1efe8!important;color:#8a93a0!important}
/* Sidebar: dense, utilitarian control panel on the workspace tokens (mono labels, 4px blocks). */
.ds-native-host .ds-sidebar{background:#fafaf8!important;border-right:1px solid #d9d7cf!important;color:#0B1E35}
.ds-native-host .ds-sidebar>div{padding:14px 14px 32px!important;gap:12px!important}
.ds-native-host .ds-sidebar :is(div,span,label)[style*="text-transform: uppercase"]{font:500 10.5px/1.2 'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace!important;letter-spacing:.08em!important;color:#5b6b7c!important;margin-bottom:5px!important}
.ds-native-host .ds-sidebar :is(input,select,textarea){padding:6px 8px!important;border-radius:4px!important;font-size:12.5px!important}
.ds-native-host .ds-sidebar button{border-radius:4px!important}
/* The rendered document is paper: it never follows the admin light/dark theme. */
.ds-native-host .ds-doc-preview{color:#1a202c;color-scheme:light}
.ds-native-host .ds-doc-preview table{background:transparent;color:inherit}
.ds-native-host .ds-doc-preview :is(th,td){background:transparent;color:inherit;font-family:inherit;font-size:inherit;letter-spacing:normal;text-transform:none;padding:0;border:0}
.ds-native-host .ds-doc-preview tr:hover td{background:transparent}
/* Document tables are square; the admin shell's global radius must not round their cells. */
.ds-native-host .ds-doc-preview :is(table,thead,tbody,tfoot,tr,th,td):not([style*="border-radius: 8px"]){border-radius:0!important}
.ds-native-host button:focus-visible{outline:2px solid #1A8A9C;outline-offset:3px}
.ds-native-host .ds-letter-polish button[aria-pressed="true"]{background:#1A8A9C!important;border-color:#1A8A9C!important;color:#fff!important}
.ds-native-host .ds-letter-polish button:hover{outline:1px solid #1A8A9C;outline-offset:2px}
.doc-studio-page,.doc-studio-page>div,.ds-native-host,.ds-native-host #dc-root,.ds-native-host #dc-root>.sc-host,
.ds-native-host .ds-workspace,.ds-native-host .ds-workspace-body,.ds-native-host .ds-sidebar,.ds-native-host .ds-sidebar>div,
.ds-native-host #embedded-tabbar,.ds-native-host .ds-preview-panel,.ds-native-host .ds-preview-toolbar,.ds-native-host .ds-preview-scroll{border-radius:0}
`;

declare global {
  interface Window {
    __dcBoot?: () => unknown;
    __docStudioSupabaseRef?: string;
    __docStudioLoadInvoice?: typeof loadInnovationsInvoice;
    __docStudioFunctionsBase?: string;
    __docStudioCreatePayLink?: typeof createInvoicePayLink;
    __docStudioVerifyPayLink?: typeof verifyInvoicePayLink;
    __docStudioPreviewPayment?: (payment: WalkInPaymentSummary) => void;
  }
}

let assetsPromise: Promise<void> | null = null;
let templatePromise: Promise<string> | null = null;

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[data-ds-native="${src}"]`)) {
      resolve();
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.dataset.dsNative = src;
    s.async = false;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(s);
  });
}

function loadStylesheet(href: string) {
  // Non-fatal: a failed stylesheet (e.g. an icon font blocked by CSP or the
  // network) only degrades visuals. Scripts stay strict — a missing script
  // genuinely breaks the studio.
  return new Promise<void>((resolve) => {
    const existing = document.querySelector<HTMLLinkElement>(`link[data-ds-native="${href}"]`);
    if (existing?.sheet) {
      resolve();
      return;
    }
    const link = existing ?? document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.dataset.dsNative = href;
    link.onload = () => resolve();
    link.onerror = () => {
      console.warn(`Doc Studio: stylesheet failed to load (continuing without it): ${href}`);
      resolve();
    };
    if (!existing) document.head.appendChild(link);
  });
}

function loadAssets(): Promise<void> {
  if (!assetsPromise) {
    assetsPromise = (async () => {
      // The browser can hold sessions for multiple Supabase projects. Give the
      // static cloud bridge this app's public project reference so it never
      // routes saved-file calls through a stale project's Edge Function.
      if (DOC_STUDIO_SUPABASE_REF) window.__docStudioSupabaseRef = DOC_STUDIO_SUPABASE_REF;
      await Promise.all(STYLESHEET_HREFS.map(loadStylesheet));
      if (!document.querySelector('style[data-ds-native="native-css"]')) {
        const style = document.createElement("style");
        style.dataset.dsNative = "native-css";
        style.textContent = NATIVE_CSS;
        document.head.appendChild(style);
      }
      // Sequential: each script depends on the previous ones being executed.
      for (const src of SCRIPT_SOURCES) {
        await loadScript(src);
      }
      // support.js's init runs in a microtask after load; give it a tick so
      // window.__dcBoot is guaranteed to exist before we call it.
      await new Promise((r) => setTimeout(r, 0));
      if (typeof window.__dcBoot !== "function") {
        throw new Error("Doc Studio runtime failed to initialize");
      }
    })().catch((err) => {
      assetsPromise = null;
      throw err;
    });
  }
  return assetsPromise;
}

/**
 * Fetches studio.html once and returns the markup the runtime needs in the
 * document: the <x-dc> template plus the data-dc-script props element. Raw
 * text slicing mirrors the runtime's own parseDcText so the template reaches
 * the DOM byte-identical to the standalone page. Relative asset URLs
 * (assets/…) are rewritten to /ds/… because this page's base is not /ds/.
 */
function fetchTemplateMarkup(): Promise<string> {
  if (!templatePromise) {
    templatePromise = (async () => {
      const res = await fetch(`${DS_BASE}/studio.html`);
      if (!res.ok) throw new Error(`Failed to fetch Doc Studio template (${res.status})`);
      const text = await res.text();

      const open = /<x-dc(?:\s[^>]*)?>/.exec(text);
      const close = text.lastIndexOf("</x-dc>");
      if (!open || close === -1 || close < open.index) {
        throw new Error("Doc Studio template has no <x-dc> block");
      }
      let template = text.slice(open.index, close + "</x-dc>".length);
      template = template.replace(
        /(src|href)="(?!\/|https?:|data:|#|\{)([^"]*)"/g,
        (_m, attr: string, url: string) => `${attr}="${DS_BASE}/${url}"`,
      );

      const scriptMatch = text.match(/<script[^>]*data-dc-script[^>]*>[\s\S]*?<\/script>/);
      if (!scriptMatch) {
        throw new Error("Doc Studio template is missing its data-dc-script element");
      }
      return template + scriptMatch[0];
    })().catch((err) => {
      templatePromise = null;
      throw err;
    });
  }
  return templatePromise;
}

const DocStudioEmbed = () => {
  const navigate = useNavigate();
  useEffect(() => {
    const openDraft = (event: Event) => {
      if (!stageStudioMailDraft((event as CustomEvent).detail)) {
        toast({ title: "Draft couldn’t open", description: "The source document is unchanged. You can still use Doc Studio’s Download menu." });
        return;
      }
      navigate("/admin/email");
    };
    window.addEventListener("ds:mail-draft", openDraft);
    return () => window.removeEventListener("ds:mail-draft", openDraft);
  }, [navigate]);
  const { user } = useAuth();
  const hostRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [paymentPreview, setPaymentPreview] = useState<WalkInPaymentSummary | null>(null);

  const retry = useCallback(() => {
    assetsPromise = null;
    templatePromise = null;
    setError(null);
    setReady(false);
    setAttempt((value) => value + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const onStudioNavigation = (event: Event) => {
      const detail = (event as CustomEvent<{ tab: string; billType?: string }>).detail;
      const tool = detail && studioToolForState(detail.tab, detail.billType);
      if (!tool) return;
      rememberStudioTool(user?.id, tool.key);
      const params = new URLSearchParams(window.location.search);
      params.set('tab', tool.tab);
      if ('billType' in tool) params.set('billType', tool.billType!); else params.delete('billType');
      const search = `?${params}`;
      if (search !== window.location.search) navigate({ pathname: '/admin/docs/studio', search }, { replace: true });
    };
    window.addEventListener('ds:navigation', onStudioNavigation);
    const invoiceController = new AbortController();
    const invoiceLoader: typeof loadInnovationsInvoice = (number, account) => loadInnovationsInvoice(number, account, invoiceController.signal);
    window.__docStudioLoadInvoice = invoiceLoader;
    window.__docStudioCreatePayLink = createInvoicePayLink;
    window.__docStudioVerifyPayLink = verifyInvoicePayLink;
    const openPaymentPreview = (payment: WalkInPaymentSummary) => {
      if (!Number.isFinite(payment.amount) || payment.amount <= 0 || payment.currency !== "052" || !payment.customerName.trim()) {
        toast({ title: "Invoice preview unavailable", description: "Reopen the invoice and check its customer and amount." });
        return;
      }
      setPaymentPreview({ ...payment });
    };
    window.__docStudioPreviewPayment = openPaymentPreview;
    window.__docStudioFunctionsBase = supabaseRequestUrl(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1`, import.meta.env.VITE_SUPABASE_URL, import.meta.env.DEV, window.location.origin);
    (async () => {
      const [markup] = await Promise.all([fetchTemplateMarkup(), loadAssets()]);
      if (cancelled || !hostRef.current) return;
      hostRef.current.replaceChildren();
      hostRef.current.innerHTML = markup;
      if (typeof window.__dcBoot !== "function") {
        throw new Error("The document editor did not start correctly.");
      }
      window.__dcBoot();
      if (!hostRef.current.querySelector("#dc-root")) {
        throw new Error("The document editor did not finish mounting.");
      }
      if (!cancelled) setReady(true);
    })().catch((err) => {
      if (!cancelled) setError(err instanceof Error ? err.message : String(err));
    });
    return () => {
      cancelled = true;
      window.removeEventListener('ds:navigation', onStudioNavigation);
      invoiceController.abort();
      if (window.__docStudioLoadInvoice === invoiceLoader) delete window.__docStudioLoadInvoice;
      if (window.__docStudioCreatePayLink === createInvoicePayLink) delete window.__docStudioCreatePayLink;
      if (window.__docStudioVerifyPayLink === verifyInvoicePayLink) delete window.__docStudioVerifyPayLink;
      if (window.__docStudioPreviewPayment === openPaymentPreview) delete window.__docStudioPreviewPayment;
    };
  }, [attempt, navigate, user?.id]);

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      {!ready && !error && (
        <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
          Loading Doc Studio…
        </div>
      )}
      {error && (
        <div className="flex flex-1 items-center justify-center p-6">
          <div role="alert" className="w-full max-w-lg border border-destructive/40 bg-background p-6 text-center shadow-sm">
            <AlertTriangle className="mx-auto h-7 w-7 text-destructive" aria-hidden="true" />
            <h2 className="mt-3 text-base font-semibold text-foreground">Doc Studio could not load</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Your saved documents are safe. Check your connection, then try loading the editor again.
            </p>
            <p className="mt-3 break-words font-mono text-xs text-destructive">{error}</p>
            <Button type="button" className="mt-5 rounded-none" onClick={retry}>
              <RefreshCw aria-hidden="true" />
              Retry Doc Studio
            </Button>
          </div>
        </div>
      )}
      <div
        ref={hostRef}
        className="ds-native-host"
        style={ready ? undefined : { display: "none" }}
      />
      {ready && <DocStudioFileManager host={hostRef.current} />}
      <Dialog open={paymentPreview !== null} onOpenChange={(open) => { if (!open) setPaymentPreview(null); }}>
        <DialogContent className="max-h-[92vh] max-w-lg overflow-y-auto" aria-label="Customer payment page preview">
          <DialogTitle>Customer payment page preview</DialogTitle>
          <DialogDescription>Exact invoice details in the customer confirmation layout. Preview only: no link is created, and payment is disabled. The live link is checked before your email is sent.</DialogDescription>
          {paymentPreview && <PayPage previewPayment={paymentPreview} />}
          <Button variant="outline" onClick={() => setPaymentPreview(null)}>Return to invoice email</Button>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DocStudioEmbed;
