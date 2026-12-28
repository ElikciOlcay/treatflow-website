import { TREATFLOW_PRICING as P, formatEur } from "@/lib/treatflow-pricing";
import type { ComparisonContent } from "./types";
import { TREATFLOW_PROS_CONS, areaSections } from "./treatflow-facts";

export const treatwellAlternative: ComparisonContent = {
  path: "/treatwell-alternative",
  meta: {
    title: "Treatwell Alternative 2026: provisionsfrei buchen",
    description:
      "Treatwell Alternative ohne Provision gesucht? Treatflow, Shore, studiolution, Beautinda und Salonkee im Vergleich: Provision, Marktplatz, Preise, Formulare, Kasse. Mit Quellen.",
    keywords: [
      "Treatwell Alternative",
      "Treatwell Alternative ohne Provision",
      "Alternative zu Treatwell",
      "Treatwell Provision",
      "Treatwell Kosten",
      "Buchungssystem ohne Provision",
    ],
  },
  breadcrumb: "Treatwell-Alternativen",
  dates: { published: "2026-12-14", modified: "2026-12-14" },
  hero: {
    eyebrow: "Alternativen zu Treatwell",
    title: "Treatwell-Alternativen:",
    highlight: "provisionsfrei buchen lassen",
    intro:
      "Treatwell bringt über seinen Marktplatz neue Kundinnen – und berechnet dafür Provision. Wenn du vor allem Stammkundschaft hast und Buchungen über deine eigenen Kanäle laufen sollen, gibt es Alternativen mit festem Monatspreis.",
  },
  answer: {
    question: "Was ist eine gute Alternative zu Treatwell ohne Provision?",
    text: "Wer Buchungen ohne Provision über die eigene Website, Instagram und Google will, findet in Treatflow, Shore oder studiolution Software mit festem Monatspreis. Treatflow passt besonders zu Kosmetik-, Laser-, PMU- und Ästhetikstudios, weil Formulare, Behandlungsdoku und Kasse (DE und AT) am Termin hängen. Wer weiter einen Marktplatz für Neukunden nutzen will, schaut sich Beautinda (laut Anbieter 0 % Provision) oder Salonkee an.",
  },
  keyPoints: [
    "Treatwell: Abo ab 39 €/Monat plus Provision auf Neukunden über den Marktplatz (Höhe in der individuellen Partnervereinbarung); Buchungen über eigene Kanäle sind provisionsfrei",
    `Treatflow: keine Provision, kein Marktplatz, ab ${formatEur(P.basic.monthly)}/Monat – dafür Formulare, Doku und NiSV am Termin`,
    "Shore und studiolution: feste Monatspreise ohne Provision",
    "Beautinda und Salonkee: eigene Marktplätze; Beautinda nennt 0 % Provision auch für Marktplatz-Neukunden",
    "Wichtig: Ohne Marktplatz musst du Neukunden selbst über Google, Instagram und Website gewinnen",
  ],
  table: {
    title: "Treatwell und Alternativen im Schnellvergleich",
    intro: "Alle Angaben zu anderen Anbietern stammen von deren Websites (Quelle per Symbol, Liste am Ende der Seite).",
    competitors: ["treatwell", "shore", "studiolution", "beautinda", "salonkee"],
  },
  alternatives: {
    title: "5 Alternativen zu Treatwell",
    intro: "Je nachdem, ob du einen Marktplatz brauchst oder nicht, kommen unterschiedliche Anbieter in Frage.",
    items: [
      {
        id: "treatflow",
        heading: "1. Treatflow – eigener Buchungslink, keine Provision",
        forWhom: "Kosmetik-, Laser-, PMU- und Ästhetikstudios mit Stammkundschaft und Doku-Bedarf",
        text: [
          "Treatflow ist kein Marktplatz: Kundinnen buchen über deinen eigenen Buchungslink auf Website, Instagram oder Google – ohne Provision. Dafür hängen Anamnese, Einwilligung, Behandlungsdoku und Beleg am Termin. ",
          { text: "Treatflow und Treatwell im Detail", href: "/treatflow-vs-treatwell" },
          ".",
        ],
        strengths: ["Keine Provision pro Buchung", "Formulare je Leistung automatisch, NiSV-Doku", "Kasse für DE (TSE) und AT (RKSV)"],
        limits: ["Kein Marktplatz für Neukunden", "Keine SMS", "Kein Multi-Standort-Modul"],
        link: { href: "/treatflow-vs-treatwell", label: "Treatflow vs. Treatwell" },
      },
      {
        id: "shore",
        heading: "2. Shore – Termine, Kasse und Marketing",
        forWhom: "Salons und Studios vieler Branchen, die Marketing-Funktionen schätzen",
        text: "Shore hat feste Monatspreise ohne Provision, Online-Buchung über Google und Social Media, eine Kasse für DE und AT sowie Marketing-Funktionen wie E-Mail-Kampagnen und Google-Bewertungen.",
        strengths: ["Keine Provision", "Kasse DE und AT", "Marketing-Paket"],
        limits: ["Ab 49,90 €/Monat regulär", "Formulare mit Unterschrift laut Website nicht angegeben"],
        link: { href: "/shore-alternative", label: "Shore-Alternativen" },
      },
      {
        id: "studiolution",
        heading: "3. studiolution – günstig, mit eigenem Marktplatz",
        forWhom: "Kleinere Salons in Deutschland mit kleinem Budget",
        text: "studiolution rechnet nach Mitarbeiterzahl ab, nimmt keine Provision und hat mit studiobookr.com einen eigenen Marktplatz.",
        strengths: ["Ab 22,95 €/Monat netto", "Keine Provision, eigener Marktplatz", "30 Tage Test"],
        limits: ["SMS kostenpflichtig", "RKSV für AT laut Website nicht angegeben"],
        link: { href: "/treatflow-vs-studiolution", label: "Treatflow vs. studiolution" },
      },
      {
        id: "beautinda",
        heading: "4. Beautinda – Marktplatz ohne Provision laut Anbieter",
        forWhom: "Studios, die einen Marktplatz wollen, aber keine Neukunden-Provision zahlen möchten",
        text: "Beautinda kombiniert Marktplatz und Salon-Software mit einem kostenlosen Einstiegsplan. Laut eigenem Blog fällt keine Provision an, auch nicht auf Marktplatz-Neukunden. Für Österreich liegt laut Beautinda derzeit keine RKSV-Genehmigung vor.",
        strengths: ["Free-Plan, Pro ab 19,90 €", "Marktplatz mit 0 % Provision laut Anbieter", "Server in Frankfurt"],
        limits: ["Formulare mit Unterschrift erst im VIP-Plan", "RKSV in AT laut Anbieter derzeit nicht"],
        link: { href: "/treatflow-vs-beautinda", label: "Treatflow vs. Beautinda" },
      },
      {
        id: "salonkee",
        heading: "5. Salonkee – Marktplatz und Software",
        forWhom: "Salons in AT, DE und Benelux, die einen Marktplatz mit Kunden-App wollen",
        text: "Salonkee betreibt die Plattform salonkee.at/.de und eine Kunden-App. Die Konditionen für Buchungen über den Marktplatz nennt Salonkee auf der Website nicht.",
        strengths: ["Marktplatz mit Kunden-App", "Formulare, Einwilligungen, Fotos", "Multi-Standort (PRO)"],
        limits: ["Ab 59 €/Monat", "Marktplatz-Konditionen nicht angegeben"],
        link: { href: "/treatflow-vs-salonkee", label: "Treatflow vs. Salonkee" },
      },
    ],
  },
  sections: areaSections({
    termine: [
      "Treatwell: Kalender mit unbegrenzten Teammitgliedern, Dienstplänen und Warteliste; Buchung über den Marktplatz, die eigene Website, Instagram, Facebook und Google.",
    ],
    doku: ["Treatwell: Kundenhistorie mit Vorlieben, Allergien, DSGVO-Einwilligungen und Notizen, z. B. Farbformeln. Fotos in der Kundenakte nennt Treatwell auf der Website nicht."],
    formulare: ["Treatwell: Beratungsbögen lassen sich verschicken; eine digitale Unterschrift wird auf der Website nicht ausdrücklich genannt."],
    kasse: ["Treatwell: Kasse im Tarif Advanced mit fiskaly-Cloud-TSE für Deutschland; eine RKSV-Kasse für Österreich wird auf der Website nicht erwähnt."],
    integrationen: ["Treatwell: Treatwell Pay über Stripe (Kartenleser 0,79 % + 0,20 €, online 2 %), Google und Social-Media-Buttons."],
    preise: [
      "Treatwell: Starter 39 €, Advanced 49 € pro Monat plus 7,50 € TSE-Gebühr. Dazu kommt Provision auf Neukunden über den Marktplatz; die Höhe steht in der individuellen Partnervereinbarung und ist je nach Standort unterschiedlich. Folgebuchungen über den Marktplatz und Buchungen über eigene Kanäle sind provisionsfrei.",
    ],
  }),
  costs: {
    title: "Jahreskosten: Festpreis statt Provision",
    intro: "Treatflow-Preise im ersten Jahr, monatlich vs. jährlich gezahlt.",
    notes: [
      "Treatwell laut Preisseite: 39 € bzw. 49 € pro Monat (468 € bzw. 588 € im Jahr), mit Kasse plus 7,50 € TSE-Gebühr pro Monat. Die tatsächlichen Kosten hängen davon ab, wie viele Neukunden über den Marktplatz kommen – die Provision je Neukunde steht in deiner Partnervereinbarung. Rechne für deinen Vergleich: Anzahl Marktplatz-Neukunden × durchschnittlicher erster Termin × Provisionssatz.",
    ],
  },
  prosCons: {
    title: "Stärken und Grenzen",
    items: [
      TREATFLOW_PROS_CONS,
      {
        name: "Treatwell",
        strengths: [
          "Großer europäischer Marktplatz für Neukunden",
          "Provision nur auf Neukunden, Folgebuchungen über den Marktplatz 0 %",
          "Unbegrenzt Teammitglieder ohne Aufpreis",
          "Kasse mit TSE (DE), Kartenzahlung und Tap to Pay",
          "Apps für iOS und Android",
        ],
        limits: [
          "Provision auf Marktplatz-Neukunden, Satz nicht öffentlich",
          "RKSV-Kasse für AT laut Website nicht erwähnt",
          "Fotos und digitale Unterschrift laut Website nicht angegeben",
          "Studio-Profil steht auf dem Marktplatz neben anderen Anbietern",
        ],
      },
    ],
  },
  fit: {
    title: "Für wen passt was?",
    items: [
      { name: "Treatflow", points: ["Studios mit Stammkundschaft", "Wenn Doku, Formulare und NiSV wichtig sind", "Wenn keine Provision anfallen soll"] },
      { name: "Bei Treatwell bleiben", points: ["Wenn du laufend viele Neukunden brauchst", "Wenn dein Studio neu ist und noch wenig Bekanntheit hat", "Wenn sich die Provision durch Folgebuchungen rechnet"] },
      { name: "Andere Alternative", points: ["Marktplatz ohne Provision: Beautinda", "Marktplatz mit Kunden-App: Salonkee", "Sehr günstig: studiolution"] },
    ],
  },
  switching: {
    title: "Von Treatwell zu Treatflow wechseln",
    intro:
      "Kundendaten übernehmen wir aus Treatwell oder einer Export-Datei. Deinen neuen Buchungslink setzt du auf Website, Instagram und Google – so buchen Stammkundinnen künftig direkt und ohne Provision.",
  },
  faq: [
    {
      question: "Gibt es eine Alternative zu Treatwell ohne Provision?",
      answer: `Ja. Treatflow, Shore und studiolution haben feste Monatspreise ohne Provision pro Buchung. Treatflow kostet ab ${formatEur(P.basic.monthly)} pro Monat (Booking mit Online-Buchung ${formatEur(P.booking.monthly)}), ${P.vatNote}.`,
    },
    {
      question: "Wie viel Provision nimmt Treatwell?",
      answer:
        "Laut Treatwell-Preisseite fällt Provision auf Neukunden über den Marktplatz an; die Höhe ist je nach Standort unterschiedlich und steht in der individuellen Partnervereinbarung. Folgebuchungen über den Marktplatz und Buchungen über eigene Kanäle sind provisionsfrei (Stand Dezember 2026).",
    },
    {
      question: "Verliere ich Neukunden, wenn ich Treatwell verlasse?",
      answer:
        "Möglicherweise ja – der Marktplatz ist die Stärke von Treatwell. Viele Studios behalten Neukunden über Google-Profil, Instagram und Empfehlungen. Prüfe vorher, wie viele deiner Buchungen tatsächlich über den Marktplatz kommen.",
    },
    {
      question: "Kann ich Treatwell und Treatflow parallel nutzen?",
      answer:
        "Technisch ja, aber Termine aus zwei Systemen müssten abgeglichen werden. Eine direkte Kalender-Anbindung an Treatwell bietet Treatflow nicht. Die meisten Studios wechseln komplett.",
    },
    {
      question: "Hat Treatflow einen Marktplatz wie Treatwell?",
      answer:
        "Nein. Treatflow ist bewusst kein Marktplatz: Dein Studio-Profil steht nicht neben der Konkurrenz, und die Kundendaten gehören dir. Neukunden kommen über deinen eigenen Buchungslink auf Website, Instagram und Google.",
    },
    {
      question: "Wie lange darf ich Treatflow testen?",
      answer: `${P.trialDays} Tage kostenlos und ohne Kreditkarte. Einen Wechselbonus gibt es auf Anfrage.`,
    },
  ],
  related: [
    { href: "/treatflow-vs-treatwell", label: "Treatflow vs. Treatwell" },
    { href: "/treatflow-vs-beautinda", label: "Treatflow vs. Beautinda" },
    { href: "/treatflow-vs-salonkee", label: "Treatflow vs. Salonkee" },
    { href: "/fresha-alternative", label: "Fresha-Alternativen" },
    { href: "/online-buchungen", label: "Online-Buchung ohne Provision" },
    { href: "/preise", label: "Preise" },
  ],
};
