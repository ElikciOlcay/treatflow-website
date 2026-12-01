import type { NewsletterContent } from "./types";

export const newsletterFr: NewsletterContent = {
  meta: {
    title: "Newsletter pour Instituts de Beauté et Cliniques",
    description:
      "Envoyez vos newsletters directement depuis Treatflow : plus de 30 modèles à votre logo et à vos couleurs, groupes de destinataires, envoi immédiat, programmé ou automatique, avec ouvertures, clics, réservations et chiffre d’affaires par newsletter.",
    keywords: [
      "newsletter institut de beauté",
      "emailing institut de beauté",
      "logiciel newsletter esthétique",
      "modèles newsletter beauté",
      "relance clients email",
      "email anniversaire institut",
      "Treatflow newsletter",
    ],
  },
  dates: { modified: "2026-12-01", published: "2026-12-01" },
  schema: {
    id: "newsletter",
    webPage: {
      name: "Newsletter pour Instituts de Beauté et Cliniques",
      description:
        "Créez des newsletters à partir de modèles, envoyez-les à des groupes de clients et suivez ouvertures, clics, réservations et chiffre d’affaires.",
    },
  },
  breadcrumb: "Newsletter",
  hero: {
    eyebrow: "Newsletter",
    eyebrowIcon: "mail",
    title: { before: "Des newsletters qui ", highlight: "remplissent l’agenda" },
    description:
      "Choisissez un modèle, définissez les destinataires, envoyez. Vous voyez ensuite combien de réservations et quel chiffre d’affaires en découlent.",
    chips: ["Plus de 30 modèles", "Programmée et automatique", "Suivi jusqu’à la réservation"],
    secondaryCta: { label: "Voir les tarifs", href: { page: "pricing" } },
    capsules: [
      {
        question: "Comment envoyer une newsletter à mes clients ?",
        answer:
          "Dans Treatflow, vous choisissez l’un des plus de 30 modèles, vous modifiez textes et images dans l’éditeur par blocs et vous décidez qui reçoit l’e-mail : tous ceux qui ont donné leur consentement ou un groupe, comme les nouveaux clients. L’envoi peut être immédiat, programmé ou automatique, par exemple pour un anniversaire.",
      },
      {
        question: "Combien coûte la newsletter ?",
        answer:
          "La newsletter est une application à ajouter à n’importe quelle formule : 9 € par mois pour 1 000 e-mails, 19 € pour 5 000 ou 39 € pour 15 000. Vous l’essayez gratuitement pendant 14 jours avec 250 e-mails.",
      },
    ],
  },
  understand: {
    title: "Du brouillon à la réservation, au même endroit",
    description: "Vos clients, vos prestations et vos créneaux libres sont déjà là : la newsletter s’en sert directement.",
    items: [
      {
        icon: "palette",
        title: "Prête en quelques minutes",
        text: "Des modèles pour les saisons, les fêtes, les offres, les bons cadeaux et les actualités. Votre logo et vos couleurs sont déjà en place.",
      },
      {
        icon: "users",
        title: "Aux bons clients",
        text: "Tous ceux qui ont donné leur consentement, ou un groupe : nouveaux clients, anniversaires, absents depuis longtemps ou une prestation précise.",
      },
      {
        icon: "trending-up",
        title: "Voyez ce qu’elle a rapporté",
        text: "Ouvertures, clics, réservations et chiffre d’affaires par newsletter, et l’ensemble dans vos statistiques.",
      },
    ],
  },
  howItWorks: {
    description: "Trois étapes pour votre première newsletter.",
    steps: [
      { title: "Choisir un modèle", text: "Sélectionnez un modèle et adaptez les blocs : texte, image, prestation ou code de réduction." },
      { title: "Définir les destinataires", text: "Choisissez tous ceux qui ont donné leur consentement ou un groupe. Les désabonnés sont toujours exclus." },
      { title: "Envoyer et mesurer", text: "Envoyez tout de suite, programmez ou automatisez, puis consultez ouvertures, clics et réservations." },
    ],
  },
  cards: {
    title: "Ce que vous obtenez",
    description: "Créer, envoyer et mesurer, sans second outil.",
    items: [
      {
        icon: "layout",
        title: "Modèles et éditeur par blocs",
        text: "Plus de 30 modèles à combiner librement avec des blocs.",
        points: ["En-tête, texte, images, vidéo", "Bouton, lien, formulaire", "Prestation, créneaux libres, code de réduction"],
      },
      {
        icon: "users",
        title: "Groupes de destinataires",
        text: "Chaque newsletter ne part qu’aux personnes concernées.",
        points: ["Tous avec consentement", "Nouveaux clients, anniversaires, absents depuis longtemps", "Par prestation réservée"],
      },
      {
        icon: "send",
        title: "Immédiat, programmé ou automatique",
        text: "Vous réglez une fois, l’envoi se fait tout seul.",
        points: ["Date et heure d’envoi au choix", "Anniversaire, bienvenue, « Vous nous manquez »", "Test d’objet avec deux versions"],
      },
      {
        icon: "bar-chart",
        title: "Résultats",
        text: "Chaque newsletter montre ce qu’elle a rapporté.",
        points: ["Ouvertures et clics", "Réservations et chiffre d’affaires", "L’ensemble dans vos statistiques"],
      },
      {
        icon: "sparkles",
        title: "Des idées proposées par l’IA",
        text: "Trois propositions adaptées à vos réservations, à la saison et aux occasions à venir.",
        points: ["Sujet et texte en brouillon", "Groupe de destinataires adapté", "Aussi utilisable depuis ChatGPT ou Claude"],
      },
      {
        icon: "shield-check",
        title: "Consentement et désabonnement",
        text: "L’envoi respecte le consentement de vos clients.",
        points: ["Lien de désabonnement dans chaque e-mail", "Désabonnés toujours exclus", "Mention légale pour les clients sans consentement"],
      },
    ],
  },
  faq: {
    title: "Questions fréquentes sur la newsletter",
    items: [
      {
        question: "Combien coûte la newsletter dans Treatflow ?",
        answer:
          "Il existe trois tailles : S avec 1 000 e-mails pour 9 € par mois, M avec 5 000 e-mails pour 19 € et L avec 15 000 e-mails pour 39 €. En paiement annuel : 97 €, 205 € ou 421 €. Si le quota ne suffit pas un mois donné, vous ajoutez 1 000 e-mails pour 5 €. Tous les prix s’entendent hors TVA.",
      },
      {
        question: "Puis-je essayer la newsletter gratuitement ?",
        answer:
          "Oui. L’application est gratuite pendant 14 jours ; vous pouvez envoyer jusqu’à 250 e-mails sur cette période.",
      },
      {
        question: "Dans quelle formule la newsletter est-elle disponible ?",
        answer:
          "Vous pouvez ajouter l’application à Basic comme à Booking. Dans la formule Basic, il n’y a pas de blocs de réservation : les boutons mènent à un appel ou à un lien de votre choix. L’adresse d’expéditeur personnalisée est disponible dans la formule Booking.",
      },
      {
        question: "Qui reçoit ma newsletter ?",
        answer:
          "Par défaut, tous les clients qui ont accepté de la recevoir, ou un groupe parmi eux : par exemple les nouveaux clients, ceux dont c’est l’anniversaire, ceux qui ne sont pas venus depuis longtemps ou les clients d’une prestation précise. Vous pouvez, si vous le souhaitez, inclure des clients existants sans consentement ; Treatflow affiche alors une mention légale. Une personne désabonnée ne reçoit plus jamais de newsletter.",
      },
      {
        question: "Puis-je envoyer des newsletters automatiquement ?",
        answer:
          "Oui. En plus de l’envoi immédiat et programmé, il existe des newsletters automatiques pour les anniversaires, pour souhaiter la bienvenue aux nouveaux clients et pour ceux qui ne sont pas venus depuis longtemps.",
      },
      {
        question: "Comment savoir si une newsletter a généré des réservations ?",
        answer:
          "Pour chaque newsletter, vous voyez les ouvertures, les clics, les réservations et le chiffre d’affaires associé. Vos statistiques regroupent les chiffres de toutes les newsletters.",
      },
      {
        question: "Que fait l’IA pour la newsletter ?",
        answer:
          "Elle propose trois idées de newsletter adaptées à vos réservations, à la saison et aux occasions. Grâce à l’accès pour assistants IA, vous pouvez aussi faire créer des brouillons directement depuis ChatGPT ou Claude.",
      },
    ],
  },
  related: {
    items: [
      { href: { page: "messaging" }, title: "Rappels", description: "E-mails avant le rendez-vous" },
      { href: { page: "customer-workflows" }, title: "Parcours clients", description: "Suivi et relance" },
      { href: { page: "client-records" }, title: "Fiches clients", description: "Groupes et consentements" },
    ],
  },
  cta: {
    title: "Prêt pour votre première newsletter ?",
    description: "Essayez gratuitement pendant 14 jours, avec 250 e-mails et tous les modèles.",
    secondary: { label: "Voir les tarifs", href: { page: "pricing" } },
  },
};
