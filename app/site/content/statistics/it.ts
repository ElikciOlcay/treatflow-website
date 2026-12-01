import type { StatisticsContent } from "./types";

export const statisticsIt: StatisticsContent = {
  meta: {
    title: "Statistiche per Centri Estetici e Cliniche",
    description:
      "Analizza incasso, appuntamenti, clienti e trattamenti: indicatori confrontati con il periodo precedente, giorni e orari più richiesti, mancate presentazioni e cancellazioni – incluse in ogni piano Treatflow.",
    keywords: [
      "statistiche centro estetico",
      "report software centro estetico",
      "incasso centro estetico",
      "occupazione centro estetico",
      "tasso di no-show",
      "indicatori centro estetico",
      "Treatflow statistiche",
    ],
  },
  dates: { modified: "2026-12-01", published: "2026-12-01" },
  schema: {
    id: "statistiken",
    webPage: {
      name: "Statistiche per Centri Estetici e Cliniche",
      description:
        "Analizza incasso, appuntamenti, clienti e trattamenti per qualsiasi periodo, a confronto con quello precedente.",
    },
  },
  breadcrumb: "Statistiche",
  hero: {
    eyebrow: "Statistiche",
    eyebrowIcon: "bar-chart",
    title: { before: "Numeri che ", highlight: "aiutano a decidere" },
    description:
      "Incasso, occupazione, clienti e trattamenti a colpo d’occhio, per qualsiasi periodo e a confronto con quello precedente.",
    chips: ["Periodo a scelta", "Confronto con il periodo precedente", "Incluse in ogni piano"],
    secondaryCta: { label: "Vedi i prezzi", href: { page: "pricing" } },
    capsules: [
      {
        question: "Quali report offre Treatflow?",
        answer:
          "Treatflow mostra incasso, appuntamenti svolti, clienti nuovi e abituali, incasso medio, tasso di mancate presentazioni e di cancellazioni e la quota di trattamenti documentati. A questi si aggiungono i dettagli per collaboratore, giorno della settimana, orario, trattamento e categoria. I dati arrivano da appuntamenti e vendite, senza inserimenti aggiuntivi.",
      },
    ],
  },
  understand: {
    title: "Sapere come va",
    description: "I report nascono da ciò che già avviene in Treatflow.",
    items: [
      {
        icon: "trending-up",
        title: "Incasso sotto controllo",
        text: "Incasso per giorno o settimana, per collaboratore e a confronto con il periodo precedente.",
      },
      {
        icon: "clock",
        title: "Riconosci i momenti di punta",
        text: "Quali giorni e orari sono più richiesti, e dove c’è ancora spazio.",
      },
      {
        icon: "users",
        title: "Conosci i tuoi clienti",
        text: "Clienti nuovi e abituali, più quelli che generano l’incasso maggiore.",
      },
    ],
  },
  howItWorks: {
    description: "Tre passaggi per il tuo report.",
    steps: [
      { title: "Scegli il periodo", text: "Oggi, gli ultimi 7 o 30 giorni oppure un intervallo personalizzato." },
      { title: "Leggi gli indicatori", text: "Ogni indicatore mostra la variazione rispetto al periodo precedente." },
      { title: "Entra nel dettaglio", text: "Apri le schede per appuntamenti, clienti, trattamenti e moduli." },
    ],
  },
  cards: {
    title: "Cosa ottieni",
    description: "Tutti i report in un unico posto, senza fogli di calcolo.",
    items: [
      {
        icon: "bar-chart",
        title: "Indicatori",
        text: "I valori più importanti sono in alto.",
        points: ["Incasso e incasso medio", "Appuntamenti svolti", "Clienti nuovi e abituali"],
      },
      {
        icon: "calendar",
        title: "Appuntamenti",
        text: "Quando c’è più lavoro e come vanno gli appuntamenti.",
        points: ["Per giorno e orario", "Mancate presentazioni e cancellazioni", "Stato di tutti gli appuntamenti"],
      },
      {
        icon: "users",
        title: "Clienti",
        text: "Chi è nuovo, chi torna e chi prenota di più.",
        points: ["Nuovi e abituali", "Clienti con l’incasso maggiore", "Incasso per collaboratore"],
      },
      {
        icon: "layers",
        title: "Trattamenti",
        text: "Quali trattamenti sostengono l’incasso.",
        points: ["Incasso per trattamento", "Quota per categoria", "Numero di appuntamenti"],
      },
      {
        icon: "clipboard-check",
        title: "Documentazione e moduli",
        text: "Se i trattamenti sono documentati e i moduli compilati.",
        points: ["Quota di trattamenti documentati", "Statistiche dei moduli", "Individua le lacune"],
      },
      {
        icon: "sparkles",
        title: "Newsletter e assistenti IA",
        text: "Altri numeri dove servono.",
        points: ["Newsletter: prenotazioni e incasso", "Fai domande a ChatGPT o Claude"],
      },
    ],
  },
  faq: {
    title: "Domande frequenti sulle statistiche",
    items: [
      {
        question: "In quale piano sono incluse le statistiche?",
        answer:
          "Le statistiche sono incluse in Basic e Booking, senza costi aggiuntivi.",
      },
      {
        question: "Come calcola Treatflow l’incasso?",
        answer:
          "Dagli appuntamenti svolti e dalle vendite di prodotti. Gli appuntamenti cancellati e le mancate presentazioni non vengono conteggiati.",
      },
      {
        question: "Posso confrontare i periodi?",
        answer:
          "Sì. Ogni indicatore mostra automaticamente la variazione rispetto al periodo precedente di pari durata.",
      },
      {
        question: "Vedo l’incasso per collaboratore?",
        answer:
          "Sì. La panoramica mostra l’incasso per collaboratore nel periodo scelto.",
      },
      {
        question: "Posso analizzare i numeri con l’IA?",
        answer:
          "Sì. Con l’accesso per assistenti IA, ChatGPT o Claude rispondono a domande su incasso, occupazione e prenotazioni. L’accesso è in sola lettura e i dati sanitari restano in Treatflow.",
      },
    ],
  },
  related: {
    items: [
      { href: { page: "appointment-calendar" }, title: "Calendario appuntamenti", description: "Gestisci l’occupazione giorno per giorno" },
      { href: { page: "client-records" }, title: "Schede clienti", description: "Storico e incasso per cliente" },
      { href: { page: "newsletter" }, title: "Newsletter", description: "Prenotazioni e incasso per newsletter" },
    ],
  },
  cta: {
    title: "Pronti per numeri chiari?",
    description: "Prova gratis per 14 giorni: le statistiche sono incluse dal primo giorno.",
    secondary: { label: "Vedi i prezzi", href: { page: "pricing" } },
  },
};
