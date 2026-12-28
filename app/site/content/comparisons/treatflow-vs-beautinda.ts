import { TREATFLOW_PRICING as P, formatEur } from "@/lib/treatflow-pricing";
import { buildVsContent } from "./vs-builder";

export const treatflowVsBeautinda = buildVsContent({
  id: "beautinda",
  title: "Treatflow vs. Beautinda 2026: ehrlicher Vergleich",
  description:
    "Treatflow oder Beautinda? Marktplatz mit Free-Plan vs. Studio-Software ohne Marktplatz: Formulare, Doku, Kasse DE/AT, Erinnerungen, Preise – mit Quellen.",
  keywords: ["Treatflow vs Beautinda", "Beautinda Alternative", "Beautinda Kosten", "Beautinda Erfahrungen"],
  published: "2026-12-14",
  modified: "2026-12-14",
  intro:
    "Beautinda aus Essen kombiniert einen Marktplatz in DACH mit Salon-Software und einem kostenlosen Einstiegsplan. Treatflow ist reine Studio-Software ohne Marktplatz.",
  answer:
    "Beautinda ist Marktplatz und Software in einem: Free-Plan, Pro 19,90 € und VIP 39,90 € pro Monat netto, laut Anbieter ohne Provision, Formulare mit Unterschrift erst im VIP-Plan, Kasse mit TSE (+9 €); für Österreich liegt laut Beautinda derzeit keine RKSV-Genehmigung vor. Treatflow hat keinen Marktplatz, dafür Formulare und Doku schon in Basic, NiSV-Vorlagen und eine Kasse für DE und AT.",
  keyPoints: [
    "Beautinda: Free 0 €, Pro 19,90 €, VIP 39,90 € pro Monat netto; TSE +9 €/Monat",
    `Treatflow: Basic ${formatEur(P.basic.monthly)}, Booking ${formatEur(P.booking.monthly)}, Kasse +${formatEur(P.pos.monthly)} pro Monat`,
    "Beautinda hat einen Marktplatz (beautinda.de/.at/.ch), Treatflow nicht",
    "Formulare mit Unterschrift: Beautinda im VIP-Plan, Treatflow ab Basic",
    "Kasse AT: Treatflow RKSV-konform; Beautinda laut eigenem Blog derzeit ohne RKSV-Genehmigung",
    "Erinnerungen: Beautinda E-Mail und SMS; Treatflow WhatsApp und E-Mail",
  ],
  areas: {
    termine: ["Beautinda: Online-Buchung 24/7 schon im Free-Plan, Teamkalender und Warteliste ab Pro, Listing auf dem Marktplatz."],
    doku: ["Beautinda: Vorher-Nachher-Bilder, Dokumente und Kundenkategorien in der Kundenakte (Pro)."],
    formulare: ["Beautinda: Anamnese und Einverständnis digital unterschreiben, per E-Mail-Link oder am Tablet, PDF in der Kundenakte (VIP)."],
    kasse: ["Beautinda: Kasse mit TSE im VIP-Plan (+9 € netto/Monat), DATEV-Export. Für Österreich schreibt Beautinda im eigenen Blog, dass die RKSV-Genehmigung derzeit nicht vorliegt; eine andere Seite nennt RKSV – im Zweifel direkt nachfragen."],
    integrationen: ["Beautinda: Online-Zahlungen, Anzahlungen, Zahlungslinks, Klarna, PayPal, Tap to Pay; DATEV-Export."],
    datenschutz: ["Beautinda: Server in Frankfurt, DSGVO."],
    support: ["Beautinda: deutschsprachiger WhatsApp-Support 7 Tage die Woche, Webinare, Hilfe-Center."],
    preise: ["Beautinda: Free 0 €, Pro 19,90 €, VIP 39,90 € pro Monat netto (jährlich abgerechnet laut Startseite), TSE +9 €, Growth+ 99 €/Monat; 7 Tage Test für Pro und VIP."],
  },
  costNote:
    "Beautinda laut Preisseite: VIP mit Formularen und Kasse 39,90 € + 9 € TSE = 48,90 € pro Monat netto, also rund 587 € im Jahr, plus SMS und Zahlungsgebühren. Beautinda ist damit günstiger; Treatflow enthält dafür NiSV-Vorlagen, WhatsApp-Erinnerungen und eine RKSV-Kasse für Österreich.",
  competitorStrengths: ["Dauerhaft kostenloser Einstiegsplan", "Marktplatz mit 0 % Provision laut Anbieter", "Formulare mit Unterschrift, Vorher-Nachher-Bilder", "Server in Frankfurt", "WhatsApp-Support 7 Tage die Woche"],
  competitorLimits: ["Formulare mit Unterschrift erst im VIP-Plan", "RKSV in AT laut eigenem Blog derzeit nicht", "NiSV laut Website nicht angegeben", "Angaben zur VIP-Laufzeit auf der Preisseite uneinheitlich"],
  fitTreatflow: ["du in Österreich eine RKSV-Kasse brauchst", "NiSV-Doku wichtig ist", "du keinen Marktplatz willst", "WhatsApp-Erinnerungen dir wichtig sind"],
  fitCompetitor: ["du kostenlos starten willst", "du Neukunden über einen Marktplatz suchst", "dein Studio in Deutschland ist"],
  faq: [
    { question: "Ist Beautinda kostenlos?", answer: "Es gibt einen dauerhaft kostenlosen Free-Plan. Pro kostet 19,90 €, VIP 39,90 € pro Monat netto (Stand Dezember 2026)." },
    { question: "Hat Beautinda eine RKSV-Kasse für Österreich?", answer: "Laut einem Beitrag im Beautinda-Blog liegt die RKSV-Genehmigung für Österreich derzeit nicht vor; eine andere Beautinda-Seite nennt RKSV. Treatflow hat eine RKSV-Kasse über fiskaly." },
    { question: "Nimmt Beautinda Provision?", answer: "Laut Beautinda fällt keine Provision an, auch nicht auf Marktplatz-Neukunden. Treatflow nimmt ebenfalls keine Provision, hat aber keinen Marktplatz." },
    { question: "Kann ich von Beautinda zu Treatflow wechseln?", answer: "Ja. Wir übernehmen Kundendaten aus einem Export oder einer CSV-Datei." },
  ],
  related: [
    { href: "/treatwell-alternative", label: "Treatwell-Alternativen" },
    { href: "/treatflow-vs-salonkee", label: "Treatflow vs. Salonkee" },
    { href: "/registrierkasse-kosmetikstudio-oesterreich", label: "RKSV-Kasse Österreich" },
    { href: "/preise", label: "Preise" },
  ],
});
