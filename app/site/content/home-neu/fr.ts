import type { HomeNeuContent } from "./types";

/** Nouvelle page d'accueil, français. Sans fonctionnalités réservées à la région DACH. */
export const homeNeuFr: HomeNeuContent = {
  hero: {
    rating: "sur Google",
    trust: "Plus de 500 instituts font confiance à Treatflow",
    titleBefore: "Le logiciel de votre",
    titleHighlight: "institut de beauté",
    subtitle:
      "Rendez-vous, prise de rendez-vous en ligne, fiches clients, formulaires et suivi des soins. Tout dans une seule application, sans commission par réservation.",
    primaryCta: "Essayer 14 jours gratuitement",
    demoCta: "Réserver une démo",
    checks: "Sans carte bancaire · Prêt en 2 minutes · Sans engagement · Mise en place et formation personnalisées",
    toasts: [
      { title: "Nouvelle réservation en ligne", text: "Hydrafacial Signature · jeu 10:45" },
      { title: "Rappel envoyé", text: "par e-mail · Rendez-vous confirmé" },
      { title: "Acompte reçu", text: "40,00 € · payé par carte" },
    ],
    alts: {
      calendar: "Agenda Treatflow avec colonnes par collaborateur dans le Studio Aurora",
      phone: "Treatflow sur smartphone : aperçu de la journée avec les rendez-vous du jour",
    },
  },

  stats: [
    { value: 500, suffix: "+", label: "instituts font confiance à Treatflow" },
    { value: 4.6, decimals: 1, label: "étoiles sur Google" },
    { value: 0, suffix: " %", label: "de commission par réservation" },
    { value: 14, label: "jours d'essai gratuit" },
  ],

  industries: {
    title: "Conçu pour les métiers du soin",
    subtitle: "Soin du visage, laser ou cils : Treatflow s'adapte à vos prestations, vos cabines et vos appareils.",
    altPrefix: "Treatflow pour",
    items: {
      beauty: "Institut de beauté",
      aesthetic: "Esthétique & médical",
      laser: "Épilation laser",
      nails: "Onglerie",
      lashes: "Cils & sourcils",
      pmu: "Maquillage permanent",
      spa: "Spa & bien-être",
      massage: "Massage",
      tattoo: "Tatouage",
    },
  },

  trust: [
    { icon: "shield", label: "Conforme au RGPD" },
    { icon: "map", label: "Serveurs dans l'UE" },
    { icon: "sparkles", label: "Made in Austria" },
  ],

  pillars: {
    title: "Tout ce dont votre institut a besoin au quotidien",
    subtitle: "Une seule application au lieu de cinq. Rien n'est saisi deux fois.",
    items: [
      {
        title: "Organiser",
        text: "Agenda avec colonnes par collaborateur et par cabine, planning des équipes, liste d'attente et une fiche client qui centralise tout.",
      },
      {
        title: "Développer",
        text: "Réservation en ligne sans commission, rappels automatiques, newsletters et parcours qui font revenir vos clients.",
      },
      {
        title: "Encaisser",
        text: "Paiement en ligne et acomptes à la réservation avec Treatflow Pay, et des statistiques pour suivre votre activité.",
      },
    ],
  },

  features: [
    {
      visual: "booking",
      titleBefore: "Vos clients réservent",
      titleHighlight: "eux-mêmes",
      titleAfter: ". 24 h/24.",
      subtitle: "Votre propre page de réservation, sans place de marché et sans commission par rendez-vous.",
      bullets: [
        "Lien de réservation pour Instagram, Google et votre site",
        "Rappels automatiques par e-mail contre les no-shows",
        "Acompte ou paiement en ligne à la réservation, si vous le souhaitez",
      ],
      more: "En savoir plus sur la réservation en ligne",
      href: { page: "online-booking" },
      alts: ["Page de réservation du Studio Aurora avec choix des prestations", "Réservation en ligne sur smartphone : Hydrafacial Signature sélectionné"],
    },
    {
      visual: "records",
      titleBefore: "Tous vos clients, chaque soin.",
      titleHighlight: "D'un coup d'œil.",
      subtitle: "La fiche client numérique remplace les fiches cartonnées, les classeurs et les photos sur votre téléphone personnel.",
      bullets: [
        "Documentez les soins avec paramètres, produits et photos avant/après",
        "Notes et photos toujours dans la bonne fiche client",
        "Retrouvez chaque client en quelques secondes, avec tout son historique",
      ],
      more: "En savoir plus sur les fiches clients",
      href: { page: "client-records" },
      alts: ["Liste de clients dans Treatflow avec recherche et dernière visite", "Modèles de soins pour hydrafacial, laser et maquillage permanent"],
    },
    {
      visual: "forms",
      titleBefore: "Questionnaires de consultation,",
      titleHighlight: "signés en numérique",
      subtitle: "Vos clients remplissent questionnaires et consentements avant leur venue. Plus de planchette, plus de papier.",
      bullets: [
        "Envoyez les formulaires avant le rendez-vous par lien",
        "Signature au doigt ou au stylet, sur tout appareil",
        "Tout arrive directement dans la fiche client",
      ],
      more: "En savoir plus sur les formulaires",
      href: { page: "forms" },
      alts: ["Questionnaire de consultation numérique avec zone de signature"],
    },
  ],

  reviews: {
    title: "Des instituts qui adorent Treatflow",
    subtitle: "De vrais avis Google, traduits de l'allemand.",
    starsLabel: "5 étoiles sur 5",
    items: [
      {
        title: "Prix imbattable",
        text: "Treatflow est la solution idéale pour mon cabinet. Simple à utiliser, et ma demande de connexion avec un logiciel de comptabilité a été réalisée en une journée.",
        name: "Stefanie Ruschmann",
        studio: "Avis Google",
      },
      {
        title: "Un support qui aide vraiment",
        text: "Nous sommes plus que satisfaits. Le support est remarquable, toujours aimable et orienté solutions. Je recommande sans hésiter.",
        name: "Velura Saarburg",
        studio: "Avis Google",
      },
      {
        title: "Passée de Phorest à Treatflow",
        text: "Chez Phorest, j'étais à environ 300 euros par mois, chez Treatflow à moins de 100 euros. Je le recommande en toute confiance.",
        name: "Sharon Ulbrich-Decker",
        studio: "Avis Google",
      },
      {
        title: "Facilite énormément le travail",
        text: "Je n'utilise Treatflow que depuis peu et je suis déjà enthousiaste. Cela facilite énormément le travail.",
        name: "Nadja Neumann",
        studio: "Avis Google",
      },
      {
        title: "Une demande réalisée sur mesure",
        text: "On tient compte des besoins de chacun. Une fonction que je souhaitais a été développée spécialement pour moi.",
        name: "Selina Klingshirn",
        studio: "Avis Google",
      },
      {
        title: "Un concept bien pensé",
        text: "Interface conviviale et concept bien pensé. Je l'utilise tous les jours et j'en suis très satisfaite.",
        name: "Pia Patricia",
        studio: "Avis Google",
      },
    ],
    film: {
      caption: "Treatflow en une minute",
      sub: "Voici à quoi ressemble votre quotidien avec Treatflow",
      label: "Lire le film produit",
    },
  },

  support: {
    title: "Nous configurons tout et vous formons personnellement",
    subtitle: "Vous n'avez pas à tout découvrir par vous-même. Nous vous accompagnons jusqu'à ce que tout fonctionne.",
    items: [
      { icon: "user", title: "Mise en place personnalisée", text: "Nous configurons Treatflow avec vous : prestations, équipe, horaires." },
      { icon: "presentation", title: "Formation personnalisée", text: "En 45 à 60 minutes, nous vous montrons en ligne, à vous et à votre équipe, tout ce qu'il faut pour bien démarrer." },
      { icon: "truck", title: "Import simple de vos données", text: "Reprenez vos clients depuis votre ancien système ou depuis Excel." },
      { icon: "headphones", title: "Support par chat et e-mail", text: "Assuré par des personnes qui développent Treatflow elles-mêmes." },
      { icon: "graduation", title: "Aide & Academy", text: "Guides courts et vidéos directement dans l'app, pour vous et votre équipe." },
      { icon: "lightbulb", title: "Vos souhaits comptent", text: "De nombreuses fonctions existent parce que des instituts les ont demandées." },
      { icon: "shield", title: "Sûr & conforme au RGPD", text: "Données chiffrées sur des serveurs de l'UE, avec rôles et droits pour votre équipe." },
    ],
    note: "La mise en place et la formation font partie de notre service d'installation (299 € HT, paiement unique).",
    demo: { title: "Démo personnelle", text: "Nous parcourons Treatflow ensemble, selon votre façon de travailler.", cta: "Choisir un créneau" },
    contact: { title: "Contact", text: "Posez-nous votre question, nous vous répondons personnellement.", cta: "Nous contacter" },
  },

  pricing: {
    eyebrow: "Tarifs",
    title: "Des prix fixes et justes qui évoluent avec votre institut",
    subtitle: "Aucune commission par réservation. 14 jours d'essai gratuit.",
    monthly: "Mensuel",
    yearly: "Annuel · −10 %",
    includesLabel: "Comprend",
    basicTag: "Sans rendez-vous",
    popular: "Populaire",
    basicIncludes: ["Fiches clients et formulaires", "Suivi des soins avec note vocale", "Photos avant/après", "Support par e-mail"],
    bookingIncludes: [
      "Tout ce qui est dans Basic",
      "Agenda avec colonnes par collaborateur et par cabine",
      "Réservation en ligne sans commission",
      "Rappels par e-mail",
      "Support prioritaire par chat",
    ],
    showList: "Afficher la liste complète des tarifs",
    hideList: "Masquer la liste des tarifs",
    compareTitle: "Comparer les offres",
    groupBoth: "Dans les deux offres",
    groupBookingOnly: "En plus dans Booking",
    included: "Inclus",
    notIncluded: "Non inclus",
    vatAll: "Tous les prix s'entendent HT",
  },

  cta: {
    title: "Prêt pour moins de chaos dans votre institut ?",
    subtitle: "Testez Treatflow 14 jours gratuitement. Sans carte bancaire, sans engagement.",
    primary: "Essayer gratuitement",
    demo: "Réserver une démo",
  },
};
