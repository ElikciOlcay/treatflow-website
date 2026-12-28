import { TREATFLOW_PRICING as P, formatEur } from "@/lib/treatflow-pricing";
import { buildVsContent } from "./vs-builder";

export const treatflowVsStudiolution = buildVsContent({
  id: "studiolution",
  title: "Treatflow vs. studiolution 2026: ehrlicher Vergleich",
  description:
    "Treatflow oder studiolution? Preise nach Mitarbeiterzahl vs. Studio-Festpreis, Formulare mit Unterschrift, Behandlungsdoku, NiSV, Kasse DE/AT, Erinnerungen – mit Quellen.",
  keywords: ["Treatflow vs studiolution", "studiolution Alternative", "studiolution Kosmetikstudio", "studiolution Kosten"],
  published: "2026-12-14",
  modified: "2026-12-14",
  intro:
    "studiolution aus Nürnberg ist günstig und bei Friseuren verbreitet. Treatflow ist auf Studios mit Behandlungen spezialisiert. Beide verzichten auf Provision.",
  answer:
    "studiolution ist günstiger (ab 22,95 € pro Monat netto für einen Mitarbeiter), hat einen Filialmanager, einen eigenen Marktplatz und eine Kasse mit TSE für Deutschland. Treatflow bringt Anamnese und Einwilligung mit digitaler Unterschrift, Behandlungsdoku mit NiSV-Vorlagen, WhatsApp-Erinnerungen und eine Kasse auch für Österreich (RKSV) mit. Für Friseure mit kleinem Budget passt studiolution, für Kosmetik-, Laser- und PMU-Studios eher Treatflow.",
  keyPoints: [
    "studiolution: ab 22,95 €/Monat (jährlich) für 1 Mitarbeiter, +2,95 € je weiterem, Flatrate ab 8; Kasse ab 32,95 €, TSE 6,95 €",
    `Treatflow: Basic ${formatEur(P.basic.monthly)}, Booking ${formatEur(P.booking.monthly)}, Kasse +${formatEur(P.pos.monthly)} pro Studio und Monat`,
    "Digitale Unterschrift und NiSV nennt studiolution auf der Website nicht; Treatflow hat beides",
    "Kasse: studiolution mit TSE für DE, RKSV nicht erwähnt; Treatflow DE und AT",
    "Erinnerungen: studiolution per SMS (kostenpflichtig); Treatflow per WhatsApp und E-Mail",
    "studiolution hat Filialmanager und Marktplatz; Treatflow nicht",
  ],
  areas: {
    termine: ["studiolution: digitales Terminbuch mit Mitarbeitern und Ressourcen (Räume, Kabinen, Geräte), Online-Buchung inkl. Google-Buchung und Online-Anzahlung, Warteliste, Zeiterfassung."],
    doku: ["studiolution: Kundenkartei mit Historie, Notizen, Tags, Dateien und Vorher-Nachher-Bildern (unbegrenzte Bilder mit studiolution Pro). Ein Behandlungsdoku- oder NiSV-Modul wird nicht genannt."],
    formulare: ["studiolution: individuelle Fragebögen, Einverständnisse als Dokument ablegbar; digitale Unterschrift laut Website nicht angegeben."],
    kasse: ["studiolution: Kasse im Tarif „Uschi & Klaus“, GoBD- und KassenSichV-konform mit fiskaly-TSE, DSFinV-K- und DATEV-Export. Für Österreich werden RKSV, FinanzOnline und DEP nicht erwähnt."],
    integrationen: ["studiolution: studiolution Pay mit eigenem EC-Terminal und Online-Zahlung (laut Hilfe nicht in AT und CH), Google-Buchung, DATEV-/Excel-Export."],
    datenschutz: ["studiolution: Server in einem Rechenzentrum in Deutschland."],
    support: ["studiolution: Telefon, E-Mail, kostenlose Einrichtung, Datenimport und Online-Schulungen."],
    preise: ["studiolution: Uschi (Termine) 22,95 € jährlich / 27,95 € monatlich, Uschi & Klaus (mit Kasse) 32,95 € / 37,95 € für einen Mitarbeiter, +2,95 € je weiterem, Flatrate ab 8; TSE 6,95 €, SMS 2,50 € + 0,07 € pro SMS; netto. Monatstarif jederzeit kündbar, 30 Tage Test."],
  },
  costNote:
    "studiolution laut Preisseite: 3 Mitarbeiter mit Kasse, jährlich: 32,95 € + 2 × 2,95 € + 6,95 € TSE = 45,80 €/Monat (rund 550 €/Jahr) plus SMS. Treatflow Booking + Kasse liegt höher, enthält aber Formulare mit Unterschrift, Behandlungsdoku, NiSV und WhatsApp-Erinnerungen ohne SMS-Paket.",
  competitorStrengths: ["Günstiger Einstieg nach Mitarbeiterzahl", "Keine Einrichtungsgebühr, 30 Tage Test", "Filialmanager inklusive", "Eigener Marktplatz studiobookr.com", "Eigenes Zahlungsterminal (DE)"],
  competitorLimits: ["Digitale Unterschrift und NiSV laut Website nicht angegeben", "RKSV für AT nicht erwähnt", "studiolution Pay nicht in AT/CH", "SMS-Erinnerungen kostenpflichtig"],
  fitTreatflow: ["du Kosmetik-, Laser-, PMU- oder Ästhetikbehandlungen anbietest", "Einwilligung und Doku digital sein sollen", "dein Studio in Österreich ist", "WhatsApp statt SMS erinnern soll"],
  fitCompetitor: ["du einen Friseursalon oder Barbershop führst", "das Budget sehr knapp ist", "du mehrere Filialen hast", "du einen eigenen Marktplatz willst"],
  faq: [
    { question: "Was ist der Unterschied zwischen Treatflow und studiolution?", answer: "studiolution ist eine günstige Salon-Software mit Fokus auf Termine und Kasse in Deutschland. Treatflow ist auf Behandlungsstudios spezialisiert: Formulare mit Unterschrift, Behandlungsdoku, NiSV und eine Kasse für DE und AT." },
    { question: "Ist studiolution günstiger als Treatflow?", answer: `Ja, für kleine Teams. studiolution startet bei 22,95 € pro Monat netto für einen Mitarbeiter, Treatflow bei ${formatEur(P.basic.monthly)} pro Studio (Booking ${formatEur(P.booking.monthly)}), ${P.vatNote}.` },
    { question: "Hat studiolution eine RKSV-Kasse?", answer: "Auf der studiolution-Website wird die Kasse für Deutschland mit TSE beschrieben; RKSV wird nicht erwähnt (Stand Dezember 2026)." },
    { question: "Kann ich von studiolution zu Treatflow wechseln?", answer: "Ja. Wir übernehmen Kundendaten aus dem studiolution-Export oder einer Excel-Datei. Einen Wechselbonus gibt es auf Anfrage." },
  ],
  related: [
    { href: "/studiolution-alternative", label: "studiolution-Alternativen" },
    { href: "/treatflow-vs-shore", label: "Treatflow vs. Shore" },
    { href: "/registrierkasse-kosmetikstudio-oesterreich", label: "RKSV-Kasse Österreich" },
    { href: "/preise", label: "Preise" },
  ],
});
