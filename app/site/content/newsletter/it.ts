import type { NewsletterContent } from "./types";

export const newsletterIt: NewsletterContent = {
  meta: {
    title: "Newsletter per Centri Estetici e Cliniche",
    description:
      "Invia newsletter direttamente da Treatflow: oltre 30 modelli con il tuo logo e i tuoi colori, gruppi di destinatari, invio immediato, programmato o automatico – con aperture, clic, prenotazioni e incasso per ogni newsletter.",
    keywords: [
      "newsletter centro estetico",
      "email marketing centro estetico",
      "software newsletter estetica",
      "modelli newsletter beauty",
      "recuperare clienti email",
      "email di compleanno centro estetico",
      "Treatflow newsletter",
    ],
  },
  dates: { modified: "2026-12-01", published: "2026-12-01" },
  schema: {
    id: "newsletter",
    webPage: {
      name: "Newsletter per Centri Estetici e Cliniche",
      description:
        "Crea newsletter dai modelli, inviale a gruppi di clienti e misura aperture, clic, prenotazioni e incasso.",
    },
  },
  breadcrumb: "Newsletter",
  hero: {
    eyebrow: "Newsletter",
    eyebrowIcon: "mail",
    title: { before: "Newsletter che ", highlight: "portano appuntamenti" },
    description:
      "Scegli il modello, definisci i destinatari, invia. Poi vedi quante prenotazioni e quanto incasso ha generato.",
    chips: ["Oltre 30 modelli", "Programmata e automatica", "Risultati fino alla prenotazione"],
    secondaryCta: { label: "Vedi i prezzi", href: { page: "pricing" } },
    capsules: [
      {
        question: "Come invio newsletter ai miei clienti?",
        answer:
          "In Treatflow scegli uno degli oltre 30 modelli, modifichi testi e immagini nell’editor a blocchi e decidi chi riceve l’email: tutti quelli che hanno dato il consenso oppure un gruppo, come i nuovi clienti. Puoi inviare subito, a un orario programmato o in automatico, per esempio per il compleanno.",
      },
      {
        question: "Quanto costa la newsletter?",
        answer:
          "La newsletter è un’app che puoi aggiungere a qualsiasi piano: 9 € al mese per 1.000 email, 19 € per 5.000 o 39 € per 15.000. La provi gratis per 14 giorni con 250 email.",
      },
    ],
  },
  understand: {
    title: "Dalla bozza alla prenotazione in un unico posto",
    description: "Clienti, trattamenti e orari liberi ci sono già: la newsletter li usa direttamente.",
    items: [
      {
        icon: "palette",
        title: "Pronta in pochi minuti",
        text: "Modelli per stagioni, festività, offerte, buoni regalo e novità. Logo e colori sono già impostati.",
      },
      {
        icon: "users",
        title: "Ai clienti giusti",
        text: "Tutti quelli con consenso oppure un gruppo: nuovi clienti, compleanni, assenti da tempo o un trattamento specifico.",
      },
      {
        icon: "trending-up",
        title: "Vedi cosa ha portato",
        text: "Aperture, clic, prenotazioni e incasso per ogni newsletter, e tutti insieme nelle statistiche.",
      },
    ],
  },
  howItWorks: {
    description: "Tre passaggi per la tua prima newsletter.",
    steps: [
      { title: "Scegli il modello", text: "Scegli un modello e adatta blocchi come testo, immagine, trattamento o codice sconto." },
      { title: "Definisci i destinatari", text: "Seleziona tutti quelli con consenso oppure un gruppo. Chi si è disiscritto è sempre escluso." },
      { title: "Invia e misura", text: "Invia subito, programma o automatizza, poi controlla aperture, clic e prenotazioni." },
    ],
  },
  cards: {
    title: "Cosa ottieni",
    description: "Crea, invia e misura, senza un secondo programma.",
    items: [
      {
        icon: "layout",
        title: "Modelli ed editor a blocchi",
        text: "Oltre 30 modelli, da combinare liberamente con i blocchi.",
        points: ["Intestazione, testo, immagini, video", "Pulsante, link, modulo", "Trattamento, orari liberi, codice sconto"],
      },
      {
        icon: "users",
        title: "Gruppi di destinatari",
        text: "Ogni newsletter arriva solo a chi interessa.",
        points: ["Tutti con consenso", "Nuovi clienti, compleanni, assenti da tempo", "Per trattamento prenotato"],
      },
      {
        icon: "send",
        title: "Subito, programmata o automatica",
        text: "Imposti una volta e l’invio procede da solo.",
        points: ["Orario di invio a scelta", "Compleanno, benvenuto, «Ci manchi»", "Test dell’oggetto con due varianti"],
      },
      {
        icon: "bar-chart",
        title: "Risultati",
        text: "Ogni newsletter mostra cosa ha portato.",
        points: ["Aperture e clic", "Prenotazioni e incasso", "Tutto insieme nelle statistiche"],
      },
      {
        icon: "sparkles",
        title: "Idee dall’IA",
        text: "Tre proposte in linea con le tue prenotazioni, la stagione e le prossime ricorrenze.",
        points: ["Tema e testo come bozza", "Gruppo di destinatari adatto", "Utilizzabile anche da ChatGPT o Claude"],
      },
      {
        icon: "shield-check",
        title: "Consenso e disiscrizione",
        text: "L’invio rispetta il consenso dei tuoi clienti.",
        points: ["Link di disiscrizione in ogni email", "Disiscritti sempre esclusi", "Avviso legale per i clienti senza consenso"],
      },
    ],
  },
  faq: {
    title: "Domande frequenti sulla newsletter",
    items: [
      {
        question: "Quanto costa la newsletter in Treatflow?",
        answer:
          "Ci sono tre taglie: S con 1.000 email a 9 € al mese, M con 5.000 email a 19 € e L con 15.000 email a 39 €. Con pagamento annuale sono 97 €, 205 € o 421 €. Se in un mese non bastano, aggiungi 1.000 email a 5 €. Tutti i prezzi sono IVA esclusa.",
      },
      {
        question: "Posso provare la newsletter gratis?",
        answer:
          "Sì. L’app è gratuita per 14 giorni e in questo periodo puoi inviare fino a 250 email.",
      },
      {
        question: "In quale piano è disponibile la newsletter?",
        answer:
          "Puoi aggiungere l’app sia a Basic sia a Booking. Nel piano Basic mancano i blocchi di prenotazione: i pulsanti portano a una chiamata o a un tuo link. L’indirizzo mittente personalizzato è disponibile nel piano Booking.",
      },
      {
        question: "Chi riceve la mia newsletter?",
        answer:
          "Di norma tutti i clienti che hanno dato il consenso, oppure un loro gruppo: per esempio nuovi clienti, chi compie gli anni, chi non viene da tempo o i clienti di un trattamento specifico. Puoi includere, se vuoi, anche i clienti già acquisiti senza consenso: Treatflow mostra un avviso legale. Chi si è disiscritto non riceve più alcuna newsletter.",
      },
      {
        question: "Posso inviare newsletter in automatico?",
        answer:
          "Sì. Oltre all’invio immediato e programmato ci sono newsletter automatiche per il compleanno, di benvenuto per i nuovi clienti e per chi non viene da tempo.",
      },
      {
        question: "Come vedo se una newsletter ha portato prenotazioni?",
        answer:
          "Per ogni newsletter vedi aperture, clic, prenotazioni e il relativo incasso. Nelle statistiche trovi i dati di tutte le newsletter insieme.",
      },
      {
        question: "Cosa fa l’IA nella newsletter?",
        answer:
          "Propone tre idee di newsletter in linea con le tue prenotazioni, la stagione e le ricorrenze. Con l’accesso per assistenti IA puoi anche far creare le bozze direttamente in ChatGPT o Claude.",
      },
    ],
  },
  related: {
    items: [
      { href: { page: "messaging" }, title: "Promemoria", description: "Email prima dell’appuntamento" },
      { href: { page: "customer-workflows" }, title: "Flussi clienti", description: "Post-trattamento e richiamo" },
      { href: { page: "client-records" }, title: "Schede clienti", description: "Gruppi e consensi" },
    ],
  },
  cta: {
    title: "Pronti per la prima newsletter?",
    description: "Prova gratis per 14 giorni, con 250 email e tutti i modelli.",
    secondary: { label: "Vedi i prezzi", href: { page: "pricing" } },
  },
};
