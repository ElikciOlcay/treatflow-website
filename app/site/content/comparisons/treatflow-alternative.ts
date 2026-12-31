import { TREATFLOW_PRICING as P, formatEur } from "@/lib/treatflow-pricing";
import type { ComparisonContent } from "./types";
import { TREATFLOW_PROS_CONS, areaSections } from "./treatflow-facts";

/**
 * „Alternativen zu Treatflow“ – bewusst ehrlich: Für wen Treatflow passt und für wen nicht.
 */
export const treatflowAlternative: ComparisonContent = {
  path: "/treatflow-alternative",
  meta: {
    title: "Treatflow Alternativen 2026: ehrlich, für wen was passt",
    description:
      "Treatflow Alternativen: Für wen Treatflow passt – und wann Pabau, Phorest, Treatwell, Salonkee oder studiolution besser sind. Preise, Grenzen, Erfahrungen. Vom Gründer selbst, mit Quellen.",
    keywords: ["Treatflow Alternative", "Treatflow Alternativen", "Treatflow Erfahrungen", "Treatflow Preise", "Treatflow Kritik", "Treatflow vs"],
  },
  breadcrumb: "Alternativen zu Treatflow",
  dates: { published: "2026-12-14", modified: "2026-12-14" },
  hero: {
    eyebrow: "Ehrlich vom Gründer",
    title: "Alternativen zu Treatflow:",
    highlight: "Wann eine andere Software besser passt",
    intro:
      "Wir sind Treatflow – und trotzdem passt Treatflow nicht zu jedem Studio. Hier steht, für wen Treatflow gemacht ist, wo die Grenzen liegen und welche Alternativen dann sinnvoller sind.",
  },
  answer: {
    question: "Welche Alternativen gibt es zu Treatflow?",
    text: "Treatflow passt zu Kosmetik-, Laser-, PMU-, Lash- und Ästhetikstudios in DACH, die Termine, Formulare, Behandlungsdoku und Kasse in einem System wollen. Besser passen andere Anbieter für große Ketten mit vielen Standorten (Phorest, Pabau, Clinicminds), für Studios, die Neukunden über einen Marktplatz wollen (Treatwell, Salonkee, Fresha, Beautinda), für Friseure mit kleinem Budget (studiolution) und für Arztpraxen mit Kassenabrechnung (ein Praxisverwaltungssystem mit KV-Anbindung).",
  },
  keyPoints: [
    "Treatflow gibt es seit 2024, entwickelt in Salzburg; der Termin ist der Einstiegspunkt, Doku und Beleg hängen daran",
    `Preise: Basic ${formatEur(P.basic.monthly)}, Booking ${formatEur(P.booking.monthly)}, Kasse +${formatEur(P.pos.monthly)} + ${formatEur(P.pos.setup)} Einrichtung pro Monat, ${P.vatNote}; ${P.trialDays} Tage Test ohne Kreditkarte`,
    "Grenzen: kein Multi-Standort-Modul, keine SMS, kein Marktplatz, keine automatische Mitarbeiter-Provision, Pakete/Kuren in Entwicklung",
    "Noch wenige öffentliche Bewertungen – Erfahrungen von Kundinnen gibt es in den Meet-the-Studio-Interviews",
    "Häufige Irrtümer: Treatflow hat eine Stripe-Anbindung (Treatflow Pay), Formulare werden Leistungen automatisch zugeordnet, Erinnerungen laufen über WhatsApp und E-Mail – nicht per SMS",
  ],
  table: {
    title: "Treatflow und Alternativen im Schnellvergleich",
    intro: "Angaben zu anderen Anbietern laut deren Websites (Quelle per Symbol, Liste am Ende der Seite).",
    competitors: ["pabau", "phorest", "salonkee", "treatwell", "studiolution"],
  },
  alternatives: {
    title: "Wann eine Alternative besser passt",
    intro: "Ehrlich sortiert nach den Gründen, aus denen Studios sich gegen Treatflow entscheiden.",
    items: [
      {
        id: "phorest",
        heading: "Viele Standorte und starkes Marketing: Phorest",
        forWhom: "Premium-Salons und Filialbetriebe",
        text: "Treatflow hat kein Multi-Standort-Modul – ein zweiter Standort bekommt einen eigenen Account. Phorest ist ausdrücklich für Filialunternehmen gebaut, mit Werbemanager, Treueprogramm und eigener App.",
        strengths: ["Filialbetriebe", "Marketing und eigene App", "Kasse DE und AT"],
        limits: ["Preise nur auf Anfrage", "Keine Testphase"],
        link: { href: "/treatflow-vs-phorest", label: "Treatflow vs. Phorest" },
      },
      {
        id: "pabau",
        heading: "Klinikgruppen mit vielen Integrationen: Pabau",
        forWhom: "Ästhetische Kliniken und Klinikgruppen mit klinischer Tiefe",
        text: "Pabau ist eine sehr breite Klinik-Software mit Injektionsdiagrammen, Multi-Standort, offener API und vielen Integrationen. Preise gibt es nach einer Demo.",
        strengths: ["Klinische Tiefe", "Multi-Standort", "Viele Integrationen"],
        limits: ["Preise nur nach Demo", "TSE/RKSV nicht erwähnt"],
        link: { href: "/treatflow-vs-pabau", label: "Treatflow vs. Pabau" },
      },
      {
        id: "treatwell",
        heading: "Neukunden über einen Marktplatz: Treatwell",
        forWhom: "Studios, die laufend neue Kundinnen über eine Plattform brauchen",
        text: "Treatflow ist bewusst kein Marktplatz. Wer Neukunden über eine große Plattform sucht, ist bei Treatwell richtig – dafür fällt Provision auf Neukunden an.",
        strengths: ["Großer Marktplatz", "Folgebuchungen ohne Provision"],
        limits: ["Provision auf Neukunden", "RKSV nicht erwähnt"],
        link: { href: "/treatflow-vs-treatwell", label: "Treatflow vs. Treatwell" },
      },
      {
        id: "salonkee",
        heading: "Marktplatz in AT und Benelux: Salonkee",
        forWhom: "Salons, die Software und Marktplatz aus einer Hand wollen",
        text: "Salonkee bringt eine Kunden-App, Formulare, Fotos und im Paket PRO mehrere Standorte mit.",
        strengths: ["Marktplatz mit Kunden-App", "Multi-Standort (PRO)"],
        limits: ["Ab 59 €/Monat", "RKSV auf der AT-Kassenseite nicht erwähnt"],
        link: { href: "/treatflow-vs-salonkee", label: "Treatflow vs. Salonkee" },
      },
      {
        id: "studiolution",
        heading: "Friseur mit kleinem Budget: studiolution",
        forWhom: "Friseure und Barbershops, die günstig Termine und Kasse in Deutschland wollen",
        text: "studiolution rechnet nach Mitarbeiterzahl ab, hat einen Filialmanager und SMS-Erinnerungen.",
        strengths: ["Günstig", "Filialmanager", "30 Tage Test"],
        limits: ["Digitale Unterschrift nicht angegeben", "RKSV nicht erwähnt"],
        link: { href: "/treatflow-vs-studiolution", label: "Treatflow vs. studiolution" },
      },
    ],
  },
  sections: [
    {
      id: "passt",
      title: "Für wen Treatflow gemacht ist",
      paragraphs: [
        "Treatflow ist eine All-in-One-Software für Kosmetik-, Ästhetik-, Laser-/IPL-, PMU-, Lash-, Nagel-, Massage- und Spa-Studios sowie ästhetisch-medizinische Praxen in Deutschland, Österreich und der Schweiz. Die Software gibt es seit 2024, entwickelt wird sie in Salzburg.",
        "Der Termin ist der Einstiegspunkt: Formulare gehen je Leistung automatisch raus, Behandlungsdoku und Fotos hängen am Termin, kassiert wird direkt daraus. Das spart doppelte Arbeit – vor allem in Studios, in denen jede Behandlung dokumentiert und eingewilligt werden muss.",
      ],
    },
    {
      id: "nicht",
      title: "Für wen Treatflow eher nicht passt",
      paragraphs: ["Ehrlich gesagt: In diesen Fällen bist du mit einer anderen Software besser bedient."],
      bullets: [
        "Große Ketten mit vielen Standorten, die alles aus einem Konto steuern wollen",
        "Studios, die ihre Neukunden vor allem über einen Marktplatz gewinnen",
        "Arztpraxen, die mit gesetzlichen Krankenkassen abrechnen (Treatflow ist kein Praxisverwaltungssystem)",
        "Teams, die SMS-Erinnerungen zwingend brauchen",
        "Studios, die automatische Provisionsabrechnung für Mitarbeiter brauchen",
        "Friseursalons, für die Doku und Formulare kaum eine Rolle spielen",
      ],
    },
    ...areaSections({}),
  ],
  costs: {
    title: "Treatflow Preise: Was kostet Treatflow im Jahr?",
    intro: "Alle Preise netto. Basic und Booking sind bei jährlicher Zahlung 10 % günstiger, die Kasse hat keinen Jahresrabatt.",
    notes: [
      [
        `Dazu kommen nur genutzte WhatsApp-Nachrichten (${formatEur(P.whatsappPerMessage)} pro Nachricht) und, falls du Online-Zahlungen nutzt, die Gebühr für Treatflow Pay. Keine Provision pro Buchung, keine Einrichtungsgebühr für Basic und Booking, monatlich kündbar. Alle Details auf der `,
        { text: "Preisseite", href: { page: "pricing" } },
        ".",
      ],
    ],
  },
  prosCons: { title: "Stärken und Grenzen von Treatflow", items: [TREATFLOW_PROS_CONS] },
  fit: {
    title: "Kurz entschieden",
    items: [
      { name: "Treatflow", points: ["Behandlungsstudios und ästhetische Praxen in DACH", "Formulare, Doku und Kasse in einem System", "Persönlicher Support vom Gründer"] },
      { name: "Phorest, Pabau, Clinicminds", points: ["Viele Standorte", "Klinikgruppen", "Großes Marketing-Team"] },
      { name: "Treatwell, Salonkee, Fresha, Beautinda", points: ["Neukunden über Marktplatz", "Sehr kleines Budget (Fresha, Beautinda)"] },
    ],
  },
  switching: {
    title: "Du willst es selbst ausprobieren?",
    intro: `Teste Treatflow ${P.trialDays} Tage kostenlos ohne Kreditkarte oder buch eine Demo. Wenn du von einer anderen Software kommst, übernehmen wir deine Daten.`,
  },
  faq: [
    { question: "Was kostet Treatflow?", answer: `Basic ${formatEur(P.basic.monthly)} pro Monat (jährlich ${formatEur(P.basic.yearlyPerMonth)}), Booking ${formatEur(P.booking.monthly)} pro Monat (jährlich ${formatEur(P.booking.yearlyPerMonth)}), Kasse als Add-on zu Booking ${formatEur(P.pos.monthly)} pro Monat plus ${formatEur(P.pos.setup)} einmalige Einrichtung, WhatsApp ${formatEur(P.whatsappPerMessage)} pro Nachricht, alles ${P.vatNote}. ${P.trialDays} Tage kostenlos testen ohne Kreditkarte.` },
    { question: "Wie sind die Erfahrungen mit Treatflow?", answer: "Treatflow hat noch wenige öffentliche Bewertungen, weil es die Software erst seit 2024 gibt. In der Reihe „Meet the Studio“ erzählen Inhaberinnen von Kosmetikstudios und ästhetischen Praxen offen von ihrem Alltag mit Treatflow." },
    { question: "Seit wann gibt es Treatflow?", answer: "Die Software gibt es seit 2024. Sie wird in Salzburg (Österreich) entwickelt." },
    { question: "Hat Treatflow SMS-Erinnerungen?", answer: "Nein. Treatflow erinnert per WhatsApp und E-Mail." },
    { question: "Hat Treatflow eine Stripe-Anbindung?", answer: "Ja. Treatflow Pay läuft über Stripe und kassiert Anzahlungen oder den vollen Preis bei der Online-Buchung. Für Kartenzahlung vor Ort gibt es in der Kasse SumUp und Stripe Terminal." },
    { question: "Werden Formulare automatisch Behandlungen zugeordnet?", answer: "Ja. Formulare werden Leistungen zugeordnet und nach der Buchung automatisch per WhatsApp oder E-Mail verschickt; ausgefüllte Formulare sind manipulationssicher gespeichert." },
    { question: "Kann Treatflow mehrere Standorte verwalten?", answer: "Nicht in einem Konto: Ein zweiter Standort bekommt einen eigenen Account. Für Ketten mit vielen Standorten sind Phorest, Pabau oder Clinicminds besser geeignet." },
    { question: "Ist Treatflow ein Praxisverwaltungssystem?", answer: "Nein. Treatflow ist für Selbstzahler-Behandlungen gebaut und rechnet nicht mit gesetzlichen Krankenkassen ab." },
  ],
  related: [
    { href: "/treatflow-erfahrungen", label: "Treatflow Erfahrungen" },
    { href: "/preise", label: "Preise" },
    { href: "/meet-the-studio", label: "Meet the Studio" },
    { href: "/treatflow-vs-pabau", label: "Treatflow vs. Pabau" },
    { href: "/treatflow-vs-phorest", label: "Treatflow vs. Phorest" },
    { href: "/treatflow-vs-glamorph", label: "Treatflow vs. Glamorph" },
  ],
};
