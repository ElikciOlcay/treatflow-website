import { TREATFLOW_PRICING as P, formatEur } from "@/lib/treatflow-pricing";
import { buildVsContent } from "./vs-builder";

export const treatflowVsPhorest = buildVsContent({
  id: "phorest",
  title: "Treatflow vs. Phorest 2026: Vergleich für Studios",
  description:
    "Treatflow oder Phorest? Offene Preise vs. Preise auf Anfrage, Testphase, Formulare, Doku, Kasse DE/AT, Marketing und Filialen – fair verglichen, mit Quellen.",
  keywords: ["Treatflow vs Phorest", "Phorest Alternative", "Phorest Kosten", "Phorest Preise", "Phorest Erfahrungen"],
  published: "2026-12-14",
  modified: "2026-12-14",
  intro:
    "Phorest aus Irland richtet sich an Premium-Salons und Filialbetriebe und ist stark im Marketing. Treatflow ist für Einzelstudios und kleine Teams mit Behandlungen gebaut.",
  answer:
    "Phorest ist eine umfangreiche Software für Premium-Salons und Filialbetriebe mit starkem Marketing (Werbemanager, Treueprogramm, eigene Salon-App) und Kasse für DE und AT; Preise gibt es nur auf Anfrage, eine Testphase nicht. Treatflow hat offene Preise ab " +
    formatEur(P.basic.monthly) +
    " pro Monat, 14 Tage Test, Formulare mit Unterschrift, Behandlungsdoku und NiSV. Für Filialketten mit Marketing-Fokus passt Phorest, für Einzelstudios mit Doku-Bedarf Treatflow.",
  keyPoints: [
    "Phorest: Preise nur auf Anfrage (Kickstart, Power, Power+), keine Testphase, nur Demo",
    `Treatflow: offene Preise (Booking ${formatEur(P.booking.monthly)}/Monat), ${P.trialDays} Tage Test ohne Kreditkarte`,
    "Beide: Kasse für Deutschland (TSE) und Österreich (RKSV)",
    "Phorest: digitale Formulare ab Power, Foto-Doku und Face Mapping als Add-on; Treatflow: Formulare, Fotos und Doku in Basic",
    "Phorest ist stärker im Marketing und für Filialen; Treatflow hat kein Multi-Standort-Modul",
  ],
  areas: {
    termine: ["Phorest: Kalender, Buchungen und Personalverwaltung, Online-Buchung über Website, eigene Salon-App und Social Media."],
    doku: ["Phorest: Add-on „Premium Documentation“ mit Bildspeicher, Vorher-Nachher-Vergleich und Face Mapping."],
    formulare: ["Phorest: digitale Kundenformulare ab dem Paket Power; eine Unterschrift wird auf der deutschen Seite nicht ausdrücklich genannt."],
    kasse: ["Phorest: in Deutschland Cloud-TSE, die Meldung ans Finanzamt übernimmt Phorest; in Österreich RKSV über fiskaltrust mit FinanzOnline-Meldungen."],
    integrationen: ["Phorest: PhorestPay mit Kartenterminal, Online-Shop, Online-Gutscheine; weitere Integrationen nennt die Website nicht."],
    datenschutz: ["Phorest: Hosting bei AWS in der EU (Dublin), DSGVO, AVV verfügbar."],
    support: ["Phorest: deutschsprachig per Telefon und E-Mail, Help Center, Phorest Academy, kostenloser Datenumzug."],
    preise: ["Phorest: Preise nur auf Anfrage; Pakete Kickstart, Power und Power+ mit unterschiedlichem SMS-Kontingent. Ein 24-Monats-Vertrag wird im Zusammenhang mit einer Masterclass erwähnt."],
  },
  costNote:
    "Phorest nennt auf seiner Preisseite keine Beträge – für einen echten Vergleich lass dir ein Angebot schicken und rechne SMS, TSE-Abo, Kartenterminal und Add-ons mit ein.",
  competitorStrengths: ["Starkes Marketing: Werbemanager, Leads, Treueprogramm, eigene App", "Ausgelegt für Premium-Salons und Filialbetriebe", "Kasse für DE und AT", "Kostenloser Datenumzug, Support auf Deutsch"],
  competitorLimits: ["Preise nur auf Anfrage", "Keine kostenlose Testphase", "Foto-Doku als Add-on", "NiSV laut Website nicht angegeben"],
  fitTreatflow: ["du ein Einzelstudio oder kleines Team bist", "du offene Preise und eine Testphase willst", "Doku und NiSV wichtig sind"],
  fitCompetitor: ["du mehrere Filialen führst", "Marketing und Kundenbindung im Mittelpunkt stehen", "du eine eigene Salon-App möchtest"],
  faq: [
    { question: "Was kostet Phorest?", answer: "Phorest nennt auf seiner deutschen Preisseite keine Beträge; Preise gibt es nach einer Demo auf Anfrage (Stand Dezember 2026)." },
    { question: "Kann ich Phorest kostenlos testen?", answer: "Laut Phorest gibt es keine kostenlose Testphase, nur eine Demo. Treatflow kannst du 14 Tage kostenlos und ohne Kreditkarte testen." },
    { question: "Haben beide eine Kasse für Österreich?", answer: "Ja. Phorest nutzt fiskaltrust, Treatflow fiskaly – beide mit FinanzOnline-Anmeldung." },
    { question: "Kann ich von Phorest zu Treatflow wechseln?", answer: "Ja. Wir übernehmen deine Kundendaten und richten Formulare und Buchungsseite mit dir ein. Einen Wechselbonus gibt es auf Anfrage." },
  ],
  related: [
    { href: "/shore-alternative", label: "Shore-Alternativen" },
    { href: "/treatflow-vs-pabau", label: "Treatflow vs. Pabau" },
    { href: "/treatflow-alternative", label: "Alternativen zu Treatflow" },
    { href: "/preise", label: "Preise" },
  ],
});
