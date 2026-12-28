import { TREATFLOW_PRICING as P, formatEur } from "@/lib/treatflow-pricing";
import type { ComparisonContent } from "./types";
import { TREATFLOW_PROS_CONS, areaSections } from "./treatflow-facts";

export const freshaAlternative: ComparisonContent = {
  path: "/fresha-alternative",
  meta: {
    title: "Fresha Alternative 2026: 5 Alternativen für DACH",
    description:
      "Fresha Alternative mit deutschem Support, TSE-/RKSV-Kasse und EU-Hosting? Treatflow, Shore, Salonkee, Timely und Beautinda im fairen Vergleich – mit Preisen und Quellen.",
    keywords: ["Fresha Alternative", "Alternative zu Fresha", "Fresha Alternativen", "Fresha Kosten", "Fresha TSE", "Fresha Deutschland"],
  },
  breadcrumb: "Fresha-Alternativen",
  dates: { published: "2026-12-14", modified: "2026-12-14" },
  hero: {
    eyebrow: "Alternativen zu Fresha",
    title: "Fresha-Alternativen:",
    highlight: "für Studios in Deutschland und Österreich",
    intro:
      "Fresha ist günstig und hat einen großen internationalen Marktplatz. Wer eine Kasse mit TSE oder RKSV, Support auf Deutsch oder Behandlungsdoku braucht, findet Alternativen, die stärker auf DACH ausgerichtet sind.",
  },
  answer: {
    question: "Was ist eine gute Alternative zu Fresha in Deutschland und Österreich?",
    text: "Für Kosmetik-, Laser-, PMU- und Ästhetikstudios in DACH ist Treatflow eine naheliegende Fresha-Alternative: Support auf Deutsch, Daten in Frankfurt, Kasse mit TSE (DE) und RKSV (AT) und Formulare plus Behandlungsdoku am Termin. Shore bietet ebenfalls eine Kasse für DE und AT; wer weiter einen Marktplatz will, schaut sich Salonkee oder Beautinda an.",
  },
  keyPoints: [
    "Fresha: ab 8,95 € pro Teammitglied, großer Marktplatz, Formulare mit Unterschrift – TSE und RKSV werden auf den offiziellen Seiten nicht erwähnt",
    `Treatflow: Kasse DE/AT, Support auf Deutsch, EU-Server, keine Provision, ab ${formatEur(P.basic.monthly)}/Monat`,
    "Shore: Kasse DE/AT, Marketing, Server in Frankfurt",
    "Salonkee und Beautinda: Marktplätze mit Fokus auf DACH bzw. Benelux",
    "Timely: starke Beratungsformulare, aber laut Hilfe-Center nur auf Englisch",
  ],
  table: {
    title: "Fresha und Alternativen im Schnellvergleich",
    intro: "Alle Angaben zu anderen Anbietern stammen von deren Websites (Quelle per Symbol, Liste am Ende der Seite).",
    competitors: ["fresha", "shore", "salonkee", "timely", "beautinda"],
  },
  alternatives: {
    title: "5 Alternativen zu Fresha",
    intro: "Worauf es beim Wechsel meist ankommt: Kasse nach deutschem bzw. österreichischem Recht, deutscher Support und Datenschutz.",
    items: [
      {
        id: "treatflow",
        heading: "1. Treatflow – DACH-Software mit Doku und Kasse",
        forWhom: "Kosmetik-, Laser-, PMU- und Ästhetikstudios in Deutschland, Österreich und der Schweiz",
        text: [
          "Treatflow wird in Österreich entwickelt, Daten liegen in Frankfurt, Support läuft persönlich auf Deutsch. Die Kasse ist in Deutschland TSE-, in Österreich RKSV-konform. ",
          { text: "Treatflow und Fresha im Detail", href: "/treatflow-vs-fresha" },
          ".",
        ],
        strengths: ["Kasse TSE (DE) und RKSV (AT)", "Formulare je Leistung automatisch, NiSV-Doku", "Support auf Deutsch, EU-Server"],
        limits: ["Teurer als Fresha für sehr kleine Teams", "Kein Marktplatz, keine SMS"],
        link: { href: "/treatflow-vs-fresha", label: "Treatflow vs. Fresha" },
      },
      {
        id: "shore",
        heading: "2. Shore – Termine, Kasse und Marketing aus Deutschland",
        forWhom: "Salons und Studios vieler Branchen",
        text: "Shore aus München hat feste Preise ohne Provision, eine Kasse mit TSE und RKSV (über fiskaltrust) und Server in Frankfurt.",
        strengths: ["Kasse DE und AT", "Marketing-Funktionen", "Server in Frankfurt"],
        limits: ["Ab 49,90 €/Monat regulär", "Formulare mit Unterschrift laut Website nicht angegeben"],
        link: { href: "/shore-alternative", label: "Shore-Alternativen" },
      },
      {
        id: "salonkee",
        heading: "3. Salonkee – Marktplatz mit lokalem Support",
        forWhom: "Salons, die einen Marktplatz behalten, aber lokalen Support wollen",
        text: "Salonkee aus Luxemburg betreibt einen Marktplatz in AT, DE und Benelux und bietet Onboarding und Datenübernahme. Die Kasse ist laut Website mit TSE ausgestattet.",
        strengths: ["Marktplatz mit Kunden-App", "Formulare, Einwilligungen, Fotos", "Lokales Onboarding"],
        limits: ["Ab 59 €/Monat", "RKSV auf der AT-Kassenseite nicht erwähnt"],
        link: { href: "/treatflow-vs-salonkee", label: "Treatflow vs. Salonkee" },
      },
      {
        id: "timely",
        heading: "4. Timely – starke Beratungsformulare",
        forWhom: "Englischsprachige Teams mit Fokus auf Beratungsformulare",
        text: "Timely Consult bietet Beratungs- und Einwilligungsformulare mit digitaler Unterschrift. Laut Hilfe-Center gibt es Timely derzeit nur auf Englisch, Daten liegen in den USA und Australien.",
        strengths: ["Formulare mit Unterschrift", "Keine Vertragsbindung", "SMS-Kontingent inklusive"],
        limits: ["Nur Englisch", "TSE/RKSV nicht erwähnt", "Hosting USA/Australien"],
        link: { href: "/treatflow-vs-timely", label: "Treatflow vs. Timely" },
      },
      {
        id: "beautinda",
        heading: "5. Beautinda – Marktplatz aus Deutschland",
        forWhom: "Studios, die günstig starten und einen deutschsprachigen Marktplatz nutzen wollen",
        text: "Beautinda aus Essen hat einen kostenlosen Einstiegsplan, Server in Frankfurt und nennt 0 % Provision. Für Österreich liegt laut Beautinda derzeit keine RKSV-Genehmigung vor.",
        strengths: ["Free-Plan", "Marktplatz DE/AT/CH", "WhatsApp-Support 7 Tage"],
        limits: ["Formulare mit Unterschrift erst im VIP-Plan", "RKSV in AT derzeit nicht"],
        link: { href: "/treatflow-vs-beautinda", label: "Treatflow vs. Beautinda" },
      },
    ],
  },
  sections: areaSections({
    termine: ["Fresha: Kalender mit Teamspalten, Ressourcen, Gruppenbuchungen, Warteliste und Dienstplanung; Buchung über Marktplatz, Website, Google und Social Media. Hier ist Fresha sehr vollständig."],
    doku: ["Fresha: Kundenprofile und Formulare; eine Fotodokumentation in der Kundenakte nennt Fresha auf der Website nicht ausdrücklich."],
    formulare: ["Fresha: Kundenformulare mit Unterschriftsfeldern für Kundin und Mitarbeiter, gesperrt nach der Unterschrift – in allen Plänen enthalten."],
    kasse: ["Fresha: Kasse und Kassenbuch sind vorhanden; TSE (Deutschland) und RKSV (Österreich) werden auf den offiziellen Fresha-Seiten nicht erwähnt. Kläre das vor dem Einsatz mit deiner Steuerberatung."],
    integrationen: ["Fresha: Fresha Payments (1,29 % + 0,20 €), eigenes Terminal, Xero als Add-on, Google und Meta-Pixel."],
    datenschutz: ["Fresha: Fresha listet u. a. AWS, Snowflake und Google in den USA als Unterauftragsverarbeiter, abgesichert über Standardvertragsklauseln."],
    support: ["Fresha: E-Mail, Chat, Telefon nur im Team-Plan; deutschsprachiger Support wird auf der Website nicht angegeben."],
    preise: ["Fresha: Selbstständig 12,95 €/Monat, Team 8,95 € pro buchbarem Teammitglied, exkl. MwSt.; SMS/WhatsApp über 20 freie Nachrichten hinaus 0,11 € bzw. 0,11–0,22 €; viele Funktionen als Add-on."],
  }),
  costs: {
    title: "Jahreskosten im Vergleich",
    intro: "Treatflow-Preise im ersten Jahr, monatlich vs. jährlich gezahlt.",
    notes: [
      "Fresha laut Preisseite: ein Team mit 3 buchbaren Mitarbeitern zahlt 3 × 8,95 € = 26,85 € pro Monat, also rund 322 € im Jahr – plus Zahlungsgebühren, Nachrichten über das Freikontingent und Add-ons. Für sehr kleine Teams ist Fresha damit günstiger als Treatflow. Treatflow kostet pro Studio, nicht pro Mitarbeiter.",
    ],
  },
  prosCons: {
    title: "Stärken und Grenzen",
    items: [
      TREATFLOW_PROS_CONS,
      {
        name: "Fresha",
        strengths: [
          "Sehr günstiger Einstieg, Abrechnung pro Teammitglied",
          "Großer internationaler Marktplatz und Kunden-App",
          "Keine Mindestlaufzeit",
          "Formulare mit Unterschrift, Lager, Mitgliedschaften",
          "Günstige Zahlungsgebühren",
        ],
        limits: [
          "TSE/RKSV auf den offiziellen Seiten nicht erwähnt",
          "Deutschsprachiger Support nicht angegeben",
          "US-Unterauftragsverarbeiter",
          "Viele Funktionen als kostenpflichtige Add-ons",
        ],
      },
    ],
  },
  fit: {
    title: "Für wen passt was?",
    items: [
      { name: "Treatflow", points: ["Studios in DE/AT mit Kassenpflicht", "Wenn Doku, NiSV und Formulare wichtig sind", "Wenn Support auf Deutsch zählt"] },
      { name: "Bei Fresha bleiben", points: ["Sehr kleine Teams mit kleinem Budget", "Wenn der Marktplatz viele Neukunden bringt", "Wenn keine Registrierkasse nötig ist"] },
      { name: "Andere Alternative", points: ["Marktplatz in DACH: Beautinda, Salonkee", "Kasse + Marketing: Shore"] },
    ],
  },
  switching: {
    title: "Von Fresha zu Treatflow wechseln",
    intro: "Kundendaten übernehmen wir aus deinem Fresha-Export oder einer CSV-Datei, Leistungen und Formulare richten wir mit dir ein.",
  },
  faq: [
    {
      question: "Ist Fresha in Deutschland TSE-konform?",
      answer: "Auf den offiziellen Fresha-Seiten werden Kasse und Kassenbuch beschrieben, TSE (KassenSichV) und RKSV aber nicht erwähnt (Stand Dezember 2026). Treatflow hat eine Kasse mit TSE für Deutschland und RKSV für Österreich.",
    },
    {
      question: "Ist Fresha wirklich kostenlos?",
      answer: "Nein. Laut Preisseite kostet Fresha 12,95 € pro Monat für Selbstständige bzw. 8,95 € pro buchbarem Teammitglied, dazu Zahlungsgebühren, Nachrichten über das Freikontingent und Add-ons.",
    },
    {
      question: "Ist Treatflow teurer als Fresha?",
      answer: `Für sehr kleine Teams ja. Treatflow kostet ${formatEur(P.booking.monthly)} pro Monat für Booking pro Studio, unabhängig von der Teamgröße, ${P.vatNote}. Dafür sind Formulare, Behandlungsdoku, NiSV-Vorlagen und deutscher Support enthalten.`,
    },
    {
      question: "Gibt es eine Fresha-Alternative mit Support auf Deutsch?",
      answer: "Ja, z. B. Treatflow (persönlicher Support vom Gründer), Shore, Salonkee und Beautinda. Bei Fresha wird deutschsprachiger Support auf der Website nicht angegeben.",
    },
    {
      question: "Kann ich meine Fresha-Daten übernehmen?",
      answer: "Ja. Wir übernehmen Kundendaten aus deinem Fresha-Export oder einer CSV-/Excel-Datei.",
    },
  ],
  related: [
    { href: "/treatflow-vs-fresha", label: "Treatflow vs. Fresha" },
    { href: "/treatwell-alternative", label: "Treatwell-Alternativen" },
    { href: "/treatflow-vs-salonkee", label: "Treatflow vs. Salonkee" },
    { href: "/kassensystem-kosmetikstudio", label: "Kassensystem" },
    { href: "/preise", label: "Preise" },
  ],
};
