import type { StatisticsContent } from "./types";

export const statisticsFr: StatisticsContent = {
  meta: {
    title: "Statistiques pour Instituts de Beauté et Cliniques",
    description:
      "Analysez chiffre d’affaires, rendez-vous, clients et prestations : indicateurs comparés à la période précédente, jours et heures les plus demandés, absences et annulations, inclus dans chaque formule Treatflow.",
    keywords: [
      "statistiques institut de beauté",
      "rapports logiciel institut",
      "chiffre d’affaires institut de beauté",
      "taux de remplissage institut",
      "taux d’absence rendez-vous",
      "indicateurs salon esthétique",
      "Treatflow statistiques",
    ],
  },
  dates: { modified: "2026-12-01", published: "2026-12-01" },
  schema: {
    id: "statistiken",
    webPage: {
      name: "Statistiques pour Instituts de Beauté et Cliniques",
      description:
        "Analysez chiffre d’affaires, rendez-vous, clients et prestations sur n’importe quelle période, par rapport à la précédente.",
    },
  },
  breadcrumb: "Statistiques",
  hero: {
    eyebrow: "Statistiques",
    eyebrowIcon: "bar-chart",
    title: { before: "Des chiffres qui ", highlight: "facilitent les décisions" },
    description:
      "Chiffre d’affaires, remplissage, clients et prestations en un coup d’œil, sur n’importe quelle période et par rapport à la précédente.",
    chips: ["Période au choix", "Comparaison avec la période précédente", "Incluses dans chaque formule"],
    secondaryCta: { label: "Voir les tarifs", href: { page: "pricing" } },
    capsules: [
      {
        question: "Quels rapports propose Treatflow ?",
        answer:
          "Treatflow affiche le chiffre d’affaires, les rendez-vous honorés, les nouveaux clients et les clients fidèles, le chiffre d’affaires moyen, les taux d’absence et d’annulation ainsi que la part de soins documentés. S’y ajoutent des répartitions par collaborateur, jour de la semaine, heure, prestation et catégorie. Les chiffres proviennent de vos rendez-vous et de vos ventes, sans saisie supplémentaire.",
      },
    ],
  },
  understand: {
    title: "Savoir où vous en êtes",
    description: "Les rapports se construisent à partir de ce qui se passe déjà dans Treatflow.",
    items: [
      {
        icon: "trending-up",
        title: "Le chiffre d’affaires sous les yeux",
        text: "Chiffre d’affaires par jour ou par semaine, par collaborateur et par rapport à la période précédente.",
      },
      {
        icon: "clock",
        title: "Repérez vos heures de pointe",
        text: "Quels jours et quelles heures sont demandés, et où il reste de la place.",
      },
      {
        icon: "users",
        title: "Comprenez vos clients",
        text: "Nouveaux clients et clients fidèles, ainsi que ceux qui génèrent le plus de chiffre d’affaires.",
      },
    ],
  },
  howItWorks: {
    description: "Trois étapes pour votre rapport.",
    steps: [
      { title: "Choisir la période", text: "Aujourd’hui, les 7 ou 30 derniers jours ou une période personnalisée." },
      { title: "Lire les indicateurs", text: "Chaque indicateur montre l’évolution par rapport à la période précédente." },
      { title: "Entrer dans le détail", text: "Ouvrez les onglets rendez-vous, clients, prestations et formulaires." },
    ],
  },
  cards: {
    title: "Ce que vous obtenez",
    description: "Tous les rapports au même endroit, sans tableur à tenir.",
    items: [
      {
        icon: "bar-chart",
        title: "Indicateurs",
        text: "Les valeurs essentielles sont tout en haut.",
        points: ["Chiffre d’affaires et panier moyen", "Rendez-vous honorés", "Nouveaux clients et clients fidèles"],
      },
      {
        icon: "calendar",
        title: "Rendez-vous",
        text: "Quand l’activité est la plus forte et comment se terminent les rendez-vous.",
        points: ["Par jour et par heure", "Absences et annulations", "Statut de tous les rendez-vous"],
      },
      {
        icon: "users",
        title: "Clients",
        text: "Qui est nouveau, qui revient et qui réserve le plus.",
        points: ["Nouveaux et fidèles", "Clients au plus fort chiffre d’affaires", "Chiffre d’affaires par collaborateur"],
      },
      {
        icon: "layers",
        title: "Prestations",
        text: "Quelles prestations portent votre chiffre d’affaires.",
        points: ["Chiffre d’affaires par prestation", "Part de chaque catégorie", "Nombre de rendez-vous"],
      },
      {
        icon: "clipboard-check",
        title: "Documentation et formulaires",
        text: "Les soins sont-ils documentés, les formulaires remplis ?",
        points: ["Part de soins documentés", "Statistiques des formulaires", "Repérer les manques"],
      },
      {
        icon: "sparkles",
        title: "Newsletter et assistants IA",
        text: "D’autres chiffres là où vous en avez besoin.",
        points: ["Newsletter : réservations et chiffre d’affaires", "Posez vos questions à ChatGPT ou Claude"],
      },
    ],
  },
  faq: {
    title: "Questions fréquentes sur les statistiques",
    items: [
      {
        question: "Dans quelle formule les statistiques sont-elles incluses ?",
        answer:
          "Les statistiques sont incluses dans Basic et Booking, sans supplément.",
      },
      {
        question: "Comment Treatflow calcule-t-il le chiffre d’affaires ?",
        answer:
          "À partir des rendez-vous honorés et des ventes de produits. Les rendez-vous annulés et les absences ne sont pas comptés.",
      },
      {
        question: "Puis-je comparer des périodes ?",
        answer:
          "Oui. Chaque indicateur affiche automatiquement l’évolution par rapport à la période précédente de même durée.",
      },
      {
        question: "Puis-je voir le chiffre d’affaires par collaborateur ?",
        answer:
          "Oui. La vue d’ensemble affiche le chiffre d’affaires par collaborateur sur la période choisie.",
      },
      {
        question: "Puis-je analyser les chiffres avec l’IA ?",
        answer:
          "Oui. Grâce à l’accès pour assistants IA, ChatGPT ou Claude répondent aux questions sur le chiffre d’affaires, le remplissage et les réservations. L’accès est en lecture seule et les données médicales restent dans Treatflow.",
      },
    ],
  },
  related: {
    items: [
      { href: { page: "appointment-calendar" }, title: "Calendrier de rendez-vous", description: "Piloter le remplissage au quotidien" },
      { href: { page: "client-records" }, title: "Fiches clients", description: "Historique et chiffre d’affaires par client" },
      { href: { page: "newsletter" }, title: "Newsletter", description: "Réservations et chiffre d’affaires par newsletter" },
    ],
  },
  cta: {
    title: "Prêt pour des chiffres clairs ?",
    description: "Essayez gratuitement pendant 14 jours : les statistiques sont incluses dès le premier jour.",
    secondary: { label: "Voir les tarifs", href: { page: "pricing" } },
  },
};
