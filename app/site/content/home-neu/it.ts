import type { HomeNeuContent } from "./types";

/** Nuova homepage, italiano. */
export const homeNeuIt: HomeNeuContent = {
  hero: {
    rating: "su Google",
    trust: "Più di 500 centri si affidano a Treatflow",
    titleBefore: "Il gestionale per il tuo",
    titleHighlight: "centro estetico",
    subtitle:
      "Appuntamenti, prenotazioni online, schede clienti, moduli e documentazione dei trattamenti. Tutto in un'unica app, senza commissioni sulle prenotazioni.",
    primaryCta: "Prova gratis per 14 giorni",
    demoCta: "Prenota una demo",
    checks: "Senza carta di credito · Attivo in 2 minuti · Disdici quando vuoi · Configurazione e formazione personale",
    toasts: [
      { title: "Nuova prenotazione online", text: "Hydrafacial Signature · gio 10:45" },
      { title: "Promemoria inviato", text: "via email · appuntamento confermato" },
      { title: "Caparra ricevuta", text: "40,00 € · pagamento con carta" },
    ],
    alts: {
      calendar: "Agenda di Treatflow con colonne per i collaboratori nel centro Aurora",
      phone: "Treatflow su smartphone: panoramica della giornata con gli appuntamenti di oggi",
    },
  },

  stats: [
    { value: 500, suffix: "+", label: "centri si affidano a Treatflow" },
    { value: 4.6, decimals: 1, label: "stelle su Google" },
    { value: 0, suffix: " %", label: "di commissione per prenotazione" },
    { value: 14, label: "giorni di prova gratuita" },
  ],

  industries: {
    title: "Pensato per chi lavora con i trattamenti",
    subtitle: "Dal trattamento viso al laser fino alle ciglia: Treatflow si adatta ai tuoi servizi, alle tue cabine e ai tuoi macchinari.",
    altPrefix: "Treatflow per",
    items: {
      beauty: "Centro estetico",
      aesthetic: "Estetica e medicina estetica",
      laser: "Epilazione laser",
      nails: "Nail studio",
      lashes: "Ciglia e sopracciglia",
      pmu: "Trucco permanente",
      spa: "Spa e benessere",
      massage: "Massaggi",
      tattoo: "Tatuaggi",
    },
  },

  trust: [
    { icon: "shield", label: "Conforme al GDPR" },
    { icon: "map", label: "Server nell'UE" },
    { icon: "sparkles", label: "Made in Austria" },
  ],

  pillars: {
    title: "Tutto ciò che serve al tuo centro ogni giorno",
    subtitle: "Un'unica app al posto di cinque. Nessun dato da inserire due volte.",
    items: [
      {
        title: "Organizzare",
        text: "Agenda con colonne per collaboratori e cabine, turni, lista d'attesa e una scheda cliente in cui confluisce tutto.",
      },
      {
        title: "Crescere",
        text: "Prenotazione online senza commissioni, promemoria automatici, newsletter e flussi che riportano i clienti in centro.",
      },
      {
        title: "Incassare",
        text: "Caparra o pagamento online al momento della prenotazione con Treatflow Pay, più statistiche per tenere d'occhio i risultati.",
      },
    ],
  },

  features: [
    {
      visual: "booking",
      titleBefore: "I clienti prenotano",
      titleHighlight: "da soli",
      titleAfter: ". A qualsiasi ora.",
      subtitle: "La tua pagina di prenotazione, senza marketplace e senza commissioni su ogni appuntamento.",
      bullets: [
        "Link di prenotazione per Instagram, Google e il tuo sito",
        "Promemoria automatici via email contro i no-show",
        "Caparra o pagamento online alla prenotazione, se vuoi",
      ],
      more: "Scopri la prenotazione online",
      href: { page: "online-booking" },
      alts: ["Pagina di prenotazione del centro Aurora con scelta dei servizi", "Prenotazione online su smartphone: Hydrafacial Signature selezionato"],
    },
    {
      visual: "records",
      titleBefore: "Tutti i clienti, ogni trattamento.",
      titleHighlight: "A colpo d'occhio.",
      subtitle: "La scheda cliente digitale sostituisce schedari, raccoglitori e foto sul telefono personale.",
      bullets: [
        "Anamnesi e consensi firmati in digitale, anche prima dell'appuntamento tramite link",
        "Trattamenti documentati con parametri, prodotti e foto prima/dopo",
        "Dettatura vocale delle note di trattamento",
      ],
      more: "Scopri la scheda cliente",
      href: { page: "client-records" },
      alts: ["Elenco clienti in Treatflow con ricerca e ultima visita", "Modelli di trattamento per Hydrafacial, laser e trucco permanente"],
    },
    {
      visual: "forms",
      titleBefore: "Moduli e consensi",
      titleHighlight: "firmati in digitale",
      subtitle: "Schede anamnestiche e consensi informati arrivano al cliente prima dell'appuntamento e finiscono direttamente nella sua scheda.",
      bullets: [
        "Invio del modulo tramite link, firma sul telefono o sul tablet",
        "Firma elettronica, niente più carta da archiviare",
        "Tutto salvato automaticamente nella scheda cliente",
      ],
      more: "Scopri i moduli digitali",
      href: { page: "forms" },
      alts: ["Modulo di anamnesi digitale con firma in Treatflow"],
    },
  ],

  reviews: {
    title: "Centri che amano Treatflow",
    subtitle: "Vere recensioni Google, tradotte dal tedesco.",
    starsLabel: "5 stelle su 5",
    items: [
      {
        title: "Prezzo imbattibile",
        text: "Treatflow è la soluzione definitiva per il mio studio. Facile da usare, e una funzione che desideravo è stata realizzata in un giorno.",
        name: "Stefanie Ruschmann",
        studio: "Recensione Google",
      },
      {
        title: "Un supporto che aiuta davvero",
        text: "Siamo più che soddisfatti. Il supporto è eccezionale, sempre gentile e orientato alle soluzioni. Consigliatissimo.",
        name: "Velura Saarburg",
        studio: "Recensione Google",
      },
      {
        title: "Passata da Phorest",
        text: "Con Phorest spendevo circa 300 euro al mese, con Treatflow meno di 100. Lo consiglio senza riserve.",
        name: "Sharon Ulbrich-Decker",
        studio: "Recensione Google",
      },
      {
        title: "Semplifica enormemente il lavoro",
        text: "Uso Treatflow da poco e sono già entusiasta. Semplifica enormemente il lavoro ed è conforme alle normative.",
        name: "Nadja Neumann",
        studio: "Recensione Google",
      },
      {
        title: "Richiesta realizzata apposta per me",
        text: "Si tiene conto delle esigenze individuali. Una funzione che desideravo è stata realizzata apposta per me.",
        name: "Selina Klingshirn",
        studio: "Recensione Google",
      },
      {
        title: "Un concetto ben pensato",
        text: "Interfaccia intuitiva e un concetto ben pensato. Lo uso ogni giorno e sono molto soddisfatta.",
        name: "Pia Patricia",
        studio: "Recensione Google",
      },
    ],
    film: {
      caption: "Treatflow in un minuto",
      sub: "Ecco come diventa la tua giornata in centro con Treatflow",
      label: "Guarda il video del prodotto",
    },
  },

  support: {
    title: "Configuriamo tutto e ti formiamo personalmente",
    subtitle: "Non devi scoprire tutto da solo. Ti accompagniamo finché tutto funziona.",
    items: [
      { icon: "user", title: "Configurazione personale", text: "Configuriamo Treatflow insieme a te: servizi, team, orari di apertura." },
      { icon: "presentation", title: "Formazione personale", text: "In 45-60 minuti mostriamo online a te e al tuo team tutto ciò che vi serve per iniziare." },
      { icon: "truck", title: "Importazione dei dati", text: "Importi i tuoi clienti dal vecchio sistema o da un file CSV, con abbinamento dei campi e riconoscimento dei doppioni." },
      { icon: "headphones", title: "Supporto via chat e email", text: "Da persone che sviluppano Treatflow in prima persona." },
      { icon: "graduation", title: "Guida e Academy", text: "Brevi istruzioni e video direttamente nell'app, per te e il tuo team." },
      { icon: "lightbulb", title: "Le tue richieste contano", text: "Molte funzioni sono nate perché i centri le hanno chieste." },
      { icon: "shield", title: "Sicuro e conforme al GDPR", text: "Dati crittografati su server UE, con ruoli e permessi per il tuo team." },
    ],
    note: "Configurazione e formazione fanno parte del nostro servizio di setup (299 € una tantum, IVA esclusa).",
    demo: { title: "Demo personale", text: "Guardiamo Treatflow insieme, partendo dai tuoi processi.", cta: "Scegli un appuntamento" },
    contact: { title: "Contatti", text: "Scrivici la tua domanda, ti risponderemo di persona.", cta: "Vai ai contatti" },
  },

  pricing: {
    eyebrow: "Prezzi",
    title: "Prezzi fissi e chiari, che crescono con il tuo centro",
    subtitle: "Nessuna commissione per prenotazione. 14 giorni di prova gratuita.",
    monthly: "Mensile",
    yearly: "Annuale · −10 %",
    includesLabel: "Include",
    basicTag: "Senza agenda",
    popular: "Più scelto",
    basicIncludes: ["Schede clienti e moduli", "Documentazione dei trattamenti con nota vocale", "Foto prima/dopo", "Supporto via email"],
    bookingIncludes: [
      "Tutto ciò che è in Basic",
      "Agenda con colonne per collaboratori e cabine",
      "Prenotazione online senza commissioni",
      "Promemoria via email",
      "Supporto prioritario via chat",
    ],
    showList: "Mostra il listino completo",
    hideList: "Nascondi il listino",
    compareTitle: "Confronta i piani",
    groupBoth: "In entrambi i piani",
    groupBookingOnly: "In più in Booking",
    included: "Incluso",
    notIncluded: "Non incluso",
    vatAll: "Tutti i prezzi sono IVA esclusa.",
  },

  cta: {
    title: "Pronto per meno caos nel tuo centro?",
    subtitle: "Prova Treatflow gratis per 14 giorni. Senza carta di credito, disdici quando vuoi.",
    primary: "Inizia la prova gratuita",
    demo: "Prenota una demo",
  },
};
