import type { SeoPageKey } from "@/app/i18n/seo";
import type { RichText } from "@/app/site/content/shared";
import type { CompetitorId } from "@/data/competitors";

/**
 * Inhalte der deutschsprachigen Vergleichs- und Alternativen-Seiten.
 * Gerendert von app/components/comparison/ComparisonPage.tsx.
 * Wettbewerber-Angaben kommen ausschließlich aus data/competitors.ts (mit Quelle + Prüfdatum).
 */

/** Zeilen des Schnellvergleichs (gleiche Reihenfolge auf allen Seiten). */
export const TABLE_ROW_KEYS = [
  "zielgruppe",
  "termine",
  "doku",
  "nisv",
  "kasse",
  "erinnerungen",
  "integrationen",
  "provision",
  "preis",
  "test",
  "support",
] as const;

export type TableRowKey = (typeof TABLE_ROW_KEYS)[number];

export const TABLE_ROW_LABELS: Record<TableRowKey, string> = {
  zielgruppe: "Zielgruppe",
  termine: "Termine & Online-Buchung",
  doku: "Kundenkartei, Doku & Formulare",
  nisv: "NiSV-Dokumentation",
  kasse: "Kasse DE (TSE) / AT (RKSV)",
  erinnerungen: "Erinnerungen",
  integrationen: "Integrationen & Zahlungen",
  provision: "Provision / Marktplatz",
  preis: "Preis",
  test: "Testphase",
  support: "Support & Einrichtung",
};

export type ComparisonSection = {
  id: string;
  title: string;
  paragraphs: RichText[];
  bullets?: string[];
};

export type AlternativeEntry = {
  /** "treatflow" oder ein Wettbewerber aus data/competitors.ts */
  id: CompetitorId | "treatflow";
  /** Überschrift, z. B. "1. Treatflow – für Studios mit Doku-Bedarf" */
  heading: string;
  forWhom: string;
  text: RichText;
  strengths: string[];
  limits: string[];
  /** Weiterführender Link (z. B. die vs.-Seite) */
  link?: { href: string; label: string };
};

export type ProsCons = { name: string; strengths: string[]; limits: string[] };

export type ComparisonFaq = { question: string; answer: string };

export type ComparisonContent = {
  /** Pfad der Seite, z. B. "/shore-alternative" */
  path: string;
  /** Nur für Seiten, die Übersetzungen haben (hreflang). */
  seoKey?: SeoPageKey;
  meta: { title: string; description: string; keywords: string[] };
  /** Letzter Breadcrumb-Eintrag */
  breadcrumb: string;
  dates: { published: string; modified: string };
  hero: { eyebrow: string; title: string; highlight?: string; intro: string };
  /** Antwort zuerst: 2–3 Sätze, die die Suchfrage direkt beantworten. */
  answer: { question: string; text: string };
  keyPoints: string[];
  table: {
    title: string;
    intro?: string;
    competitors: CompetitorId[];
    /** Optional: nur diese Zeilen (Standard: alle) */
    rows?: TableRowKey[];
  };
  /** Nur „Alternativen zu …“-Seiten: vorgestellte Alternativen */
  alternatives?: { title: string; intro: string; items: AlternativeEntry[] };
  sections: ComparisonSection[];
  costs?: { title: string; intro: string; notes: RichText[] };
  prosCons: { title: string; items: ProsCons[] };
  fit: { title: string; items: { name: string; points: string[] }[] };
  switching?: { title: string; intro: string };
  faq: ComparisonFaq[];
  related: { href: string; label: string }[];
};
