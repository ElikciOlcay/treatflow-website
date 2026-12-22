import { TREATFLOW_PRICING as P, formatEur } from "@/lib/treatflow-pricing";
import { buildVsContent } from "./vs-builder";

export const treatflowVsGlamorph = buildVsContent({
  id: "glamorph",
  title: "Treatflow vs. Glamorph 2026: Kosten & Funktionen",
  description:
    "Treatflow oder Glamorph? Preise, Formulare mit Unterschrift, NiSV-Doku, Raumplanung und Kasse mit TSE und RKSV – ehrlich verglichen, mit Quellen.",
  keywords: ["Treatflow vs Glamorph", "Glamorph Alternative", "Glamorph Kosten", "Glamorph Erfahrungen", "Glamorph Deutsch"],
  published: "2026-12-22",
  modified: "2026-12-22",
  intro:
    "Glamorph ist eine günstige Beauty-App aus Griechenland, für Selbstständige und kleine Teams. Treatflow ist Studio-Software aus Österreich für Behandlungen, Doku und Kasse in DACH. Ehrlich verglichen:",
  answer:
    "Glamorph bietet Kalender, Online-Buchung, Kundenkartei, Fotos und Beratungsbögen mit Unterschrift ab 11,99 € pro Monat, dazu Apps für iPhone, iPad und Android. Treatflow kostet mit Kalender " +
    formatEur(P.booking.monthly) +
    " pro Monat und kann dafür mehr, was Studios in DACH brauchen: NiSV-Vorlagen mit Laserparametern, Kalender mit Raumspalten und eine Kasse mit TSE (DE) und RKSV (AT). Wer allein arbeitet und vor allem Termine und Kundinnen verwalten will, kommt mit Glamorph günstig weg. Wer Laser oder IPL dokumentiert, Räume plant oder eine Kasse braucht, ist bei Treatflow besser aufgehoben.",
  keyPoints: [
    "Glamorph: 11,99 € (1 Kalender), 19,99 € (2), 23,99 € (3), ab 5 Kalendern 36,99 € pro Monat, 14 Tage Test im Monatstarif",
    `Treatflow: Basic ${formatEur(P.basic.monthly)}, Booking ${formatEur(P.booking.monthly)}, Kasse +${formatEur(P.pos.monthly)} pro Monat, ${P.trialDays} Tage Test`,
    "Beide: Online-Buchung, Kundenkartei, Vorher-Nachher-Fotos, Formulare mit digitaler Unterschrift",
    "Treatflow: NiSV-Vorlagen und Laserparameter; NiSV nennt Glamorph auf seiner Website nicht",
    "Kasse: Treatflow mit TSE und RKSV; bei Glamorph werden TSE und RKSV nicht erwähnt",
    "Glamorph: Apps für iPhone, iPad und Android, Leistungspakete und SMS-Erinnerungen",
  ],
  areas: {
    termine: ["Glamorph: Terminplaner mit Arbeitszeiten, Pausen, Abwesenheiten und Puffern, eigener Kalender pro Fachkraft, eigene Buchungsseite. Im Grundpreis ist ein aktiver Kalender enthalten. Für Teams, die sich eine Kabine teilen, verweist Glamorph im eigenen Vergleich auf die Raumplanung von Treatflow."],
    doku: ["Glamorph: Kundenkartei mit Vorlieben, Unverträglichkeiten, Notizen, Farbrezepturen und Behandlungsverlauf; Vorher-Nachher-Fotos nach Kundin, Termin und Schlagwort. NiSV wird auf der Website nicht erwähnt."],
    formulare: ["Glamorph: Beratungsbögen mit Unterschrift und fertigem PDF in der Kundenkartei."],
    kasse: ["Glamorph: Anzahlungen und Restzahlungen über Stripe, SumUp oder Square, dazu Ausgabenerfassung. Eine Registrierkasse mit TSE (DE) oder RKSV (AT) wird auf der Website nicht erwähnt."],
    integrationen: ["Glamorph: Zahlungen über Stripe, SumUp und Square. Auf Stripe-Zahlungen über Glamorph kommen 0,5 % zu den Gebühren des Anbieters dazu, bei SumUp und Square keine. Weitere Integrationen werden auf der Startseite nicht genannt."],
    datenschutz: ["Glamorph: Anwendungs- und Datenbankserver bei Hetzner in der EU, Fotos und Dateien in Cloudflare R2; Auftragsverarbeitungsvertrag verfügbar. Anbieter mit Sitz in Thessaloniki, Griechenland."],
    support: ["Glamorph: Support-Seite vorhanden, App in zehn Sprachen, darunter Deutsch. Datenübernahme und persönliche Schulung werden auf der Startseite nicht genannt."],
    preise: ["Glamorph: 11,99 € für einen Kalender, 19,99 € für zwei, 23,99 € für drei, 36,99 € ab fünf Kalendern pro Monat (Web-Preise, netto laut Glamorph-Blog). SMS- und WhatsApp-Erinnerungen können extra kosten."],
  },
  costNote:
    "Glamorph kostet mit einem Kalender 11,99 € pro Monat (rund 144 € im Jahr), mit drei Kalendern 23,99 € (rund 288 € im Jahr). Das ist deutlich weniger als Treatflow. Rechne aber mit ein, ob du zusätzlich eine Registrierkasse und eine NiSV-Dokumentation brauchst.",
  competitorStrengths: ["Sehr günstiger Einstieg", "Apps für iPhone, iPad und Android", "Leistungspakete mit Restbehandlungen", "SMS-Erinnerungen, wo verfügbar", "Zehn Sprachen"],
  competitorLimits: ["TSE/RKSV nicht erwähnt", "NiSV nicht erwähnt", "Raumplanung nicht erwähnt", "Preis steigt mit der Zahl der Kalender"],
  fitTreatflow: ["du Laser oder IPL anbietest und nach NiSV dokumentierst", "du in Deutschland oder Österreich eine Kasse mit TSE oder RKSV brauchst", "sich mehrere Kolleginnen Räume teilen", "du Einrichtung, Datenübernahme und persönlichen Support auf Deutsch willst"],
  fitCompetitor: ["du allein arbeitest und vor allem Termine verwaltest", "du ein sehr kleines Budget hast", "du alles in einer App am Handy machen willst", "du keine integrierte Registrierkasse brauchst"],
  faq: [
    { question: "Was kostet Glamorph?", answer: "Im Web 11,99 € pro Monat für einen Kalender, 19,99 € für zwei, 23,99 € für drei und 36,99 € ab fünf Kalendern (Stand Dezember 2026). Preise in den App-Stores können abweichen." },
    { question: "Was kostet Treatflow?", answer: `Basic ${formatEur(P.basic.monthly)}, Booking ${formatEur(P.booking.monthly)} pro Monat (jährlich ${formatEur(P.basic.yearlyPerMonth)} bzw. ${formatEur(P.booking.yearlyPerMonth)}), Kasse ${formatEur(P.pos.monthly)} plus ${formatEur(P.pos.setup)} Einrichtung, ${P.vatNote}.` },
    { question: "Kann man in Treatflow Formulare digital unterschreiben?", answer: "Ja. Anamnese, Aufklärung und Einwilligung werden digital unterschrieben, am Tablet im Studio oder vorab per Link. Das ist schon im Basic-Plan enthalten." },
    { question: "Hat Glamorph eine Registrierkasse für Deutschland und Österreich?", answer: "Auf der Glamorph-Website werden weder TSE noch RKSV erwähnt (Stand Dezember 2026). Treatflow hat eine Kasse mit TSE (DE) und RKSV (AT) als Add-on zum Booking-Plan." },
    { question: "Eignet sich Glamorph für NiSV-Dokumentation?", answer: "NiSV wird auf der Glamorph-Website nicht erwähnt; frag am besten direkt nach. Treatflow hat NiSV-Vorlagen, Beratungsprotokoll und Laserparameter je Sitzung." },
    { question: "Kann ich von Glamorph zu Treatflow wechseln?", answer: "Ja. Wir übernehmen Kundendaten aus einer CSV- oder Excel-Datei und bauen deine Formulare in Treatflow nach. Laut Glamorph gibt es den Datenexport auf Anfrage." },
  ],
  related: [
    { href: "/kosmetikstudio-software-vergleich", label: "Alle Vergleiche" },
    { href: "/nisv-dokumentation", label: "NiSV-Dokumentation" },
    { href: "/kassensystem-kosmetikstudio", label: "Kasse fürs Kosmetikstudio" },
    { href: "/preise", label: "Preise" },
  ],
});
