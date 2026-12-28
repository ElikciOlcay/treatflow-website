import { TREATFLOW_PRICING as P, formatEur } from "@/lib/treatflow-pricing";
import type { ComparisonContent } from "./types";
import { TREATFLOW_PROS_CONS, areaSections } from "./treatflow-facts";

export const shoreAlternative: ComparisonContent = {
  path: "/shore-alternative",
  meta: {
    title: "Shore Alternative 2026: 5 Alternativen im Vergleich",
    description:
      "Shore Alternative gesucht? Treatflow, studiolution, Salonkee, Phorest und Fresha im fairen Vergleich: Preise, Formulare, Doku, Kasse (TSE/RKSV), Erinnerungen. Mit Quellen.",
    keywords: [
      "Shore Alternative",
      "Alternative zu Shore",
      "Shore Alternativen",
      "Shore Kosmetikstudio Alternative",
      "Shore Software Vergleich",
      "Shore Kosten",
    ],
  },
  breadcrumb: "Shore-Alternativen",
  dates: { published: "2026-12-14", modified: "2026-12-14" },
  hero: {
    eyebrow: "Alternativen zu Shore",
    title: "Shore-Alternativen:",
    highlight: "Welche Software passt zu deinem Studio?",
    intro:
      "Shore ist eine solide Termin- und Kassensoftware für viele Branchen. Wenn du ein Kosmetik-, Laser-, PMU- oder Ästhetikstudio führst und Formulare, Behandlungsdoku und Einwilligungen digital brauchst, lohnt ein Blick auf die Alternativen.",
  },
  answer: {
    question: "Was ist die beste Alternative zu Shore?",
    text: "Für Kosmetik-, Laser-, PMU- und Ästhetikstudios mit Dokumentationspflicht ist Treatflow die naheliegendste Shore-Alternative: Termine, Anamnese- und Einwilligungsformulare mit digitaler Unterschrift, Behandlungsdoku inkl. NiSV und eine Kasse für Deutschland und Österreich hängen am selben Termin – ohne Provision. Wer einen Marktplatz für Neukunden will, schaut sich Salonkee oder Fresha an; Ketten mit mehreren Filialen finden bei studiolution oder Phorest eine Filialverwaltung.",
  },
  keyPoints: [
    "Shore ist branchenübergreifend und stark bei Buchung, Kasse und Marketing; Anamnese- und Einwilligungsformulare mit Unterschrift nennt Shore auf seiner Website nicht",
    "Treatflow: Formulare je Leistung automatisch verschickt, Behandlungsdoku, NiSV, Kasse DE/AT – ab " + formatEur(P.basic.monthly) + "/Monat",
    "studiolution: günstigster Einstieg nach Mitarbeiterzahl, Filialmanager, 30 Tage Test – Kasse laut Website für Deutschland (TSE)",
    "Salonkee und Fresha: eigene Marktplätze für Neukunden, Formulare und Fotos vorhanden",
    "Phorest: Premium-Salons und Filialen mit starkem Marketing, Preise nur auf Anfrage",
    "Wechsel: Daten aus Shore übernehmen wir für dich – auch über deine Zugangsdaten",
  ],
  table: {
    title: "Shore und Alternativen im Schnellvergleich",
    intro: "Alle Angaben zu anderen Anbietern stammen von deren Websites (Quelle per Symbol, Liste am Ende der Seite).",
    competitors: ["shore", "studiolution", "salonkee", "phorest", "fresha"],
  },
  alternatives: {
    title: "5 Alternativen zu Shore",
    intro:
      "Keine Software ist für jedes Studio die beste. Hier steht, wofür die einzelnen Anbieter laut eigener Website stark sind und wo ihre Grenzen liegen.",
    items: [
      {
        id: "treatflow",
        heading: "1. Treatflow – für Studios mit Doku- und Formularbedarf",
        forWhom: "Kosmetik-, Laser-/IPL-, PMU-, Lash- und Ästhetikstudios sowie ästhetisch-medizinische Praxen in DACH",
        text: [
          "Bei Treatflow ist der Termin der Einstiegspunkt: Anamnese, Aufklärung und Einwilligung gehen je Leistung automatisch vorab per WhatsApp oder E-Mail raus, Behandlungsdoku und Fotos hängen am Termin, kassiert wird direkt daraus – in Deutschland mit TSE, in Österreich RKSV-konform. ",
          { text: "Treatflow und Shore im Detail", href: "/treatflow-vs-shore" },
          ".",
        ],
        strengths: [
          "Formulare mit digitaler Unterschrift, je Leistung automatisch",
          "NiSV-Vorlagen und Laserparameter je Sitzung",
          "Kasse für DE (TSE) und AT (RKSV über fiskaly)",
          "Persönlicher Support und Datenübernahme aus Shore",
        ],
        limits: ["Keine SMS, kein Marktplatz", "Kein Multi-Standort-Modul (eigener Account je Standort)", "Noch wenige öffentliche Bewertungen"],
        link: { href: "/treatflow-vs-shore", label: "Treatflow vs. Shore" },
      },
      {
        id: "studiolution",
        heading: "2. studiolution – günstig, nach Mitarbeiterzahl",
        forWhom: "Friseure, Kosmetik- und Nagelstudios, die vor allem Termine und Kasse in Deutschland brauchen",
        text: "studiolution rechnet nach Mitarbeiterzahl ab, hat einen Filialmanager und einen eigenen Marktplatz (studiobookr.com). Die Kasse ist laut Website KassenSichV-konform mit fiskaly-TSE; eine RKSV-Kasse für Österreich wird auf der Website nicht erwähnt.",
        strengths: ["Günstiger Einstieg ab 22,95 €/Monat netto", "30 Tage Test, keine Einrichtungsgebühr", "Filialmanager inklusive"],
        limits: ["SMS-Erinnerungen kostenpflichtig", "Digitale Unterschrift laut Website nicht angegeben", "RKSV für AT laut Website nicht angegeben"],
        link: { href: "/treatflow-vs-studiolution", label: "Treatflow vs. studiolution" },
      },
      {
        id: "salonkee",
        heading: "3. Salonkee – Software mit Marktplatz",
        forWhom: "Salons, die über einen Marktplatz in AT/DE/Benelux zusätzlich Neukunden gewinnen wollen",
        text: "Salonkee kombiniert Salon-Software mit der Buchungsplattform salonkee.at/.de. Behandlungsformulare, digitale Einwilligungen und Vorher-Nachher-Fotos sind vorhanden, im Paket PRO auch mehrere Standorte.",
        strengths: ["Eigener Marktplatz mit Kunden-App", "Formulare, Einwilligungen, Fotos", "Multi-Standort (PRO)"],
        limits: ["Ab 59 €/Monat, Kasse erst ab 89 €", "RKSV auf der AT-Kassenseite nicht erwähnt", "Konditionen für Marktplatz-Buchungen nicht angegeben"],
        link: { href: "/treatflow-vs-salonkee", label: "Treatflow vs. Salonkee" },
      },
      {
        id: "phorest",
        heading: "4. Phorest – für Premium-Salons und Filialen",
        forWhom: "Größere Salons und Filialbetriebe mit Fokus auf Marketing und Kundenbindung",
        text: "Phorest bietet Marketing-Werkzeuge wie Werbemanager, Treueprogramm und eine eigene Salon-App, dazu Kasse für Deutschland und Österreich. Preise gibt es nur auf Anfrage, eine kostenlose Testphase nicht.",
        strengths: ["Starkes Marketing und eigene App", "Kasse DE (TSE) und AT (RKSV)", "Kostenloser Datenumzug"],
        limits: ["Preise nur auf Anfrage", "Keine Testphase, nur Demo", "Erweiterte Foto-Doku als Add-on"],
        link: { href: "/treatflow-vs-phorest", label: "Treatflow vs. Phorest" },
      },
      {
        id: "fresha",
        heading: "5. Fresha – günstig mit großem Marktplatz",
        forWhom: "Kleine Teams, die günstig starten und den internationalen Marktplatz nutzen wollen",
        text: "Fresha rechnet pro buchbarem Teammitglied ab und betreibt einen großen internationalen Marktplatz. Formulare mit Unterschrift sind vorhanden; TSE und RKSV werden auf den offiziellen Seiten nicht erwähnt.",
        strengths: ["Ab 8,95 € pro Teammitglied", "Großer Marktplatz, keine Mindestlaufzeit", "Formulare mit Unterschrift"],
        limits: ["TSE/RKSV laut Website nicht erwähnt", "Deutscher Support laut Website nicht angegeben", "Viele Zusatzfunktionen als Add-on"],
        link: { href: "/treatflow-vs-fresha", label: "Treatflow vs. Fresha" },
      },
    ],
  },
  sections: areaSections({
    termine: [
      "Shore: Online-Kalender mit Mitarbeiter- und Ressourcenplanung (Räume, Geräte), Buchung über Website, Google, Instagram und Facebook. Hier ist Shore stark – wer nur Termine braucht, ist dort gut aufgehoben.",
    ],
    doku: [
      "Shore: Kundenprofile mit Notizen, Behandlungshistorie, Vorher-Nachher-Fotos und eigenen Feldern, etwa für Allergien. Eine NiSV-Dokumentation nennt Shore auf seiner Website nicht.",
    ],
    formulare: [
      "Shore: Digitale Anamnese- oder Einwilligungsformulare mit Unterschrift werden auf der Kosmetik-Seite von Shore nicht erwähnt. Wenn du Aufklärung und Einwilligung heute auf Papier machst, ist das der wichtigste Unterschied.",
    ],
    kasse: [
      "Shore: Shore Kasse mit Cloud-TSE (9 €/Monat extra) für Deutschland, in Österreich RKSV über fiskaltrust. Beide Anbieter decken also DE und AT ab.",
    ],
    integrationen: ["Shore: Google, Instagram, Facebook, PayPal, DATEV und WhatsApp über die Superchat-Integration."],
    datenschutz: ["Shore: Server in Frankfurt, AVV in der Software. Beide Anbieter hosten in Deutschland."],
    support: ["Shore: Telefon, E-Mail und Help Center, Import von Kundenlisten mit Hilfe des Teams, Datenexport mit einem Klick."],
    preise: [
      "Shore: Booking 49,90 €, Kasse 49,90 €, All-in-One 119,90 € pro Monat netto, im ersten Jahr rabattiert; SMS kosten 0,10 € pro Stück. Die Laufzeit hängt vom gewählten Vertrag ab (monatlich oder 12 Monate).",
    ],
  }),
  costs: {
    title: "Jahreskosten: Was kostet Treatflow im Vergleich zu Shore?",
    intro: "Treatflow-Preise im ersten Jahr, monatlich vs. jährlich gezahlt, inklusive einmaliger Einrichtung der Kasse.",
    notes: [
      "Shore laut Preisseite (netto): Booking 49,90 €/Monat regulär, also rund 599 € im Jahr, im ersten Jahr rabattiert ab 39,90 €/Monat (rund 479 €). Booking + Kasse liegt mit All-in-One bei 119,90 €/Monat regulär, dazu Cloud-TSE 9 €/Monat und SMS nach Verbrauch. Welche Preise für monatliche und welche für jährliche Zahlung gelten, prüfst du am besten direkt auf der Shore-Preisseite.",
    ],
  },
  prosCons: {
    title: "Stärken und Grenzen",
    items: [
      TREATFLOW_PROS_CONS,
      {
        name: "Shore",
        strengths: [
          "Buchung, Kasse (TSE/RKSV) und Marketing aus einer Hand",
          "Ressourcenplanung für Räume und Geräte",
          "Marketing: E-Mail-Kampagnen, Google-Bewertungen, Website als Zusatz",
          "Viele Branchen, große Kundenbasis",
          "Datenexport mit einem Klick",
        ],
        limits: [
          "Anamnese-/Einwilligungsformulare mit Unterschrift laut Website nicht angegeben",
          "NiSV laut Website nicht angegeben",
          "SMS kosten extra, WhatsApp nur über Superchat",
          "Jahresvertrag mit automatischer Verlängerung möglich",
        ],
      },
    ],
  },
  fit: {
    title: "Für wen passt was?",
    items: [
      {
        name: "Treatflow",
        points: [
          "Kosmetik-, Laser-, PMU- und Ästhetikstudios",
          "Wenn Anamnese, Einwilligung und Behandlungsdoku digital sein sollen",
          "Wenn du in Österreich eine RKSV-Kasse mit Terminbuchung willst",
        ],
      },
      {
        name: "Bei Shore bleiben",
        points: [
          "Wenn du hauptsächlich Termine, Kasse und Marketing brauchst",
          "Wenn Formulare auf Papier für dich okay sind",
          "Wenn du Shore-Marketingfunktionen intensiv nutzt",
        ],
      },
      {
        name: "Andere Alternative",
        points: [
          "Marktplatz für Neukunden: Salonkee, Fresha",
          "Viele Filialen: studiolution, Phorest",
          "Sehr kleines Budget: studiolution, Fresha",
        ],
      },
    ],
  },
  switching: {
    title: "Von Shore zu Treatflow wechseln",
    intro:
      "Du musst nichts selbst exportieren: Wir übernehmen deine Kundendaten aus Shore – auch über deine Shore-Zugangsdaten – und richten Leistungen, Formulare und Buchungsseite mit dir ein.",
  },
  faq: [
    {
      question: "Was ist die beste Alternative zu Shore für Kosmetikstudios?",
      answer:
        "Für Kosmetik-, Laser-, PMU- und Ästhetikstudios, die Anamnese, Einwilligung und Behandlungsdoku digital brauchen, ist Treatflow die naheliegendste Alternative. Wer vor allem günstig Termine verwalten will, schaut sich studiolution an; wer Neukunden über einen Marktplatz sucht, Salonkee oder Fresha.",
    },
    {
      question: "Hat Shore digitale Anamnesebögen?",
      answer:
        "Auf der Kosmetik-Seite von Shore werden Kundenprofile mit Notizen, Behandlungshistorie, Fotos und eigenen Feldern beschrieben. Digitale Anamnese- oder Einwilligungsformulare mit Unterschrift werden dort nicht erwähnt (Stand Dezember 2026).",
    },
    {
      question: "Ist Treatflow günstiger als Shore?",
      answer: `Treatflow kostet ${formatEur(P.basic.monthly)} (Basic) bzw. ${formatEur(P.booking.monthly)} (Booking) pro Monat, die Kasse ${formatEur(P.pos.monthly)} plus ${formatEur(P.pos.setup)} Einrichtung, jeweils ${P.vatNote}. Shore kostet laut Preisseite regulär ab 49,90 € pro Monat netto, im ersten Jahr rabattiert ab 39,90 €. Bei Treatflow sind Formulare und Behandlungsdoku bereits enthalten.`,
    },
    {
      question: "Kann ich meine Daten aus Shore übernehmen?",
      answer:
        "Ja. Wir übernehmen deine Kundendaten aus Shore – auch über deine Shore-Zugangsdaten – oder aus einer CSV-/Excel-Datei. Shore bietet laut eigener Website einen Datenexport mit einem Klick an.",
    },
    {
      question: "Hat Treatflow SMS-Erinnerungen wie Shore?",
      answer:
        "Nein. Treatflow erinnert per WhatsApp und E-Mail, nicht per SMS. Shore bietet E-Mail, SMS (0,10 € pro SMS) und WhatsApp über eine Superchat-Integration.",
    },
    {
      question: "Gibt es eine Shore-Alternative mit RKSV-Kasse in Österreich?",
      answer:
        "Ja. Treatflow hat eine RKSV-konforme Kasse über fiskaly mit DEP7-Export und FinanzOnline-Anmeldung, verbunden mit Terminbuchung und Kundenkartei. Phorest bietet RKSV über fiskaltrust; Shore selbst hat laut Hilfe-Center ebenfalls RKSV über fiskaltrust.",
    },
    {
      question: "Wie lange dauert der Wechsel von Shore?",
      answer:
        "In der Regel wenige Tage: Datenübernahme, Einrichtung von Leistungen und Formularen, kurze Schulung. Am einfachsten wechselst du zum Ende deiner Shore-Laufzeit; einen Wechselbonus gibt es auf Anfrage.",
    },
  ],
  related: [
    { href: "/treatflow-vs-shore", label: "Treatflow vs. Shore" },
    { href: "/treatflow-vs-studiolution", label: "Treatflow vs. studiolution" },
    { href: "/treatflow-vs-salonkee", label: "Treatflow vs. Salonkee" },
    { href: "/treatflow-vs-phorest", label: "Treatflow vs. Phorest" },
    { href: "/registrierkasse-kosmetikstudio-oesterreich", label: "RKSV-Kasse Österreich" },
    { href: "/formulare", label: "Digitale Formulare" },
    { href: "/preise", label: "Preise" },
  ],
};
