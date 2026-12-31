import { TREATFLOW_PRICING as P, formatEur } from "@/lib/treatflow-pricing";
import { buildVsContent } from "./vs-builder";

export const treatflowVsPabau = buildVsContent({
  id: "pabau",
  title: "Treatflow vs. Pabau 2026: Vergleich für Ästhetik",
  description:
    "Treatflow oder Pabau? Klinik-Software vs. Studio-Software mit offenen Preisen: Formulare, NiSV-Doku, Kasse mit TSE und RKSV, Standorte – mit Quellen.",
  keywords: ["Treatflow vs Pabau", "Pabau Alternative", "Pabau Kosten", "Pabau Deutsch", "Pabau Erfahrungen"],
  published: "2026-12-14",
  modified: "2026-12-22",
  intro:
    "Pabau ist eine sehr umfangreiche Klinik-Software, gegründet in Großbritannien, für Kliniken vom Einzelarzt bis zur Gruppe. Treatflow ist für Kosmetik-, Laser- und Ästhetikstudios in DACH gebaut. Ehrlich verglichen:",
  answer:
    "Pabau deckt klinische Abläufe sehr breit ab: Patientenakte, Injektionsdiagramme mit Chargen, über 40 Formularvorlagen, Multi-Standort, viele Integrationen und Zertifizierungen wie SOC 2 und ISO 27001; Preise gibt es nach einer Demo. Treatflow hat offene Preise ab " +
    formatEur(P.basic.monthly) +
    " pro Monat, eine Kasse mit TSE (DE) und RKSV (AT), NiSV-Vorlagen und persönlichen Support auf Deutsch. Für Klinikgruppen mit vielen Standorten passt Pabau, für Studios und Praxen in DACH mit Kassenpflicht eher Treatflow.",
  keyPoints: [
    "Pabau: Tarife nach Nutzerzahl, Preise nur nach Demo, Jahresabo bis zu 20 % günstiger; keine allgemeine Testphase genannt",
    `Treatflow: Basic ${formatEur(P.basic.monthly)}, Booking ${formatEur(P.booking.monthly)}, Kasse +${formatEur(P.pos.monthly)} pro Monat, ${P.trialDays} Tage Test`,
    "Pabau: Injektionsdiagramme mit Produkt, Menge, Chargennummer; Multi-Standort; offene API",
    "Kasse: Treatflow mit TSE und RKSV; bei Pabau werden TSE und RKSV nicht erwähnt",
    "Treatflow: NiSV-Vorlagen und Laserparameter; NiSV nennt Pabau nicht",
    "Treatflow hat noch wenige öffentliche Bewertungen, Pabau deutlich mehr",
  ],
  areas: {
    termine: ["Pabau: Termine nach Mitarbeitern, Räumen und Geräten, Online-Selbstbuchung, Patientenportal zum Verschieben, Warteliste."],
    doku: ["Pabau: Patientenakte mit Vorher-Nachher-Fotos; Injektionen werden in Behandlungsdiagramme eingezeichnet, mit Produkt, Menge und Chargennummer. Für Chargen und Verfallsdaten im Lager verweist Pabau auf ein eigenes Supply-Chain-System."],
    formulare: ["Pabau: über 40 Vorlagen (Einwilligung, Krankengeschichte), Drag-and-drop-Builder, KI-Import aus PDF oder Foto, Einwilligungen je Leistung automatisch vor dem Termin."],
    kasse: ["Pabau: Kasse und Pabau Pay (laut FAQ für Praxen in USA und UK genannt); TSE (DE) und RKSV (AT) werden auf der Website nicht erwähnt."],
    integrationen: ["Pabau: u. a. Google Calendar, Xero, Stripe, Klarna, HubSpot, WhatsApp, Zapier; offene APIs und Webhooks. Hier ist Pabau deutlich breiter aufgestellt."],
    datenschutz: ["Pabau: AVV nach Art. 28 DSGVO, Drittlandübertragungen mit Standardvertragsklauseln, SOC 2 und ISO 27001; Serverstandort nicht angegeben."],
    support: ["Pabau: Live-Support, Hilfe-Center, Academy, Datenmigration durch Pabau, Einrichtung meist 7–14 Arbeitstage; Supportsprache nicht angegeben."],
    preise: ["Pabau: Tarife Solo, Team, Medium, Group, Enterprise nach Nutzerzahl, pro Standort; Beträge nur nach Demo; Jahresabo bis zu 20 % günstiger."],
  },
  costNote:
    "Pabau nennt auf der Preisseite keine Beträge, nur Tarife nach Nutzerzahl. Für einen fairen Vergleich lass dir ein Angebot pro Standort geben und rechne Zahlungs-, SMS- und Einrichtungskosten mit ein.",
  competitorStrengths: ["Sehr breiter Funktionsumfang für Kliniken", "Injektionsdiagramme mit Chargen", "Multi-Standort mit Reporting", "Viele Integrationen, offene API", "SOC 2, ISO 27001"],
  competitorLimits: ["Preise nur nach Demo", "Keine allgemeine Testphase genannt", "TSE/RKSV nicht erwähnt", "NiSV nicht erwähnt"],
  fitTreatflow: ["du ein Studio oder eine kleine Praxis in DACH führst", "du eine Kasse nach KassenSichV oder RKSV brauchst", "du offene Preise und eine Testphase willst", "Kosmetik und Ästhetik bei dir zusammenkommen"],
  fitCompetitor: ["du eine Klinik oder Klinikgruppe mit mehreren Standorten führst", "du viele Integrationen und eine API brauchst", "klinische Tiefe wichtiger ist als Einfachheit"],
  faq: [
    { question: "Was kostet Pabau?", answer: "Pabau nennt auf der deutschen Preisseite keine Beträge; die Tarife richten sich nach der Nutzerzahl und gelten pro Standort. Den Preis gibt es nach einer Demo (Stand Dezember 2026)." },
    { question: "Was kostet Treatflow?", answer: `Basic ${formatEur(P.basic.monthly)}, Booking ${formatEur(P.booking.monthly)} pro Monat (jährlich ${formatEur(P.basic.yearlyPerMonth)} bzw. ${formatEur(P.booking.yearlyPerMonth)}), Kasse ${formatEur(P.pos.monthly)} plus ${formatEur(P.pos.setup)} Einrichtung, ${P.vatNote}.` },
    { question: "Ist Treatflow nur eine Einstiegslösung?", answer: "Pabau beschreibt Treatflow im eigenen Vergleich so. Für Klinikgruppen mit vielen Standorten ist Pabau tatsächlich breiter aufgestellt. Für Studios und Praxen in DACH deckt Treatflow aber den ganzen Alltag ab: Kalender mit Räumen, Anamnese und Einwilligung mit Unterschrift, NiSV-Doku, nachträgliche Arzt-Unterschrift, Workflows und eine Kasse mit TSE und RKSV." },
    { question: "Hat Pabau eine Kasse mit TSE oder RKSV?", answer: "Auf der Pabau-Website werden TSE (DE) und RKSV (AT) nicht erwähnt (Stand Dezember 2026). Treatflow hat beides als Add-on zum Booking-Plan." },
    { question: "Seit wann gibt es Treatflow?", answer: "Die Software gibt es seit 2024. Sie wird in Salzburg (Österreich) entwickelt." },
    { question: "Hat Treatflow eine Stripe-Anbindung?", answer: "Ja. Treatflow Pay läuft über Stripe und kassiert Anzahlungen oder den vollen Preis bei der Online-Buchung. Kartenzahlung vor Ort läuft in der Kasse über SumUp oder Stripe Terminal." },
    { question: "Werden Formulare in Treatflow automatisch Behandlungen zugeordnet?", answer: "Ja. Formulare werden Leistungen zugeordnet und nach der Buchung automatisch per WhatsApp oder E-Mail verschickt." },
    { question: "Hat Treatflow Multi-Standort?", answer: "Kein eigenes Modul: Ein zweiter Standort bekommt einen eigenen Account. Für Klinikgruppen mit vielen Standorten ist Pabau oder Clinicminds die bessere Wahl." },
  ],
  related: [
    { href: "/aesthetische-medizin-software", label: "Software für ästhetische Medizin" },
    { href: "/treatflow-alternative", label: "Alternativen zu Treatflow" },
    { href: "/treatflow-erfahrungen", label: "Treatflow Erfahrungen" },
    { href: "/preise", label: "Preise" },
  ],
});
