import { TREATFLOW_PRICING as P, formatEur } from "@/lib/treatflow-pricing";
import { buildVsContent } from "./vs-builder";

export const treatflowVsTreatwell = buildVsContent({
  id: "treatwell",
  seoKey: "treatflow-vs-treatwell",
  title: "Treatwell Kosten & Provision 2026: Treatflow im Vergleich",
  description:
    "Treatwell oder Treatflow? Marktplatz mit Provision auf Neukunden vs. eigene Studio-Software zum Festpreis. Kosten, Funktionen, Kasse, Formulare – ehrlich verglichen, mit Quellen.",
  keywords: ["Treatflow vs Treatwell", "Treatwell Alternative", "Treatwell Kosten", "Treatwell Provision", "Treatwell Preise"],
  published: "2025-03-01",
  modified: "2026-12-14",
  intro:
    "Treatwell ist Marktplatz und Salon-Software in einem: Neue Kundinnen finden dich auf der Plattform, dafür fällt auf Neukunden Provision an. Treatflow ist eigenständige Studio-Software ohne Marktplatz und ohne Provision.",
  answer:
    "Treatwell kombiniert einen großen Marktplatz mit der Salon-Software Treatwell Connect: Abo ab 39 € pro Monat plus Provision auf Neukunden, die über den Marktplatz kommen (Höhe laut individueller Partnervereinbarung). Treatflow ist kein Marktplatz: Buchungen laufen über deinen eigenen Link ohne Provision, dafür sind Formulare mit Unterschrift, Behandlungsdoku, NiSV und eine Kasse für DE und AT enthalten. Treatwell lohnt sich, wenn du laufend Neukunden über die Plattform brauchst.",
  keyPoints: [
    "Treatwell: Starter 39 €, Advanced (mit Kasse) 49 € pro Monat + 7,50 € TSE-Gebühr; Provision auf Marktplatz-Neukunden, Folgebuchungen 0 %",
    `Treatflow: Basic ${formatEur(P.basic.monthly)}, Booking ${formatEur(P.booking.monthly)} pro Monat, keine Provision, kein Marktplatz`,
    "Treatwell bringt Neukunden über den Marktplatz – das kann Treatflow nicht",
    "Treatflow: Formulare mit Unterschrift je Leistung, Behandlungsdoku, NiSV; bei Treatwell Beratungsbögen ohne genannte Unterschrift",
    "Kasse: Treatwell mit TSE für DE; RKSV für AT laut Website nicht erwähnt. Treatflow: DE (TSE) und AT (RKSV)",
  ],
  areas: {
    termine: ["Treatwell: digitaler Kalender mit unbegrenzten Teammitgliedern, Dienstplänen, Warteliste; Buchung über Marktplatz, eigene Website, Instagram, Facebook und Google."],
    doku: ["Treatwell: Kundenhistorie mit Buchungen, Vorlieben, Allergien, DSGVO-Einwilligungen und Notizen wie Farbformeln. Fotos in der Kundenakte und NiSV werden nicht genannt."],
    formulare: ["Treatwell: Beratungsbögen (Allergien, Vorlieben) lassen sich verschicken; eine digitale Unterschrift wird nicht ausdrücklich genannt."],
    kasse: ["Treatwell: Kasse im Tarif Advanced mit fiskaly-Cloud-TSE (7,50 € TSE-Gebühr) für Deutschland. Für Österreich nennt Treatwell nur eine „TSE-Gebühr“; RKSV, FinanzOnline und DEP werden nicht erwähnt."],
    integrationen: ["Treatwell: Treatwell Pay über Stripe (Kartenleser 0,79 % + 0,20 €, online 2 %, Kartenlesegerät 199 €), Google-Unternehmensprofil, Social-Media-Buttons."],
    datenschutz: ["Treatwell: Verarbeitung nach DSGVO, Daten bleiben Eigentum des Salons; Serverstandort laut Website nicht angegeben."],
    support: ["Treatwell: Help Center, Rückruf innerhalb von 48 Stunden; Import von Kundendaten durch Treatwell."],
    preise: ["Treatwell: Starter 39 €, Advanced 49 € pro Monat + 7,50 € TSE-Gebühr, zzgl. MwSt.; jährlich günstiger. Provision auf Marktplatz-Neukunden je nach Standort, Folgebuchungen über den Marktplatz und Buchungen über eigene Kanäle provisionsfrei. Kündigung mit 30 Tagen Frist."],
  },
  costNote:
    "Treatwell laut Preisseite: 39 € bzw. 49 € pro Monat, also 468 € bzw. 588 € im Jahr, mit Kasse plus 90 € TSE-Gebühr. Dazu kommt die Provision auf Marktplatz-Neukunden. Beispiel zum Selbstrechnen: 10 Neukunden im Monat × 80 € erster Termin × dein Provisionssatz laut Partnervereinbarung.",
  competitorStrengths: [
    "Großer europäischer Marktplatz für Neukunden",
    "Folgebuchungen über den Marktplatz ohne Provision",
    "Unbegrenzt Teammitglieder ohne Aufpreis",
    "Kasse mit TSE, Kartenzahlung und Tap to Pay",
    "Apps für iOS und Android",
  ],
  competitorLimits: [
    "Provision auf Neukunden, Satz nicht öffentlich",
    "RKSV für AT laut Website nicht erwähnt",
    "Fotos und digitale Unterschrift laut Website nicht angegeben",
    "Studio-Profil steht neben der Konkurrenz",
  ],
  fitTreatflow: ["du vor allem Stammkundschaft hast", "keine Provision anfallen soll", "Formulare, Doku und NiSV wichtig sind", "du in Österreich eine RKSV-Kasse brauchst"],
  fitCompetitor: ["du laufend viele Neukunden brauchst", "dein Studio neu ist", "sich die Provision durch Folgebuchungen rechnet", "Doku-Funktionen nebensächlich sind"],
  faq: [
    { question: "Was kostet Treatwell?", answer: "Laut Treatwell-Preisseite kostet Starter 39 € und Advanced (mit Kasse) 49 € pro Monat plus 7,50 € TSE-Gebühr. Dazu kommt Provision auf Neukunden über den Marktplatz; die Höhe steht in der individuellen Partnervereinbarung (Stand Dezember 2026)." },
    { question: "Nimmt Treatflow Provision?", answer: `Nein. Treatflow kostet einen festen Monatspreis ab ${formatEur(P.basic.monthly)}, ${P.vatNote}. Es gibt keine Provision pro Buchung, egal über welchen Kanal.` },
    { question: "Bringt Treatflow mir Neukunden wie Treatwell?", answer: "Nein. Treatflow ist kein Marktplatz. Neukunden kommen über deinen Buchungslink auf Website, Instagram und Google. Wer stark auf Marktplatz-Neukunden angewiesen ist, fährt mit Treatwell oder einem anderen Marktplatz besser." },
    { question: "Hat Treatwell digitale Einwilligungen mit Unterschrift?", answer: "Treatwell beschreibt Beratungsbögen und DSGVO-Einwilligungen in der Kundenhistorie. Eine digitale Unterschrift auf Formularen wird auf der Website nicht ausdrücklich genannt. Treatflow hat Anamnese, Aufklärung und Einwilligung mit Unterschrift, je Leistung automatisch verschickt." },
    { question: "Kann ich von Treatwell zu Treatflow wechseln?", answer: "Ja. Wir übernehmen deine Kundendaten und richten deinen Buchungslink ein, den du auf Website, Instagram und Google setzt. Einen Wechselbonus gibt es auf Anfrage." },
  ],
  related: [
    { href: "/treatwell-alternative", label: "Treatwell-Alternativen" },
    { href: "/treatflow-vs-beautinda", label: "Treatflow vs. Beautinda" },
    { href: "/treatflow-vs-fresha", label: "Treatflow vs. Fresha" },
    { href: "/online-buchungen", label: "Online-Buchung" },
    { href: "/preise", label: "Preise" },
  ],
});
