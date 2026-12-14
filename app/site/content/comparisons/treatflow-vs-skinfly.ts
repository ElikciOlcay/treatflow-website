import { TREATFLOW_PRICING as P, formatEur } from "@/lib/treatflow-pricing";
import { buildVsContent } from "./vs-builder";

export const treatflowVsSkinfly = buildVsContent({
  id: "skinfly",
  title: "Treatflow vs. SkinFly 2026: NiSV & PMU im Vergleich",
  description:
    "Treatflow oder SkinFly? Zwei Lösungen mit NiSV-Fokus: Behandlungsdoku, PMU-Farbarchiv, Formulare, Online-Buchung, Kasse, Erinnerungen und Preise – ehrlich verglichen, mit Quellen.",
  keywords: ["Treatflow vs SkinFly", "SkinFly Alternative", "SkinFly NiSV", "SkinFly Kosten", "NiSV Software"],
  published: "2026-12-14",
  modified: "2026-12-14",
  intro:
    "SkinFly ist eine Doku-Software aus Deutschland mit Schwerpunkt NiSV, PMU und Injectables. Treatflow verbindet Doku mit Terminen, Formularen und Kasse. Beide nehmen Dokumentation ernst – die Schwerpunkte unterscheiden sich.",
  answer:
    "SkinFly ist auf Dokumentation spezialisiert: NiSV-Wizard, digitales Gerätebuch mit STK-Erinnerungen, PMU-Farb- und Nadelarchiv, Injectables mit Face-Chart und Chargen, dazu Online-Buchung – ab 19 € pro Monat. Treatflow hat ebenfalls NiSV-Vorlagen und Doku, verbindet sie aber mit Kalender mit Raumspalten, WhatsApp-Erinnerungen, Workflows und einer Kasse für DE und AT. Wer vor allem Doku braucht, findet bei SkinFly eine günstige Lösung; wer Termine, Doku und Kasse in einem System will, eher bei Treatflow.",
  keyPoints: [
    "SkinFly: Beauty 19 / 29 / 49 €, Medical 49 / 89 € pro Monat, 1 Monat Test",
    `Treatflow: Basic ${formatEur(P.basic.monthly)}, Booking ${formatEur(P.booking.monthly)}, Kasse +${formatEur(P.pos.monthly)} pro Monat, ${P.trialDays} Tage Test`,
    "Beide: NiSV-Doku, digitale Anamnese und Einwilligung mit Unterschrift, Vorher-Nachher-Fotos, Server in Deutschland",
    "SkinFly: Gerätebuch mit STK-Erinnerungen, PMU-Farbarchiv mit Chargen und Ablaufüberwachung",
    "Treatflow: Kasse DE/AT, WhatsApp-Erinnerungen, Workflows, Integrationen (Lexware, SumUp, Stripe)",
  ],
  areas: {
    termine: ["SkinFly: Terminkalender mit Feiertags-Import, Online-Buchung 24/7 mit Buchungsseite, Widget und QR-Code, Verschieben und Stornieren durch Kundinnen."],
    doku: ["SkinFly: geführter Behandlungs-Assistent, PDF-Protokolle, Vorher-Nachher-Fotos; PMU-Farb- und Nadelarchiv mit Chargen; Injectables mit Face-Chart, Dosierung, Skizzen und LOT. NiSV-Wizard und Gerätebuch mit STK- und DGUV-V3-Erinnerungen. Bei Gerätebuch und Farbarchiv ist SkinFly sehr spezialisiert."],
    formulare: ["SkinFly: digitale Anamnese per Vorab-Link, Aufklärung und Einwilligung mit Unterschrift am Tablet, automatische PDFs, Double-Opt-In für Marketing."],
    kasse: ["SkinFly: eine Kasse wird auf der Website nicht beschrieben."],
    integrationen: ["SkinFly: Integrationen und Zahlungsfunktionen werden auf der Website nicht genannt; CSV-Export vorhanden."],
    datenschutz: ["SkinFly: Server in Deutschland (Frankfurt), AVV verfügbar."],
    support: ["SkinFly: Support per E-Mail ohne Zusatzkosten."],
    preise: ["SkinFly: Beauty Select 19 €, Pro 29 €, Premium 49 € pro Monat (nach Modulen und Behandlerzahl), Medical 49 € bzw. 89 €; 1 Monat Test, monatlich kündbar. Ob netto oder brutto, steht nicht auf der Preisseite."],
  },
  costNote:
    "SkinFly laut Preisseite: Beauty Premium mit allen Modulen 49 € pro Monat (588 € im Jahr). Eine Kasse nennt SkinFly nicht – wer kassenpflichtig ist, braucht dafür ein zweites System.",
  competitorStrengths: ["Spezialisiert auf NiSV inkl. Gerätebuch mit STK-Erinnerungen", "PMU-Farb- und Nadelarchiv mit Chargen", "Injectables-Doku mit Face-Chart", "Niedriger Einstiegspreis, 1 Monat Test"],
  competitorLimits: ["Kasse laut Website nicht angegeben", "Integrationen laut Website nicht angegeben", "Erinnerungskanäle über E-Mail hinaus nicht angegeben", "Support nur per E-Mail genannt"],
  fitTreatflow: ["du Termine, Formulare, Doku und Kasse in einem System willst", "du WhatsApp-Erinnerungen nutzen willst", "du in DE oder AT kassenpflichtig bist", "du Lexware, SumUp oder Stripe anbinden willst"],
  fitCompetitor: ["Doku und Gerätebuch im Mittelpunkt stehen", "du ein sehr kleines Budget hast", "du keine integrierte Kasse brauchst"],
  faq: [
    { question: "Haben Treatflow und SkinFly beide NiSV-Doku?", answer: "Ja. Beide bieten NiSV-Vorlagen und Doku je Sitzung. SkinFly hat zusätzlich ein digitales Gerätebuch mit STK-Erinnerungen; Treatflow verbindet die Doku mit Terminen, Formularen und Kasse." },
    { question: "Hat SkinFly eine Kasse?", answer: "Auf der SkinFly-Website wird keine Kasse beschrieben (Stand Dezember 2026). Treatflow hat eine Kasse mit TSE (DE) und RKSV (AT) als Add-on." },
    { question: "Ist SkinFly günstiger als Treatflow?", answer: `Ja, SkinFly startet bei 19 € pro Monat. Treatflow kostet ${formatEur(P.basic.monthly)} (Basic) bzw. ${formatEur(P.booking.monthly)} (Booking) pro Monat, ${P.vatNote}.` },
    { question: "Kann ich von SkinFly zu Treatflow wechseln?", answer: "Ja. Wir übernehmen Kundendaten aus dem CSV-Export und bauen deine Formulare in Treatflow nach." },
  ],
  related: [
    { href: "/nisv-dokumentation", label: "NiSV-Dokumentation" },
    { href: "/permanent-makeup-software", label: "PMU-Software" },
    { href: "/laser-haarentfernung-software", label: "Laser-Software" },
    { href: "/preise", label: "Preise" },
  ],
});
