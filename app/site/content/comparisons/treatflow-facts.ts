import {
  TREATFLOW_PRICING as P,
  formatEur,
  formatPercent,
  treatflowPriceSummary,
} from "@/lib/treatflow-pricing";
import type { RichText } from "@/app/site/content/shared";
import type { ComparisonSection, ProsCons, TableRowKey } from "./types";

/**
 * Treatflow-Fakten für alle Vergleichs-/Alternativen-Seiten (eine Quelle, damit alle Seiten
 * dasselbe sagen). Preise kommen aus lib/treatflow-pricing.ts.
 */

export const TREATFLOW_TABLE: Record<TableRowKey, string> = {
  zielgruppe:
    "Kosmetik-, Ästhetik-, Laser-/IPL-, PMU-, Lash-, Nagel-, Massage- und Spa-Studios sowie ästhetisch-medizinische Praxen (DACH)",
  termine:
    "Kalender mit Mitarbeiter- und Raumspalten, Online-Buchung über eigenen Buchungslink, Warteliste, Schichtplaner (Booking)",
  doku:
    "Kundenkartei mit Behandlungsdoku, Sprachnotizen und Vorher-Nachher-Fotos; Anamnese, Aufklärung und Einwilligung mit digitaler Unterschrift, je Leistung automatisch verschickt",
  nisv:
    "Ja: abgestimmte NiSV-Vorlagen, Beratungsprotokoll, Laserparameter/Areale/Hautreaktionen je Sitzung, Änderungsprotokoll",
  kasse:
    "Ja, als Add-on: DE mit TSE, AT RKSV über fiskaly inkl. DEP7-Export, Monats-/Jahresbeleg",
  erinnerungen: "WhatsApp und E-Mail (keine SMS)",
  integrationen:
    "Lexware Office, AbaNinja, Google Kalender (2-Wege), SumUp, Stripe Terminal, Stripe (Treatflow Pay), Zapier, MCP für ChatGPT/Claude",
  provision: "Keine Provision pro Buchung, kein Marktplatz",
  preis: treatflowPriceSummary(),
  test: `${P.trialDays} Tage kostenlos, ohne Kreditkarte`,
  support:
    "Persönlich auf Deutsch, Gründer als direkter Ansprechpartner; Einrichtung, Datenübernahme und Schulung",
};

export const TREATFLOW_STRENGTHS: string[] = [
  "Der Termin ist der Einstiegspunkt: Formulare, Behandlungsdoku, Fotos und Beleg hängen am selben Termin",
  "Formulare (Anamnese, Aufklärung, Einwilligung) mit digitaler Unterschrift, je Leistung automatisch verschickt, manipulationssicher gespeichert",
  "NiSV-Vorlagen, Laserparameter je Sitzung und Änderungsprotokoll für Laser-/IPL-Studios",
  "Kasse für Deutschland (TSE) und Österreich (RKSV über fiskaly) im selben System",
  "Feste Monatspreise, keine Provision pro Buchung, kein Marktplatz",
  "Persönlicher Support auf Deutsch, Datenübernahme aus der bisherigen Software möglich",
];

/** Ehrliche Grenzen – auf allen Seiten gleich formuliert. */
export const TREATFLOW_LIMITS: string[] = [
  "Kein eigenes Multi-Standort-Modul: Ein zweiter Standort bekommt einen eigenen Account",
  "Keine SMS-Erinnerungen (Erinnerungen laufen über WhatsApp und E-Mail)",
  "Kein Marktplatz, über den neue Kundinnen das Studio finden",
  "Keine automatische Provisionsberechnung für Mitarbeiter",
  "Pakete und Kuren als eigenes Modul sind noch in Entwicklung",
  "Noch wenige öffentliche Bewertungen – die Software gibt es seit 2024",
];

export const TREATFLOW_PROS_CONS: ProsCons = {
  name: "Treatflow",
  strengths: TREATFLOW_STRENGTHS,
  limits: TREATFLOW_LIMITS,
};

/** Treatflow-Text je Bereich; die Seiten ergänzen den Wettbewerber-Teil. */
export const TREATFLOW_AREAS = {
  termine: [
    "Treatflow: Kalender mit Spalten pro Mitarbeiter und Raum, Online-Buchung über den eigenen Buchungslink des Studios, Warteliste und Schichtplaner. Die Buchungsseite ist mehrsprachig, Leistungen lassen sich per Deep Link direkt verlinken.",
  ] as RichText[],
  doku: [
    [
      "Treatflow: Zu jedem Termin gehören Behandlungsdokumentation (auch per Sprachnotiz), Vorher-Nachher-Fotos, Produkte und Notizen. Alles landet in der ",
      { text: "Kundenkartei", href: { page: "client-records" } },
      ". Für Laser und IPL gibt es die ",
      { text: "NiSV-Dokumentation", href: "/nisv-dokumentation" },
      " mit Parametern, Arealen und Hautreaktionen je Sitzung und einem Änderungsprotokoll.",
    ],
  ] as RichText[],
  formulare: [
    [
      "Treatflow: ",
      { text: "Formulare", href: { page: "forms" } },
      " für Anamnese, Aufklärung und Einwilligung mit digitaler Unterschrift – aus Vorlagen (inkl. NiSV), per Drag-and-drop oder mit dem KI-Formular-Generator. Formulare werden Leistungen zugeordnet und automatisch vorab per WhatsApp, E-Mail oder QR-Code verschickt oder am Tablet ausgefüllt. Ausgefüllte Formulare sind manipulationssicher; es gibt Kommentarfelder je Formularbereich und eine nachträgliche Arzt-Unterschrift.",
    ],
  ] as RichText[],
  kasse: [
    [
      "Treatflow: Die ",
      { text: "Kasse", href: "/kassensystem-kosmetikstudio" },
      ` ist ein Add-on zum Booking-Plan (${formatEur(P.pos.monthly)}/Monat + ${formatEur(P.pos.setup)} einmalige Einrichtung). In Deutschland mit TSE, in Österreich RKSV-konform über fiskaly mit DEP7-Export, FinanzOnline-Anmeldung, Monats- und Jahresbeleg. Belege sind per Hash-Kette manipulationssicher, dazu Gutscheine, Tagesabschluss und Steuerberater-Export. Kassiert wird direkt aus dem Termin.`,
    ],
  ] as RichText[],
  integrationen: [
    [
      "Treatflow: Lexware Office, Swiss21 AbaNinja, Google Kalender (2-Wege), SumUp, Stripe Terminal, Zapier und ",
      { text: "Treatflow Pay", href: { page: "treatflow-pay" } },
      ` über Stripe für Online-Anzahlungen (${formatPercent(P.treatflowPayPercent)} pro Zahlung). Über einen eigenen MCP-Server lässt sich Treatflow aus ChatGPT, Claude & Co. abfragen und steuern. Eine offene Buchungs-API gibt es nicht, dafür Deep Links pro Leistung.`,
    ],
  ] as RichText[],
  datenschutz: [
    "Treatflow: DSGVO-konform, Daten auf EU-Servern in Frankfurt, Auftragsverarbeitungsvertrag (AVV) nach Art. 28 DSGVO. Entwickelt in Österreich (Salzburg).",
  ] as RichText[],
  support: [
    "Treatflow: Persönlicher Support auf Deutsch, Gründer Olcay Elikci ist direkter Ansprechpartner. Eine Datenübernahme aus der bisherigen Software ist möglich, dazu gibt es eine Schulung.",
  ] as RichText[],
  preise: [
    [
      `Treatflow: Basic ${formatEur(P.basic.monthly)}/Monat, Booking ${formatEur(P.booking.monthly)}/Monat (jährlich ${formatEur(P.basic.yearlyPerMonth)} bzw. ${formatEur(P.booking.yearlyPerMonth)}/Monat), Kasse ${formatEur(P.pos.monthly)}/Monat + ${formatEur(P.pos.setup)} Einrichtung, WhatsApp ${formatEur(P.whatsappPerMessage)} pro Nachricht, alles ${P.vatNote}. Keine Provision pro Buchung. Details auf der `,
      { text: "Preisseite", href: { page: "pricing" } },
      ".",
    ],
  ] as RichText[],
} as const;

export type AreaKey = keyof typeof TREATFLOW_AREAS;

const AREA_TITLES: Record<AreaKey, string> = {
  termine: "Termine & Online-Buchung",
  doku: "Kundenkartei & Dokumentation",
  formulare: "Formulare & Einwilligungen",
  kasse: "Kasse",
  integrationen: "Integrationen & Zahlungen",
  datenschutz: "Datenschutz",
  support: "Onboarding & Support",
  preise: "Preise",
};

/**
 * Baut die Bereichs-Abschnitte: Treatflow-Text + Absätze zum Wettbewerber (je Bereich eine Liste von Absätzen).
 * Reihenfolge wie in `TREATFLOW_AREAS`.
 */
export function areaSections(other: Partial<Record<AreaKey, RichText[]>>): ComparisonSection[] {
  return (Object.keys(TREATFLOW_AREAS) as AreaKey[]).map((key) => ({
    id: key,
    title: AREA_TITLES[key],
    paragraphs: [...TREATFLOW_AREAS[key], ...(other[key] ?? [])],
  }));
}
