// The text of this sign-in-only guide is not kept in this file. It is stored in the
// gated_guide_content table (slug "lens-ordering-tips") and read after sign-in, so it is never
// part of the public site files. t[n] is the nth string of that record.
import Header from "@/components/Header";
import GatedGuide from "@/components/GatedGuide";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  FileText,
  Frame,
  Gem,
  Layers,
  Star,
  AlertOctagon,
  Monitor,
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
    id: "complete-rx",
    icon: <FileText className="h-5 w-5" />,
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
          t[19],
          t[20],
          t[21],
        ],
      },
    ],
  },
  {
    id: "frame-data",
    icon: <Frame className="h-5 w-5" />,
    label: t[22],
    title: t[23],
    intro:
      t[24],
    cards: [
      {
        heading: t[25],
        body: [
          t[26],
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
        ],
      },
      {
        heading: t[38],
        body: [
          t[39],
          t[40],
          t[41],
        ],
      },
    ],
  },
  {
    id: "material-selection",
    icon: <Gem className="h-5 w-5" />,
    label: t[42],
    title: t[43],
    intro:
      t[44],
    cards: [
      {
        heading: t[45],
        body: [
          t[46],
          t[47],
          t[48],
        ],
      },
      {
        heading: t[49],
        body: [
          t[50],
          t[51],
          t[52],
        ],
      },
      {
        heading: t[53],
        body: [
          t[54],
          t[55],
          t[56],
        ],
      },
      {
        heading: t[57],
        body: [
          t[58],
          t[59],
          t[60],
        ],
      },
    ],
  },
  {
    id: "coatings-addons",
    icon: <Layers className="h-5 w-5" />,
    label: t[61],
    title: t[62],
    intro:
      t[63],
    cards: [
      {
        heading: t[64],
        body: [
          t[65],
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
      {
        heading: t[77],
        body: [
          t[78],
          t[79],
          t[80],
        ],
      },
    ],
  },
  {
    id: "special-orders",
    icon: <Star className="h-5 w-5" />,
    label: t[81],
    title: t[82],
    intro:
      t[83],
    cards: [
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
      {
        heading: t[96],
        body: [
          t[97],
          t[98],
          t[99],
        ],
      },
    ],
  },
  {
    id: "common-mistakes",
    icon: <AlertOctagon className="h-5 w-5" />,
    label: t[100],
    title: t[101],
    intro:
      t[102],
    cards: [
      {
        heading: t[103],
        body: [
          t[104],
          t[105],
          t[106],
          t[107],
          t[108],
        ],
      },
      {
        heading: t[109],
        body: [
          t[110],
          t[111],
          t[112],
          t[113],
          t[114],
        ],
      },
      {
        heading: t[115],
        body: [
          t[116],
          t[117],
          t[118],
        ],
      },
      {
        heading: t[119],
        body: [
          t[120],
          t[121],
          t[122],
          t[123],
        ],
      },
    ],
  },
  {
    id: "digital-ordering",
    icon: <Monitor className="h-5 w-5" />,
    label: t[124],
    title: t[125],
    intro:
      t[126],
    cards: [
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
          t[136],
        ],
      },
      {
        heading: t[137],
        body: [
          t[138],
          t[139],
          t[140],
        ],
      },
      {
        heading: t[141],
        body: [
          t[142],
          t[143],
          t[144],
        ],
      },
    ],
  },
  {
    id: "turnaround",
    icon: <Clock className="h-5 w-5" />,
    label: t[145],
    title: t[146],
    intro:
      t[147],
    cards: [
      {
        heading: t[148],
        body: [
          t[149],
          t[150],
          t[151],
        ],
      },
      {
        heading: t[152],
        body: [
          t[153],
          t[154],
          t[155],
          t[156],
        ],
      },
      {
        heading: t[157],
        body: [
          t[158],
          t[159],
          t[160],
          t[161],
        ],
      },
      {
        heading: t[162],
        body: [
          t[163],
          t[164],
          t[165],
          t[166],
        ],
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Page component                                                     */
/* ------------------------------------------------------------------ */

export const LensOrderingTipsContent = ({ t }: { t: string[] }) => {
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
              {t[167]}
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight text-foreground">
              {t[168]}
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
              {t[169]}
            </p>
          </div>

          {/* Jump nav */}
          <nav className="mt-8 rounded-xl border border-border bg-card p-5" aria-label="Page sections">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t[170]}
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
                      {t[171]}{sIdx + 1}{t[172]}{SECTIONS.length}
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
              {t[173]}
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

const LensOrderingTipsPage = () => (
  <GatedGuide slug="lens-ordering-tips">{(t) => <LensOrderingTipsContent t={t} />}</GatedGuide>
);

export default LensOrderingTipsPage;
