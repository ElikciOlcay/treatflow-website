import { TREATFLOW_PRICING as P, formatEur } from "@/lib/treatflow-pricing";
import type { ComparisonContent } from "./types";
import { TREATFLOW_PROS_CONS, areaSections } from "./treatflow-facts";

export const studiolutionAlternative: ComparisonContent = {
  path: "/studiolution-alternative",
  meta: {
    title: "studiolution Alternative 2026: 4 Alternativen",
    description:
      "studiolution Alternative für Kosmetik, Laser und PMU gesucht? Treatflow, Shore, Salonkee und Phorest im Vergleich: Formulare, Doku, RKSV-Kasse, Erinnerungen, Preise. Mit Quellen.",
    keywords: ["studiolution Alternative", "Alternative zu studiolution", "studiolution Kosmetikstudio", "studiolution Erfahrungen", "studiolution Kosten"],
  },
  breadcrumb: "studiolution-Alternativen",
  dates: { published: "2026-12-14", modified: "2026-12-14" },
  hero: {
    eyebrow: "Alternativen zu studiolution",
    title: "studiolution-Alternativen:",
    highlight: "wenn Doku und Formulare wichtiger werden",
    intro:
      "studiolution ist günstig und bei Friseuren verbreitet. Für Kosmetik-, Laser- und PMU-Studios kommen oft Anforderungen dazu, die eine Friseur-Software nicht im Fokus hat: digitale Einwilligung, Behandlungsdoku, NiSV oder eine RKSV-Kasse in Österreich.",
  },
  answer: {
    question: "Was ist eine gute Alternative zu studiolution?",
    text: "Für Kosmetik-, Laser-, PMU- und Ästhetikstudios ist Treatflow eine naheliegende studiolution-Alternative: Anamnese und Einwilligung mit digitaler Unterschrift, Behandlungsdoku mit NiSV-Vorlagen und eine Kasse für Deutschland (TSE) und Österreich (RKSV). studiolution bleibt günstiger und hat einen Filialmanager; Shore, Salonkee und Phorest sind weitere Optionen mit Kasse.",
  },
  keyPoints: [
    "studiolution: ab 22,95 €/Monat netto nach Mitarbeiterzahl, Filialmanager, eigener Marktplatz, Kasse mit TSE für Deutschland",
    "Eine RKSV-Kasse für Österreich und digitale Unterschrift werden auf der studiolution-Website nicht erwähnt",
    `Treatflow: Formulare mit Unterschrift, Doku, NiSV, Kasse DE und AT, WhatsApp-Erinnerungen – ab ${formatEur(P.basic.monthly)}/Monat`,
    "Shore und Phorest: Kasse für DE und AT; Salonkee: Marktplatz mit Formularen",
  ],
  table: {
    title: "studiolution und Alternativen im Schnellvergleich",
    competitors: ["studiolution", "shore", "salonkee", "phorest"],
  },
  alternatives: {
    title: "4 Alternativen zu studiolution",
    intro: "Je nach Schwerpunkt deines Studios.",
    items: [
      {
        id: "treatflow",
        heading: "1. Treatflow – für Kosmetik, Laser, PMU und Ästhetik",
        forWhom: "Studios mit Behandlungen, die dokumentiert und eingewilligt werden müssen",
        text: ["Formulare gehen je Leistung automatisch vorab raus, Doku und Fotos hängen am Termin, Laserparameter je Sitzung für die NiSV. ", { text: "Treatflow und studiolution im Detail", href: "/treatflow-vs-studiolution" }, "."],
        strengths: ["Digitale Unterschrift, NiSV-Vorlagen", "Kasse DE (TSE) und AT (RKSV)", "WhatsApp- und E-Mail-Erinnerungen ohne SMS-Paket"],
        limits: ["Teurer als studiolution", "Kein Filialmanager, kein Marktplatz"],
        link: { href: "/treatflow-vs-studiolution", label: "Treatflow vs. studiolution" },
      },
      {
        id: "shore",
        heading: "2. Shore – Termine, Kasse, Marketing",
        forWhom: "Salons, die mehr Marketing-Funktionen wollen",
        text: "Shore hat eine Kasse für DE und AT, Marketing-Funktionen und Ressourcenplanung.",
        strengths: ["Kasse DE und AT", "Marketing", "Ressourcen"],
        limits: ["Teurer als studiolution", "Formulare mit Unterschrift nicht angegeben"],
        link: { href: "/shore-alternative", label: "Shore-Alternativen" },
      },
      {
        id: "salonkee",
        heading: "3. Salonkee – mit Formularen und Marktplatz",
        forWhom: "Beauty-Salons, die Formulare und einen Marktplatz wollen",
        text: "Salonkee hat Behandlungsformulare, digitale Einwilligungen, Fotos und einen Marktplatz mit Kunden-App.",
        strengths: ["Formulare und Fotos", "Marktplatz", "Multi-Standort (PRO)"],
        limits: ["Ab 59 €/Monat", "RKSV auf der AT-Kassenseite nicht erwähnt"],
        link: { href: "/treatflow-vs-salonkee", label: "Treatflow vs. Salonkee" },
      },
      {
        id: "phorest",
        heading: "4. Phorest – für größere Salons",
        forWhom: "Premium-Salons und Filialbetriebe",
        text: "Phorest bietet starkes Marketing, Kasse für DE und AT und kostenlosen Datenumzug; Preise auf Anfrage.",
        strengths: ["Marketing und eigene App", "Kasse DE und AT", "Filialbetriebe"],
        limits: ["Preise auf Anfrage", "Keine Testphase"],
        link: { href: "/treatflow-vs-phorest", label: "Treatflow vs. Phorest" },
      },
    ],
  },
  sections: areaSections({
    termine: ["studiolution: digitales Terminbuch mit Mitarbeitern und Ressourcen (Räume, Kabinen, Geräte), Online-Buchung inkl. Google, Warteliste."],
    doku: ["studiolution: Kundenkartei mit Historie, Notizen, Dateien und Vorher-Nachher-Bildern; unbegrenzter Bilder-Upload mit studiolution Pro. Ein eigenes Behandlungsdoku- oder NiSV-Modul nennt studiolution nicht."],
    formulare: ["studiolution: individuelle Fragebögen in der Kundenverwaltung; Einverständnisse lassen sich als Dokument ablegen. Eine digitale Unterschrift wird auf der Website nicht genannt."],
    kasse: ["studiolution: Kasse im Tarif „Uschi & Klaus“ mit fiskaly-TSE (6,95 €/Monat) und DSFinV-K für Deutschland. RKSV, FinanzOnline oder DEP werden nicht erwähnt; studiolution Pay ist laut Hilfe nicht in Österreich verfügbar."],
    integrationen: ["studiolution: Google-Buchung, DATEV-/Excel-Export, studiolution Pay (in DE)."],
    support: ["studiolution: Telefon, E-Mail, kostenlose Einrichtung, Datenimport und Online-Schulungen."],
    preise: ["studiolution: Termine ab 22,95 €/Monat (jährlich) bzw. 27,95 € (monatlich), mit Kasse ab 32,95 € bzw. 37,95 € für einen Mitarbeiter; jeder weitere +2,95 €, Flatrate ab 8; TSE 6,95 €, SMS 2,50 € + 0,07 € pro SMS; netto."],
  }),
  costs: {
    title: "Jahreskosten im Vergleich",
    intro: "Treatflow-Preise im ersten Jahr, monatlich vs. jährlich gezahlt.",
    notes: ["studiolution laut Preisseite: ein Studio mit 3 Mitarbeitern zahlt mit Kasse bei jährlicher Abrechnung 32,95 € + 2 × 2,95 € + 6,95 € TSE = 45,80 € pro Monat, also rund 550 € im Jahr, plus SMS. studiolution ist damit günstiger – Treatflow enthält dafür Formulare mit Unterschrift, Behandlungsdoku, NiSV und eine Kasse auch für Österreich."],
  },
  prosCons: {
    title: "Stärken und Grenzen",
    items: [
      TREATFLOW_PROS_CONS,
      {
        name: "studiolution",
        strengths: ["Günstig, Preis nach Mitarbeiterzahl", "Keine Einrichtungsgebühr, 30 Tage Test", "Filialmanager inklusive", "Eigener Marktplatz", "Eigenes Zahlungsterminal (DE)"],
        limits: ["Digitale Unterschrift und NiSV laut Website nicht angegeben", "RKSV für AT nicht erwähnt", "Erinnerungen per SMS kostenpflichtig"],
      },
    ],
  },
  fit: {
    title: "Für wen passt was?",
    items: [
      { name: "Treatflow", points: ["Kosmetik-, Laser-, PMU- und Ästhetikstudios", "Studios in Österreich mit Kassenpflicht", "Wenn Einwilligung und Doku digital sein sollen"] },
      { name: "Bei studiolution bleiben", points: ["Friseure und Barbershops", "Kleines Budget, mehrere Filialen", "Wenn Doku eine kleine Rolle spielt"] },
      { name: "Andere Alternative", points: ["Marketing: Shore, Phorest", "Marktplatz: Salonkee"] },
    ],
  },
  switching: {
    title: "Von studiolution zu Treatflow wechseln",
    intro: "Kundendaten übernehmen wir aus deinem studiolution-Export oder einer Excel-/CSV-Datei.",
  },
  faq: [
    { question: "Ist studiolution für Kosmetikstudios geeignet?", answer: "Ja, studiolution nennt Kosmetikstudios als Zielgruppe. Für Studios mit Einwilligungen, Behandlungsdoku oder NiSV-Pflichten fehlen auf der Website aber Angaben zu digitaler Unterschrift und NiSV." },
    { question: "Hat studiolution eine RKSV-Kasse für Österreich?", answer: "Auf der studiolution-Website wird die Kasse mit TSE und KassenSichV für Deutschland beschrieben; RKSV, FinanzOnline und DEP werden nicht erwähnt (Stand Dezember 2026). Treatflow hat eine RKSV-Kasse über fiskaly." },
    { question: "Ist studiolution günstiger als Treatflow?", answer: `Ja. studiolution startet bei 22,95 € pro Monat netto für einen Mitarbeiter. Treatflow kostet ${formatEur(P.basic.monthly)} (Basic) bzw. ${formatEur(P.booking.monthly)} (Booking) pro Monat und Studio, ${P.vatNote}.` },
    { question: "Kann ich von studiolution zu Treatflow wechseln?", answer: "Ja. Wir übernehmen die Kundendaten und richten Leistungen, Formulare und Buchungsseite mit dir ein. Einen Wechselbonus gibt es auf Anfrage." },
  ],
  related: [
    { href: "/treatflow-vs-studiolution", label: "Treatflow vs. studiolution" },
    { href: "/shore-alternative", label: "Shore-Alternativen" },
    { href: "/registrierkasse-kosmetikstudio-oesterreich", label: "RKSV-Kasse Österreich" },
    { href: "/nisv-dokumentation", label: "NiSV-Dokumentation" },
    { href: "/preise", label: "Preise" },
  ],
};
