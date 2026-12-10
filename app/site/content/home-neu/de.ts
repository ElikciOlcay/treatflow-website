import type { HomeNeuContent } from "./types";

/** Neue Startseite, Deutsch (Referenz für alle Sprachen). */
export const homeNeuDe: HomeNeuContent = {
  hero: {
    rating: "auf Google",
    trust: "500+ Studios vertrauen Treatflow",
    titleBefore: "Die Software für dein",
    titleHighlight: "Kosmetikstudio",
    subtitle:
      "Termine, Online-Buchung, Kundenakte, Formulare, Dokumentation und Kasse. Alles in einer App, ohne Provision pro Buchung.",
    primaryCta: "14 Tage kostenlos testen",
    demoCta: "Demo buchen",
    checks: "Ohne Kreditkarte · In 2 Minuten startklar · Kostenloser Datenumzug",
    toasts: [
      { title: "Neue Online-Buchung", text: "Hydrafacial Signature · Do 10:45" },
      { title: "Erinnerung zugestellt", text: "per WhatsApp · Termin bestätigt" },
      { title: "139,00 € kassiert", text: "Beleg signiert · per Karte" },
    ],
    alts: {
      calendar: "Treatflow Terminkalender mit Mitarbeiterspalten im Studio Aurora",
      phone: "Treatflow auf dem Handy: Tagesübersicht mit heutigen Terminen",
    },
  },

  stats: [
    { value: 500, suffix: "+", label: "Studios vertrauen Treatflow" },
    { value: 4.6, decimals: 1, label: "Sterne auf Google" },
    { value: 0, suffix: " €", label: "Provision pro Buchung" },
    { value: 14, label: "Tage kostenlos testen" },
  ],

  industries: {
    title: "Gemacht für Studios mit Behandlungen",
    subtitle: "Ob Gesichtsbehandlung, Laser oder Wimpern: Treatflow passt sich an deine Leistungen, Räume und Geräte an.",
    altPrefix: "Treatflow für",
    items: {
      beauty: "Kosmetikstudio",
      aesthetic: "Ästhetik & Medizin",
      laser: "Laser-Haarentfernung",
      nails: "Nagelstudio",
      lashes: "Wimpern & Brauen",
      pmu: "Permanent Make-up",
      spa: "Spa & Wellness",
      massage: "Massage",
      tattoo: "Tattoo",
    },
  },

  trust: [
    { icon: "shield", label: "DSGVO-konform" },
    { icon: "map", label: "Server in der EU" },
    { icon: "sparkles", label: "Made in Austria" },
    { icon: "receipt", label: "TSE & RKSV", feature: "pos" },
    { icon: "badge", label: "NiSV-Dokumentation", feature: "nisv" },
  ],

  pillars: {
    title: "Alles, was dein Studio im Alltag braucht",
    subtitle: "Eine App statt fünf. Nichts wird doppelt eingetragen.",
    items: [
      {
        title: "Organisieren",
        text: "Kalender mit Mitarbeiter- und Raumspalten, Schichtplan, Warteliste und eine Kundenakte, in der alles zusammenläuft.",
      },
      {
        title: "Wachsen",
        text: "Online-Buchung ohne Provision, automatische Erinnerungen, Newsletter, Gutscheine und Workflows, die Kunden zurückholen.",
      },
      {
        title: "Kassieren",
        text: "Fiskalkonforme Kasse direkt aus dem Termin, Kartenzahlung, Online-Zahlung und Klarna mit Treatflow Pay.",
      },
    ],
  },

  features: [
    {
      visual: "booking",
      titleBefore: "Kunden buchen",
      titleHighlight: "selbst",
      titleAfter: ". Rund um die Uhr.",
      subtitle: "Deine eigene Buchungsseite, ohne Marktplatz und ohne Provision pro Termin.",
      bullets: [
        "Buchungslink für Instagram, Google und deine Website",
        "Automatische Erinnerungen per WhatsApp und E-Mail gegen No-Shows",
        "Anzahlung oder Online-Zahlung bei der Buchung, wenn du willst",
      ],
      more: "Mehr zur Online-Buchung",
      href: { page: "online-booking" },
      alts: ["Buchungsseite von Studio Aurora mit Leistungsauswahl", "Online-Buchung auf dem Handy: Hydrafacial Signature ausgewählt"],
    },
    {
      visual: "records",
      titleBefore: "Alle Kunden, jede Behandlung.",
      titleHighlight: "Auf einen Blick.",
      subtitle: "Die digitale Kundenakte ersetzt Karteikarten, Ordner und Fotos auf dem Privathandy.",
      bullets: [
        "Anamnese und Einwilligungen digital unterschreiben, auch vorab per Link",
        "Behandlungen mit Parametern, Produkten und Vorher-nachher-Fotos dokumentieren",
        "NiSV-Nachweise für Laser und IPL sauber abgelegt",
      ],
      more: "Mehr zur Kundenakte",
      href: { page: "client-records" },
      alts: ["Kundenliste in Treatflow mit Suche und letztem Besuch", "Behandlungsvorlagen für Hydrafacial, Laser und PMU"],
    },
    {
      visual: "pos",
      feature: "pos",
      titleBefore: "Kassieren mit",
      titleHighlight: "wenigen Klicks",
      subtitle: "Direkt aus dem Termin: Leistung und Kunde sind schon im Warenkorb.",
      bullets: [
        "Fiskalkonform mit TSE in Deutschland und RKSV in Österreich",
        "Bar, Karte, Gutschein, Online-Zahlung oder Klarna mit Treatflow Pay",
        "Tagesabschluss und Export für deine Steuerberatung",
      ],
      more: "Mehr zur Kasse",
      href: { page: "point-of-sale" },
      alts: ["Treatflow Kasse mit Warenkorb: Hydrafacial und Hyaluron Serum"],
      badge: { title: "Beleg per QR-Code", text: "ohne Papier, direkt aufs Handy" },
    },
  ],

  reviews: {
    title: "Studios, die Treatflow lieben",
    subtitle: "Echte Stimmen aus unseren Google-Bewertungen.",
    starsLabel: "5 von 5 Sternen",
    items: [
      {
        title: "Unschlagbar im Preis",
        text: "Treatflow ist die ultimative Lösung für meine Praxis. Intuitiv zu bedienen, und mein Wunsch nach einer Lexware-Anbindung wurde innerhalb eines Tages umgesetzt.",
        name: "Stefanie Ruschmann",
        studio: "Google-Bewertung",
      },
      {
        title: "Support, der wirklich hilft",
        text: "Wir sind mehr als zufrieden. Der Support ist herausragend, immer freundlich und lösungsorientiert. Klare Empfehlung.",
        name: "Velura Saarburg",
        studio: "Laser-Haarentfernung",
      },
      {
        title: "Von Phorest gewechselt",
        text: "Bei Phorest war ich bei ca. 300 Euro im Monat, bei Treatflow unter 100 Euro. Kann ich mit bestem Gewissen empfehlen.",
        name: "Sharon Ulbrich-Decker",
        studio: "Google-Bewertung",
      },
      {
        title: "Erleichtert die Arbeit enorm",
        text: "Ich nutze Treatflow erst seit Kurzem und bin jetzt schon begeistert. Es erleichtert die Arbeit enorm und ist NiSV-konform.",
        name: "Nadja Neumann",
        studio: "Google-Bewertung",
      },
      {
        title: "Wunsch extra umgesetzt",
        text: "Es wird auf individuelle Bedürfnisse eingegangen. Eine Funktion, die ich mir gewünscht habe, wurde extra für mich umgesetzt.",
        name: "Selina Klingshirn",
        studio: "Google-Bewertung",
      },
      {
        title: "Durchdachtes Konzept",
        text: "Benutzerfreundliche Oberfläche und ein durchdachtes Konzept. Ich nutze es täglich und bin sehr begeistert.",
        name: "Pia Patricia",
        studio: "Google-Bewertung",
      },
    ],
    film: {
      caption: "Treatflow in einer Minute",
      sub: "So sieht dein Studioalltag mit Treatflow aus",
      label: "Produktfilm abspielen",
    },
  },

  customerStory: {
    kicker: "Meet the Studio · Folge 02",
    title: "„Das Beste, was ihr je machen konntet.“",
    text: "Sharon Decker führt das Aesthetica Naturheilzentrum in Ulm. Im Interview erzählt sie, warum sie von einer teuren Software gewechselt hat und wie Formulare vorab, Doku und Kasse ihren Praxisalltag verändert haben.",
    points: [
      "Umstieg ohne Aufwand – Daten und Formulare übernommen",
      "Kontraindikationen schon vor dem Termin erkennen",
      "Kasse, die auch die Prüfung durchs Finanzamt besteht",
    ],
    person: "Sharon Decker · Inhaberin, Aesthetica Naturheilzentrum Ulm",
    cta: "Kostenlos testen",
    video: {
      src: "/videos/kunden/meet-the-studio-aesthetica.mp4",
      poster: "/images/video/kunden/meet-the-studio-aesthetica-poster.jpg",
      posterAlt: "Sharon Decker vom Aesthetica Naturheilzentrum Ulm im Interview über Treatflow",
      playLabel: "Kundeninterview abspielen",
      schema: {
        name: "Meet the Studio #02: Aesthetica Naturheilzentrum Ulm",
        description:
          "Sharon Decker, Inhaberin des Aesthetica Naturheilzentrums in Ulm, erzählt, warum sie zu Treatflow gewechselt ist und wie Formulare vorab, Dokumentation und Kasse ihren Praxisalltag verändert haben.",
        uploadDate: "2026-12-10",
        duration: "PT1M25S",
      },
    },
  },

  support: {
    title: "Wir lassen dich nicht allein",
    subtitle: "Vom ersten Tag an persönlich betreut.",
    items: [
      { icon: "user", title: "Persönliche Einrichtung", text: "Wir richten Treatflow gemeinsam mit dir ein: Leistungen, Team, Öffnungszeiten." },
      { icon: "truck", title: "Kostenloser Datenumzug", text: "Deine Kunden aus dem alten System oder aus Excel übernehmen wir für dich." },
      { icon: "headphones", title: "Support auf Deutsch", text: "Per Chat und E-Mail, von Menschen, die Treatflow selbst bauen." },
      { icon: "graduation", title: "Hilfe & Academy", text: "Kurze Anleitungen und Videos direkt in der App, für dich und dein Team." },
      { icon: "lightbulb", title: "Deine Wünsche zählen", text: "Viele Funktionen sind entstanden, weil Studios sie sich gewünscht haben." },
      { icon: "shield", title: "Sicher & DSGVO-konform", text: "Verschlüsselte Daten auf EU-Servern, mit Rollen und Rechten für dein Team." },
    ],
    demo: { title: "Persönliche Demo", text: "Wir gehen Treatflow gemeinsam mit deinen Abläufen durch.", cta: "Termin wählen" },
    contact: { title: "Kontakt", text: "Schreib uns deine Frage, wir melden uns persönlich bei dir.", cta: "Zum Kontakt" },
  },

  pricing: {
    eyebrow: "Preise",
    title: "Faire Festpreise, die mit deinem Studio wachsen",
    subtitle: "Keine Provision pro Buchung. 14 Tage kostenlos testen.",
    monthly: "Monatlich",
    yearly: "Jährlich · −10 %",
    includesLabel: "Beinhaltet",
    basicTag: "Ohne Termine",
    popular: "Beliebt",
    basicIncludes: ["Kundenakte und Formulare", "Behandlungsdoku inkl. Sprachnotiz", "NiSV-Dokumentation", "E-Mail-Support"],
    bookingIncludes: [
      "Alles aus Basic",
      "Kalender mit Mitarbeiter- und Raumspalten",
      "Online-Buchung ohne Provision",
      "WhatsApp- und E-Mail-Erinnerungen",
      "Priority-Support per Chat",
    ],
    addonIncludes: ["TSE (DE) und RKSV (AT)", "Direkt aus dem Termin kassieren", "Gutscheine und Tagesabschluss", "Export für die Steuerberatung"],
    addonCta: "Mehr zur Kasse",
    showList: "Vollständige Preisliste anzeigen",
    hideList: "Preisliste ausblenden",
    compareTitle: "Pakete vergleichen",
    groupBoth: "In beiden Paketen",
    groupBookingOnly: "Zusätzlich in Booking",
    included: "Enthalten",
    notIncluded: "Nicht enthalten",
    vatAll: "Alle Preise zuzüglich MwSt.",
    groups: [
      {
        title: "Abo",
        rows: [
          { label: "Preis", basic: "39 € pro Monat", booking: "59 € pro Monat" },
          { label: "Bei jährlicher Zahlung", basic: "35 € pro Monat", booking: "53 € pro Monat" },
          { label: "Provision pro Buchung", both: "Keine" },
          { label: "Laufzeit", both: "Monatlich kündbar" },
        ],
      },
      {
        title: "Kunden & Dokumentation",
        rows: [
          { label: "Kundenverwaltung", basic: true, booking: true },
          { label: "Formulare mit digitaler Unterschrift", basic: true, booking: true },
          { label: "Behandlungsdokumentation inkl. Sprachnotiz", basic: true, booking: true },
          { label: "Vorher-nachher-Fotos", basic: true, booking: true },
          { label: "NiSV-Dokumentation", basic: true, booking: true },
          { label: "Team-Notizen und Aufgaben", basic: true, booking: true },
          { label: "Mitarbeiter und Rollen", basic: true, booking: true },
          { label: "Shop und Produkte", basic: true, booking: true },
          { label: "Statistiken", basic: true, booking: true },
        ],
      },
      {
        title: "Termine & Online-Buchung",
        rows: [
          { label: "Terminkalender mit Mitarbeiter- und Raumspalten", basic: false, booking: true },
          { label: "Online-Buchung", hint: "Eigener Buchungslink für Website, Instagram und Google", basic: false, booking: true },
          { label: "Mehrsprachige Buchungsseite", basic: false, booking: true },
          { label: "Warteliste", basic: false, booking: true },
          { label: "Rabattcodes", basic: false, booking: true },
        ],
      },
      {
        title: "Kommunikation",
        rows: [
          { label: "Erinnerungen per WhatsApp und E-Mail", basic: false, booking: true },
          { label: "E-Mails an Kunden", basic: false, booking: true },
          { label: "Kunden-Workflows", hint: "Nachsorge und Reaktivierung automatisch", basic: false, booking: true },
          { label: "Newsletter", hint: "App für jedes Paket, 14 Tage gratis mit 250 E-Mails", both: "ab 9 € pro Monat" },
        ],
      },
      {
        title: "Kasse & Zahlungen",
        rows: [
          { label: "Kasse (TSE und RKSV)", hint: "Einmalig 149 € Einrichtung", basic: false, booking: "Add-on 39 € pro Monat" },
          { label: "Rechnungen (Deutschland und Österreich)", basic: false, booking: true },
          { label: "Online-Zahlung bei der Buchung", hint: "Treatflow Pay: Karte, Apple Pay, Google Pay", basic: false, booking: "2,69 % pro Zahlung" },
        ],
      },
      {
        title: "Integrationen & Support",
        rows: [
          { label: "Lexware, Google Kalender, Zapier, KI-Assistenten", basic: false, booking: true },
          { label: "E-Mail-Support", basic: true, booking: true },
          { label: "Priority-Support per Chat", basic: false, booking: true },
          { label: "Kostenloser Datenumzug", both: "Inklusive" },
        ],
      },
    ],
  },

  cta: {
    title: "Bereit für weniger Chaos im Studio?",
    subtitle: "Teste Treatflow 14 Tage kostenlos. Ohne Kreditkarte, jederzeit kündbar.",
    primary: "Jetzt kostenlos testen",
    demo: "Demo buchen",
  },
};
