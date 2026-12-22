import type { PricingPageContent } from "./types";
import { TREATFLOW_PRICING as P, formatEur as e } from "@/lib/treatflow-pricing";

/* Preise kommen aus lib/treatflow-pricing.ts (zentrale Quelle). */
const basic = P.basic.monthly;
const booking = P.booking.monthly;
const pos = P.pos.monthly;
const setup = P.pos.setup;

/** Deutsche Preisseite (Referenz, = bisheriges Markup von app/(de)/preise). */
export const pricingDe: PricingPageContent = {
  meta: {
    title: `Preise: Kosmetikstudio Software ab ${basic}€/Monat`,
    description:
      `Transparente Preise für Treatflow: Basic ab ${basic}€/Monat, Booking ab ${booking}€/Monat, Kasse als Add-on ab ${pos}€/Monat (TSE & RKSV). ${P.trialDays} Tage kostenlos testen, keine Kreditkarte, keine versteckten Kosten.`,
    keywords: [
      "Kosmetikstudio Software Preise",
      "Treatflow Preise",
      "Kosmetikstudio Software Kosten",
      "Beauty Software Preis",
      "Studio Software günstig",
      "Kassensystem Preis Kosmetik",
      "TSE Kasse Kosten",
    ],
    openGraph: {
      title: `Preise: Kosmetikstudio Software ab ${basic}€/Monat`,
      description:
        `Transparente Preise für Treatflow: Basic ab ${basic}€/Monat, Booking ab ${booking}€/Monat. ${P.trialDays} Tage kostenlos testen, keine Kreditkarte, keine versteckten Kosten.`,
    },
  },
  dates: { modified: "2026-12-01", published: "2024-06-01" },
  breadcrumb: "Preise",
  capsule: {
    question: "Was kostet Treatflow?",
    answer:
      `Basic ab ${e(basic)}/Monat (Kundenverwaltung, Formulare, Dokumentation), Booking ab ${e(booking)}/Monat (inkl. Terminkalender, Online-Buchung, Erinnerungen). Kasse optional als Add-on ab ${e(pos)}/Monat. Keine Provision pro Buchung, ${P.trialDays} Tage kostenlos testen.`,
  },
  schema: {
    webPage: {
      name: `Preise: Kosmetikstudio Software ab ${basic}€/Monat`,
      description:
        `Transparente Preise für Treatflow: Basic ab ${basic}€/Monat, Booking ab ${booking}€/Monat, Kasse als Add-on ab ${pos}€/Monat (TSE & RKSV).`,
    },
    priceValidUntil: P.validUntil,
    offers: [
      { name: "Basic", price: String(basic), currency: P.currency },
      { name: "Booking", price: String(booking), currency: P.currency },
      {
        name: "Kasse (Add-on zu Booking)",
        price: String(pos),
        currency: P.currency,
        description:
          `TSE-/RKSV-konformes Kassensystem als Add-on zum Booking-Plan, ${e(pos)}/Monat zzgl. einmalig ${e(setup)} Einrichtung.`,
        feature: "pos",
      },
    ],
  },
  comparison: {
    title: "Was ist enthalten?",
    subtitle: "Vergleiche die beiden Pläne im Detail und finde den passenden für dein Studio.",
    vatNote: "Alle Preise zuzüglich MwSt.",
    featureLabel: "Feature",
    basicLabel: `Basic (${basic}€)`,
    bookingLabel: `Booking (${booking}€)`,
    rows: [
      { label: "Kundenverwaltung", basic: true, booking: true },
      { label: "Formulare mit digitaler Unterschrift", basic: true, booking: true },
      { label: "Behandlungsdokumentation inkl. Sprachnotiz", basic: true, booking: true },
      { label: "Vorher-Nachher-Fotos", basic: true, booking: true },
      { label: "Team-Notizen und Aufgaben", basic: true, booking: true },
      { label: "Shop und Produkte", basic: true, booking: true },
      { label: "Statistiken", basic: true, booking: true },
      { label: "Mitarbeiter und Rollen", basic: true, booking: true },
      { label: "NiSV-Dokumentation", basic: true, booking: true, feature: "nisv" },
      { label: "E-Mail-Support", basic: true, booking: true },
      { label: "Terminkalender (Mitarbeiter und Räume)", basic: false, booking: true },
      { label: "Online-Buchung ohne Provision", basic: false, booking: true },
      { label: "Warteliste", basic: false, booking: true },
      { label: "WhatsApp und E-Mail", basic: false, booking: true },
      { label: "Kunden-Workflows", basic: false, booking: true },
      { label: "Rabattcodes", basic: false, booking: true },
      { label: "Mehrsprachige Buchungsseite", basic: false, booking: true },
      { label: "E-Mails an Kunden", basic: false, booking: true },
      { label: "Rechnungen (Deutschland und Österreich)", basic: false, booking: true },
      { label: "Integrationen (Lexware, Google Kalender, Zapier, KI-Assistenten)", basic: false, booking: true },
      { label: "Priority Support", basic: false, booking: true },
    ],
    cta: "14 Tage kostenlos testen",
  },
  why: {
    title: "Warum Treatflow?",
    subtitle: "Transparente Festpreise statt versteckter Kosten und Provisionen.",
    stats: [
      { value: "0%", label: "Provision pro Buchung" },
      { value: "299€", label: "Einrichtung auf Wunsch, einmalig" },
      { value: "14 Tage", label: "kostenlos testen" },
      { value: "Jederzeit", label: "kündbar" },
    ],
  },
  faq: {
    title: "Häufige Fragen zu Preisen",
    subtitle: "Alles, was du über Treatflow-Preise wissen musst.",
    items: [
      {
        question: "Was kostet Treatflow?",
        answer:
          `Treatflow gibt es in zwei Plänen: Basic ab ${basic}€/Monat für Kundenverwaltung, Formulare und Dokumentation. Booking ab ${booking}€/Monat mit zusätzlichem Terminkalender, Online-Buchungen und automatischen Erinnerungen. Beide Pläne können ${P.trialDays} Tage kostenlos getestet werden.`,
      },
      {
        question: "Was kostet Treatflow im Jahr?",
        answer: `Basic kostet ${P.basic.monthly * 12}€ im Jahr bei monatlicher Zahlung oder ${P.basic.yearlyTotal}€ bei jährlicher Zahlung, Booking ${P.booking.monthly * 12}€ bzw. ${P.booking.yearlyTotal}€. Mit Kasse kommen ${pos * 12}€ im Jahr und einmalig ${setup}€ Einrichtung dazu, alles zzgl. MwSt. Eine ausführliche Rechnung mit Vergleich zu anderen Anbietern findest du unter „Treatflow Erfahrungen & Preise“ (/treatflow-erfahrungen).`,
      },
      {
        question: "Gibt es versteckte Kosten?",
        answer:
          `Nein. Treatflow arbeitet mit transparenten Festpreisen ohne Provision pro Buchung. Einmalig kommen nur Leistungen dazu, die du selbst wählst: Einrichtung durch Treatflow auf Wunsch 299€, Einrichtung der Kasse ${setup}€. Nutzungsabhängig sind WhatsApp-Nachrichten und Online-Zahlungen über Treatflow Pay.`,
      },
      {
        question: "Kann ich jederzeit kündigen?",
        answer:
          "Ja. Bei monatlicher Zahlung kannst du jederzeit zum Ende des Abrechnungszeitraums kündigen. Es gibt keine Mindestvertragslaufzeit.",
      },
      {
        question: "Gibt es kostenlose Kosmetikstudio Software?",
        answer:
          `Einige Anbieter wie Fresha bieten kostenlose Basisversionen, verdienen aber an Payment-Gebühren und Premium-Features. Treatflow bietet transparente Festpreise ohne versteckte Kosten - ab ${basic}€/Monat mit vollem Funktionsumfang.`,
      },
      {
        question: "Lohnt sich der Booking-Plan?",
        answer:
          "Wenn du Online-Buchungen, automatische Terminerinnerungen per WhatsApp und einen digitalen Terminkalender benötigst, ja. Mit dem Booking-Plan hast du deutlich weniger No-Shows und weniger Telefonaufwand.",
      },
      {
        question: "Was kostet das Kassensystem?",
        answer:
          `Die Kasse ist ein Add-on zum Booking-Plan und kostet ${pos}€/Monat (zzgl. MwSt.), auch bei jährlicher Zahlung. Einmalig kommen ${setup}€ Einrichtungsgebühr für die TSE-/RKSV-Provisionierung hinzu. Es gibt keine Transaktionsgebühren und keine Provision pro Verkauf.`,
        feature: "pos",
      },
      {
        question: "Ist die Kasse TSE- und RKSV-konform?",
        answer:
          "Ja. In Deutschland signiert Treatflow jeden Verkauf über eine zertifizierte TSE gemäß KassenSichV und erstellt DSFinV-K-Exporte. In Österreich erfüllt die Kasse die RKSV inklusive Start-, Monats-, Jahres- und Schlussbeleg sowie DEP7-Export. Belege tragen den maschinenlesbaren Signatur-QR-Code.",
        feature: "pos",
      },
      {
        question: "Was kostet der Newsletter?",
        answer:
          "Der Newsletter ist eine App, die du zu Basic und Booking buchen kannst: 9 € im Monat für 1.000 E-Mails, 19 € für 5.000 oder 39 € für 15.000, zzgl. MwSt. Du testest 14 Tage kostenlos mit 250 E-Mails.",
      },
    ],
  },
};
