/**
 * No-Show-Rechner (Lead-Magnet, /no-show-rechner-kosmetikstudio).
 * Reine Rechenlogik ohne UI. Beträge in Euro, Preise so, wie sie berechnet werden.
 */

export type NoShowInput = {
  /** Gebuchte Termine pro Woche */
  appointmentsPerWeek: number;
  /** Davon nicht erschienen oder zu kurzfristig abgesagt */
  noShowsPerWeek: number;
  /** Durchschnittlicher Preis je Termin */
  averagePrice: number;
  /** Wochen ohne Arbeit pro Jahr */
  weeksOff: number;
  /** Annahme: Anteil der Ausfälle, der sich vermeiden lässt (0–100) */
  reduction: number;
};

export type NoShowResult = {
  workWeeks: number;
  /** Ausfallquote in Prozent */
  rate: number;
  noShowsPerYear: number;
  lossPerWeek: number;
  lossPerMonth: number;
  lossPerYear: number;
  /** Bei der angenommenen Reduktion pro Jahr zurückgeholt */
  recoveredPerYear: number;
  recoveredAppointmentsPerYear: number;
  remainingLossPerYear: number;
};

function num(value: unknown, min: number, max: number, fallback: number): number {
  // Leeres Feld (z. B. beim Tippen) = Standardwert, nicht 0
  if (value === null || value === undefined || String(value).trim() === "") return fallback;
  const n = typeof value === "number" ? value : Number(String(value).replace(",", "."));
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

export function sanitizeNoShowInput(raw: Partial<Record<keyof NoShowInput, unknown>>): NoShowInput {
  const appointmentsPerWeek = num(raw.appointmentsPerWeek, 1, 2_000, 40);
  return {
    appointmentsPerWeek,
    // Mehr Ausfälle als Termine gibt es nicht.
    noShowsPerWeek: Math.min(num(raw.noShowsPerWeek, 0, 2_000, 0), appointmentsPerWeek),
    averagePrice: num(raw.averagePrice, 0, 10_000, 0),
    weeksOff: num(raw.weeksOff, 0, 40, 6),
    reduction: num(raw.reduction, 0, 100, 50),
  };
}

export function calculateNoShows(raw: Partial<Record<keyof NoShowInput, unknown>>): NoShowResult {
  const input = sanitizeNoShowInput(raw);
  const workWeeks = 52 - input.weeksOff;
  const lossPerWeek = input.noShowsPerWeek * input.averagePrice;
  const lossPerYear = lossPerWeek * workWeeks;
  const noShowsPerYear = input.noShowsPerWeek * workWeeks;
  const share = input.reduction / 100;
  return {
    workWeeks,
    rate: (input.noShowsPerWeek / input.appointmentsPerWeek) * 100,
    noShowsPerYear,
    lossPerWeek,
    lossPerMonth: lossPerYear / 12,
    lossPerYear,
    recoveredPerYear: lossPerYear * share,
    recoveredAppointmentsPerYear: noShowsPerYear * share,
    remainingLossPerYear: lossPerYear * (1 - share),
  };
}

export const NO_SHOW_RECHNER_LEAD_SOURCE = "No-Show-Rechner Kosmetikstudio";
