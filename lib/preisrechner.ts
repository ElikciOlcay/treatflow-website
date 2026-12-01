/**
 * Preisrechner für Behandlungen (Lead-Magnet, /preisrechner-kosmetikstudio).
 * Reine Rechenlogik ohne UI. Alle Beträge in Euro, Kosten und Einkommen netto pro Monat.
 */

export type PriceInput = {
  /** Fixkosten pro Monat: Miete, Versicherung, Software, Marketing … */
  fixedCosts: number;
  /** Gewünschtes Einkommen pro Monat, vor eigenen Steuern und Sozialversicherung */
  income: number;
  workDaysPerWeek: number;
  hoursPerDay: number;
  /** Wochen ohne Arbeit pro Jahr: Urlaub, Feiertage, Krankheit */
  weeksOff: number;
  /** Anteil der Arbeitszeit, der mit bezahlten Behandlungen belegt ist (0–100) */
  utilization: number;
  /** Dauer der Behandlung in Minuten, inkl. Vor- und Nachbereitung */
  durationMinutes: number;
  /** Materialkosten je Behandlung */
  materialCost: number;
  /** Umsatzsteuersatz in Prozent (0 für Kleinunternehmer) */
  vatRate: number;
  /** Heutiger Preis inkl. USt, falls vorhanden */
  currentPrice?: number | null;
};

export type PriceResult = {
  /** Arbeitsstunden pro Monat im Jahresschnitt */
  workHoursPerMonth: number;
  /** davon mit Behandlungen belegt */
  billableHoursPerMonth: number;
  /** Fixkosten + Einkommen */
  targetPerMonth: number;
  hourlyRateNet: number;
  minPriceNet: number;
  minPriceGross: number;
  treatmentsPerMonth: number;
  /** Vergleich mit dem heutigen Preis; null ohne Angabe */
  current: {
    priceGross: number;
    priceNet: number;
    /** positiv = heutiger Preis liegt über dem Mindestpreis */
    diffPerTreatment: number;
    diffPerMonth: number;
    /** Auslastung in Prozent, ab der der heutige Preis reicht; null, wenn er das Material nicht deckt */
    breakEvenUtilization: number | null;
  } | null;
};

function num(value: unknown, min: number, max: number, fallback: number): number {
  // Leeres Feld (z. B. beim Tippen) = Standardwert, nicht 0
  if (value === null || value === undefined || String(value).trim() === "") return fallback;
  const n = typeof value === "number" ? value : Number(String(value).replace(",", "."));
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

/** Begrenzt alle Eingaben auf sinnvolle Bereiche, damit nie durch null geteilt wird. */
export function sanitizePriceInput(raw: Partial<Record<keyof PriceInput, unknown>>): PriceInput {
  const current = raw.currentPrice;
  const hasCurrent = current !== null && current !== undefined && String(current).trim() !== "";
  return {
    fixedCosts: num(raw.fixedCosts, 0, 100_000, 0),
    income: num(raw.income, 0, 100_000, 0),
    workDaysPerWeek: num(raw.workDaysPerWeek, 1, 7, 5),
    hoursPerDay: num(raw.hoursPerDay, 1, 16, 7),
    weeksOff: num(raw.weeksOff, 0, 40, 6),
    utilization: num(raw.utilization, 5, 100, 65),
    durationMinutes: num(raw.durationMinutes, 5, 600, 60),
    materialCost: num(raw.materialCost, 0, 5_000, 0),
    vatRate: num(raw.vatRate, 0, 30, 19),
    currentPrice: hasCurrent ? num(current, 0, 100_000, 0) : null,
  };
}

export function calculatePrice(raw: Partial<Record<keyof PriceInput, unknown>>): PriceResult {
  const input = sanitizePriceInput(raw);
  const vat = 1 + input.vatRate / 100;

  const workHoursPerMonth = (input.workDaysPerWeek * input.hoursPerDay * (52 - input.weeksOff)) / 12;
  const billableHoursPerMonth = workHoursPerMonth * (input.utilization / 100);
  const targetPerMonth = input.fixedCosts + input.income;
  const hourlyRateNet = targetPerMonth / billableHoursPerMonth;
  const minPriceNet = (hourlyRateNet * input.durationMinutes) / 60 + input.materialCost;
  const minPriceGross = minPriceNet * vat;
  const treatmentsPerMonth = (billableHoursPerMonth * 60) / input.durationMinutes;

  let current: PriceResult["current"] = null;
  if (input.currentPrice !== null && input.currentPrice !== undefined && input.currentPrice > 0) {
    const priceNet = input.currentPrice / vat;
    const diffPerTreatment = input.currentPrice - minPriceGross;
    // Deckungsbeitrag je Stunde beim heutigen Preis
    const marginPerHour = ((priceNet - input.materialCost) * 60) / input.durationMinutes;
    const neededHours = marginPerHour > 0 ? targetPerMonth / marginPerHour : null;
    current = {
      priceGross: input.currentPrice,
      priceNet,
      diffPerTreatment,
      diffPerMonth: (priceNet - minPriceNet) * treatmentsPerMonth,
      breakEvenUtilization: neededHours === null ? null : (neededHours / workHoursPerMonth) * 100,
    };
  }

  return {
    workHoursPerMonth,
    billableHoursPerMonth,
    targetPerMonth,
    hourlyRateNet,
    minPriceNet,
    minPriceGross,
    treatmentsPerMonth,
    current,
  };
}

/** Mindestpreis (inkl. USt) bei anderen Auslastungen, für die Szenario-Tabelle. */
export function utilizationScenarios(
  raw: Partial<Record<keyof PriceInput, unknown>>,
  levels: number[] = [50, 65, 80]
): { utilization: number; minPriceGross: number; treatmentsPerMonth: number }[] {
  return levels.map((utilization) => {
    const result = calculatePrice({ ...raw, utilization });
    return { utilization, minPriceGross: result.minPriceGross, treatmentsPerMonth: result.treatmentsPerMonth };
  });
}

export function formatEuro(value: number, digits = 2): string {
  return value.toLocaleString("de-DE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export const PREISRECHNER_LEAD_SOURCE = "Preisrechner Kosmetikstudio";
