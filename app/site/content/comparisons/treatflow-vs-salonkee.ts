import { TREATFLOW_PRICING as P, formatEur } from "@/lib/treatflow-pricing";
import { buildVsContent } from "./vs-builder";

export const treatflowVsSalonkee = buildVsContent({
  id: "salonkee",
  title: "Treatflow vs. Salonkee 2026: Vergleich für AT und DE",
  description:
    "Treatflow oder Salonkee? Marktplatz mit Software vs. Studio-Software ohne Marktplatz: Formulare, Doku, Kasse mit TSE/RKSV, Erinnerungen, Multi-Standort, Preise – mit Quellen.",
  keywords: ["Treatflow vs Salonkee", "Salonkee Alternative", "Salonkee Kosten", "Salonkee Österreich", "Salonkee RKSV"],
  published: "2026-12-14",
  modified: "2026-12-14",
  intro:
    "Salonkee aus Luxemburg verbindet Salon-Software mit einem Marktplatz in Österreich, Deutschland und Benelux. Treatflow ist Studio-Software ohne Marktplatz mit Fokus auf Behandlungen.",
  answer:
    "Salonkee bietet Software plus Marktplatz (salonkee.at/.de) mit Kunden-App, Behandlungsformulare, digitale Einwilligungen, Fotos und im Paket PRO mehrere Standorte – ab 59 € pro Monat, mit Kasse ab 89 €. Auf der österreichischen Kassenseite nennt Salonkee TSE und Elster, aber nicht RKSV. Treatflow hat keinen Marktplatz, ist günstiger, bringt NiSV-Vorlagen und eine RKSV-Kasse über fiskaly mit DEP7-Export mit.",
  keyPoints: [
    "Salonkee: GO 59 €, SMART (mit Kasse) 89 €, PRO (Multi-Standort) 119 € pro Monat; Netto/Brutto nicht angegeben",
    `Treatflow: Basic ${formatEur(P.basic.monthly)}, Booking ${formatEur(P.booking.monthly)}, Kasse +${formatEur(P.pos.monthly)} pro Monat, ${P.vatNote}`,
    "Salonkee hat einen Marktplatz mit Kunden-App, Treatflow nicht",
    "Beide: Formulare, Einwilligungen und Vorher-Nachher-Fotos",
    "Kasse AT: Treatflow RKSV-konform; bei Salonkee auf der AT-Kassenseite nicht erwähnt",
    "Erinnerungen: Salonkee per SMS; Treatflow per WhatsApp und E-Mail",
  ],
  areas: {
    termine: ["Salonkee: Kalender mit Mitarbeiterplänen, Online-Buchung 24/7, Google-Buchung, Buchung über die Salonkee-Plattform; Anzahlungsregeln je Kundengruppe."],
    doku: ["Salonkee: Kundenprofil mit Formularantworten und Vorher-Nachher-Fotos in jeder Kundenakte."],
    formulare: ["Salonkee: eigene Behandlungsformulare gestalten und verschicken, digitale Einwilligungsformulare."],
    kasse: ["Salonkee: Kasse ab Paket SMART mit TSE über fiskaly, DSFinV-K-Export und Elster-Meldung. Auf der österreichischen Kassenseite werden RKSV, FinanzOnline und Signaturerstellungseinheit nicht erwähnt."],
    integrationen: ["Salonkee: Google „Book online“, Salonkee Payments (35 €/Monat) mit Terminal und Tap to Pay."],
    datenschutz: ["Salonkee: DSGVO-konform laut Website; Serverstandort und AVV werden nicht angegeben."],
    support: ["Salonkee: mehrsprachig per Chat, E-Mail und Telefon, 2–4 Stunden Schulung, Datenübernahme durch das Team."],
    preise: ["Salonkee: GO 59 €, SMART 89 €, PRO 119 € pro Monat in DE, AT und BE; Salonkee Payments 35 €, Website-Builder 39 €. Netto/Brutto, Laufzeit und Testphase stehen nicht auf der Preisseite."],
  },
  costNote:
    "Salonkee laut Preisseite: SMART mit Kasse 89 € pro Monat, also 1.068 € im Jahr, mit Salonkee Payments plus 420 €. Treatflow Booking + Kasse liegt darunter.",
  competitorStrengths: ["Marktplatz mit Kunden-App in AT/DE/Benelux", "Formulare, Einwilligungen, Fotos", "Mehrere Standorte (PRO)", "Lokales Onboarding und Datenübernahme", "Treuepunkte, Abos, Gutscheine"],
  competitorLimits: ["RKSV auf der AT-Kassenseite nicht erwähnt", "Konditionen für Marktplatz-Buchungen nicht angegeben", "Netto/Brutto und Laufzeit nicht angegeben", "NiSV nicht erwähnt"],
  fitTreatflow: ["du in Österreich eine RKSV-Kasse brauchst", "du keinen Marktplatz willst", "NiSV-Doku wichtig ist", "du WhatsApp statt SMS nutzen willst"],
  fitCompetitor: ["du Neukunden über einen Marktplatz gewinnen willst", "du mehrere Standorte führst", "du Treuepunkte und Abos brauchst"],
  faq: [
    { question: "Ist die Kasse von Salonkee RKSV-konform?", answer: "Auf der österreichischen Kassenseite von Salonkee werden TSE und die Elster-Meldung genannt, RKSV und FinanzOnline aber nicht (Stand Dezember 2026). Frag im Zweifel direkt bei Salonkee nach. Treatflow ist RKSV-konform über fiskaly mit DEP7-Export." },
    { question: "Was kostet Salonkee?", answer: "Laut Preisseite GO 59 €, SMART 89 € und PRO 119 € pro Monat in Deutschland, Österreich und Belgien; Add-ons wie Salonkee Payments kommen dazu." },
    { question: "Hat Treatflow einen Marktplatz wie Salonkee?", answer: "Nein. Treatflow ist kein Marktplatz; Kundinnen buchen über deinen eigenen Buchungslink ohne Provision." },
    { question: "Kann ich von Salonkee zu Treatflow wechseln?", answer: "Ja. Wir übernehmen Kundendaten und richten Formulare und Kasse mit dir ein – am einfachsten zum Monats- oder Jahresanfang." },
  ],
  related: [
    { href: "/registrierkasse-kosmetikstudio-oesterreich", label: "RKSV-Kasse Österreich" },
    { href: "/shore-alternative", label: "Shore-Alternativen" },
    { href: "/treatwell-alternative", label: "Treatwell-Alternativen" },
    { href: "/preise", label: "Preise" },
  ],
});
