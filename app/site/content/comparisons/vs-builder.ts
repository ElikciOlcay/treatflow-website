import type { SeoPageKey } from "@/app/i18n/seo";
import type { RichText } from "@/app/site/content/shared";
import { COMPETITORS, type CompetitorId } from "@/data/competitors";
import type { ComparisonContent, ComparisonFaq } from "./types";
import { TREATFLOW_PROS_CONS, areaSections, type AreaKey } from "./treatflow-facts";

/** Baut eine „Treatflow vs. …“-Seite mit dem Standardaufbau. */
export function buildVsContent(input: {
  id: CompetitorId;
  seoKey?: SeoPageKey;
  title: string;
  description: string;
  keywords: string[];
  published: string;
  modified: string;
  intro: string;
  answer: string;
  keyPoints: string[];
  areas: Partial<Record<AreaKey, RichText[]>>;
  costNote: RichText;
  competitorStrengths: string[];
  competitorLimits: string[];
  fitTreatflow: string[];
  fitCompetitor: string[];
  switchIntro?: string;
  faq: ComparisonFaq[];
  related: { href: string; label: string }[];
}): ComparisonContent {
  const name = COMPETITORS[input.id].name;
  return {
    path: `/treatflow-vs-${input.id}`,
    seoKey: input.seoKey,
    meta: { title: input.title, description: input.description, keywords: input.keywords },
    breadcrumb: `Treatflow vs. ${name}`,
    dates: { published: input.published, modified: input.modified },
    hero: { eyebrow: "Ehrlicher Vergleich", title: `Treatflow vs. ${name}:`, highlight: "Was passt zu deinem Studio?", intro: input.intro },
    answer: { question: `Was ist der Unterschied zwischen Treatflow und ${name}?`, text: input.answer },
    keyPoints: input.keyPoints,
    table: {
      title: `Treatflow und ${name} im Schnellvergleich`,
      intro: `Angaben zu ${name} laut dessen Website (Quelle per Symbol, Liste am Ende der Seite).`,
      competitors: [input.id],
    },
    sections: areaSections(input.areas),
    costs: {
      title: `Jahreskosten: Treatflow und ${name}`,
      intro: "Treatflow im ersten Jahr, monatlich vs. jährlich gezahlt, inklusive einmaliger Einrichtung der Kasse.",
      notes: [input.costNote],
    },
    prosCons: {
      title: "Stärken und Grenzen beider Anbieter",
      items: [TREATFLOW_PROS_CONS, { name, strengths: input.competitorStrengths, limits: input.competitorLimits }],
    },
    fit: {
      title: "Für wen passt was?",
      items: [
        { name: "Treatflow passt, wenn …", points: input.fitTreatflow },
        { name: `${name} passt, wenn …`, points: input.fitCompetitor },
      ],
    },
    switching: {
      title: `Von ${name} zu Treatflow wechseln`,
      intro:
        input.switchIntro ??
        `Kundendaten übernehmen wir aus ${name} oder aus einer CSV-/Excel-Datei. Leistungen, Formulare und Buchungsseite richten wir mit dir ein, danach gibt es eine persönliche Schulung.`,
    },
    faq: input.faq,
    related: input.related,
  };
}
