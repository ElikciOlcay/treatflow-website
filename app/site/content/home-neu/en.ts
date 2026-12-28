import type { HomeNeuContent } from "./types";

/** New homepage, English. No DACH-only features (POS, WhatsApp, vouchers, NiSV). */
export const homeNeuEn: HomeNeuContent = {
  hero: {
    rating: "on Google",
    trust: "500+ salons trust Treatflow",
    titleBefore: "The software for your",
    titleHighlight: "beauty salon",
    subtitle:
      "Appointments, online booking, client records, forms and treatment documentation. All in one app, with no commission per booking.",
    primaryCta: "Start your 14-day free trial",
    demoCta: "Book a demo",
    checks: "No credit card · Set up in 2 minutes · Cancel anytime · Personal setup & training",
    toasts: [
      { title: "New online booking", text: "Hydrafacial Signature · Thu 10:45" },
      { title: "Reminder sent", text: "by email · Appointment confirmed" },
      { title: "Deposit received", text: "€40.00 · paid by card" },
    ],
    alts: {
      calendar: "Treatflow appointment calendar with staff columns in Studio Aurora",
      phone: "Treatflow on a phone: daily overview with today's appointments",
    },
  },

  stats: [
    { value: 500, suffix: "+", label: "salons trust Treatflow" },
    { value: 4.6, decimals: 1, label: "stars on Google" },
    { value: 0, suffix: " %", label: "commission per booking" },
    { value: 14, label: "days free trial" },
  ],

  industries: {
    title: "Made for businesses that offer treatments",
    subtitle: "Facials, laser or lashes: Treatflow adapts to your services, rooms and devices.",
    altPrefix: "Treatflow for",
    items: {
      beauty: "Beauty salon",
      aesthetic: "Aesthetics & medical",
      laser: "Laser hair removal",
      nails: "Nail salon",
      lashes: "Lashes & brows",
      pmu: "Permanent makeup",
      spa: "Spa & wellness",
      massage: "Massage",
      tattoo: "Tattoo",
    },
  },

  trust: [
    { icon: "shield", label: "GDPR-compliant" },
    { icon: "map", label: "Servers in the EU" },
    { icon: "sparkles", label: "Made in Austria" },
  ],

  pillars: {
    title: "Everything your salon needs day to day",
    subtitle: "One app instead of five. Nothing gets entered twice.",
    items: [
      {
        title: "Organize",
        text: "Calendar with staff and room columns, shift planner, waitlist and a client record where everything comes together.",
      },
      {
        title: "Grow",
        text: "Online booking without commission, automatic reminders, newsletters and workflows that bring clients back.",
      },
      {
        title: "Get paid",
        text: "Online payments and deposits at booking with Treatflow Pay, plus statistics that show how your business is doing.",
      },
    ],
  },

  features: [
    {
      visual: "booking",
      titleBefore: "Clients book",
      titleHighlight: "on their own",
      titleAfter: ". Around the clock.",
      subtitle: "Your own booking page, with no marketplace and no commission per appointment.",
      bullets: [
        "Booking link for Instagram, Google and your website",
        "Automatic email reminders against no-shows",
        "Deposit or online payment at booking, if you want",
      ],
      more: "More about online booking",
      href: { page: "online-booking" },
      alts: ["Studio Aurora booking page with service selection", "Online booking on a phone: Hydrafacial Signature selected"],
    },
    {
      visual: "records",
      titleBefore: "Every client, every treatment.",
      titleHighlight: "At a glance.",
      subtitle: "Digital client records replace index cards, folders and photos on your personal phone.",
      bullets: [
        "Document treatments with parameters, products and before-and-after photos",
        "Notes and photos always in the right client record",
        "Find any client in seconds, with their full history",
      ],
      more: "More about client records",
      href: { page: "client-records" },
      alts: ["Client list in Treatflow with search and last visit", "Treatment templates for hydrafacial, laser and PMU"],
    },
    {
      visual: "forms",
      titleBefore: "Consultation forms,",
      titleHighlight: "signed digitally",
      subtitle: "Clients fill in intake and consent forms before their visit. No clipboard, no paper.",
      bullets: [
        "Send forms ahead of the appointment by link",
        "Sign with a finger or stylus on any device",
        "Everything lands directly in the client record",
      ],
      more: "More about forms",
      href: { page: "forms" },
      alts: ["Digital consultation form with signature field"],
    },
  ],

  reviews: {
    title: "Salons that love Treatflow",
    subtitle: "Real Google reviews, translated from German.",
    starsLabel: "5 out of 5 stars",
    items: [
      {
        title: "Unbeatable value",
        text: "Treatflow is the ultimate solution for my practice. Intuitive to use, and my request for an accounting integration was built within a day.",
        name: "Stefanie Ruschmann",
        studio: "Google review",
      },
      {
        title: "Support that really helps",
        text: "We couldn't be happier. The support is outstanding, always friendly and focused on solutions. Highly recommended.",
        name: "Velura Saarburg",
        studio: "Google review",
      },
      {
        title: "Switched from Phorest",
        text: "With Phorest I was paying around 300 euros a month, with Treatflow it's under 100 euros. I can recommend it with a clear conscience.",
        name: "Sharon Ulbrich-Decker",
        studio: "Google review",
      },
      {
        title: "Makes work so much easier",
        text: "I've only just started using Treatflow and I'm already thrilled. It makes work so much easier.",
        name: "Nadja Neumann",
        studio: "Google review",
      },
      {
        title: "Feature built just for me",
        text: "They really respond to individual needs. A feature I had wished for was built specially for me.",
        name: "Selina Klingshirn",
        studio: "Google review",
      },
      {
        title: "A well-thought-out concept",
        text: "User-friendly interface and a well-thought-out concept. I use it every day and I'm very happy with it.",
        name: "Pia Patricia",
        studio: "Google review",
      },
    ],
    film: {
      caption: "Treatflow in one minute",
      sub: "See what your day looks like with Treatflow",
      label: "Play product film",
    },
  },

  support: {
    title: "We set everything up and train you personally",
    subtitle: "You don't have to figure it out on your own. We're by your side until everything is up and running.",
    items: [
      { icon: "user", title: "Personal onboarding", text: "We set up Treatflow with you: services, team, opening hours." },
      { icon: "presentation", title: "Personal training", text: "In a 45 to 60 minute online session, we show you and your team everything you need to get started." },
      { icon: "truck", title: "Easy data import", text: "Bring over your clients from your old system or a spreadsheet." },
      { icon: "headphones", title: "Support by chat and email", text: "From people who build Treatflow themselves." },
      { icon: "graduation", title: "Help & Academy", text: "Short guides and videos right in the app, for you and your team." },
      { icon: "lightbulb", title: "Your wishes count", text: "Many features exist because salons asked for them." },
      { icon: "shield", title: "Secure & GDPR-compliant", text: "Encrypted data on EU servers, with roles and permissions for your team." },
    ],
    note: "Setup and training are part of our setup service (one-off €299 excl. VAT).",
    demo: { title: "Personal demo", text: "We walk through Treatflow together, based on how you work.", cta: "Pick a time" },
    contact: { title: "Contact", text: "Send us your question and we'll get back to you personally.", cta: "Get in touch" },
  },

  pricing: {
    eyebrow: "Pricing",
    title: "Fair flat prices that grow with your salon",
    subtitle: "No commission per booking. 14 days free trial.",
    monthly: "Monthly",
    yearly: "Yearly · −10 %",
    includesLabel: "Includes",
    basicTag: "No appointments",
    popular: "Popular",
    basicIncludes: ["Client records & forms", "Treatment documentation incl. voice note", "Before-and-after photos", "Email support"],
    bookingIncludes: [
      "Everything in Basic",
      "Calendar with staff and room columns",
      "Online booking without commission",
      "Email reminders",
      "Priority chat support",
    ],
    showList: "Show full feature list",
    hideList: "Hide feature list",
    compareTitle: "Compare plans",
    groupBoth: "In both plans",
    groupBookingOnly: "Also in Booking",
    included: "Included",
    notIncluded: "Not included",
    vatAll: "All prices excl. VAT",
  },

  cta: {
    title: "Ready for less chaos in your salon?",
    subtitle: "Try Treatflow free for 14 days. No credit card, cancel anytime.",
    primary: "Start your free trial",
    demo: "Book a demo",
  },
};
