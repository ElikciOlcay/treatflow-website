import type { InvoicesContent } from "./types";

/** Rechnungen gibt es nur für Deutschland und Österreich – die Seite existiert deshalb nur auf Deutsch. */
export const invoicesDe: InvoicesContent = {
  meta: {
    title: "Rechnungen schreiben im Kosmetikstudio & in der Praxis",
    description:
      "Rechnungen direkt aus dem Termin: Pflichtangaben geprüft, fortlaufende Nummer, PDF mit Logo und QR-Code für die Überweisung, Versand per E-Mail. Für Deutschland und Österreich, im Booking-Paket enthalten.",
    keywords: [
      "Rechnungen schreiben Kosmetikstudio",
      "Rechnungsprogramm Kosmetikstudio",
      "Rechnung aus Termin erstellen",
      "Rechnung Kleinunternehmer Kosmetik",
      "Rechnungssoftware Praxis",
      "Stornorechnung",
      "Treatflow Rechnungen",
    ],
    openGraph: {
      title: "Rechnungen mit Treatflow",
      description: "Rechnungen aus dem Termin erstellen, per E-Mail senden und Zahlungen im Blick behalten.",
      image: { url: "/images/og-image.png", alt: "Treatflow Rechnungen" },
    },
  },
  dates: { modified: "2026-12-01", published: "2026-12-01" },
  schema: {
    id: "rechnungen",
    webPage: {
      name: "Rechnungen schreiben im Kosmetikstudio & in der Praxis",
      description:
        "Rechnungen aus dem Termin erstellen, abschließen, per E-Mail senden und Zahlungen im Blick behalten – für Deutschland und Österreich.",
    },
  },
  breadcrumb: "Rechnungen",
  hero: {
    eyebrow: "Rechnungen",
    eyebrowIcon: "file-text",
    title: { before: "Rechnungen ", highlight: "direkt aus dem Termin" },
    description:
      "Leistungen, Preise und Datum kommen aus dem Termin. Du prüfst, schließt ab und sendest die Rechnung als PDF – ohne zweites Programm.",
    chips: ["Im Booking-Paket enthalten", "Deutschland & Österreich", "QR-Code für die Überweisung"],
    secondaryCta: { label: "Preise ansehen", href: { page: "pricing" } },
    capsules: [
      {
        question: "Wie schreibe ich eine Rechnung für eine Behandlung?",
        answer:
          "In Treatflow klickst du im Termin auf „Rechnung erstellen“. Kunde, Leistungen, Preise und Leistungsdatum werden übernommen. Vor dem Abschließen prüft Treatflow die Pflichtangaben; danach bekommt die Rechnung ihre fortlaufende Nummer und ein PDF, das du gleich per E-Mail senden kannst.",
      },
      {
        question: "Was kostet die Rechnungen-App?",
        answer:
          "Nichts extra: Die App ist im Booking-Paket kostenlos enthalten und für Betriebe in Deutschland und Österreich verfügbar.",
      },
    ],
  },
  understand: {
    title: "Von der Behandlung zur bezahlten Rechnung",
    description: "Rechnungen entstehen dort, wo Termine und Kunden schon sind.",
    items: [
      {
        icon: "calendar",
        title: "Nichts doppelt eintippen",
        text: "Kunde, Leistungen, Produkte und Preise kommen aus dem Termin. Ohne Termin legst du eine Rechnung frei an.",
      },
      {
        icon: "shield-check",
        title: "Pflichtangaben geprüft",
        text: "Fehlt etwas, steht es unter dem Entwurf. Erst beim Abschließen wird die fortlaufende Nummer vergeben.",
      },
      {
        icon: "euro",
        title: "Offene Beträge im Blick",
        text: "Offen, überfällig oder bezahlt – jede Rechnung zeigt ihren Stand, auch im Kundenprofil.",
      },
    ],
  },
  howItWorks: {
    description: "In drei Schritten zur fertigen Rechnung.",
    steps: [
      { title: "Aus dem Termin erstellen", text: "Im Termin „Rechnung erstellen“ wählen – der Entwurf ist vorausgefüllt." },
      { title: "Prüfen und abschließen", text: "Abschließen vergibt die Nummer und erzeugt das PDF. Danach ist die Rechnung nicht mehr änderbar." },
      { title: "Senden und Zahlung eintragen", text: "PDF mit deinem Begleittext per E-Mail senden und nach Zahlungseingang als bezahlt markieren." },
    ],
  },
  cards: {
    title: "Was du bekommst",
    description: "Alles für Rechnungen per Überweisung und Online-Zahlung.",
    items: [
      {
        icon: "file-text",
        title: "Rechnung als PDF",
        text: "Mit deinem Logo und allen Angaben für die Überweisung.",
        points: ["Fortlaufende Nummer mit eigenem Präfix", "QR-Code für die Überweisung", "Zahlungsziel frei wählbar"],
      },
      {
        icon: "mail",
        title: "Versand per E-Mail",
        text: "Abschließen und senden in einem Schritt.",
        points: ["PDF im Anhang", "Eigener Begleittext", "Antworten gehen an deine Kontakt-E-Mail"],
      },
      {
        icon: "clock",
        title: "Zahlungen verfolgen",
        text: "Du siehst, was offen ist und was überfällig wird.",
        points: ["Als bezahlt markieren", "Überfällig nach Zahlungsziel", "Liste mit Filtern"],
      },
      {
        icon: "refresh",
        title: "Storno und Korrektur",
        text: "Abgeschlossene Rechnungen werden storniert, nicht überschrieben.",
        points: ["Stornorechnung mit eigener Nummer", "Neuer Entwurf mit denselben Positionen", "Nur Entwürfe sind löschbar"],
      },
      {
        icon: "percent",
        title: "Steuer richtig abbilden",
        text: "Für Kleinunternehmer und steuerfreie Leistungen vorbereitet.",
        points: ["Kleinunternehmerregelung mit Hinweis", "0 % mit Befreiungshinweis", "Steuernummer oder USt-IdNr./UID"],
      },
      {
        icon: "users",
        title: "Im Kundenprofil und als Export",
        text: "Rechnungen sind mit Kunde und Termin verknüpft.",
        points: ["Alle Rechnungen im Kundenprofil", "CSV-Export für die Steuerberatung", "Optionales Feld für den Behandlungsgrund"],
      },
    ],
  },
  faq: {
    title: "Häufige Fragen zu Rechnungen",
    items: [
      {
        question: "Was kostet die Rechnungen-App in Treatflow?",
        answer: "Die App ist im Booking-Paket kostenlos enthalten. Du aktivierst sie in Treatflow unter Apps.",
      },
      {
        question: "In welchen Ländern gibt es die Rechnungen?",
        answer: "In Deutschland und Österreich. Pflichtangaben und Steuersätze sind für beide Länder umgesetzt.",
      },
      {
        question: "Kann ich Bar- und Kartenzahlungen über eine Rechnung abwickeln?",
        answer:
          "Nein. Bar- und Kartenzahlungen vor Ort müssen über eine Registrierkasse laufen. Die Rechnungen-App ist für Überweisung und Online-Zahlung gedacht. Nutzt du die Treatflow Kasse, kassierst du eine Rechnung von dort aus.",
      },
      {
        question: "Kann ich eine abgeschlossene Rechnung ändern?",
        answer:
          "Nein, abgeschlossene Rechnungen bleiben unverändert. Du stornierst sie; dabei entsteht eine Stornorechnung mit eigener Nummer. Auf Wunsch legt Treatflow gleich einen neuen Entwurf mit denselben Positionen an.",
      },
      {
        question: "Funktioniert das auch für Kleinunternehmer und steuerfreie Leistungen?",
        answer:
          "Ja. Mit eingeschalteter Kleinunternehmerregelung wird keine Umsatzsteuer berechnet und der passende Hinweis gedruckt. Für steuerfreie Leistungen wählst du 0 % und trägst den Befreiungshinweis ein. Welcher Satz gilt, klärst du mit deiner Steuerberatung.",
      },
      {
        question: "Ich nutze Lexware Office oder AbaNinja. Entstehen Rechnungen doppelt?",
        answer:
          "Nein. Treatflow fragt im Termin, wo die Rechnung entstehen soll. So wird kein Termin doppelt verrechnet.",
      },
    ],
  },
  related: {
    items: [
      { href: { page: "point-of-sale" }, title: "Kassensystem", description: "Bar und Karte vor Ort", feature: "pos" },
      { href: { page: "integrations" }, title: "Integrationen", description: "Lexware Office und AbaNinja" },
      { href: { page: "treatflow-pay" }, title: "Treatflow Pay", description: "Anzahlung bei der Online-Buchung", feature: "pay" },
    ],
  },
  cta: {
    title: "Bereit für die erste Rechnung?",
    description: "14 Tage kostenlos testen – die Rechnungen-App ist im Booking-Paket enthalten.",
    secondary: { label: "Preise ansehen", href: { page: "pricing" } },
  },
};
