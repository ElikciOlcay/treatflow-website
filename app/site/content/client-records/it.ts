import type { ClientRecordsContent } from "./types";

export const clientRecordsIt: ClientRecordsContent = {
  meta: {
    title: "Scheda cliente digitale per centri estetici: dati e storico",
    description:
      "Schede clienti digitali per il tuo centro estetico: anagrafica, storico dei trattamenti, note e foto in un unico posto. Conforme al GDPR, con server nell'UE.",
    keywords: [
      "schede clienti centro estetico",
      "gestione clienti centro estetico",
      "scheda cliente digitale",
      "CRM centro estetico",
      "anagrafica clienti estetista",
      "software storico trattamenti",
      "privacy dati clienti centro estetico",
    ],
  },
  dates: { modified: "2026-12-01", published: "2024-06-01" },
  schema: {
    id: "kundenverwaltung",
    webPage: {
      name: "Scheda cliente digitale per centri estetici: dati e storico",
      description:
        "Schede clienti digitali per il tuo centro estetico: anagrafica, storico dei trattamenti, note e foto in un unico posto. Conforme al GDPR.",
    },
    software: {
      name: "Schede clienti Treatflow",
      description: "Schede clienti digitali per centri estetici con storico dei trattamenti, note e foto.",
      price: "39",
      currency: "EUR",
    },
  },
  breadcrumb: "Schede clienti",
  hero: {
    eyebrow: "Schede clienti digitali",
    eyebrowIcon: "users",
    title: { before: "Tutti i dati dei tuoi clienti in un unico ", highlight: "posto" },
    description: "Schede clienti senza limiti, con storico, importazione e ricerca. Conformi al GDPR, su server nell'UE.",
    chips: ["Conforme al GDPR", "Importazione dati", "Clienti illimitati"],
    secondaryCta: { label: "Moduli digitali", href: { page: "forms" } },
    capsules: [
      {
        question: "Quale app usare per gestire i clienti di un centro estetico?",
        answer:
          "Treatflow offre una gestione clienti pensata per i centri estetici, con schede clienti digitali, storico dei trattamenti, foto e archiviazione conforme al GDPR nell'UE. Tutti i dati dei clienti sono disponibili su computer, tablet e smartphone. Provalo gratis per 14 giorni.",
      },
    ],
    image: {
      src: "/images/mockups/it/kundenverwaltung-overview.png",
      alt: "Schede clienti Treatflow: panoramica con ricerca e vista di dettaglio",
    },
  },
  understand: {
    title: "Ogni cliente, tutta la sua storia",
    description:
      "Una scheda per ogni cliente con contatti, storico dei trattamenti e foto, sempre disponibile e su qualsiasi dispositivo.",
    items: [
      {
        icon: "shield",
        title: "Sicuro e conforme al GDPR",
        text: "I dati dei tuoi clienti sono archiviati in forma crittografata su server nell'UE. Le richieste di accesso e di cancellazione si gestiscono in qualsiasi momento.",
      },
      {
        icon: "upload",
        title: "Porta con te i dati esistenti",
        text: "Hai già un elenco clienti? Importalo in pochi clic come file CSV, ad esempio esportato da Excel.",
      },
      {
        icon: "database",
        title: "Clienti illimitati",
        text: "Che siano 50 o 5.000 clienti: nessun limite e nessun costo aggiuntivo per contatto.",
      },
    ],
  },
  howItWorks: {
    description: "Le tue schede clienti digitali in tre passaggi.",
    steps: [
      { title: "Aggiungi o importa i clienti", text: "Inserisci i nuovi clienti a mano oppure importa il tuo elenco come file CSV. I doppioni vengono riconosciuti automaticamente." },
      { title: "Completa la scheda", text: "Salva nella scheda contatti, allergie, note e foto. I moduli compilati vengono allegati automaticamente." },
      { title: "Pronti per la visita successiva", text: "Apri la scheda cliente prima del trattamento: vedi subito cosa è stato fatto l'ultima volta e a cosa fare attenzione." },
    ],
  },
  cards: {
    title: "Cosa ottieni",
    description: "Schede clienti digitali senza limiti, con importazione, ricerca e conformità al GDPR.",
    items: [
      { icon: "database", title: "Clienti illimitati", text: "Tutte le schede che servono al tuo centro, senza sovrapprezzo per contatto.", points: ["Nessun limite di clienti", "Sempre veloce", "Backup automatici"] },
      { icon: "upload", title: "Importazione dati", text: "Trasferisci gli elenchi esistenti come file CSV, anche esportati da Excel.", points: ["Importazione CSV", "Abbinamento dei campi", "Riconoscimento doppioni"] },
      { icon: "shield", title: "Conforme al GDPR", text: "Archiviazione nell'UE, crittografia, accesso e cancellazione su richiesta.", points: ["Server nell'UE", "Crittografato", "Diritto alla cancellazione"] },
      { icon: "search", title: "Ricerca rapida", text: "Trova le schede per nome, telefono, email o trattamento in pochi secondi.", points: ["Ricerca full-text", "Filtri", "Ordinamento"] },
      { icon: "camera", title: "Foto e storico", text: "Foto prima/dopo e trattamenti direttamente nella scheda, non in cartelle separate.", points: ["Foto nella scheda", "Storico dei trattamenti", "Note"] },
      { icon: "users", title: "Sempre con te", text: "Funziona dal browser su smartphone, tablet e computer: nessuna app da installare.", points: ["Smartphone", "Tablet accanto al lettino", "Computer"] },
      { icon: "mail", title: "Email ai clienti", text: "Scrivi direttamente dalla scheda cliente, senza passare dal programma di posta. Incluse nel piano Booking.", points: ["Consegnata, aperta, cliccata", "Risposte nella scheda", "Indirizzo mittente personalizzato"] },
      { icon: "clock", title: "Cronologia nella scheda", text: "Tutto ciò che è successo finora, dalla creazione della scheda all’ultima vendita.", points: ["Dalla creazione all’ultima vendita", "Email e risposte", "A colpo d’occhio"] },
      { icon: "calendar", title: "Vista rapida nel calendario", text: "Quando crei un appuntamento, le informazioni essenziali sul cliente sono lì accanto.", points: ["Telefono ed email con un tocco", "Note e ultimi appuntamenti", "Ultimi trattamenti con i parametri"] },
    ],
  },
  faq: {
    title: "Domande frequenti sulle schede clienti",
    items: [
      {
        question: "Quale app usare per gestire i clienti di un centro estetico?",
        answer:
          "Treatflow è un gestionale clienti pensato per i centri estetici. L'app offre schede clienti digitali, storico dei trattamenti, foto, note e archiviazione dei dati conforme al GDPR nell'UE. Provalo gratis per 14 giorni.",
      },
      {
        question: "Cosa sono le schede clienti digitali per centri estetici?",
        answer:
          "Le schede clienti digitali raccolgono in un unico posto anagrafica, storico dei trattamenti, foto prima/dopo e note di ogni cliente. A differenza delle schede cartacee, sono conformi al GDPR, si consultano in un attimo e sono accessibili da qualsiasi dispositivo.",
      },
      {
        question: "Le schede clienti digitali sono conformi al GDPR?",
        answer:
          "Sì. Treatflow archivia tutti i dati dei clienti in forma crittografata su server nell'UE e rispetta tutti i requisiti del GDPR. I clienti possono consultare i propri dati e chiederne la cancellazione in qualsiasi momento.",
      },
      {
        question: "Quali informazioni deve contenere la scheda cliente di un centro estetico?",
        answer:
          "Una scheda cliente professionale dovrebbe contenere contatti, storico dei trattamenti, allergie e intolleranze, foto prima/dopo, moduli compilati (scheda anamnestica, consenso informato), note e storico degli appuntamenti.",
      },
      {
        question: "Posso importare i dati dei clienti che ho già?",
        answer:
          "Sì. Treatflow importa i dati dei clienti da file CSV: esporta come CSV gli elenchi da Excel o dal gestionale che usi oggi. Durante l'importazione abbini i campi e i doppioni vengono riconosciuti.",
      },
      {
        question: "Treatflow può inviare messaggi automatici ai miei clienti?",
        answer:
          "Sì. Con Treatflow imposti promemoria automatici degli appuntamenti, auguri di compleanno e messaggi di follow-up dopo i trattamenti: fidelizzi i clienti senza alcuno sforzo in più.",
      },
      {
        question: "Posso scrivere ai clienti direttamente da Treatflow?",
        answer:
          "Sì. Nella scheda cliente c’è la sezione «Email». Vedi se un’email è stata consegnata, aperta o cliccata. Le risposte compaiono nella scheda e vengono anche inoltrate al tuo indirizzo di contatto. Come mittente usi un indirizzo Treatflow o il tuo dominio. La funzione è inclusa nel piano Booking.",
      },
    ],
  },
  related: {
    items: [
      { href: { page: "appointment-calendar" }, title: "Agenda appuntamenti", description: "Dall'appuntamento alla scheda cliente in un clic" },
      { href: { page: "forms" }, title: "Moduli", description: "Anamnesi e consensi finiscono nella scheda cliente" },
      { href: { page: "treatment-documentation" }, title: "Documentazione", description: "Lo storico nella scheda cliente" },
    ],
  },
  cta: {
    title: "Vuoi schede clienti sempre in ordine?",
    description: "Provalo gratis per 14 giorni, senza carta di credito. Importazione dati, storico e conformità al GDPR in un'unica app.",
    secondary: { label: "Moduli digitali", href: { page: "forms" } },
  },
};
