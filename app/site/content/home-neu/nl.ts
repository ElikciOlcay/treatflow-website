import type { HomeNeuContent } from "./types";

/** Nieuwe homepage, Nederlands (NL + BE). Zonder DACH-only functies. */
export const homeNeuNl: HomeNeuContent = {
  hero: {
    rating: "op Google",
    trust: "500+ salons vertrouwen op Treatflow",
    titleBefore: "De software voor jouw",
    titleHighlight: "schoonheidssalon",
    subtitle:
      "Afspraken, online boeken, klantenkaart, formulieren en behandelverslagen. Alles in één app, zonder commissie per boeking.",
    primaryCta: "Probeer 14 dagen gratis",
    demoCta: "Demo aanvragen",
    checks: "Geen creditcard nodig · In 2 minuten aan de slag · Altijd opzegbaar · Persoonlijke inrichting & training",
    toasts: [
      { title: "Nieuwe online boeking", text: "Hydrafacial Signature · do 10:45" },
      { title: "Herinnering verstuurd", text: "per e-mail · Afspraak bevestigd" },
      { title: "Aanbetaling ontvangen", text: "€ 40,00 · met kaart betaald" },
    ],
    alts: {
      calendar: "Treatflow agenda met medewerkerskolommen in Studio Aurora",
      phone: "Treatflow op de telefoon: dagoverzicht met de afspraken van vandaag",
    },
  },

  stats: [
    { value: 500, suffix: "+", label: "salons vertrouwen op Treatflow" },
    { value: 4.6, decimals: 1, label: "sterren op Google" },
    { value: 0, suffix: " %", label: "commissie per boeking" },
    { value: 14, label: "dagen gratis proberen" },
  ],

  industries: {
    title: "Gemaakt voor salons met behandelingen",
    subtitle: "Gezichtsbehandeling, laser of wimpers: Treatflow past zich aan je behandelingen, ruimtes en apparaten aan.",
    altPrefix: "Treatflow voor",
    items: {
      beauty: "Schoonheidssalon",
      aesthetic: "Esthetiek & medisch",
      laser: "Laserontharing",
      nails: "Nagelstudio",
      lashes: "Wimpers & wenkbrauwen",
      pmu: "Permanente make-up",
      spa: "Spa & wellness",
      massage: "Massage",
      tattoo: "Tattoo",
    },
  },

  trust: [
    { icon: "shield", label: "AVG-conform" },
    { icon: "map", label: "Servers in de EU" },
    { icon: "sparkles", label: "Made in Austria" },
  ],

  pillars: {
    title: "Alles wat je salon dagelijks nodig heeft",
    subtitle: "Eén app in plaats van vijf. Niets wordt dubbel ingevoerd.",
    items: [
      {
        title: "Organiseren",
        text: "Agenda met medewerkers- en ruimtekolommen, roosterplanner, wachtlijst en een klantenkaart waar alles samenkomt.",
      },
      {
        title: "Groeien",
        text: "Online boeken zonder commissie, automatische herinneringen, nieuwsbrieven en workflows die klanten terugbrengen.",
      },
      {
        title: "Betaald krijgen",
        text: "Online betalen en aanbetalingen bij het boeken met Treatflow Pay, plus statistieken die laten zien hoe je salon draait.",
      },
    ],
  },

  features: [
    {
      visual: "booking",
      titleBefore: "Klanten boeken",
      titleHighlight: "zelf",
      titleAfter: ". Dag en nacht.",
      subtitle: "Je eigen boekingspagina, zonder marktplaats en zonder commissie per afspraak.",
      bullets: [
        "Boekingslink voor Instagram, Google en je website",
        "Automatische herinneringen per e-mail tegen no-shows",
        "Aanbetaling of online betaling bij het boeken, als je dat wilt",
      ],
      more: "Meer over online boeken",
      href: { page: "online-booking" },
      alts: ["Boekingspagina van Studio Aurora met keuze van behandelingen", "Online boeken op de telefoon: Hydrafacial Signature gekozen"],
    },
    {
      visual: "records",
      titleBefore: "Alle klanten, elke behandeling.",
      titleHighlight: "In één oogopslag.",
      subtitle: "De digitale klantenkaart vervangt kaartenbakken, mappen en foto's op je privételefoon.",
      bullets: [
        "Behandelingen vastleggen met parameters, producten en voor- en nafoto's",
        "Notities en foto's altijd in het juiste klantdossier",
        "Vind elke klant in seconden, met de volledige geschiedenis",
      ],
      more: "Meer over de klantenkaart",
      href: { page: "client-records" },
      alts: ["Klantenlijst in Treatflow met zoekfunctie en laatste bezoek", "Behandelsjablonen voor hydrafacial, laser en PMU"],
    },
    {
      visual: "forms",
      titleBefore: "Intakeformulieren,",
      titleHighlight: "digitaal ondertekend",
      subtitle: "Klanten vullen intake- en toestemmingsformulieren vooraf in. Geen klembord, geen papier.",
      bullets: [
        "Formulieren vooraf per link versturen",
        "Ondertekenen met vinger of stylus op elk apparaat",
        "Alles komt direct in de klantenkaart terecht",
      ],
      more: "Meer over formulieren",
      href: { page: "forms" },
      alts: ["Digitaal intakeformulier met handtekeningveld"],
    },
  ],

  reviews: {
    title: "Salons die Treatflow geweldig vinden",
    subtitle: "Echte Google-beoordelingen, vertaald uit het Duits.",
    starsLabel: "5 van de 5 sterren",
    items: [
      {
        title: "Onverslaanbare prijs",
        text: "Treatflow is de ultieme oplossing voor mijn praktijk. Makkelijk te gebruiken, en mijn wens voor een boekhoudkoppeling was binnen een dag gerealiseerd.",
        name: "Stefanie Ruschmann",
        studio: "Google-beoordeling",
      },
      {
        title: "Support die echt helpt",
        text: "We zijn meer dan tevreden. De support is uitstekend, altijd vriendelijk en oplossingsgericht. Een duidelijke aanrader.",
        name: "Velura Saarburg",
        studio: "Google-beoordeling",
      },
      {
        title: "Overgestapt van Phorest",
        text: "Bij Phorest zat ik op ongeveer 300 euro per maand, bij Treatflow onder de 100 euro. Dat kan ik met een gerust hart aanbevelen.",
        name: "Sharon Ulbrich-Decker",
        studio: "Google-beoordeling",
      },
      {
        title: "Maakt het werk veel makkelijker",
        text: "Ik gebruik Treatflow nog maar kort en ben nu al enthousiast. Het maakt het werk enorm veel makkelijker.",
        name: "Nadja Neumann",
        studio: "Google-beoordeling",
      },
      {
        title: "Wens speciaal gerealiseerd",
        text: "Er wordt echt ingegaan op individuele behoeften. Een functie waar ik om had gevraagd is speciaal voor mij gebouwd.",
        name: "Selina Klingshirn",
        studio: "Google-beoordeling",
      },
      {
        title: "Doordacht concept",
        text: "Gebruiksvriendelijke interface en een doordacht concept. Ik gebruik het dagelijks en ben erg enthousiast.",
        name: "Pia Patricia",
        studio: "Google-beoordeling",
      },
    ],
    film: {
      caption: "Treatflow in één minuut",
      sub: "Zo ziet je dag eruit met Treatflow",
      label: "Productfilm afspelen",
    },
  },

  support: {
    title: "We richten alles in en geven je persoonlijk training",
    subtitle: "Je hoeft het niet alleen uit te zoeken. We begeleiden je tot alles loopt.",
    items: [
      { icon: "user", title: "Persoonlijke inrichting", text: "We richten Treatflow samen met je in: behandelingen, team, openingstijden." },
      { icon: "presentation", title: "Persoonlijke training", text: "In 45 tot 60 minuten laten we jou en je team online alles zien wat jullie nodig hebben om te starten." },
      { icon: "truck", title: "Klantgegevens eenvoudig importeren", text: "Neem je klanten mee uit je oude systeem of uit Excel." },
      { icon: "headphones", title: "Support via chat en e-mail", text: "Van mensen die Treatflow zelf bouwen." },
      { icon: "graduation", title: "Help & Academy", text: "Korte handleidingen en video's direct in de app, voor jou en je team." },
      { icon: "lightbulb", title: "Jouw wensen tellen", text: "Veel functies bestaan omdat salons erom vroegen." },
      { icon: "shield", title: "Veilig & AVG-conform", text: "Versleutelde gegevens op EU-servers, met rollen en rechten voor je team." },
    ],
    note: "Inrichting en training zijn onderdeel van onze setup-service (eenmalig € 299 excl. btw).",
    demo: { title: "Persoonlijke demo", text: "We lopen Treatflow samen door, afgestemd op jouw werkwijze.", cta: "Tijdstip kiezen" },
    contact: { title: "Contact", text: "Stuur ons je vraag, we reageren persoonlijk.", cta: "Naar contact" },
  },

  pricing: {
    eyebrow: "Prijzen",
    title: "Eerlijke vaste prijzen die met je salon meegroeien",
    subtitle: "Geen commissie per boeking. 14 dagen gratis proberen.",
    monthly: "Maandelijks",
    yearly: "Jaarlijks · −10 %",
    includesLabel: "Inbegrepen",
    basicTag: "Zonder afspraken",
    popular: "Populair",
    basicIncludes: ["Klantenkaart en formulieren", "Behandelverslagen incl. spraaknotitie", "Voor- en nafoto's", "E-mailsupport"],
    bookingIncludes: [
      "Alles uit Basic",
      "Agenda met medewerkers- en ruimtekolommen",
      "Online boeken zonder commissie",
      "Herinneringen per e-mail",
      "Priority-support via chat",
    ],
    showList: "Volledige prijslijst tonen",
    hideList: "Prijslijst verbergen",
    compareTitle: "Pakketten vergelijken",
    groupBoth: "In beide pakketten",
    groupBookingOnly: "Extra in Booking",
    included: "Inbegrepen",
    notIncluded: "Niet inbegrepen",
    vatAll: "Alle prijzen excl. btw",
  },

  cta: {
    title: "Klaar voor minder chaos in je salon?",
    subtitle: "Probeer Treatflow 14 dagen gratis. Geen creditcard nodig, altijd opzegbaar.",
    primary: "Nu gratis proberen",
    demo: "Demo aanvragen",
  },
};
