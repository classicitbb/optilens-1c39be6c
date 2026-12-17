// The text of this sign-in-only guide is not kept in this file. It is stored in the
// gated_guide_content table (slug "lab-process-overview") and read after sign-in, so it is never
// part of the public site files. t[n] is the nth string of that record.
import Header from "@/components/Header";
import GatedGuide from "@/components/GatedGuide";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ClipboardList,
  Search,
  Layers,
  Paintbrush,
  Scissors,
  ShieldCheck,
  Truck,
  Clock,
  ChevronRight,
  BookOpen,
  ArrowUp,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Section data                                                       */
/* ------------------------------------------------------------------ */

type Section = {
  id: string;
  icon: React.ReactNode;
  label: string;
  title: string;
  intro: string;
  cards: { heading: string; body: string[] }[];
};

const buildSections = (t: string[]): Section[] => [
  {
    id: "order-entry",
    icon: <ClipboardList className="h-5 w-5" />,
    label: t[0],
    title: t[1],
    intro:
      t[2],
    cards: [
      {
        heading: t[3],
        body: [
          t[4],
          t[5],
          t[6],
        ],
      },
      {
        heading: t[7],
        body: [
          t[8],
          t[9],
          t[10],
        ],
      },
      {
        heading: t[11],
        body: [
          t[12],
          t[13],
          t[14],
        ],
      },
      {
        heading: t[15],
        body: [
          t[16],
          t[17],
          t[18],
        ],
      },
    ],
  },
  {
    id: "rx-verification",
    icon: <Search className="h-5 w-5" />,
    label: t[19],
    title: t[20],
    intro:
      t[21],
    cards: [
      {
        heading: t[22],
        body: [
          t[23],
          t[24],
          t[25],
        ],
      },
      {
        heading: t[26],
        body: [
          t[27],
          t[28],
          t[29],
        ],
      },
      {
        heading: t[30],
        body: [
          t[31],
          t[32],
          t[33],
        ],
      },
      {
        heading: t[34],
        body: [
          t[35],
          t[36],
          t[37],
          t[38],
        ],
      },
    ],
  },
  {
    id: "surfacing",
    icon: <Layers className="h-5 w-5" />,
    label: t[39],
    title: t[40],
    intro:
      t[41],
    cards: [
      {
        heading: t[42],
        body: [
          t[43],
          t[44],
          t[45],
        ],
      },
      {
        heading: t[46],
        body: [
          t[47],
          t[48],
          t[49],
        ],
      },
      {
        heading: t[50],
        body: [
          t[51],
          t[52],
          t[53],
        ],
      },
      {
        heading: t[54],
        body: [
          t[55],
          t[56],
          t[57],
        ],
      },
    ],
  },
  {
    id: "coatings",
    icon: <Paintbrush className="h-5 w-5" />,
    label: t[58],
    title: t[59],
    intro:
      t[60],
    cards: [
      {
        heading: t[61],
        body: [
          t[62],
          t[63],
          t[64],
        ],
      },
      {
        heading: t[65],
        body: [
          t[66],
          t[67],
          t[68],
        ],
      },
      {
        heading: t[69],
        body: [
          t[70],
          t[71],
          t[72],
        ],
      },
      {
        heading: t[73],
        body: [
          t[74],
          t[75],
          t[76],
        ],
      },
    ],
  },
  {
    id: "edging",
    icon: <Scissors className="h-5 w-5" />,
    label: t[77],
    title: t[78],
    intro:
      t[79],
    cards: [
      {
        heading: t[80],
        body: [
          t[81],
          t[82],
          t[83],
        ],
      },
      {
        heading: t[84],
        body: [
          t[85],
          t[86],
          t[87],
        ],
      },
      {
        heading: t[88],
        body: [
          t[89],
          t[90],
          t[91],
        ],
      },
      {
        heading: t[92],
        body: [
          t[93],
          t[94],
          t[95],
        ],
      },
    ],
  },
  {
    id: "qc",
    icon: <ShieldCheck className="h-5 w-5" />,
    label: t[96],
    title: t[97],
    intro:
      t[98],
    cards: [
      {
        heading: t[99],
        body: [
          t[100],
          t[101],
          t[102],
        ],
      },
      {
        heading: t[103],
        body: [
          t[104],
          t[105],
          t[106],
        ],
      },
      {
        heading: t[107],
        body: [
          t[108],
          t[109],
          t[110],
          t[111],
        ],
      },
      {
        heading: t[112],
        body: [
          t[113],
          t[114],
          t[115],
        ],
      },
    ],
  },
  {
    id: "dispatch",
    icon: <Truck className="h-5 w-5" />,
    label: t[116],
    title: t[117],
    intro:
      t[118],
    cards: [
      {
        heading: t[119],
        body: [
          t[120],
          t[121],
          t[122],
        ],
      },
      {
        heading: t[123],
        body: [
          t[124],
          t[125],
          t[126],
        ],
      },
      {
        heading: t[127],
        body: [
          t[128],
          t[129],
          t[130],
        ],
      },
      {
        heading: t[131],
        body: [
          t[132],
          t[133],
          t[134],
          t[135],
        ],
      },
    ],
  },
  {
    id: "turnaround",
    icon: <Clock className="h-5 w-5" />,
    label: t[136],
    title: t[137],
    intro:
      t[138],
    cards: [
      {
        heading: t[139],
        body: [
          t[140],
          t[141],
          t[142],
          t[143],
        ],
      },
      {
        heading: t[144],
        body: [
          t[145],
          t[146],
          t[147],
          t[148],
        ],
      },
      {
        heading: t[149],
        body: [
          t[150],
          t[151],
          t[152],
          t[153],
        ],
      },
      {
        heading: t[154],
        body: [
          t[155],
          t[156],
          t[157],
          t[158],
        ],
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Page component                                                     */
/* ------------------------------------------------------------------ */

export const LabProcessOverviewContent = ({ t }: { t: string[] }) => {
  const SECTIONS = buildSections(t);
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main id="main-content" className="pb-20 pt-24">
        <div className="container mx-auto max-w-6xl px-4 lg:px-8">
          {/* Hero */}
          <div className="rounded-2xl border border-border bg-card p-8 md:p-10">
            <Badge variant="secondary" className="mb-3">
              <BookOpen className="mr-1.5 h-3 w-3" />
              {t[159]}
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight text-foreground">
              {t[160]}
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
              {t[161]}
            </p>
          </div>

          {/* Jump nav */}
          <nav className="mt-8 rounded-xl border border-border bg-card p-5" aria-label="Page sections">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t[162]}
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
          </nav>

          {/* Sections */}
          <div className="mt-10 space-y-16">
            {SECTIONS.map((section, sIdx) => (
              <section key={section.id} id={section.id} className="scroll-mt-28">
                {/* Section header */}
                <div className="flex items-start gap-3">
                  <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {section.icon}
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {t[163]}{sIdx + 1}{t[164]}{SECTIONS.length}
                    </p>
                    <h2 className="text-2xl font-bold text-foreground">
                      {section.title}
                    </h2>
                    <p className="mt-2 max-w-2xl text-muted-foreground">
                      {section.intro}
                    </p>
                  </div>
                </div>

                {/* Cards */}
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {section.cards.map((card) => (
                    <Card key={card.heading} className="border-border/60">
                      <CardContent className="p-5">
                        <h3 className="flex items-center gap-2 text-base font-semibold text-foreground">
                          <ChevronRight className="h-4 w-4 text-primary" />
                          {card.heading}
                        </h3>
                        <ul className="mt-3 space-y-2">
                          {card.body.map((point, i) => (
                            <li
                              key={i}
                              className="flex gap-2 text-sm text-muted-foreground"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Back to top */}
          <div className="mt-16 flex justify-center">
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <ArrowUp className="mr-1.5 h-4 w-4" />
              {t[165]}
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

const LabProcessOverviewPage = () => (
  <GatedGuide slug="lab-process-overview">{(t) => <LabProcessOverviewContent t={t} />}</GatedGuide>
);

export default LabProcessOverviewPage;
