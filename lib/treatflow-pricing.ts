/**
 * Zentrale Preisquelle für die deutschsprachige Website (EUR, zzgl. MwSt.).
 *
 * Genutzt von /preise (app/site/content/pricing/de.ts), den Preiskarten der Startseite
 * (app/site/content/home/de.ts) und allen Vergleichs-/Alternativen-Seiten
 * (app/site/content/comparisons). Bei einer Preisänderung nur hier anpassen.
 *
 * Andere Sprachen/Märkte (z. B. TR in TRY) haben eigene Preise in ihren Inhaltsdateien.
 */

export type PlanPrice = {
  /** Preis pro Monat bei monatlicher Zahlung */
  monthly: number;
  /** Rechnerischer Monatspreis bei jährlicher Zahlung (gerundet, wie auf der Preiskarte) */
  yearlyPerMonth: number;
  /** Jahrespreis bei jährlicher Zahlung */
  yearlyTotal: number;
};

export const TREATFLOW_PRICING = {
  currency: "EUR",
  vatNote: "zzgl. MwSt.",
  /** Gültigkeit für schema.org `priceValidUntil` */
  validUntil: "2026-12-31",
  trialDays: 14,
  /** Rabatt bei jährlicher Zahlung (Basic/Booking) in Prozent */
  yearlyDiscountPercent: 10,
  basic: { monthly: 39, yearlyPerMonth: 35, yearlyTotal: 421 } satisfies PlanPrice,
  booking: { monthly: 59, yearlyPerMonth: 53, yearlyTotal: 637 } satisfies PlanPrice,
  /** Kasse: Add-on zum Booking-Plan */
  pos: {
    monthly: 39,
    /** Einmalige Einrichtung (TSE-/RKSV-Provisionierung) */
    setup: 149,
  },
  /** WhatsApp-Nachricht über die Treatflow-Nummer bzw. eigene Nummer, pro Nachricht */
  whatsappPerMessage: 0.09,
  /** Treatflow Pay (Stripe), pro Online-Zahlung in Prozent */
  treatflowPayPercent: 2.69,
} as const;

const eur = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/** 39 → "39 €", 0.09 → "0,09 €" */
export function formatEur(value: number): string {
  return eur.format(value).replace(/ /g, " ");
}

/** 2.69 → "2,69 %" */
export function formatPercent(value: number): string {
  return `${value.toLocaleString("de-DE")} %`;
}

/** Jährliche Ersparnis eines Plans gegenüber monatlicher Zahlung. */
export function yearlySaving(plan: PlanPrice): number {
  return plan.monthly * 12 - plan.yearlyTotal;
}

export type TreatflowCostScenario = {
  label: string;
  monthlyBilling: number;
  yearlyBilling: number;
  note?: string;
};

/**
 * Jahreskosten im ersten Jahr (inkl. einmaliger Einrichtung), monatliche vs. jährliche Zahlung.
 * Die Kasse hat keinen Jahresrabatt.
 */
export function treatflowYearlyCosts(): TreatflowCostScenario[] {
  const p = TREATFLOW_PRICING;
  const posYear = p.pos.monthly * 12 + p.pos.setup;
  return [
    {
      label: "Basic (Kundenkartei, Formulare, Doku – ohne Kalender)",
      monthlyBilling: p.basic.monthly * 12,
      yearlyBilling: p.basic.yearlyTotal,
    },
    {
      label: "Booking (mit Kalender, Online-Buchung, Erinnerungen)",
      monthlyBilling: p.booking.monthly * 12,
      yearlyBilling: p.booking.yearlyTotal,
    },
    {
      label: "Booking + Kasse (inkl. einmaliger Einrichtung im ersten Jahr)",
      monthlyBilling: p.booking.monthly * 12 + posYear,
      yearlyBilling: p.booking.yearlyTotal + posYear,
      note: `Kasse ${formatEur(p.pos.monthly)}/Monat ohne Jahresrabatt, einmalig ${formatEur(p.pos.setup)} Einrichtung. Ab dem zweiten Jahr entfällt die Einrichtung.`,
    },
  ];
}

/** Kurztext für Tabellen: "Basic 39 €, Booking 59 €/Monat (jährlich 35 € / 53 €), zzgl. MwSt." */
export function treatflowPriceSummary(): string {
  const p = TREATFLOW_PRICING;
  return `Basic ${formatEur(p.basic.monthly)}, Booking ${formatEur(p.booking.monthly)} pro Monat (jährlich ${formatEur(p.basic.yearlyPerMonth)} bzw. ${formatEur(p.booking.yearlyPerMonth)}/Monat); Kasse +${formatEur(p.pos.monthly)}/Monat + ${formatEur(p.pos.setup)} Einrichtung; ${p.vatNote}`;
}
