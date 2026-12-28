import { TREATFLOW_PRICING as P, formatEur } from "@/lib/treatflow-pricing";
import { buildVsContent } from "./vs-builder";

export const treatflowVsFresha = buildVsContent({
  id: "fresha",
  seoKey: "treatflow-vs-fresha",
  title: "Treatflow vs. Fresha 2026: Vergleich für DACH-Studios",
  description:
    "Treatflow oder Fresha? Kosten pro Teammitglied vs. Studio-Festpreis, Marktplatz, Formulare, Kasse mit TSE/RKSV, Support auf Deutsch, Datenschutz – fair verglichen, mit Quellen.",
  keywords: ["Treatflow vs Fresha", "Fresha Alternative", "Fresha Kosten", "Fresha TSE", "Fresha Deutschland"],
  published: "2025-03-01",
  modified: "2026-12-14",
  intro:
    "Fresha ist eine internationale Salon-Software mit großem Marktplatz und günstigem Preis pro Teammitglied. Treatflow ist auf Studios in Deutschland, Österreich und der Schweiz ausgerichtet. Hier die Unterschiede.",
  answer:
    "Fresha ist günstig (ab 8,95 € pro buchbarem Teammitglied), hat einen großen Marktplatz und Formulare mit Unterschrift; TSE und RKSV werden auf den offiziellen Seiten aber nicht erwähnt, deutschsprachiger Support ebenfalls nicht. Treatflow kostet pro Studio, bringt eine Kasse mit TSE (DE) und RKSV (AT), Behandlungsdoku mit NiSV-Vorlagen und persönlichen Support auf Deutsch mit. Für sehr kleine Teams ohne Kassenpflicht ist Fresha günstiger.",
  keyPoints: [
    "Fresha: Selbstständig 12,95 €, Team 8,95 € pro Teammitglied und Monat, exkl. MwSt.; viele Add-ons",
    `Treatflow: Basic ${formatEur(P.basic.monthly)}, Booking ${formatEur(P.booking.monthly)} pro Studio und Monat`,
    "Fresha hat einen großen internationalen Marktplatz, Treatflow keinen",
    "Kasse: Treatflow mit TSE und RKSV; bei Fresha auf den offiziellen Seiten nicht erwähnt",
    "Beide haben Formulare mit digitaler Unterschrift; Treatflow zusätzlich NiSV-Vorlagen und Doku per Sprachnotiz",
    "Support: Treatflow persönlich auf Deutsch; bei Fresha Deutsch nicht angegeben",
  ],
  areas: {
    termine: ["Fresha: Kalender mit Teamspalten, Ressourcen, Gruppenbuchungen, Einwirkzeiten, Warteliste, Dienstplanung; Buchung über Marktplatz, Website, Google, Social Media."],
    doku: ["Fresha: Kundenprofile, Formulare und Patch-Tests; eine Fotodokumentation nennt Fresha auf der Website nicht ausdrücklich."],
    formulare: ["Fresha: Kundenformulare mit Unterschriftsfeldern für Kundin und Mitarbeiter, Client-Modus am Gerät, gesperrt nach Unterschrift."],
    kasse: ["Fresha: Kasse und Kassenbuch vorhanden; TSE (KassenSichV) und RKSV werden auf den offiziellen Seiten nicht erwähnt."],
    integrationen: ["Fresha: Fresha Payments (1,29 % + 0,20 €, Klarna 3,49 % + 0,50 €), Terminal ab 7,95 €/Monat oder 119 €, Xero (Add-on), Meta-Pixel, Google."],
    datenschutz: ["Fresha: Unterauftragsverarbeiter u. a. AWS, Snowflake und Google in den USA mit Standardvertragsklauseln; Data Protection Addendum vorhanden."],
    support: ["Fresha: E-Mail, Chat, Telefon nur im Team-Plan; kostenpflichtige Migrationspakete für größere Partner."],
    preise: ["Fresha: Selbstständig 12,95 €, Team 8,95 € pro buchbarem Teammitglied und Monat, exkl. MwSt.; 20 SMS/WhatsApp pro Monat frei, danach 0,11 € bzw. 0,11–0,22 €; Add-ons wie KI-Rezeption, Kundenbindung oder Smart Website extra. Keine Mindestlaufzeit, 7 Tage Test."],
  },
  costNote:
    "Fresha laut Preisseite: 3 buchbare Teammitglieder × 8,95 € = 26,85 € pro Monat (rund 322 € im Jahr), dazu Zahlungsgebühren, Nachrichten über das Freikontingent und Add-ons. Für kleine Teams ist Fresha also günstiger. Treatflow rechnet pro Studio ab, ab mehreren Teammitgliedern und mit Add-ons gleicht sich das an.",
  competitorStrengths: [
    "Sehr günstiger Einstieg pro Teammitglied",
    "Großer internationaler Marktplatz mit Kunden-App",
    "Keine Mindestlaufzeit",
    "Formulare mit Unterschrift, Lager, Mitgliedschaften",
    "Günstige Zahlungsgebühren, eigenes Terminal",
  ],
  competitorLimits: [
    "TSE/RKSV auf offiziellen Seiten nicht erwähnt",
    "Deutschsprachiger Support nicht angegeben",
    "US-Unterauftragsverarbeiter",
    "Viele Funktionen als Add-ons",
  ],
  fitTreatflow: ["du in DE oder AT eine Kasse nach KassenSichV bzw. RKSV brauchst", "Doku und NiSV wichtig sind", "du Support auf Deutsch willst", "dein Team mehrere Mitarbeiter hat"],
  fitCompetitor: ["du allein oder mit sehr kleinem Team arbeitest", "der Marktplatz dir Neukunden bringt", "du keine Registrierkasse brauchst", "Englisch kein Problem ist"],
  faq: [
    { question: "Ist Fresha kostenlos?", answer: "Nein. Laut Fresha-Preisseite kostet Fresha 12,95 € pro Monat für Selbstständige und 8,95 € pro buchbarem Teammitglied im Team-Plan, exkl. MwSt., dazu Zahlungsgebühren und Add-ons." },
    { question: "Hat Fresha eine TSE-Kasse?", answer: "Auf den offiziellen Fresha-Seiten wird eine Kasse mit Kassenbuch beschrieben, TSE und RKSV aber nicht erwähnt (Stand Dezember 2026). Treatflow hat eine Kasse mit TSE für Deutschland und RKSV für Österreich." },
    { question: "Was ist günstiger, Treatflow oder Fresha?", answer: `Für kleine Teams Fresha. Treatflow kostet ${formatEur(P.booking.monthly)} pro Monat für Booking pro Studio, ${P.vatNote}. Fresha kostet 8,95 € pro Teammitglied plus Add-ons und Gebühren.` },
    { question: "Bietet Treatflow einen Marktplatz wie Fresha?", answer: "Nein. Treatflow ist kein Marktplatz; Kundinnen buchen über deinen eigenen Buchungslink, ohne Provision." },
    { question: "Kann ich von Fresha zu Treatflow wechseln?", answer: "Ja. Wir übernehmen Kundendaten aus deinem Fresha-Export oder einer CSV-Datei. Einen Wechselbonus gibt es auf Anfrage." },
  ],
  related: [
    { href: "/fresha-alternative", label: "Fresha-Alternativen" },
    { href: "/treatflow-vs-treatwell", label: "Treatflow vs. Treatwell" },
    { href: "/kosmetikstudio-software-kostenlos", label: "Kostenlose Kosmetikstudio-Software" },
    { href: "/kassensystem-kosmetikstudio", label: "Kassensystem" },
    { href: "/preise", label: "Preise" },
  ],
});
