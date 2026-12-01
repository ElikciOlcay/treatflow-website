import type { NewsletterContent } from "./types";

export const newsletterDe: NewsletterContent = {
  meta: {
    title: "Newsletter für Kosmetikstudios & Praxen",
    description:
      "Newsletter direkt aus Treatflow: über 30 Vorlagen mit deinem Logo und deinen Farben, Empfängergruppen, Versand sofort, geplant oder automatisch – mit Auswertung nach Öffnungen, Klicks, Buchungen und Umsatz.",
    keywords: [
      "Newsletter Kosmetikstudio",
      "E-Mail-Marketing Kosmetikstudio",
      "Newsletter Software Beauty",
      "Newsletter Vorlagen Kosmetik",
      "Kunden reaktivieren Newsletter",
      "Geburtstagsmail Kosmetikstudio",
      "Treatflow Newsletter",
    ],
    openGraph: {
      title: "Newsletter mit Treatflow",
      description:
        "Über 30 Vorlagen, Empfängergruppen, geplanter und automatischer Versand – mit Auswertung bis zur Buchung.",
      image: { url: "/images/product-updates/newsletter.png", alt: "Treatflow Newsletter: Vorlagen, Empfängergruppen und Auswertung" },
    },
  },
  dates: { modified: "2026-12-01", published: "2026-12-01" },
  schema: {
    id: "newsletter",
    webPage: {
      name: "Newsletter für Kosmetikstudios & Praxen",
      description:
        "Newsletter aus Vorlagen gestalten, an Kundengruppen senden und nach Öffnungen, Klicks, Buchungen und Umsatz auswerten.",
    },
  },
  breadcrumb: "Newsletter",
  hero: {
    eyebrow: "Newsletter",
    eyebrowIcon: "mail",
    title: { before: "Newsletter, die ", highlight: "Termine bringen" },
    description:
      "Vorlage wählen, Empfänger festlegen, senden. Danach siehst du, wie viele Buchungen und wie viel Umsatz daraus entstanden sind.",
    chips: ["Über 30 Vorlagen", "Geplant & automatisch", "Auswertung bis zur Buchung"],
    secondaryCta: { label: "Preise ansehen", href: { page: "pricing" } },
    capsules: [
      {
        question: "Wie verschicke ich Newsletter an meine Kunden?",
        answer:
          "In Treatflow wählst du eine von über 30 Vorlagen, passt Text und Bilder im Baustein-Editor an und legst fest, wer die E-Mail bekommt – alle mit Einwilligung oder eine Gruppe wie Neukunden. Senden kannst du sofort, zu einem geplanten Zeitpunkt oder automatisch, etwa zum Geburtstag.",
      },
      {
        question: "Was kostet der Newsletter?",
        answer:
          "Der Newsletter ist eine App, die du zu jedem Paket buchen kannst: 9 € im Monat für 1.000 E-Mails, 19 € für 5.000 oder 39 € für 15.000. Du testest 14 Tage kostenlos mit 250 E-Mails.",
      },
    ],
  },
  video: {
    title: "Der Newsletter in einer Minute erklärt",
    description: "Von der Vorlage bis zur Auswertung: So entsteht ein Newsletter in Treatflow.",
    videoSrc: "https://wzenbbpktjjnhjzfplnd.supabase.co/storage/v1/object/public/academy/newsletter/de.mp4",
    posterSrc: "/images/video/funktionen/newsletter-poster.jpg",
    posterAlt: "Video: Der Newsletter in Treatflow in einer Minute erklärt",
    playLabel: "Video ansehen",
    playAriaPrefix: "Video abspielen",
    unsupported: "Dein Browser kann dieses Video nicht abspielen.",
  },
  understand: {
    title: "Vom Entwurf bis zur Buchung an einem Ort",
    description: "Kunden, Leistungen und freie Termine sind schon da – der Newsletter greift direkt darauf zu.",
    items: [
      {
        icon: "palette",
        title: "In wenigen Minuten fertig",
        text: "Vorlagen für Jahreszeiten, Feiertage, Angebote, Gutscheine und Neuigkeiten. Logo und Farben sind voreingestellt.",
      },
      {
        icon: "users",
        title: "An die richtigen Kunden",
        text: "Alle mit Einwilligung oder eine Gruppe: Neukunden, Geburtstag, lange nicht da oder eine bestimmte Leistung.",
      },
      {
        icon: "trending-up",
        title: "Sehen, was es gebracht hat",
        text: "Öffnungen, Klicks, Buchungen und Umsatz je Newsletter – und gesammelt in den Statistiken.",
      },
    ],
  },
  howItWorks: {
    description: "In drei Schritten zum ersten Newsletter.",
    steps: [
      { title: "Vorlage wählen", text: "Eine Vorlage aussuchen und Bausteine wie Text, Bild, Leistung oder Rabattcode anpassen." },
      { title: "Empfänger festlegen", text: "Alle mit Einwilligung oder eine Gruppe auswählen. Abgemeldete sind immer ausgeschlossen." },
      { title: "Senden und auswerten", text: "Sofort, geplant oder automatisch senden – danach Öffnungen, Klicks und Buchungen ansehen." },
    ],
  },
  cards: {
    title: "Was du bekommst",
    description: "Gestalten, senden und auswerten – ohne zweites Programm.",
    items: [
      {
        icon: "layout",
        title: "Vorlagen und Baustein-Editor",
        text: "Über 30 Vorlagen, frei kombinierbar mit Bausteinen.",
        points: ["Titelbereich, Text, Bilder, Video", "Button, Link, Formular", "Leistung, freie Termine, Rabattcode"],
      },
      {
        icon: "users",
        title: "Empfängergruppen",
        text: "Jeder Newsletter geht nur an die, für die er passt.",
        points: ["Alle mit Einwilligung", "Neukunden, Geburtstag, lange nicht da", "Nach gebuchter Leistung"],
      },
      {
        icon: "send",
        title: "Sofort, geplant oder automatisch",
        text: "Einmal einrichten, dann läuft der Versand von selbst.",
        points: ["Zeitpunkt frei planbar", "Geburtstag, Willkommen, „Wir vermissen dich“", "Betreff-Test mit zwei Varianten"],
      },
      {
        icon: "bar-chart",
        title: "Auswertung",
        text: "Jeder Newsletter zeigt, was er gebracht hat.",
        points: ["Öffnungen und Klicks", "Buchungen und Umsatz", "Gesammelt in den Statistiken"],
      },
      {
        icon: "sparkles",
        title: "Ideen von der KI",
        text: "Drei Vorschläge, passend zu deinen Buchungen, zur Jahreszeit und zu anstehenden Anlässen.",
        points: ["Thema und Text als Entwurf", "Passende Empfängergruppe", "Auch über ChatGPT oder Claude nutzbar"],
      },
      {
        icon: "shield-check",
        title: "Einwilligung und Abmeldung",
        text: "Der Versand hält sich an die Einwilligung deiner Kunden.",
        points: ["Abmeldelink in jeder E-Mail", "Abgemeldete immer ausgeschlossen", "Rechtlicher Hinweis bei Bestandskunden ohne Einwilligung"],
      },
    ],
  },
  faq: {
    title: "Häufige Fragen zum Newsletter",
    items: [
      {
        question: "Was kostet der Newsletter in Treatflow?",
        answer:
          "Es gibt drei Größen: S mit 1.000 E-Mails für 9 € im Monat, M mit 5.000 E-Mails für 19 € und L mit 15.000 E-Mails für 39 €. Bei jährlicher Zahlung sind es 97 €, 205 € oder 421 €. Reicht das Kontingent in einem Monat nicht, buchst du 1.000 E-Mails für 5 € dazu. Alle Preise zzgl. MwSt.",
      },
      {
        question: "Kann ich den Newsletter kostenlos testen?",
        answer: "Ja. Die App läuft 14 Tage kostenlos, in dieser Zeit kannst du bis zu 250 E-Mails senden.",
      },
      {
        question: "In welchem Paket ist der Newsletter verfügbar?",
        answer:
          "Du kannst die App zu Basic und zu Booking buchen. Im Basic-Paket fehlen die Buchungs-Bausteine: Buttons führen dort zum Anruf oder zu einem eigenen Link. Eine eigene Absender-Adresse gibt es im Booking-Paket.",
      },
      {
        question: "Wer bekommt meinen Newsletter?",
        answer:
          "Standardmäßig alle Kunden, die dem Empfang zugestimmt haben, oder eine Gruppe daraus – zum Beispiel Neukunden, Geburtstagskinder, lange nicht Dagewesene oder Kunden einer bestimmten Leistung. Bestandskunden ohne Einwilligung kannst du optional einbeziehen; Treatflow zeigt dir dazu einen rechtlichen Hinweis. Wer sich abgemeldet hat, bekommt nie wieder einen Newsletter.",
      },
      {
        question: "Kann ich Newsletter automatisch senden?",
        answer:
          "Ja. Neben dem sofortigen und dem geplanten Versand gibt es automatische Newsletter zum Geburtstag, zur Begrüßung neuer Kunden und für Kunden, die länger nicht da waren.",
      },
      {
        question: "Wie sehe ich, ob ein Newsletter Buchungen gebracht hat?",
        answer:
          "Zu jedem Newsletter siehst du Öffnungen, Klicks, Buchungen und den Umsatz daraus. In den Statistiken stehen die Werte aller Newsletter gesammelt.",
      },
      {
        question: "Was macht die KI beim Newsletter?",
        answer:
          "Sie schlägt dir drei Newsletter-Ideen vor, passend zu deinen Buchungen, zur Jahreszeit und zu Anlässen. Über den KI-Assistenten-Zugang kannst du Entwürfe auch direkt in ChatGPT oder Claude anlegen lassen.",
      },
    ],
  },
  related: {
    items: [
      { href: { page: "messaging" }, title: "Nachrichten", description: "Erinnerungen vor dem Termin" },
      { href: { page: "customer-workflows" }, title: "Kunden-Workflows", description: "Nachsorge & Reaktivierung" },
      { href: { page: "client-records" }, title: "Kundenverwaltung", description: "Gruppen und Einwilligungen" },
    ],
  },
  cta: {
    title: "Bereit für den ersten Newsletter?",
    description: "14 Tage kostenlos testen – mit 250 E-Mails und allen Vorlagen.",
    secondary: { label: "Preise ansehen", href: { page: "pricing" } },
  },
};
