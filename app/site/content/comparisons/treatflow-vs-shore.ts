import { TREATFLOW_PRICING as P, formatEur } from "@/lib/treatflow-pricing";
import { buildVsContent } from "./vs-builder";

export const treatflowVsShore = buildVsContent({
  id: "shore",
  title: "Treatflow vs. Shore 2026: Vergleich für Kosmetikstudios",
  description:
    "Treatflow oder Shore? Ehrlicher Vergleich für Kosmetik-, Laser- und PMU-Studios: Formulare, Behandlungsdoku, NiSV, Kasse DE/AT, Erinnerungen, Preise und Jahreskosten – mit Quellen.",
  keywords: ["Treatflow vs Shore", "Shore Alternative", "Shore Kosmetikstudio", "Shore Software Vergleich", "Shore Kosten"],
  published: "2025-03-01",
  modified: "2026-12-14",
  intro:
    "Shore ist eine verbreitete Termin- und Kassensoftware aus München für viele Branchen. Treatflow ist auf Studios mit Behandlungen spezialisiert. Hier siehst du, wo die Unterschiede liegen – und wann Shore die bessere Wahl ist.",
  answer:
    "Shore deckt Terminbuchung, Kasse (TSE und RKSV) und Marketing für viele Branchen ab und speichert Notizen, Behandlungshistorie und Fotos im Kundenprofil. Treatflow ist auf Kosmetik-, Laser-, PMU- und Ästhetikstudios ausgerichtet: Anamnese, Aufklärung und Einwilligung mit digitaler Unterschrift gehen je Leistung automatisch raus, dazu NiSV-Vorlagen und Laserparameter je Sitzung. Wer vor allem Marketing-Funktionen braucht, ist bei Shore gut aufgehoben; wer Formulare und Doku digital will, eher bei Treatflow.",
  keyPoints: [
    "Beide: Online-Buchung ohne Provision, Kasse für Deutschland (TSE) und Österreich (RKSV), Server in Frankfurt",
    "Shore: Kundenprofile mit Notizen, Behandlungshistorie, Vorher-Nachher-Fotos; Formulare mit Unterschrift und NiSV laut Website nicht angegeben",
    "Treatflow: Formulare mit digitaler Unterschrift je Leistung automatisch, NiSV-Vorlagen, Doku per Sprachnotiz",
    "Shore: E-Mail, SMS und WhatsApp (über Superchat); Treatflow: WhatsApp und E-Mail, keine SMS",
    `Preis: Shore Booking regulär 49,90 €/Monat netto; Treatflow Booking ${formatEur(P.booking.monthly)}/Monat inkl. Formularen und Doku`,
    "Shore hat mehr Marketing-Funktionen und eine Website als Zusatz",
  ],
  areas: {
    termine: ["Shore: Online-Kalender mit Mitarbeiter- und Ressourcenplanung (Räume, Geräte, Tische) und Online-Buchung über Website, Google, Instagram und Facebook. In diesem Bereich sind beide gut aufgestellt."],
    doku: ["Shore: Kundenprofile mit Notizen, Behandlungshistorie, Vorher-Nachher-Fotos und eigenen Feldern, z. B. Allergien oder Kontraindikationen. Eine NiSV-Dokumentation mit Laserparametern nennt Shore auf seiner Website nicht."],
    formulare: ["Shore: Digitale Anamnese- und Einwilligungsformulare mit Unterschrift werden auf der Kosmetik-Seite von Shore nicht erwähnt."],
    kasse: ["Shore: Shore Kasse für iPad und PC mit Cloud-TSE (9 €/Monat extra), GoBD und DATEV-Export; in Österreich RKSV über fiskaltrust mit Registrierung bei FinanzOnline."],
    integrationen: ["Shore: Google (Suche, Maps, Kalender), Instagram, Facebook, PayPal, DATEV, WhatsApp über Superchat. Kartenzahlung laut Website mit max. 1,35 % Gebühr."],
    datenschutz: ["Shore: zertifizierte Server in Frankfurt, AVV in der Software, DSGVO."],
    support: ["Shore: Telefon, E-Mail, Help Center; Import von Kundenlisten mit Hilfe des Teams und Datenexport mit einem Klick."],
    preise: ["Shore: Booking 49,90 €, Booking + Marketing 69,90 €, Kasse 49,90 €, All-in-One 119,90 € pro Monat netto, in den ersten 12 Monaten rabattiert; SMS 0,10 € pro Stück. Monatliche Verträge mit 14 Tagen Frist oder Jahresverträge mit automatischer Verlängerung."],
  },
  costNote:
    "Shore laut Preisseite (netto): Booking regulär 49,90 €/Monat (rund 599 €/Jahr), im ersten Jahr rabattiert ab 39,90 €/Monat. Termine plus Kasse liegen mit All-in-One regulär bei 119,90 €/Monat, dazu Cloud-TSE 9 €/Monat und SMS nach Verbrauch. Welche Preisreihe für monatliche bzw. jährliche Zahlung gilt, siehst du direkt auf der Shore-Preisseite.",
  competitorStrengths: [
    "Buchung, Kasse (TSE/RKSV) und Marketing aus einer Hand",
    "Ressourcenplanung für Räume, Geräte, Tische",
    "Marketing: E-Mail-Kampagnen, Google-Bewertungen, Website als Zusatz",
    "Große Kundenbasis über viele Branchen",
    "Datenexport mit einem Klick",
  ],
  competitorLimits: [
    "Formulare mit Unterschrift laut Website nicht angegeben",
    "NiSV laut Website nicht angegeben",
    "SMS kostenpflichtig, WhatsApp nur über Superchat",
    "Jahresverträge verlängern sich automatisch",
  ],
  fitTreatflow: [
    "du ein Kosmetik-, Laser-, PMU- oder Ästhetikstudio führst",
    "Anamnese, Einwilligung und Doku digital sein sollen",
    "du NiSV-pflichtige Behandlungen anbietest",
    "du persönlichen Support vom Gründer schätzt",
  ],
  fitCompetitor: [
    "du hauptsächlich Termine, Kasse und Marketing brauchst",
    "du SMS-Erinnerungen willst",
    "du eine Website direkt vom Software-Anbieter möchtest",
    "Formulare auf Papier für dich passen",
  ],
  switchIntro:
    "Du musst nichts selbst exportieren: Wir übernehmen deine Kundendaten aus Shore – auch über deine Shore-Zugangsdaten – und richten Leistungen, Formulare und Buchungsseite mit dir ein. Am einfachsten wechselst du zum Ende deiner Shore-Laufzeit.",
  faq: [
    { question: "Was ist der Unterschied zwischen Treatflow und Shore?", answer: "Shore ist Termin-, Kassen- und Marketing-Software für viele Branchen. Treatflow ist auf Studios mit Behandlungen spezialisiert und bringt digitale Anamnese, Einwilligung mit Unterschrift, Behandlungsdoku und NiSV-Vorlagen mit. Beide haben eine Kasse für Deutschland und Österreich." },
    { question: "Hat Shore eine Behandlungsdokumentation?", answer: "Shore speichert laut eigener Website Notizen, Behandlungshistorie, Vorher-Nachher-Fotos und eigene Felder im Kundenprofil. Digitale Formulare mit Unterschrift und eine NiSV-Dokumentation werden dort nicht erwähnt (Stand Dezember 2026)." },
    { question: "Ist Shore günstiger als Treatflow?", answer: `Shore Booking kostet laut Preisseite regulär 49,90 € pro Monat netto, im ersten Jahr rabattiert ab 39,90 €. Treatflow Booking kostet ${formatEur(P.booking.monthly)} pro Monat (jährlich ${formatEur(P.booking.yearlyPerMonth)}), ${P.vatNote}, inklusive Formularen und Doku.` },
    { question: "Kann ich von Shore zu Treatflow wechseln?", answer: "Ja. Wir übernehmen deine Kundendaten aus Shore – auch über deine Zugangsdaten – oder aus einer CSV-Datei. Einen Wechselbonus gibt es auf Anfrage." },
    { question: "Hat Treatflow SMS-Erinnerungen?", answer: "Nein. Treatflow erinnert per WhatsApp und E-Mail. Shore bietet SMS (0,10 € pro SMS), E-Mail und WhatsApp über Superchat." },
    { question: "Haben beide eine RKSV-Kasse für Österreich?", answer: "Ja. Shore nutzt laut Hilfe-Center fiskaltrust, Treatflow fiskaly – jeweils mit FinanzOnline-Anmeldung. Treatflow erstellt zusätzlich DEP7-Export sowie Monats- und Jahresbeleg automatisch." },
  ],
  related: [
    { href: "/shore-alternative", label: "Shore-Alternativen" },
    { href: "/treatflow-vs-studiolution", label: "Treatflow vs. studiolution" },
    { href: "/formulare", label: "Digitale Formulare" },
    { href: "/nisv-dokumentation", label: "NiSV-Dokumentation" },
    { href: "/preise", label: "Preise" },
  ],
});
