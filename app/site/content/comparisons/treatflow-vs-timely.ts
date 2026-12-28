import { TREATFLOW_PRICING as P, formatEur } from "@/lib/treatflow-pricing";
import { buildVsContent } from "./vs-builder";

export const treatflowVsTimely = buildVsContent({
  id: "timely",
  title: "Treatflow vs. Timely 2026: Vergleich auf Deutsch",
  description:
    "Treatflow oder Timely? Sprache, Hosting, Beratungsformulare, Kasse mit TSE/RKSV, Erinnerungen und Preise pro Mitarbeiter – ehrlich verglichen, mit Quellen.",
  keywords: ["Treatflow vs Timely", "Timely Alternative", "Timely Deutsch", "Timely Kosten", "Timely Software"],
  published: "2025-03-01",
  modified: "2026-12-14",
  intro:
    "Timely aus Neuseeland ist eine ausgereifte Salon-Software mit starken Beratungsformularen. Für Studios in Deutschland und Österreich sind Sprache, Hosting und Kasse die entscheidenden Unterschiede.",
  answer:
    "Timely hat sehr gute Beratungs- und Einwilligungsformulare mit Unterschrift (Timely Consult), SMS-Kontingente und keine Vertragsbindung. Laut Hilfe-Center gibt es Timely derzeit aber nur auf Englisch, Daten liegen in den USA und Australien, und TSE bzw. RKSV werden nicht erwähnt. Treatflow ist komplett auf Deutsch, hostet in Frankfurt und hat eine Kasse für DE und AT.",
  keyPoints: [
    "Timely: 26 / 39 / 47 USD pro Mitarbeiter und Monat (Region Europa), 14 Tage Test, keine Vertragsbindung",
    `Treatflow: Basic ${formatEur(P.basic.monthly)}, Booking ${formatEur(P.booking.monthly)} pro Studio und Monat`,
    "Sprache: Timely laut Hilfe-Center nur Englisch; Treatflow Deutsch (App in 8 Sprachen)",
    "Hosting: Timely USA und Australien; Treatflow EU-Server in Frankfurt",
    "Kasse: Treatflow mit TSE und RKSV; bei Timely nicht erwähnt",
    "Erinnerungen: Timely SMS und E-Mail; Treatflow WhatsApp und E-Mail",
  ],
  areas: {
    termine: ["Timely: Online-Kalender mit Mitarbeitern und Dienstplänen, Online-Buchung 24/7, Reserve with Google (nicht bei mehreren Standorten), Warteliste ab Elevate."],
    doku: ["Timely: Kundenhistorie mit Fotos, Notizen und Dokumenten (ab Elevate)."],
    formulare: ["Timely: Timely Consult mit eigenen Beratungs- und Einwilligungsformularen, Versand per SMS/E-Mail oder am iPad, digitale Unterschrift; automatischer Versand ab Innovate. Hier ist Timely stark."],
    kasse: ["Timely: POS mit Belegdrucker und Kassenlade; TSE und RKSV werden auf der Website nicht erwähnt."],
    integrationen: ["Timely: TimelyPay (u. a. in DE, AT, CH), Square, Tap to Pay on iPhone, Reserve with Google, Instagram/Facebook."],
    datenschutz: ["Timely: laut Datenschutzerklärung Hosting in den USA und in Australien."],
    support: ["Timely: Help Center und Support-Team; laut Hilfe-Center ist Timely derzeit nur auf Englisch verfügbar."],
    preise: ["Timely: Region Europa 26 USD (Build), 39 USD (Elevate), 47 USD (Innovate) pro Mitarbeiter und Monat inkl. 100/200/350 SMS. Keine Neukundengebühren, keine Verträge."],
  },
  costNote:
    "Timely laut Preisseite: 3 Mitarbeiter im Paket Elevate (mit Formularen) = 3 × 39 USD = 117 USD pro Monat. Treatflow rechnet pro Studio ab – mit mehreren Mitarbeitern ist Treatflow meist günstiger.",
  competitorStrengths: ["Ausgereifte Formulare mit Unterschrift (Timely Consult)", "Keine Vertragsbindung", "SMS-Kontingent inklusive", "Mehrere Standorte möglich", "Große internationale Kundenbasis"],
  competitorLimits: ["Laut Hilfe-Center nur Englisch", "Hosting in USA und Australien", "TSE/RKSV nicht erwähnt", "Preis pro Mitarbeiter, in USD"],
  fitTreatflow: ["dein Team auf Deutsch arbeiten will", "Daten in der EU liegen sollen", "du eine Kasse für DE oder AT brauchst", "NiSV-Doku wichtig ist"],
  fitCompetitor: ["dein Team Englisch spricht", "Beratungsformulare im Mittelpunkt stehen", "du keine Registrierkasse brauchst", "du SMS-Erinnerungen willst"],
  faq: [
    { question: "Gibt es Timely auf Deutsch?", answer: "Laut Timely-Hilfe-Center wird Timely derzeit nur auf Englisch angeboten (Stand Dezember 2026). Treatflow ist komplett auf Deutsch." },
    { question: "Wo speichert Timely die Daten?", answer: "Laut Timely-Datenschutzerklärung in den USA und in Australien. Treatflow speichert auf EU-Servern in Frankfurt." },
    { question: "Hat Timely eine TSE-Kasse?", answer: "Timely beschreibt POS-Hardware, erwähnt TSE und RKSV aber nicht. Treatflow hat eine Kasse mit TSE (DE) und RKSV (AT)." },
    { question: "Kann ich von Timely zu Treatflow wechseln?", answer: "Ja. Wir übernehmen Kundendaten aus deinem Timely-Export oder einer CSV-Datei und bauen deine Formulare in Treatflow nach." },
  ],
  related: [
    { href: "/fresha-alternative", label: "Fresha-Alternativen" },
    { href: "/formulare", label: "Digitale Formulare" },
    { href: "/kassensystem-kosmetikstudio", label: "Kassensystem" },
    { href: "/preise", label: "Preise" },
  ],
});
