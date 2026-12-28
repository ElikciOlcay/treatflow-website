import type { Feature, Href } from "../shared";

/**
 * Texte der neuen Startseite (Design 2026-12). Preise, FAQ, Produktfilm und SEO-Links
 * kommen weiter aus app/site/content/home/<lang>.ts, damit sie nur an einer Stelle stehen.
 */

export type HomeNeuToast = { title: string; text: string };

export type HomeNeuStat = {
  /** Zahl zum Hochzählen; 0 wird ohne Animation gezeigt */
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

export type IndustryKey =
  | "beauty"
  | "aesthetic"
  | "naturopath"
  | "laser"
  | "nails"
  | "lashes"
  | "pmu"
  | "spa"
  | "massage"
  | "tattoo";

export type TrustIcon = "shield" | "map" | "sparkles" | "receipt" | "badge";
export type SupportIcon = "user" | "presentation" | "truck" | "headphones" | "graduation" | "lightbulb" | "shield";

/** Bildpaar eines Funktionsabschnitts. Handy und Kasse gibt es nur mit deutscher Oberfläche. */
export type HomeNeuVisual = "booking" | "records" | "pos" | "forms";

export type HomeNeuFeature = {
  visual: HomeNeuVisual;
  titleBefore: string;
  titleHighlight: string;
  titleAfter?: string;
  subtitle: string;
  bullets: string[];
  more: string;
  href: Href;
  feature?: Feature;
  /** Alt-Texte: [Hauptbild, Zweitbild] */
  alts: [string, string?];
  /** Kleine Hinweiskarte am Bild (optional) */
  badge?: HomeNeuToast;
};

export type HomeNeuReview = { title: string; text: string; name: string; studio: string };

export type PricingNeuRow = {
  label: string;
  hint?: string;
  basic?: boolean | string;
  booking?: boolean | string;
  /** Wert über beide Spalten */
  both?: string;
};

export type PricingNeuGroup = { title: string; rows: PricingNeuRow[] };

export type HomeNeuPricing = {
  eyebrow: string;
  title: string;
  subtitle: string;
  monthly: string;
  yearly: string;
  includesLabel: string;
  basicTag: string;
  popular: string;
  basicIncludes: string[];
  bookingIncludes: string[];
  /** Kassen-Add-on (nur wo `pos` verfügbar ist) */
  addonIncludes?: string[];
  addonCta?: string;
  showList: string;
  hideList: string;
  compareTitle: string;
  /** Feste Vergleichsgruppen. Fehlen sie, wird die Liste aus den Paketinhalten gebaut. */
  groups?: PricingNeuGroup[];
  groupBoth: string;
  groupBookingOnly: string;
  included: string;
  notIncluded: string;
  vatAll: string;
};

/** Kundenvideo („Meet the Studio“). Nur setzen, wo es ein Video in der Sprache gibt (bisher DE). */
export type HomeNeuCustomerStory = {
  kicker: string;
  title: string;
  text: string;
  points: string[];
  person: string;
  cta: string;
  video: {
    src: string;
    poster: string;
    posterAlt: string;
    playLabel: string;
    /** Für das VideoObject-Schema (JSON-LD) */
    schema: { name: string; description: string; uploadDate: string; duration: string };
  };
};

export type HomeNeuContent = {
  hero: {
    rating: string;
    trust: string;
    titleBefore: string;
    titleHighlight: string;
    subtitle: string;
    primaryCta: string;
    demoCta: string;
    checks: string;
    toasts: [HomeNeuToast, HomeNeuToast, HomeNeuToast];
    alts: { calendar: string; phone: string };
  };
  stats: HomeNeuStat[];
  industries: { title: string; subtitle: string; altPrefix: string; items: Record<Exclude<IndustryKey, "naturopath">, string> & { /** nur DE */ naturopath?: string } };
  trust: { icon: TrustIcon; label: string; feature?: Feature }[];
  pillars: { title: string; subtitle: string; items: { title: string; text: string }[] };
  features: HomeNeuFeature[];
  reviews: {
    title: string;
    subtitle: string;
    starsLabel: string;
    items: HomeNeuReview[];
    film?: { caption: string; sub: string; label: string };
  };
  /** Kundenvideos „Meet the Studio“ als Slider (neueste Folge zuerst) */
  customerStories?: {
    items: HomeNeuCustomerStory[];
    /** Link zur Übersichtsseite mit allen Folgen */
    all: { label: string; href: string };
    prevLabel: string;
    nextLabel: string;
  };
  support: {
    title: string;
    subtitle: string;
    items: { icon: SupportIcon; title: string; text: string; feature?: Feature }[];
    /** Kleiner Hinweis unter den Karten (Setup-Service) */
    note: string;
    demo: { title: string; text: string; cta: string };
    contact: { title: string; text: string; cta: string };
  };
  pricing: HomeNeuPricing;
  cta: { title: string; subtitle: string; primary: string; demo: string };
};
