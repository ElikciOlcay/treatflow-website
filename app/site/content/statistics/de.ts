import type { StatisticsContent } from "./types";

export const statisticsDe: StatisticsContent = {
  meta: {
    title: "Statistiken für Kosmetikstudios & Praxen",
    description:
      "Umsatz, Termine, Kunden und Leistungen auswerten: Kennzahlen mit Vergleich zum Vorzeitraum, stärkste Tage und Uhrzeiten, No-Show- und Storno-Rate – in jedem Treatflow-Paket enthalten.",
    keywords: [
      "Statistiken Kosmetikstudio",
      "Auswertungen Kosmetikstudio",
      "Umsatz auswerten Kosmetikstudio",
      "Auslastung Kosmetikstudio",
      "No-Show-Rate",
      "Kennzahlen Beauty Studio",
      "Treatflow Statistiken",
    ],
    openGraph: {
      title: "Statistiken mit Treatflow",
      description: "Umsatz, Auslastung, Kunden und Leistungen auf einen Blick – für jeden Zeitraum.",
      image: { url: "/images/og-image.png", alt: "Treatflow Statistiken" },
    },
  },
  dates: { modified: "2026-12-01", published: "2026-12-01" },
  schema: {
    id: "statistiken",
    webPage: {
      name: "Statistiken für Kosmetikstudios & Praxen",
      description:
        "Umsatz, Termine, Kunden und Leistungen für jeden Zeitraum auswerten, mit Vergleich zum Vorzeitraum.",
    },
  },
  breadcrumb: "Statistiken",
  hero: {
    eyebrow: "Statistiken",
    eyebrowIcon: "bar-chart",
    title: { before: "Zahlen, die ", highlight: "Entscheidungen leichter machen" },
    description:
      "Umsatz, Auslastung, Kunden und Leistungen auf einen Blick – für jeden Zeitraum und im Vergleich zum Vorzeitraum.",
    chips: ["Frei wählbarer Zeitraum", "Vergleich zum Vorzeitraum", "In jedem Paket enthalten"],
    secondaryCta: { label: "Preise ansehen", href: { page: "pricing" } },
    capsules: [
      {
        question: "Welche Auswertungen bietet Treatflow?",
        answer:
          "Treatflow zeigt Umsatz, stattgefundene Termine, neue und wiederkehrende Kunden, Durchschnittsumsatz, No-Show- und Storno-Rate sowie die Dokumentationsquote. Dazu kommen Auswertungen nach Mitarbeiter, Wochentag, Uhrzeit, Leistung und Kategorie. Die Zahlen entstehen aus Terminen und Verkäufen, ohne zusätzliche Eingabe.",
      },
    ],
  },
  understand: {
    title: "Wissen, was läuft",
    description: "Die Auswertungen entstehen aus dem, was ohnehin in Treatflow passiert.",
    items: [
      {
        icon: "trending-up",
        title: "Umsatz im Blick",
        text: "Umsatz pro Tag oder Woche, je Mitarbeiter und im Vergleich zum Vorzeitraum.",
      },
      {
        icon: "clock",
        title: "Stärkste Zeiten erkennen",
        text: "Welche Wochentage und Uhrzeiten gefragt sind – und wo noch Platz ist.",
      },
      {
        icon: "users",
        title: "Kunden verstehen",
        text: "Neue und wiederkehrende Kunden, dazu die Kunden mit dem meisten Umsatz.",
      },
    ],
  },
  howItWorks: {
    description: "In drei Schritten zur Auswertung.",
    steps: [
      { title: "Zeitraum wählen", text: "Heute, die letzten 7 oder 30 Tage oder ein eigener Zeitraum." },
      { title: "Kennzahlen lesen", text: "Jede Kennzahl zeigt die Veränderung zum Vorzeitraum." },
      { title: "Ins Detail gehen", text: "Reiter für Termine, Kunden, Leistungen und Formulare öffnen." },
    ],
  },
  cards: {
    title: "Was du bekommst",
    description: "Alle Auswertungen an einem Ort, ohne Tabellen zu pflegen.",
    items: [
      {
        icon: "bar-chart",
        title: "Kennzahlen",
        text: "Die wichtigsten Werte stehen ganz oben.",
        points: ["Umsatz und Durchschnittsumsatz", "Stattgefundene Termine", "Neue und wiederkehrende Kunden"],
      },
      {
        icon: "calendar",
        title: "Termine",
        text: "Wann am meisten los ist und wie Termine ausgehen.",
        points: ["Nach Wochentag und Uhrzeit", "No-Show- und Storno-Rate", "Status aller Termine"],
      },
      {
        icon: "users",
        title: "Kunden",
        text: "Wer neu ist, wer wiederkommt und wer am meisten bucht.",
        points: ["Neu und wiederkehrend", "Kunden mit dem meisten Umsatz", "Umsatz je Mitarbeiter"],
      },
      {
        icon: "layers",
        title: "Leistungen",
        text: "Welche Leistungen den Umsatz tragen.",
        points: ["Umsatz je Leistung", "Anteil je Kategorie", "Anzahl der Termine"],
      },
      {
        icon: "clipboard-check",
        title: "Dokumentation und Formulare",
        text: "Ob Behandlungen dokumentiert und Formulare ausgefüllt sind.",
        points: ["Dokumentationsquote", "Auswertung der Formulare", "Lücken erkennen"],
      },
      {
        icon: "sparkles",
        title: "Newsletter und KI-Assistenten",
        text: "Weitere Zahlen dort, wo du sie brauchst.",
        points: ["Newsletter: Buchungen und Umsatz", { text: "Eigener Reiter für die Kasse", feature: "pos" }, "Fragen an ChatGPT oder Claude stellen"],
      },
    ],
  },
  faq: {
    title: "Häufige Fragen zu den Statistiken",
    items: [
      {
        question: "In welchem Paket sind die Statistiken enthalten?",
        answer:
          "Die Statistiken sind in Basic und Booking enthalten, ohne Aufpreis.",
      },
      {
        question: "Woraus berechnet Treatflow den Umsatz?",
        answer:
          "Aus stattgefundenen Terminen und Produktverkäufen. Stornierte und nicht wahrgenommene Termine zählen nicht mit.",
      },
      {
        question: "Kann ich Zeiträume vergleichen?",
        answer:
          "Ja. Jede Kennzahl zeigt automatisch die Veränderung zum gleich langen Zeitraum davor.",
      },
      {
        question: "Sehe ich den Umsatz je Mitarbeiter?",
        answer:
          "Ja. Die Übersicht zeigt den Umsatz je Mitarbeiter im gewählten Zeitraum.",
      },
      {
        question: "Kann ich die Zahlen mit KI auswerten?",
        answer:
          "Ja. Über den KI-Assistenten-Zugang beantworten ChatGPT oder Claude Fragen zu Umsatz, Auslastung und Buchungen. Der Zugriff ist lesend, medizinische Daten bleiben in Treatflow.",
      },
    ],
  },
  related: {
    items: [
      { href: { page: "appointment-calendar" }, title: "Terminkalender", description: "Auslastung im Alltag steuern" },
      { href: { page: "client-records" }, title: "Kundenverwaltung", description: "Historie und Umsatz je Kunde" },
      { href: { page: "newsletter" }, title: "Newsletter", description: "Buchungen und Umsatz je Newsletter" },
    ],
  },
  cta: {
    title: "Bereit für klare Zahlen?",
    description: "14 Tage kostenlos testen – die Statistiken sind von Anfang an dabei.",
    secondary: { label: "Preise ansehen", href: { page: "pricing" } },
  },
};
