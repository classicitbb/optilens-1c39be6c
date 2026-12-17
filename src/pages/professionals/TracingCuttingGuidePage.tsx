// The text of this sign-in-only guide is not kept in this file. It is stored in the
// gated_guide_content table (slug "tracing-cutting-guide") and read after sign-in, so it is never
// part of the public site files. t[n] is the nth string of that record.
import Header from "@/components/Header";
import GatedGuide from "@/components/GatedGuide";
import ContactAssistantButton from "@/components/assistant/ContactAssistantButton";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  ArrowUp,
  CheckCircle2,
  Truck,
  DollarSign,
  Clock,
  ScanLine,
  Scissors,
  Package,
  AlertTriangle,
  Lightbulb,
  Monitor,
  ShieldCheck,
} from "lucide-react";
import { useState, useEffect } from "react";

const buildSections = (t: string[]) => [
  { id: "the-problem", label: t[0], icon: <Truck className="h-4 w-4" /> },
  { id: "remote-tracing", label: t[1], icon: <ScanLine className="h-4 w-4" /> },
  { id: "order-paths", label: t[2], icon: <Scissors className="h-4 w-4" /> },
  { id: "roi", label: t[3], icon: <DollarSign className="h-4 w-4" /> },
  { id: "best-practices", label: t[4], icon: <CheckCircle2 className="h-4 w-4" /> },
  { id: "file-formats", label: t[5], icon: <Monitor className="h-4 w-4" /> },
  { id: "getting-started", label: t[6], icon: <Package className="h-4 w-4" /> },
];

export const TracingCuttingGuideContent = ({ t }: { t: string[] }) => {
  const SECTIONS = buildSections(t);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main id="main-content" className="pb-20 pt-24">
        {/* Hero */}
        <section className="container mx-auto max-w-6xl px-4 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">{t[7]}</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            {t[8]}
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
            {t[9]}
          </p>
        </section>

        {/* Jump nav */}
        <nav className="container mx-auto mt-8 max-w-6xl px-4 lg:px-8" aria-label="Page sections">
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t[10]}
            </p>
            <div className="flex flex-wrap gap-2">
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/50 px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  {s.icon}
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </nav>

        <div className="container mx-auto max-w-6xl space-y-20 px-4 pt-12 lg:px-8">

          {/* ── 1. The Shipping Problem ── */}
          <section id="the-problem" className="scroll-mt-32">
            <SectionHeading badge={t[11]} title={t[12]} />
            <p className="mt-4 text-muted-foreground leading-relaxed">
              {t[13]}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { icon: <DollarSign className="h-5 w-5 text-destructive" />, title: t[14], desc: t[15] },
                { icon: <Clock className="h-5 w-5 text-destructive" />, title: t[16], desc: t[17] },
                { icon: <AlertTriangle className="h-5 w-5 text-destructive" />, title: t[18], desc: t[19] },
                { icon: <Truck className="h-5 w-5 text-destructive" />, title: t[20], desc: t[21] },
                { icon: <Package className="h-5 w-5 text-destructive" />, title: t[22], desc: t[23] },
                { icon: <DollarSign className="h-5 w-5 text-destructive" />, title: t[24], desc: t[25] },
              ].map((item, i) => (
                <Card key={i} className="border-border">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2">
                      {item.icon}
                      <h4 className="font-semibold text-foreground">{item.title}</h4>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* ── 2. Remote Tracing ── */}
          <section id="remote-tracing" className="scroll-mt-32">
            <SectionHeading badge={t[26]} title={t[27]} />
            <p className="mt-4 text-muted-foreground leading-relaxed">
              {t[28]}
            </p>

            <Card className="mt-6 border-accent/30 bg-accent/5">
              <CardContent className="p-6">
                <h3 className="flex items-center gap-2 text-lg font-bold text-foreground">
                  <Lightbulb className="h-5 w-5 text-accent" />
                  {t[29]}
                </h3>
                <ol className="mt-4 space-y-3 text-sm text-muted-foreground">
                  {[
                    t[30],
                    t[31],
                    t[32],
                    t[33],
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <Card className="border-border">
                <CardContent className="p-5">
                  <h4 className="font-semibold text-foreground">{t[34]}</h4>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />{t[35]}</li>
                    <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />{t[36]}</li>
                    <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />{t[37]}</li>
                    <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />{t[38]}</li>
                  </ul>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="p-5">
                  <h4 className="font-semibold text-foreground">{t[39]}</h4>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    <li>{t[40]}</li>
                    <li>{t[41]}</li>
                    <li>{t[42]}</li>
                    <li>{t[43]}</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* ── 3. Uncut vs. Edged ── */}
          <section id="order-paths" className="scroll-mt-32">
            <SectionHeading badge={t[44]} title={t[45]} />
            <p className="mt-4 text-muted-foreground leading-relaxed">
              {t[46]}
            </p>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <Card className="border-border">
                <CardContent className="p-6">
                  <Badge variant="secondary" className="mb-3">{t[47]}</Badge>
                  <h3 className="text-xl font-bold text-foreground">{t[48]}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {t[49]}
                  </p>
                  <Separator className="my-4" />
                  <h4 className="text-sm font-semibold text-foreground">{t[50]}</h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />{t[51]}</li>
                    <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />{t[52]}</li>
                    <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />{t[53]}</li>
                  </ul>
                  <Separator className="my-4" />
                  <h4 className="text-sm font-semibold text-foreground">{t[54]}</h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                    <li>{t[55]}</li>
                    <li>{t[56]}</li>
                    <li>{t[57]}</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <Badge variant="secondary" className="mb-3">{t[58]}</Badge>
                  <h3 className="text-xl font-bold text-foreground">{t[59]}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {t[60]}
                  </p>
                  <Separator className="my-4" />
                  <h4 className="text-sm font-semibold text-foreground">{t[61]}</h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />{t[62]}</li>
                    <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />{t[63]}</li>
                    <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />{t[64]}</li>
                  </ul>
                  <Separator className="my-4" />
                  <h4 className="text-sm font-semibold text-foreground">{t[65]}</h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                    <li>{t[66]}</li>
                    <li>{t[67]}</li>
                    <li>{t[68]}</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* ── 4. Cost & ROI ── */}
          <section id="roi" className="scroll-mt-32">
            <SectionHeading badge={t[69]} title={t[70]} />
            <p className="mt-4 text-muted-foreground leading-relaxed">
              {t[71]}
            </p>

            <div className="mt-6 overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="px-4 py-3 text-left font-semibold text-foreground">{t[72]}</th>
                    <th className="px-4 py-3 text-right font-semibold text-foreground">{t[73]}</th>
                    <th className="px-4 py-3 text-right font-semibold text-foreground">{t[74]}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {[
                    { factor: t[75], trad: t[76], remote: t[77] },
                    { factor: t[78], trad: t[79], remote: t[80] },
                    { factor: t[81], trad: t[82], remote: t[83] },
                    { factor: t[84], trad: t[85], remote: t[86] },
                    { factor: t[87], trad: t[88], remote: t[89] },
                    { factor: t[90], trad: t[91], remote: t[92] },
                    { factor: t[93], trad: t[94], remote: t[95] },
                    { factor: t[96], trad: t[97], remote: t[98] },
                  ].map((row, i) => (
                    <tr key={i} className={i === 7 ? "bg-accent/5 font-semibold" : ""}>
                      <td className="px-4 py-3 text-muted-foreground">{row.factor}</td>
                      <td className="px-4 py-3 text-right text-foreground">{row.trad}</td>
                      <td className="px-4 py-3 text-right text-foreground">{row.remote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Card className="mt-6 border-accent/30 bg-accent/5">
              <CardContent className="flex items-start gap-3 p-5">
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">{t[99]}</strong>{t[100]}
                </p>
              </CardContent>
            </Card>
          </section>

          {/* ── 5. Best Practices ── */}
          <section id="best-practices" className="scroll-mt-32">
            <SectionHeading badge={t[101]} title={t[102]} />
            <div className="mt-6 space-y-3">
              {[
                { title: t[103], desc: t[104] },
                { title: t[105], desc: t[106] },
                { title: t[107], desc: t[108] },
                { title: t[109], desc: t[110] },
                { title: t[111], desc: t[112] },
                { title: t[113], desc: t[114] },
                { title: t[115], desc: t[116] },
              ].map((item, i) => (
                <Card key={i} className="border-border">
                  <CardContent className="flex items-start gap-4 p-5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                      {i + 1}
                    </span>
                    <div>
                      <h4 className="font-semibold text-foreground">{item.title}</h4>
                      <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* ── 6. File Formats ── */}
          <section id="file-formats" className="scroll-mt-32">
            <SectionHeading badge={t[117]} title={t[118]} />
            <p className="mt-4 text-muted-foreground leading-relaxed">
              {t[119]}
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <Card className="border-border">
                <CardContent className="p-5">
                  <h4 className="text-lg font-bold text-foreground">{t[120]}</h4>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    <li>{t[121]}</li>
                    <li>{t[122]}</li>
                    <li>{t[123]}</li>
                    <li>{t[124]}</li>
                  </ul>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="p-5">
                  <h4 className="text-lg font-bold text-foreground">{t[125]}</h4>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    <li>{t[126]}</li>
                    <li>{t[127]}</li>
                    <li>{t[128]}</li>
                    <li>{t[129]}</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* ── 7. Getting Started ── */}
          <section id="getting-started" className="scroll-mt-32">
            <SectionHeading badge={t[130]} title={t[131]} />
            <div className="mt-6 space-y-3">
              {[
                { step: t[132], desc: t[133] },
                { step: t[134], desc: t[135] },
                { step: t[136], desc: t[137] },
                { step: t[138], desc: t[139] },
                { step: t[140], desc: t[141] },
                { step: t[142], desc: t[143] },
              ].map((item, i) => (
                <Card key={i} className="border-border">
                  <CardContent className="flex items-start gap-4 p-5">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <h4 className="font-semibold text-foreground">{item.step}</h4>
                      <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="mt-8 border-primary/30 bg-primary/5">
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-bold text-foreground">{t[144]}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {t[145]}
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-3">
                  <ContactAssistantButton
                    topic={t[146]}
                    sourceRoute="/professionals/tracing-cutting-guide"
                    audience="dispenser"
                    summary={t[147]}
                  >
                    {t[148]}
                  </ContactAssistantButton>
                  <a
                    href="tel:+12464334928"
                    className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                  >
                    {t[149]}
                  </a>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>
      </main>

      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="floating-action-btn"
          aria-label="Back to top"
        >
          <ArrowUp className="h-4 w-4 text-foreground" />
        </button>
      )}

      <Footer />
    </div>
  );
};

function SectionHeading({ badge, title }: { badge: string; title: string }) {
  return (
    <div>
      <Badge variant="secondary" className="mb-2 text-[10px] uppercase tracking-wider">
        {badge}
      </Badge>
      <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{title}</h2>
    </div>
  );
}

const TracingCuttingGuidePage = () => (
  <GatedGuide slug="tracing-cutting-guide">{(t) => <TracingCuttingGuideContent t={t} />}</GatedGuide>
);

export default TracingCuttingGuidePage;
