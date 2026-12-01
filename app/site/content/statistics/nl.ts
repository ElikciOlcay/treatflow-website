import type { StatisticsContent } from "./types";

export const statisticsNl: StatisticsContent = {
  meta: {
    title: "Statistieken voor Schoonheidssalons & Klinieken",
    description:
      "Analyseer omzet, afspraken, klanten en behandelingen: kerncijfers vergeleken met de vorige periode, drukste dagen en uren, no-shows en annuleringen – inbegrepen in elk Treatflow-pakket.",
    keywords: [
      "statistieken schoonheidssalon",
      "rapportages salonsoftware",
      "omzet schoonheidssalon",
      "bezetting salon",
      "no-show percentage",
      "kerncijfers beautysalon",
      "Treatflow statistieken",
    ],
  },
  dates: { modified: "2026-12-01", published: "2026-12-01" },
  schema: {
    id: "statistiken",
    webPage: {
      name: "Statistieken voor Schoonheidssalons & Klinieken",
      description:
        "Omzet, afspraken, klanten en behandelingen analyseren voor elke periode, vergeleken met de vorige.",
    },
  },
  breadcrumb: "Statistieken",
  hero: {
    eyebrow: "Statistieken",
    eyebrowIcon: "bar-chart",
    title: { before: "Cijfers die ", highlight: "keuzes makkelijker maken" },
    description:
      "Omzet, bezetting, klanten en behandelingen in één oogopslag – voor elke periode en vergeleken met de vorige.",
    chips: ["Vrij te kiezen periode", "Vergelijking met vorige periode", "In elk pakket inbegrepen"],
    secondaryCta: { label: "Bekijk prijzen", href: { page: "pricing" } },
    capsules: [
      {
        question: "Welke rapportages biedt Treatflow?",
        answer:
          "Treatflow toont omzet, uitgevoerde afspraken, nieuwe en terugkerende klanten, gemiddelde omzet, het percentage no-shows en annuleringen en het aandeel vastgelegde behandelingen. Daarbij komen uitsplitsingen per medewerker, weekdag, tijdstip, behandeling en categorie. De cijfers komen uit je afspraken en verkopen, zonder extra invoer.",
      },
    ],
  },
  understand: {
    title: "Weten wat er speelt",
    description: "De rapportages ontstaan uit wat er toch al in Treatflow gebeurt.",
    items: [
      {
        icon: "trending-up",
        title: "Omzet in beeld",
        text: "Omzet per dag of week, per medewerker en vergeleken met de vorige periode.",
      },
      {
        icon: "clock",
        title: "Drukste momenten zien",
        text: "Welke weekdagen en uren gevraagd zijn – en waar nog ruimte is.",
      },
      {
        icon: "users",
        title: "Klanten begrijpen",
        text: "Nieuwe en terugkerende klanten, plus de klanten met de meeste omzet.",
      },
    ],
  },
  howItWorks: {
    description: "In drie stappen naar je rapportage.",
    steps: [
      { title: "Periode kiezen", text: "Vandaag, de laatste 7 of 30 dagen of een eigen periode." },
      { title: "Kerncijfers lezen", text: "Elk cijfer toont het verschil met de vorige periode." },
      { title: "In detail kijken", text: "Open de tabbladen voor afspraken, klanten, behandelingen en formulieren." },
    ],
  },
  cards: {
    title: "Wat je krijgt",
    description: "Alle rapportages op één plek, zonder spreadsheets bij te houden.",
    items: [
      {
        icon: "bar-chart",
        title: "Kerncijfers",
        text: "De belangrijkste waarden staan bovenaan.",
        points: ["Omzet en gemiddelde omzet", "Uitgevoerde afspraken", "Nieuwe en terugkerende klanten"],
      },
      {
        icon: "calendar",
        title: "Afspraken",
        text: "Wanneer het het drukst is en hoe afspraken aflopen.",
        points: ["Per weekdag en tijdstip", "No-shows en annuleringen", "Status van alle afspraken"],
      },
      {
        icon: "users",
        title: "Klanten",
        text: "Wie nieuw is, wie terugkomt en wie het meest boekt.",
        points: ["Nieuw en terugkerend", "Klanten met de meeste omzet", "Omzet per medewerker"],
      },
      {
        icon: "layers",
        title: "Behandelingen",
        text: "Welke behandelingen je omzet dragen.",
        points: ["Omzet per behandeling", "Aandeel per categorie", "Aantal afspraken"],
      },
      {
        icon: "clipboard-check",
        title: "Behandelverslagen en formulieren",
        text: "Of behandelingen zijn vastgelegd en formulieren ingevuld.",
        points: ["Aandeel vastgelegde behandelingen", "Formulierstatistieken", "Hiaten zien"],
      },
      {
        icon: "sparkles",
        title: "Nieuwsbrief en AI-assistenten",
        text: "Meer cijfers waar je ze nodig hebt.",
        points: ["Nieuwsbrief: boekingen en omzet", "Vragen stellen aan ChatGPT of Claude"],
      },
    ],
  },
  faq: {
    title: "Veelgestelde vragen over statistieken",
    items: [
      {
        question: "In welk pakket zitten de statistieken?",
        answer:
          "De statistieken zitten in Basic en Booking, zonder meerprijs.",
      },
      {
        question: "Hoe berekent Treatflow de omzet?",
        answer:
          "Uit uitgevoerde afspraken en productverkopen. Geannuleerde afspraken en no-shows tellen niet mee.",
      },
      {
        question: "Kan ik periodes vergelijken?",
        answer:
          "Ja. Elk kerncijfer toont automatisch het verschil met de even lange periode ervoor.",
      },
      {
        question: "Zie ik de omzet per medewerker?",
        answer:
          "Ja. Het overzicht toont de omzet per medewerker in de gekozen periode.",
      },
      {
        question: "Kan ik de cijfers met AI analyseren?",
        answer:
          "Ja. Via de koppeling voor AI-assistenten beantwoorden ChatGPT of Claude vragen over omzet, bezetting en boekingen. De toegang is alleen-lezen en medische gegevens blijven in Treatflow.",
      },
    ],
  },
  related: {
    items: [
      { href: { page: "appointment-calendar" }, title: "Afsprakenkalender", description: "Bezetting van dag tot dag sturen" },
      { href: { page: "client-records" }, title: "Klantenbeheer", description: "Historie en omzet per klant" },
      { href: { page: "newsletter" }, title: "Nieuwsbrief", description: "Boekingen en omzet per nieuwsbrief" },
    ],
  },
  cta: {
    title: "Klaar voor heldere cijfers?",
    description: "14 dagen gratis proberen – statistieken zitten er vanaf dag één bij.",
    secondary: { label: "Bekijk prijzen", href: { page: "pricing" } },
  },
};
