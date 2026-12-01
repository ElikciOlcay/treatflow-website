import type { ClientRecordsContent } from "./types";

export const clientRecordsNl: ClientRecordsContent = {
  meta: {
    title: "Digitale klantenkaart voor schoonheidssalons: dossier & historie",
    description:
      "Digitale klantenkaart en klantdossier voor je schoonheidssalon: behandelhistorie, notities en foto's op één plek. AVG-proof en gehost in de EU.",
    keywords: [
      "klantdossier software schoonheidssalon",
      "klantenbeheer salon",
      "digitale klantenkaart",
      "CRM schoonheidssalon",
      "software behandelhistorie",
      "AVG klantgegevens salon",
    ],
  },
  dates: { modified: "2026-12-01", published: "2024-06-01" },
  schema: {
    id: "kundenverwaltung",
    webPage: {
      name: "Digitale klantenkaart voor schoonheidssalons: dossier & historie",
      description:
        "Digitale klantenkaart en klantdossier voor je schoonheidssalon: behandelhistorie, notities en foto's op één plek. AVG-proof.",
    },
    software: {
      name: "Treatflow-klantdossiers",
      description: "Digitale klantdossiers voor schoonheidssalons met behandelhistorie, notities en foto's.",
      price: "39",
      currency: "EUR",
    },
  },
  breadcrumb: "Klantdossiers",
  hero: {
    eyebrow: "Digitale klantdossiers",
    eyebrowIcon: "users",
    title: { before: "Alle klantgegevens op één ", highlight: "plek" },
    description: "Onbeperkt klantdossiers met historie, import en zoekfunctie. AVG-proof, op servers in de EU.",
    chips: ["AVG-proof", "Gegevens importeren", "Onbeperkt aantal klanten"],
    secondaryCta: { label: "Digitale formulieren", href: { page: "forms" } },
    capsules: [
      {
        question: "Welke app is geschikt voor klantenbeheer in een schoonheidssalon?",
        answer:
          "Treatflow heeft klantenbeheer dat speciaal voor schoonheidssalons is gemaakt: digitale klantdossiers, behandelhistorie, foto's en AVG-proof hosting in de EU. Je hebt alle klantgegevens bij de hand op computer, tablet en smartphone. Probeer het 14 dagen gratis.",
      },
    ],
    image: {
      src: "/images/mockups/nl/kundenverwaltung-overview.png",
      alt: "Klantdossiers in Treatflow – overzicht met zoekfunctie en klantdetails",
    },
  },
  understand: {
    title: "Alle klantgegevens op één plek",
    description:
      "Een dossier per klant met contactgegevens, behandelhistorie en foto's – altijd en op elk apparaat bij de hand.",
    items: [
      {
        icon: "shield",
        title: "Veilig en AVG-proof",
        text: "Je klantgegevens worden versleuteld opgeslagen op EU-servers. Verzoeken om inzage of verwijdering handel je op elk moment af.",
      },
      {
        icon: "upload",
        title: "Neem je bestaande gegevens mee",
        text: "Heb je al een klantenbestand? Importeer het gewoon als CSV-bestand, bijvoorbeeld geëxporteerd uit Excel.",
      },
      {
        icon: "database",
        title: "Onbeperkt aantal klanten",
        text: "Of je nu 50 of 5.000 klanten hebt – geen limiet en geen meerprijs per contact.",
      },
    ],
  },
  howItWorks: {
    description: "In drie stappen naar digitale klantdossiers.",
    steps: [
      { title: "Klanten toevoegen of importeren", text: "Maak nieuwe klanten handmatig aan of importeer je bestaande bestand als CSV-bestand. Dubbele klanten worden automatisch herkend." },
      { title: "Het dossier aanvullen", text: "Leg contactgegevens, allergieën, notities en foto's vast in het dossier. Ingevulde formulieren komen er automatisch bij." },
      { title: "Alles klaar bij het volgende bezoek", text: "Open het klantdossier vóór de behandeling – je ziet meteen wat er de vorige keer is gedaan en waar je op moet letten." },
    ],
  },
  cards: {
    title: "Wat je krijgt",
    description: "Digitale klantdossiers zonder limieten – inclusief import, zoekfunctie en AVG-proof opslag.",
    items: [
      { icon: "database", title: "Onbeperkt aantal klanten", text: "Zoveel klantdossiers als je salon nodig heeft – zonder toeslag per contact.", points: ["Geen klantlimiet", "Blijft snel", "Automatische back-ups"] },
      { icon: "upload", title: "Gegevens importeren", text: "Zet bestaande klantenbestanden over als CSV-bestand – ook geëxporteerd uit Excel.", points: ["CSV-import", "Velden koppelen", "Dubbele klanten herkennen"] },
      { icon: "shield", title: "AVG-proof", text: "Opslag in de EU, versleuteld, inzage en verwijdering op verzoek.", points: ["EU-servers", "Versleuteld", "Recht op verwijdering"] },
      { icon: "search", title: "Snel zoeken", text: "Vind klanten op naam, telefoonnummer, e-mail of behandeling – in een paar seconden.", points: ["Zoeken in alle tekst", "Filters", "Sorteren"] },
      { icon: "camera", title: "Foto's & historie", text: "Voor- en nafoto's en behandelingen direct in het dossier, niet in losse mappen.", points: ["Foto's in het dossier", "Behandelhistorie", "Notities"] },
      { icon: "users", title: "Altijd bij de hand", text: "Werkt in de browser op smartphone, tablet en computer – geen extra app nodig.", points: ["Smartphone", "Tablet naast de behandelstoel", "Computer"] },
      { icon: "mail", title: "E-mails naar klanten", text: "Schrijf direct vanuit het klantprofiel – zonder omweg via je mailprogramma. Inbegrepen in het Booking-pakket.", points: ["Afgeleverd, geopend, geklikt", "Antwoorden in het profiel", "Eigen afzenderadres"] },
      { icon: "clock", title: "Tijdlijn in het profiel", text: "Alles wat er tot nu toe is gebeurd – van het aanmaken van het profiel tot de laatste verkoop.", points: ["Van aanmaken tot laatste verkoop", "E-mails en antwoorden", "In één oogopslag"] },
      { icon: "calendar", title: "Snelle weergave in de agenda", text: "Bij het aanmaken van een afspraak staat het belangrijkste over de klant er direct naast.", points: ["Telefoon en e-mail om aan te tikken", "Notities en laatste afspraken", "Laatste behandelingen met waarden"] },
    ],
  },
  faq: {
    title: "Veelgestelde vragen over klantdossiers",
    items: [
      {
        question: "Welke app is geschikt voor klantenbeheer in een schoonheidssalon?",
        answer:
          "Treatflow is software voor klantenbeheer die speciaal voor schoonheidssalons is gemaakt, met digitale klantdossiers, behandelhistorie, foto's, notities en AVG-proof opslag in de EU. Probeer het 14 dagen gratis.",
      },
      {
        question: "Wat is een digitale klantenkaart of klantdossier?",
        answer:
          "In een digitaal klantdossier bewaar je alle klantgegevens, de behandelhistorie, voor- en nafoto's en notities op één plek. Anders dan papieren klantenkaarten is het AVG-proof, doorzoekbaar en op elk apparaat beschikbaar.",
      },
      {
        question: "Zijn digitale klantdossiers AVG-proof?",
        answer:
          "Ja. Treatflow slaat alle klantgegevens versleuteld op EU-servers op en voldoet aan de eisen van de AVG. Klanten kunnen hun gegevens altijd inzien en laten verwijderen.",
      },
      {
        question: "Welke informatie hoort in het klantdossier van een salon?",
        answer:
          "Een professioneel klantdossier bevat contactgegevens, behandelhistorie, allergieën en overgevoeligheden, voor- en nafoto's, ingevulde formulieren (intake, toestemming), notities en de afsprakenhistorie.",
      },
      {
        question: "Kan ik mijn bestaande klantgegevens importeren?",
        answer:
          "Ja. Je importeert klantgegevens uit CSV-bestanden – lijsten uit Excel of je oude systeem exporteer je gewoon als CSV. Bij het importeren koppel je de velden en dubbele klanten worden herkend.",
      },
      {
        question: "Kan Treatflow automatisch berichten naar mijn klanten sturen?",
        answer:
          "Ja. Treatflow verstuurt berichten automatisch. Je stelt afspraakherinneringen, verjaardagswensen en opvolgberichten na behandelingen in en bouwt zo aan klantbinding – zonder extra werk.",
      },
      {
        question: "Kan ik klanten direct vanuit Treatflow mailen?",
        answer:
          "Ja. In het klantprofiel staat het tabblad ‘E-mails’. Je ziet of een mail is afgeleverd, geopend of aangeklikt. Antwoorden verschijnen in het profiel en worden ook doorgestuurd naar je contactadres. Als afzender gebruik je een Treatflow-adres of je eigen domein. De functie zit in het Booking-pakket.",
      },
    ],
  },
  related: {
    items: [
      { href: { page: "appointment-calendar" }, title: "Online agenda", description: "Klantdossier direct vanuit de afspraak" },
      { href: { page: "forms" }, title: "Formulieren", description: "Intakeformulieren komen in het klantdossier" },
      { href: { page: "treatment-documentation" }, title: "Behandelverslagen", description: "Historie in het klantdossier" },
    ],
  },
  cta: {
    title: "Klaar voor overzichtelijke klantdossiers?",
    description: "Probeer het 14 dagen gratis – geen creditcard nodig. Import, historie en AVG-proof opslag in één app.",
    secondary: { label: "Digitale formulieren", href: { page: "forms" } },
  },
};
