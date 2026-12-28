import {
  BarChart3,
  Bell,
  CalendarDays,
  ClipboardCheck,
  FileText,
  Languages,
  ListChecks,
  Mic,
  Ticket,
  Users,
  Workflow,
  Shield,
} from "lucide-react";
import type { HomePageIntlContent } from "@/app/components/HomePageIntl";
import { homeTrustIcons } from "@/app/components/HomePageIntl";
import { BASE_URL } from "@/app/i18n/config";
import { APP_REGISTER_BY_MARKET } from "@/app/i18n/market-access";

const { Lock, Server, ShieldCheck } = homeTrustIcons;

export type CountryHomeMarket =
  | "en"
  | "tr"
  | "us"
  | "nl"
  | "uk"
  | "fi"
  | "ie"
  | "ca"
  | "au"
  | "ae";

const heroImage = {
  src: "/images/lifestyle/hero-startseite-en.png",
  alt: "Treatflow on laptop and tablet in a clinic: calendar, checkout and client records",
};

function softwareSchema(inLanguage: string, path: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Treatflow",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web Browser",
    description,
    url: `${BASE_URL}${path}`,
    inLanguage,
    author: { "@type": "Organization", name: "Treatflow", url: BASE_URL },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.6",
      ratingCount: "19",
      reviewCount: "19",
      bestRating: "5",
      worstRating: "1",
    },
  };
}

function faqSchema(inLanguage: string, items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

const featureColors = {
  calendar: "bg-indigo-100 text-indigo-600",
  booking: "bg-emerald-100 text-emerald-600",
  consent: "bg-orange-100 text-orange-600",
  records: "bg-blue-100 text-blue-600",
  docs: "bg-teal-100 text-teal-600",
  reminders: "bg-rose-100 text-rose-600",
  workflows: "bg-purple-100 text-purple-600",
} as const;

/* -------------------------------------------------------------------------- */
/* US – en-US                                                                 */
/* -------------------------------------------------------------------------- */

const usHomePage: HomePageIntlContent = {
  locale: "us",
  earlyAccessHref: "https://app.treatflow.io/auth/register?lang=en",
  pricingHref: "/us/pricing",
  hero: {
    eyebrow: "For beauty salons and med spas in the United States",
    titleLead: "Cut no-shows,",
    titleHighlight: "grow revenue",
    titleTail: "and ditch paperwork",
    subtitle:
      "Appointments, deposits, client records, digital consent forms and treatment documentation in one clear app – built for US salons and med spas.",
    primaryCta: "Start your free trial",
    trustItems: ["No credit card", "Ready in 2 minutes", "Data migration available", "Personal support"],
    studiosLabel: "500+ studios",
    ratingValue: "4.6/5",
    image: {
      ...heroImage,
      alt: "Treatflow calendar on a laptop in a US beauty salon and med spa",
    },
  },
  aiCapsules: [
    {
      question: "What is Treatflow?",
      answer:
        "Treatflow is all-in-one software for beauty salons and med spas in the United States. It combines online booking, deposits to reduce no-shows, client records, digital consent for aesthetics, treatment notes and photo documentation in one platform. Hosted on EU servers with strong privacy controls. No commission on bookings.",
    },
    {
      question: "Who is Treatflow for?",
      answer:
        "Treatflow is for US beauty salons, med spas, aesthetic clinics, laser studios and skin care businesses that want fewer no-shows, clearer consent workflows and structured treatment documentation – without paying booking commissions.",
    },
  ],
  trustBar: [
    { icon: Lock, text: "SSL-encrypted" },
    { icon: Server, text: "EU servers" },
    { icon: Shield, text: "Daily backups" },
    { icon: ShieldCheck, text: "Digital consent" },
  ],
  features: {
    title: "The most important features at a glance",
    subtitle: "Everything clearly structured so you and your team can work fast.",
    ctaNote: "No credit card. Cancel anytime.",
    items: [
      { icon: CalendarDays, label: "Appointment calendar", desc: "All appointments in a clear daily and weekly view.", color: featureColors.calendar },
      { icon: Users, label: "Online booking & deposits", desc: "Clients book online; deposits help cut no-shows and protect revenue.", color: featureColors.booking },
      { icon: ClipboardCheck, label: "Consent forms", desc: "digital intake and consent for aesthetic treatments.", color: featureColors.consent },
      { icon: FileText, label: "Client records", desc: "Client data, history and notes in one place.", color: featureColors.records },
      { icon: Shield, label: "Treatment documentation", desc: "Document treatments with notes and photos.", color: featureColors.docs },
      { icon: Bell, label: "Reminders", desc: "Automatic WhatsApp and email reminders reduce no-shows.", color: featureColors.reminders },
      { icon: Workflow, label: "Digital workflows", desc: "From booking to documentation in one system.", color: featureColors.workflows },
    ],
  },
  extras: {
    title: "And Treatflow can do even more",
    subtitle: "Handy extras that make your studio day even easier – already included.",
    items: [
      { icon: BarChart3, label: "Statistics & reports", desc: "Revenue, appointments, clients and top services at a glance." },
      { icon: Mic, label: "AI dictation", desc: "Simply speak your treatment notes – the AI writes them for you." },
      { icon: Languages, label: "Multilingual booking", desc: "Your booking page in multiple languages – every client books in their own language." },
      { icon: Ticket, label: "Discount codes", desc: "Promotions and new-client codes for online booking." },
      { icon: ListChecks, label: "Tasks & team notes", desc: "Tasks with due dates, notes and assignments – with read receipts for your team." },
    ],
  },
  faqs: {
    title: "Frequently asked questions",
    pricingLinkLabel: "See pricing",
    items: [
      {
        q: "What is Treatflow?",
        a: "Treatflow is all-in-one software for beauty salons and med spas in the United States: appointment calendar, online booking with deposit support, digital client records, digital consent forms, treatment notes, photo documentation and reminders. No commission on bookings.",
      },
      {
        q: "Who is Treatflow for?",
        a: "Treatflow is for US beauty salons, med spas, aesthetic clinics, laser studios and skin care studios that want fewer no-shows, better consent workflows and structured treatment documentation.",
      },
      {
        q: "How can I get started in the United States?",
        a: "You can register worldwide and start a 14-day free trial at app.treatflow.io – no credit card required.",
      },
      {
        q: "Is my data secure?",
        a: "Yes. Treatflow is hosted on EU servers, SSL-encrypted and backed up daily. Consent and client workflows are designed with strong privacy controls in mind.",
      },
    ],
  },
  cta: {
    title: "Ready to grow revenue and cut no-shows?",
    subtitle: "Start your free trial for salons and med spas in the United States.",
    note: "Cancel anytime. No booking commissions. With personal support.",
  },
  schemas: {
    software: softwareSchema(
      "en-US",
      "/us",
      "Salon and med spa software for the United States: appointments, deposits to reduce no-shows, client records, digital consent forms and treatment documentation. No commission on bookings."
    ),
    faq: faqSchema("en-US", [
      {
        q: "What is Treatflow?",
        a: "Treatflow is software for beauty salons and med spas in the United States with an appointment calendar, online booking, deposits, client records, digital consent forms, treatment documentation and reminders – all in one app. No commission on bookings.",
      },
      {
        q: "How can I get started in the United States?",
        a: "Register at app.treatflow.io and start a 14-day free trial. No credit card required. Available worldwide.",
      },
    ]),
  },
};

/* -------------------------------------------------------------------------- */
/* UK – en-GB                                                                 */
/* -------------------------------------------------------------------------- */

const ukHomePage: HomePageIntlContent = {
  locale: "uk",
  earlyAccessHref: "https://app.treatflow.io/auth/register?lang=en",
  pricingHref: "/uk/pricing",
  hero: {
    eyebrow: "For salons, spas and aesthetic clinics in the United Kingdom",
    titleLead: "End the chaos of",
    titleHighlight: "paperwork",
    titleTail: "and no-shows",
    subtitle:
      "Appointments, client records, GDPR-ready consent forms and treatment documentation in one clear app – organised for UK salons, spas and aesthetic clinics. VAT-aware studio operations.",
    primaryCta: "Start your free trial",
    trustItems: ["No credit card", "Ready in 2 minutes", "Data migration available", "Personal support"],
    studiosLabel: "500+ studios",
    ratingValue: "4.6/5",
    image: {
      ...heroImage,
      alt: "Treatflow calendar on a laptop in a UK salon and aesthetic clinic",
    },
  },
  aiCapsules: [
    {
      question: "What is Treatflow?",
      answer:
        "Treatflow is all-in-one software for salons, spas and aesthetic clinics in the United Kingdom. It combines online booking, client records, GDPR-compliant consent forms, treatment notes, photo documentation and reminders in one platform. Hosted on EU servers. No commission on bookings. Built with VAT-aware studio operations in mind.",
    },
    {
      question: "Who is Treatflow for?",
      answer:
        "Treatflow is for beauty salons, day spas, aesthetic clinics, laser studios and skin clinics across the United Kingdom that want fewer no-shows, organised consent workflows and structured treatment documentation.",
    },
  ],
  trustBar: [
    { icon: Lock, text: "SSL-encrypted" },
    { icon: Server, text: "EU servers (GDPR)" },
    { icon: Shield, text: "Daily backups" },
    { icon: ShieldCheck, text: "GDPR-ready" },
  ],
  features: {
    title: "The most important features at a glance",
    subtitle: "Everything clearly organised so you and your team can work fast.",
    ctaNote: "No credit card. Cancel anytime.",
    items: [
      { icon: CalendarDays, label: "Appointment calendar", desc: "All appointments in a clear daily and weekly view.", color: featureColors.calendar },
      { icon: Users, label: "Online booking", desc: "Clients book themselves – deposits help reduce no-shows.", color: featureColors.booking },
      { icon: ClipboardCheck, label: "Consent forms", desc: "Digital intake and consent forms, completed in advance – GDPR-ready.", color: featureColors.consent },
      { icon: FileText, label: "Client records", desc: "Client data, history and notes in one place.", color: featureColors.records },
      { icon: Shield, label: "Treatment documentation", desc: "Document treatments with notes and photos.", color: featureColors.docs },
      { icon: Bell, label: "Reminders", desc: "Automatic WhatsApp and email reminders reduce no-shows.", color: featureColors.reminders },
      { icon: Workflow, label: "Digital workflows", desc: "From booking to documentation in one system.", color: featureColors.workflows },
    ],
  },
  extras: {
    title: "And Treatflow can do even more",
    subtitle: "Handy extras that make your studio day even easier – already included.",
    items: [
      { icon: BarChart3, label: "Statistics & reports", desc: "Revenue, appointments, clients and top services at a glance." },
      { icon: Mic, label: "AI dictation", desc: "Simply speak your treatment notes – the AI writes them for you." },
      { icon: Languages, label: "Multilingual booking", desc: "Your booking page in multiple languages – every client books in their own language." },
      { icon: Ticket, label: "Discount codes", desc: "Promotions and new-client codes for online booking." },
      { icon: ListChecks, label: "Tasks & team notes", desc: "Tasks with due dates, notes and assignments – with read receipts for your team." },
    ],
  },
  faqs: {
    title: "Frequently asked questions",
    pricingLinkLabel: "See pricing",
    items: [
      {
        q: "What is Treatflow?",
        a: "Treatflow is all-in-one software for salons, spas and aesthetic clinics in the United Kingdom: appointment calendar, digital client records, online booking, GDPR-ready consent forms, treatment notes, photo documentation and reminders. No commission on bookings.",
      },
      {
        q: "Who is Treatflow for?",
        a: "Treatflow is for UK beauty salons, spas, aesthetic clinics, laser studios and skin clinics that want organised digital workflows – from booking to treatment documentation.",
      },
      {
        q: "How can I get started in the United Kingdom?",
        a: "You can register worldwide and start a 14-day free trial at app.treatflow.io – no credit card required.",
      },
      {
        q: "Is my data secure?",
        a: "Yes. Treatflow is hosted on EU servers, GDPR-compliant, SSL-encrypted and backed up daily – with VAT-aware studio operations in mind.",
      },
    ],
  },
  cta: {
    title: "Ready to run your studio with less effort?",
    subtitle: "Start your free trial for salons and aesthetic clinics in the United Kingdom.",
    note: "Cancel anytime. GDPR-compliant. With personal support.",
  },
  schemas: {
    software: softwareSchema(
      "en-GB",
      "/uk",
      "Salon and aesthetic clinic software for the United Kingdom: appointments, client records, GDPR-ready consent forms and treatment documentation. Organised for UK studios. No commission on bookings."
    ),
    faq: faqSchema("en-GB", [
      {
        q: "What is Treatflow?",
        a: "Treatflow is software for salons, spas and aesthetic clinics in the United Kingdom with an appointment calendar, digital client records, online booking, GDPR-ready consent forms, treatment documentation and reminders. No commission on bookings.",
      },
      {
        q: "How can I get started in the United Kingdom?",
        a: "Register at app.treatflow.io and start a 14-day free trial. No credit card required. Available worldwide.",
      },
    ]),
  },
};

/* -------------------------------------------------------------------------- */
/* IE – en-IE                                                                 */
/* -------------------------------------------------------------------------- */

const ieHomePage: HomePageIntlContent = {
  locale: "ie",
  earlyAccessHref: "https://app.treatflow.io/auth/register?lang=en",
  pricingHref: "/ie/pricing",
  hero: {
    eyebrow: "For salons, spas and aesthetic clinics in Ireland",
    titleLead: "End the chaos of",
    titleHighlight: "paperwork",
    titleTail: "and no-shows",
    subtitle:
      "Appointments, client records, GDPR-ready consent forms and treatment documentation in one clear app – organised for Irish salons, spas and aesthetic clinics. Euro pricing, EU data protection.",
    primaryCta: "Start your free trial",
    trustItems: ["No credit card", "Ready in 2 minutes", "Data migration available", "Personal support"],
    studiosLabel: "500+ studios",
    ratingValue: "4.6/5",
    image: {
      ...heroImage,
      alt: "Treatflow calendar on a laptop in an Irish beauty salon",
    },
  },
  aiCapsules: [
    {
      question: "What is Treatflow?",
      answer:
        "Treatflow is all-in-one software for salons, spas and aesthetic clinics in Ireland. It combines online booking, client records, GDPR-compliant consent forms, treatment notes, photo documentation and reminders. Hosted on EU servers. Priced in euro. No commission on bookings.",
    },
    {
      question: "Who is Treatflow for?",
      answer:
        "Treatflow is for beauty salons, spas, aesthetic clinics, laser studios and skin clinics across Ireland that want fewer no-shows, organised consent workflows and structured treatment documentation under EU GDPR.",
    },
  ],
  trustBar: [
    { icon: Lock, text: "SSL-encrypted" },
    { icon: Server, text: "EU servers (GDPR)" },
    { icon: Shield, text: "Daily backups" },
    { icon: ShieldCheck, text: "GDPR-ready" },
  ],
  features: {
    title: "The most important features at a glance",
    subtitle: "Everything clearly organised so you and your team can work fast.",
    ctaNote: "No credit card. Cancel anytime.",
    items: [
      { icon: CalendarDays, label: "Appointment calendar", desc: "All appointments in a clear daily and weekly view.", color: featureColors.calendar },
      { icon: Users, label: "Online booking", desc: "Clients book themselves – deposits help reduce no-shows.", color: featureColors.booking },
      { icon: ClipboardCheck, label: "Consent forms", desc: "Digital intake and consent forms, completed in advance – GDPR-ready.", color: featureColors.consent },
      { icon: FileText, label: "Client records", desc: "Client data, history and notes in one place.", color: featureColors.records },
      { icon: Shield, label: "Treatment documentation", desc: "Document treatments with notes and photos.", color: featureColors.docs },
      { icon: Bell, label: "Reminders", desc: "Automatic WhatsApp and email reminders reduce no-shows.", color: featureColors.reminders },
      { icon: Workflow, label: "Digital workflows", desc: "From booking to documentation in one system.", color: featureColors.workflows },
    ],
  },
  extras: {
    title: "And Treatflow can do even more",
    subtitle: "Handy extras that make your studio day even easier – already included.",
    items: [
      { icon: BarChart3, label: "Statistics & reports", desc: "Revenue, appointments, clients and top services at a glance." },
      { icon: Mic, label: "AI dictation", desc: "Simply speak your treatment notes – the AI writes them for you." },
      { icon: Languages, label: "Multilingual booking", desc: "Your booking page in multiple languages – every client books in their own language." },
      { icon: Ticket, label: "Discount codes", desc: "Promotions and new-client codes for online booking." },
      { icon: ListChecks, label: "Tasks & team notes", desc: "Tasks with due dates, notes and assignments – with read receipts for your team." },
    ],
  },
  faqs: {
    title: "Frequently asked questions",
    pricingLinkLabel: "See pricing",
    items: [
      {
        q: "What is Treatflow?",
        a: "Treatflow is all-in-one software for salons, spas and aesthetic clinics in Ireland: appointment calendar, digital client records, online booking, GDPR-ready consent forms, treatment notes, photo documentation and reminders. Euro pricing. No commission on bookings.",
      },
      {
        q: "Who is Treatflow for?",
        a: "Treatflow is for Irish beauty salons, spas, aesthetic clinics, laser studios and skin clinics that want organised digital workflows under EU GDPR.",
      },
      {
        q: "How can I get started in Ireland?",
        a: "You can register worldwide and start a 14-day free trial at app.treatflow.io – no credit card required.",
      },
      {
        q: "Is my data secure?",
        a: "Yes. Treatflow is hosted on EU servers, fully GDPR-compliant, SSL-encrypted and backed up daily.",
      },
    ],
  },
  cta: {
    title: "Ready to run your studio with less effort?",
    subtitle: "Start your free trial for salons and aesthetic clinics in Ireland.",
    note: "Cancel anytime. GDPR-compliant. With personal support.",
  },
  schemas: {
    software: softwareSchema(
      "en-IE",
      "/ie",
      "Salon and aesthetic clinic software for Ireland: appointments, client records, GDPR-ready consent forms and treatment documentation. Euro pricing. No commission on bookings."
    ),
    faq: faqSchema("en-IE", [
      {
        q: "What is Treatflow?",
        a: "Treatflow is software for salons, spas and aesthetic clinics in Ireland with an appointment calendar, digital client records, online booking, GDPR-ready consent forms, treatment documentation and reminders. No commission on bookings.",
      },
      {
        q: "How can I get started in Ireland?",
        a: "Register at app.treatflow.io and start a 14-day free trial. No credit card required. Available worldwide.",
      },
    ]),
  },
};

/* -------------------------------------------------------------------------- */
/* CA – en-CA                                                                 */
/* -------------------------------------------------------------------------- */

const caHomePage: HomePageIntlContent = {
  locale: "ca",
  earlyAccessHref: "https://app.treatflow.io/auth/register?lang=en",
  pricingHref: "/ca/pricing",
  hero: {
    eyebrow: "For salons and aesthetic clinics in Canada",
    titleLead: "Cut no-shows,",
    titleHighlight: "grow revenue",
    titleTail: "and simplify consent",
    subtitle:
      "Appointments, client records, digital consent forms and treatment documentation in one clear app – built for Canadian salons and aesthetic clinics.",
    primaryCta: "Start your free trial",
    trustItems: ["No credit card", "Ready in 2 minutes", "Data migration available", "Personal support"],
    studiosLabel: "500+ studios",
    ratingValue: "4.6/5",
    image: {
      ...heroImage,
      alt: "Treatflow calendar on a laptop in a Canadian beauty salon",
    },
  },
  aiCapsules: [
    {
      question: "What is Treatflow?",
      answer:
        "Treatflow is all-in-one software for beauty salons and aesthetic clinics in Canada. It combines online booking, deposits to reduce no-shows, client records, digital consent, treatment notes and photo documentation. Hosted on EU servers. No commission on bookings. Pricing available in CAD context for Canadian studios.",
    },
    {
      question: "Who is Treatflow for?",
      answer:
        "Treatflow is for Canadian beauty salons, aesthetic clinics, med spas, laser studios and skin care businesses that want fewer no-shows, clearer privacy-aware consent workflows and structured treatment documentation.",
    },
  ],
  trustBar: [
    { icon: Lock, text: "SSL-encrypted" },
    { icon: Server, text: "EU servers" },
    { icon: Shield, text: "Daily backups" },
    { icon: ShieldCheck, text: "EU-hosted privacy controls" },
  ],
  features: {
    title: "The most important features at a glance",
    subtitle: "Everything clearly structured so you and your team can work fast.",
    ctaNote: "No credit card. Cancel anytime.",
    items: [
      { icon: CalendarDays, label: "Appointment calendar", desc: "All appointments in a clear daily and weekly view.", color: featureColors.calendar },
      { icon: Users, label: "Online booking & deposits", desc: "Clients book online; deposits help cut no-shows and protect revenue.", color: featureColors.booking },
      { icon: ClipboardCheck, label: "Consent forms", desc: "digital intake and consent for aesthetic treatments.", color: featureColors.consent },
      { icon: FileText, label: "Client records", desc: "Client data, history and notes in one place.", color: featureColors.records },
      { icon: Shield, label: "Treatment documentation", desc: "Document treatments with notes and photos.", color: featureColors.docs },
      { icon: Bell, label: "Reminders", desc: "Automatic WhatsApp and email reminders reduce no-shows.", color: featureColors.reminders },
      { icon: Workflow, label: "Digital workflows", desc: "From booking to documentation in one system.", color: featureColors.workflows },
    ],
  },
  extras: {
    title: "And Treatflow can do even more",
    subtitle: "Handy extras that make your studio day even easier – already included.",
    items: [
      { icon: BarChart3, label: "Statistics & reports", desc: "Revenue, appointments, clients and top services at a glance." },
      { icon: Mic, label: "AI dictation", desc: "Simply speak your treatment notes – the AI writes them for you." },
      { icon: Languages, label: "Multilingual booking", desc: "Your booking page in multiple languages – every client books in their own language." },
      { icon: Ticket, label: "Discount codes", desc: "Promotions and new-client codes for online booking." },
      { icon: ListChecks, label: "Tasks & team notes", desc: "Tasks with due dates, notes and assignments – with read receipts for your team." },
    ],
  },
  faqs: {
    title: "Frequently asked questions",
    pricingLinkLabel: "See pricing",
    items: [
      {
        q: "What is Treatflow?",
        a: "Treatflow is all-in-one software for beauty salons and aesthetic clinics in Canada: appointment calendar, online booking with deposit support, digital client records, digital consent forms, treatment notes, photo documentation and reminders. No commission on bookings.",
      },
      {
        q: "Who is Treatflow for?",
        a: "Treatflow is for Canadian beauty salons, aesthetic clinics, med spas, laser studios and skin care studios that want fewer no-shows and structured treatment documentation.",
      },
      {
        q: "How can I get started in Canada?",
        a: "You can register worldwide and start a 14-day free trial at app.treatflow.io – no credit card required.",
      },
      {
        q: "Is my data secure?",
        a: "Yes. Treatflow is hosted on EU servers, SSL-encrypted and backed up daily. Consent and client workflows are designed with EU-hosted privacy controls expectations in mind.",
      },
    ],
  },
  cta: {
    title: "Ready to run your salon with less effort?",
    subtitle: "Start your free trial for salons and aesthetic clinics in Canada.",
    note: "Cancel anytime. EU-hosted privacy controls. With personal support.",
  },
  schemas: {
    software: softwareSchema(
      "en-CA",
      "/ca",
      "Salon and aesthetic clinic software for Canada: appointments, deposits to reduce no-shows, client records, digital consent forms and treatment documentation. No commission on bookings."
    ),
    faq: faqSchema("en-CA", [
      {
        q: "What is Treatflow?",
        a: "Treatflow is software for beauty salons and aesthetic clinics in Canada with an appointment calendar, online booking, deposits, client records, digital consent forms, treatment documentation and reminders. No commission on bookings.",
      },
      {
        q: "How can I get started in Canada?",
        a: "Register at app.treatflow.io and start a 14-day free trial. No credit card required. Available worldwide.",
      },
    ]),
  },
};

/* -------------------------------------------------------------------------- */
/* AU – en-AU                                                                 */
/* -------------------------------------------------------------------------- */

const auHomePage: HomePageIntlContent = {
  locale: "au",
  earlyAccessHref: "https://app.treatflow.io/auth/register?lang=en",
  pricingHref: "/au/pricing",
  hero: {
    eyebrow: "For salons, spas and aesthetic clinics in Australia",
    titleLead: "Cut no-shows,",
    titleHighlight: "protect revenue",
    titleTail: "and organise consent",
    subtitle:
      "Appointments, GST-aware deposits, client records, digital consent forms and treatment documentation in one clear app – organised for Australian beauty businesses.",
    primaryCta: "Start your free trial",
    trustItems: ["No credit card", "Ready in 2 minutes", "Data migration available", "Personal support"],
    studiosLabel: "500+ studios",
    ratingValue: "4.6/5",
    image: {
      ...heroImage,
      alt: "Treatflow calendar on a laptop in an Australian beauty salon",
    },
  },
  aiCapsules: [
    {
      question: "What is Treatflow?",
      answer:
        "Treatflow is all-in-one software for salons, spas and aesthetic clinics in Australia. It combines online booking, GST-aware deposits to reduce no-shows, client records, digital consent forms, treatment notes and photo documentation. Hosted on EU servers. No commission on bookings.",
    },
    {
      question: "Who is Treatflow for?",
      answer:
        "Treatflow is for Australian beauty salons, day spas, aesthetic clinics, laser studios and skin clinics that want fewer no-shows, organised consent workflows and structured treatment documentation.",
    },
  ],
  trustBar: [
    { icon: Lock, text: "SSL-encrypted" },
    { icon: Server, text: "EU servers" },
    { icon: Shield, text: "Daily backups" },
    { icon: ShieldCheck, text: "privacy-aware" },
  ],
  features: {
    title: "The most important features at a glance",
    subtitle: "Everything clearly organised so you and your team can work fast.",
    ctaNote: "No credit card. Cancel anytime.",
    items: [
      { icon: CalendarDays, label: "Appointment calendar", desc: "All appointments in a clear daily and weekly view.", color: featureColors.calendar },
      { icon: Users, label: "Online booking & deposits", desc: "Clients book online; GST-aware deposits help cut no-shows.", color: featureColors.booking },
      { icon: ClipboardCheck, label: "Consent forms", desc: "Digital intake and consent forms – privacy-aware.", color: featureColors.consent },
      { icon: FileText, label: "Client records", desc: "Client data, history and notes in one place.", color: featureColors.records },
      { icon: Shield, label: "Treatment documentation", desc: "Document treatments with notes and photos.", color: featureColors.docs },
      { icon: Bell, label: "Reminders", desc: "Automatic WhatsApp and email reminders reduce no-shows.", color: featureColors.reminders },
      { icon: Workflow, label: "Digital workflows", desc: "From booking to documentation in one system.", color: featureColors.workflows },
    ],
  },
  extras: {
    title: "And Treatflow can do even more",
    subtitle: "Handy extras that make your studio day even easier – already included.",
    items: [
      { icon: BarChart3, label: "Statistics & reports", desc: "Revenue, appointments, clients and top services at a glance." },
      { icon: Mic, label: "AI dictation", desc: "Simply speak your treatment notes – the AI writes them for you." },
      { icon: Languages, label: "Multilingual booking", desc: "Your booking page in multiple languages – every client books in their own language." },
      { icon: Ticket, label: "Discount codes", desc: "Promotions and new-client codes for online booking." },
      { icon: ListChecks, label: "Tasks & team notes", desc: "Tasks with due dates, notes and assignments – with read receipts for your team." },
    ],
  },
  faqs: {
    title: "Frequently asked questions",
    pricingLinkLabel: "See pricing",
    items: [
      {
        q: "What is Treatflow?",
        a: "Treatflow is all-in-one software for salons, spas and aesthetic clinics in Australia: appointment calendar, online booking with GST-aware deposits, digital client records, digital consent forms, treatment notes, photo documentation and reminders. No commission on bookings.",
      },
      {
        q: "Who is Treatflow for?",
        a: "Treatflow is for Australian beauty salons, spas, aesthetic clinics, laser studios and skin clinics that want fewer no-shows and organised digital workflows.",
      },
      {
        q: "How can I get started in Australia?",
        a: "You can register worldwide and start a 14-day free trial at app.treatflow.io – no credit card required.",
      },
      {
        q: "Is my data secure?",
        a: "Yes. Treatflow is hosted on EU servers, SSL-encrypted and backed up daily. Consent and client workflows are designed with strong privacy controls in mind.",
      },
    ],
  },
  cta: {
    title: "Ready to protect revenue and cut no-shows?",
    subtitle: "Start your free trial for salons and aesthetic clinics in Australia.",
    note: "Cancel anytime. privacy-aware. With personal support.",
  },
  schemas: {
    software: softwareSchema(
      "en-AU",
      "/au",
      "Salon and aesthetic clinic software for Australia: appointments, GST-aware deposits to reduce no-shows, client records, digital consent forms and treatment documentation. No commission on bookings."
    ),
    faq: faqSchema("en-AU", [
      {
        q: "What is Treatflow?",
        a: "Treatflow is software for salons, spas and aesthetic clinics in Australia with an appointment calendar, online booking, GST-aware deposits, client records, digital consent forms, treatment documentation and reminders. No commission on bookings.",
      },
      {
        q: "How can I get started in Australia?",
        a: "Register at app.treatflow.io and start a 14-day free trial. No credit card required. Available worldwide.",
      },
    ]),
  },
};

/* -------------------------------------------------------------------------- */
/* AE – en-AE (UAE)                                                           */
/* -------------------------------------------------------------------------- */

const aeHomePage: HomePageIntlContent = {
  locale: "ae",
  earlyAccessHref: "https://app.treatflow.io/auth/register?lang=en",
  pricingHref: "/ae/pricing",
  hero: {
    eyebrow: "For premium salons and spas in the UAE",
    titleLead: "Elevate your",
    titleHighlight: "studio operations",
    titleTail: "across Dubai & Abu Dhabi",
    subtitle:
      "Appointments, client records, consent forms and treatment documentation in one refined app – built for premium salons and spas in Dubai, Abu Dhabi and across the UAE. VAT-aware studio management in AED.",
    primaryCta: "Start your free trial",
    trustItems: ["No credit card", "Ready in 2 minutes", "Data migration available", "Personal support"],
    studiosLabel: "500+ studios",
    ratingValue: "4.6/5",
    image: {
      ...heroImage,
      alt: "Treatflow calendar on a laptop in a premium Dubai beauty salon",
    },
  },
  aiCapsules: [
    {
      question: "What is Treatflow?",
      answer:
        "Treatflow is premium all-in-one software for salons and spas in the United Arab Emirates. It combines online booking, client records, digital consent forms, treatment notes, photo documentation and reminders. VAT-aware studio management with AED pricing context. Hosted on EU servers. No commission on bookings.",
    },
    {
      question: "Who is Treatflow for?",
      answer:
        "Treatflow is for premium beauty salons, day spas, aesthetic clinics and luxury wellness studios in Dubai, Abu Dhabi and across the UAE that want polished client journeys, fewer no-shows and structured treatment documentation.",
    },
  ],
  trustBar: [
    { icon: Lock, text: "SSL-encrypted" },
    { icon: Server, text: "EU servers" },
    { icon: Shield, text: "Daily backups" },
    { icon: ShieldCheck, text: "VAT-aware operations" },
  ],
  features: {
    title: "The most important features at a glance",
    subtitle: "Everything clearly structured so your team delivers a premium experience.",
    ctaNote: "No credit card. Cancel anytime.",
    items: [
      { icon: CalendarDays, label: "Appointment calendar", desc: "All appointments in a clear daily and weekly view.", color: featureColors.calendar },
      { icon: Users, label: "Online booking", desc: "Clients book themselves; deposits help reduce no-shows.", color: featureColors.booking },
      { icon: ClipboardCheck, label: "Consent forms", desc: "Digital intake and consent forms, completed before the visit.", color: featureColors.consent },
      { icon: FileText, label: "Client records", desc: "Client data, history and notes in one place.", color: featureColors.records },
      { icon: Shield, label: "Treatment documentation", desc: "Document treatments with notes and photos.", color: featureColors.docs },
      { icon: Bell, label: "Reminders", desc: "Automatic WhatsApp and email reminders reduce no-shows.", color: featureColors.reminders },
      { icon: Workflow, label: "Digital workflows", desc: "From booking to documentation in one system.", color: featureColors.workflows },
    ],
  },
  extras: {
    title: "And Treatflow can do even more",
    subtitle: "Refined extras that make your studio day smoother – already included.",
    items: [
      { icon: BarChart3, label: "Statistics & reports", desc: "Revenue, appointments, clients and top services at a glance." },
      { icon: Mic, label: "AI dictation", desc: "Simply speak your treatment notes – the AI writes them for you." },
      { icon: Languages, label: "Multilingual booking", desc: "Your booking page in multiple languages – ideal for Dubai's international clientele." },
      { icon: Ticket, label: "Discount codes", desc: "Promotions and new-client codes for online booking." },
      { icon: ListChecks, label: "Tasks & team notes", desc: "Tasks with due dates, notes and assignments – with read receipts for your team." },
    ],
  },
  faqs: {
    title: "Frequently asked questions",
    pricingLinkLabel: "See pricing",
    items: [
      {
        q: "What is Treatflow?",
        a: "Treatflow is premium all-in-one software for salons and spas in the UAE: appointment calendar, digital client records, online booking, consent forms, treatment notes, photo documentation and reminders. VAT-aware studio management. No commission on bookings.",
      },
      {
        q: "Who is Treatflow for?",
        a: "Treatflow is for premium beauty salons, spas, aesthetic clinics and wellness studios in Dubai, Abu Dhabi and across the United Arab Emirates.",
      },
      {
        q: "How can I get started in the UAE?",
        a: "You can register worldwide and start a 14-day free trial at app.treatflow.io – no credit card required.",
      },
      {
        q: "Is my data secure?",
        a: "Yes. Treatflow is hosted on EU servers, SSL-encrypted and backed up daily – with VAT-aware studio operations suited to UAE businesses.",
      },
    ],
  },
  cta: {
    title: "Ready to elevate your salon operations?",
    subtitle: "Start your free trial for premium salons and spas in Dubai, Abu Dhabi and the UAE.",
    note: "Cancel anytime. VAT-aware. With personal support.",
  },
  schemas: {
    software: softwareSchema(
      "en-AE",
      "/ae",
      "Premium salon and spa software for the UAE: appointments, client records, consent forms and treatment documentation for Dubai and Abu Dhabi. VAT-aware studio management in AED. No commission on bookings."
    ),
    faq: faqSchema("en-AE", [
      {
        q: "What is Treatflow?",
        a: "Treatflow is premium software for salons and spas in the United Arab Emirates with an appointment calendar, digital client records, online booking, consent forms, treatment documentation and reminders. No commission on bookings.",
      },
      {
        q: "How can I get started in the UAE?",
        a: "Register at app.treatflow.io and start a 14-day free trial. No credit card required. Available worldwide.",
      },
    ]),
  },
};

/* -------------------------------------------------------------------------- */
/* NL – nl-NL                                                                 */
/* -------------------------------------------------------------------------- */

const nlHomePage: HomePageIntlContent = {
  locale: "nl",
  earlyAccessHref: "https://app.treatflow.io/auth/register?lang=en",
  pricingHref: "/nl/pricing",
  hero: {
    eyebrow: "Voor kappers, schoonheidssalons & spa's in Nederland",
    titleLead: "Stop met",
    titleHighlight: "papierchaos",
    titleTail: "en no-shows",
    subtitle:
      "Afspraken, klantendossiers, toestemmingsformulieren en behandeldocumentatie in één overzichtelijke app – gemaakt voor kappers, schoonheid en spa in Nederland. Minder no-shows met aanbetalingen.",
    primaryCta: "Gratis proberen",
    trustItems: ["Geen creditcard", "Klaar in 2 minuten", "Datamigratie mogelijk", "Persoonlijke support"],
    studiosLabel: "500+ studio's",
    ratingValue: "4.6/5",
    image: {
      ...heroImage,
      alt: "Treatflow-agenda op een laptop in een Nederlands schoonheidssalon",
    },
  },
  aiCapsules: [
    {
      question: "Wat is Treatflow?",
      answer:
        "Treatflow is alles-in-één software voor kappers, schoonheidssalons, spa's en esthetische klinieken in Nederland. Het combineert online boeken, aanbetalingen tegen no-shows, klantendossiers, GDPR-conforme toestemmingsformulieren, behandelnotities en fotodocumentatie. Gehost op EU-servers. Geen commissie op boekingen.",
    },
    {
      question: "Voor wie is Treatflow?",
      answer:
        "Treatflow is voor kapperszaken, schoonheidssalons, spa's, laserstudio's en esthetische praktijken in Nederland die minder no-shows, duidelijke toestemmingsprocessen en gestructureerde behandeldocumentatie willen.",
    },
  ],
  trustBar: [
    { icon: Lock, text: "SSL-versleuteld" },
    { icon: Server, text: "EU-servers (GDPR)" },
    { icon: Shield, text: "Dagelijkse backups" },
    { icon: ShieldCheck, text: "GDPR-klaar" },
  ],
  features: {
    title: "De belangrijkste functies in één oogopslag",
    subtitle: "Alles overzichtelijk gestructureerd zodat jij en je team snel werken.",
    ctaNote: "Geen creditcard. Altijd opzegbaar.",
    items: [
      { icon: CalendarDays, label: "Afspraakagenda", desc: "Alle afspraken in een duidelijke dag- en weekweergave.", color: featureColors.calendar },
      { icon: Users, label: "Online boeken & aanbetalingen", desc: "Klanten boeken zelf; aanbetalingen verminderen no-shows.", color: featureColors.booking },
      { icon: ClipboardCheck, label: "Toestemmingsformulieren", desc: "Digitale anamnese en toestemming, vooraf ingevuld – GDPR-klaar.", color: featureColors.consent },
      { icon: FileText, label: "Klantendossiers", desc: "Klantgegevens, historie en notities op één plek.", color: featureColors.records },
      { icon: Shield, label: "Behandeldocumentatie", desc: "Documenteer behandelingen met notities en foto's.", color: featureColors.docs },
      { icon: Bell, label: "Herinneringen", desc: "Automatische WhatsApp- en e-mailherinneringen verminderen no-shows.", color: featureColors.reminders },
      { icon: Workflow, label: "Digitale workflows", desc: "Van boeking tot documentatie in één systeem.", color: featureColors.workflows },
    ],
  },
  extras: {
    title: "En Treatflow kan nog meer",
    subtitle: "Handige extras die je studiodag makkelijker maken – al inbegrepen.",
    items: [
      { icon: BarChart3, label: "Statistieken & rapporten", desc: "Omzet, afspraken, klanten en topservices in één oogopslag." },
      { icon: Mic, label: "AI-dictee", desc: "Spreek je behandelnotities in – de AI schrijft ze voor je." },
      { icon: Languages, label: "Meertalig boeken", desc: "Je boekingspagina in meerdere talen – elke klant boekt in de eigen taal." },
      { icon: Ticket, label: "Kortingscodes", desc: "Acties en codes voor nieuwe klanten bij online boeken." },
      { icon: ListChecks, label: "Taken & teamnotities", desc: "Taken met deadlines, notities en toewijzingen – met leesbevestiging." },
    ],
  },
  faqs: {
    title: "Veelgestelde vragen",
    pricingLinkLabel: "Bekijk prijzen",
    items: [
      {
        q: "Wat is Treatflow?",
        a: "Treatflow is alles-in-één software voor kappers, schoonheidssalons en spa's in Nederland: afspraakagenda, digitale klantendossiers, online boeken met aanbetalingen, GDPR-conforme toestemmingsformulieren, behandelnotities, fotodocumentatie en herinneringen. Geen commissie op boekingen.",
      },
      {
        q: "Voor wie is Treatflow?",
        a: "Treatflow is voor kapperszaken, schoonheidssalons, spa's, laserstudio's en esthetische praktijken in Nederland die gestructureerde digitale workflows willen – van boeking tot behandeldocumentatie.",
      },
      {
        q: "Hoe kan ik starten in Nederland?",
        a: "Je kunt je direct registreren en 14 dagen gratis starten – geen creditcard nodig.",
      },
      {
        q: "Zijn mijn gegevens veilig?",
        a: "Ja. Treatflow draait op EU-servers, is GDPR-conform, SSL-versleuteld en wordt dagelijks geback-upt.",
      },
    ],
  },
  cta: {
    title: "Klaar om je salon met minder moeite te runnen?",
    subtitle: "Start 14 dagen gratis – geen creditcard nodig.",
    note: "Altijd opzegbaar. GDPR-conform. Met persoonlijke support.",
  },
  schemas: {
    software: softwareSchema(
      "nl-NL",
      "/nl",
      "Salonsoftware voor kappers, schoonheidssalons en spa's in Nederland: afspraken, aanbetalingen tegen no-shows, klantendossiers, GDPR-conforme toestemmingsformulieren en behandeldocumentatie. Geen commissie op boekingen."
    ),
    faq: faqSchema("nl-NL", [
      {
        q: "Wat is Treatflow?",
        a: "Treatflow is software voor kappers, schoonheidssalons en spa's in Nederland met een afspraakagenda, digitale klantendossiers, online boeken, aanbetalingen, GDPR-conforme toestemmingsformulieren, behandeldocumentatie en herinneringen. Geen commissie op boekingen.",
      },
      {
        q: "Hoe kan ik starten in Nederland?",
        a: "Je kunt je direct registreren en 14 dagen gratis starten – geen creditcard nodig.",
      },
    ]),
  },
};

/* -------------------------------------------------------------------------- */
/* FI – fi-FI                                                                 */
/* -------------------------------------------------------------------------- */

const fiHomePage: HomePageIntlContent = {
  locale: "fi",
  earlyAccessHref: "https://app.treatflow.io/auth/register?lang=en",
  pricingHref: "/fi/pricing",
  hero: {
    eyebrow: "Kauneushoitoloille ja estetiikkaklinikoille Suomessa",
    titleLead: "Lopeta",
    titleHighlight: "paperikaaos",
    titleTail: "ja peruuttamatta jääneet ajat",
    subtitle:
      "Ajanvaraus, asiakaskortistot, suostumuslomakkeet ja hoitodokumentointi yhdessä selkeässä sovelluksessa – suunniteltu Suomen kauneushoitoloille ja estetiikkaklinikoille. GDPR-valmis.",
    primaryCta: "Aloita ilmainen kokeilu",
    trustItems: ["Ei luottokorttia", "Valmis 2 minuutissa", "Datasiirto mahdollinen", "Henkilökohtainen tuki"],
    studiosLabel: "500+ studioa",
    ratingValue: "4.6/5",
    image: {
      ...heroImage,
      alt: "Treatflow-kalenteri kannettavalla tietokoneella suomalaisessa kauneushoitolassa",
    },
  },
  aiCapsules: [
    {
      question: "Mikä on Treatflow?",
      answer:
        "Treatflow on all-in-one-ohjelmisto Suomen kauneushoitoloille, spa-keskuksille ja estetiikkaklinikoille. Se yhdistää verkkoajanvarauksen, asiakaskortistot, GDPR-mukaiset suostumuslomakkeet, hoitomerkinnät ja valokuvadokumentoinnin. Palvelimet EU:ssa. Ei provisiota varauksista.",
    },
    {
      question: "Kenelle Treatflow on tarkoitettu?",
      answer:
        "Treatflow on tarkoitettu Suomen kauneushoitoloille, estetiikkaklinikoille, laserstudioille ja ihonhoitostudioille, jotka haluavat vähemmän hallinnointia, paremman asiakaskokemuksen ja jäsennellyn hoitodokumentoinnin.",
    },
  ],
  trustBar: [
    { icon: Lock, text: "SSL-salattu" },
    { icon: Server, text: "EU-palvelimet (GDPR)" },
    { icon: Shield, text: "Päivittäiset varmuuskopiot" },
    { icon: ShieldCheck, text: "GDPR-valmis" },
  ],
  features: {
    title: "Tärkeimmät ominaisuudet yhdellä silmäyksellä",
    subtitle: "Kaikki selkeästi jäsenneltynä, jotta sinä ja tiimisi työskentelette nopeasti.",
    ctaNote: "Ei luottokorttia. Peru milloin tahansa.",
    items: [
      { icon: CalendarDays, label: "Ajanvarauskalenteri", desc: "Kaikki ajat selkeässä päivä- ja viikkonäkymässä.", color: featureColors.calendar },
      { icon: Users, label: "Verkkoajanvaraus", desc: "Asiakkaat varaavat itse – ennakkomaksut vähentävät no-show'ta.", color: featureColors.booking },
      { icon: ClipboardCheck, label: "Suostumuslomakkeet", desc: "Digitaalinen anamneesi ja suostumus etukäteen – GDPR-valmis.", color: featureColors.consent },
      { icon: FileText, label: "Asiakaskortistot", desc: "Asiakastiedot, historia ja muistiinpanot yhdessä paikassa.", color: featureColors.records },
      { icon: Shield, label: "Hoitodokumentointi", desc: "Dokumentoi hoidot muistiinpanoilla ja valokuvilla.", color: featureColors.docs },
      { icon: Bell, label: "Muistutukset", desc: "Automaattiset WhatsApp- ja sähköpostimuistutukset vähentävät no-show'ta.", color: featureColors.reminders },
      { icon: Workflow, label: "Digitaaliset työnkulut", desc: "Varauksesta dokumentointiin yhdessä järjestelmässä.", color: featureColors.workflows },
    ],
  },
  extras: {
    title: "Ja Treatflow osaa vielä enemmän",
    subtitle: "Käytännöllisiä lisäominaisuuksia arkeen – jo mukana.",
    items: [
      { icon: BarChart3, label: "Tilastot ja raportit", desc: "Liikevaihto, ajat, asiakkaat ja suosituimmat palvelut yhdellä silmäyksellä." },
      { icon: Mic, label: "AI-sanelu", desc: "Sanele hoitomerkinnät – AI kirjoittaa ne puolestasi." },
      { icon: Languages, label: "Monikielinen ajanvaraus", desc: "Varaussivu useilla kielillä – jokainen asiakas varaa omalla kielellään." },
      { icon: Ticket, label: "Alennuskoodit", desc: "Kampanjat ja uuden asiakkaan koodit verkkoajanvaraukseen." },
      { icon: ListChecks, label: "Tehtävät ja tiimimuistiinpanot", desc: "Tehtävät määräajoilla, muistiinpanoilla ja vastuilla – lukukuittauksilla." },
    ],
  },
  faqs: {
    title: "Usein kysytyt kysymykset",
    pricingLinkLabel: "Katso hinnat",
    items: [
      {
        q: "Mikä on Treatflow?",
        a: "Treatflow on all-in-one-ohjelmisto Suomen kauneushoitoloille ja estetiikkaklinikoille: ajanvarauskalenteri, digitaaliset asiakaskortistot, verkkoajanvaraus, GDPR-mukaiset suostumuslomakkeet, hoitomerkinnät, valokuvadokumentointi ja muistutukset. Ei provisiota varauksista.",
      },
      {
        q: "Kenelle Treatflow on tarkoitettu?",
        a: "Treatflow on tarkoitettu Suomen kauneushoitoloille, estetiikkaklinikoille, laserstudioille ja ihonhoitostudioille, jotka haluavat jäsennellyt digitaaliset työnkulut – varauksesta hoitodokumentointiin.",
      },
      {
        q: "Miten aloitan Suomessa?",
        a: "Voit rekisteröityä suoraan ja aloittaa 14 päivän ilmaisen kokeilun – luottokorttia ei tarvita.",
      },
      {
        q: "Onko tietoni turvassa?",
        a: "Kyllä. Treatflow toimii EU-palvelimilla, on GDPR-mukainen, SSL-salattu ja varmuuskopioidaan päivittäin.",
      },
    ],
  },
  cta: {
    title: "Valmis pyörittämään hoitolaa vähemmällä vaivalla?",
    subtitle: "Aloita 14 päivän ilmainen kokeilu – ei luottokorttia.",
    note: "Peru milloin tahansa. GDPR-mukainen. Henkilökohtaisella tuella.",
  },
  schemas: {
    software: softwareSchema(
      "fi-FI",
      "/fi",
      "Kauneushoitolan ohjelmisto Suomeen: ajanvaraus, asiakaskortistot, GDPR-mukaiset suostumuslomakkeet ja hoitodokumentointi. Ei provisiota varauksista."
    ),
    faq: faqSchema("fi-FI", [
      {
        q: "Mikä on Treatflow?",
        a: "Treatflow on ohjelmisto Suomen kauneushoitoloille ja estetiikkaklinikoille ajanvarauskalenterilla, digitaalisilla asiakaskortistoilla, verkkoajanvarauksella, GDPR-mukaisilla suostumuslomakkeilla, hoitodokumentoinnilla ja muistutuksilla. Ei provisiota varauksista.",
      },
      {
        q: "Miten aloitan Suomessa?",
        a: "Voit rekisteröityä suoraan ja aloittaa 14 päivän ilmaisen kokeilun – luottokorttia ei tarvita.",
      },
    ]),
  },
};

/* -------------------------------------------------------------------------- */
/* Exports                                                                    */
/* -------------------------------------------------------------------------- */

/* -------------------------------------------------------------------------- */
/* TR – Türkiye                                                               */
/* -------------------------------------------------------------------------- */

const trHomeFaqs = [
  {
    q: "Treatflow nedir?",
    a: "Treatflow, güzellik salonları ve medikal estetik merkezleri için işletme yönetim yazılımıdır. Randevu takvimi, komisyonsuz online randevu, müşteri takibi, dijital onam formları, işlem notları, öncesi-sonrası fotoğraflar ve otomatik hatırlatmalar tek uygulamada birleşir. Avusturya'da geliştirilir; veriler KVKK kapsamındaki süreçlerle AB sunucularında saklanır.",
  },
  {
    q: "Türkiye'de kullanabilir miyim?",
    a: "Evet. Treatflow Türkiye'deki güzellik salonları ve estetik klinikleri için hazırdır. Türk Lirası fiyatlandırma, Türkçe arayüz ve Türkçe destek sunuyoruz. Müşteri verileri KVKK kapsamında AB sunucularında tutulur.",
  },
  {
    q: "Randevu başına komisyon alıyor musunuz?",
    a: "Hayır. Treatflow bir pazaryeri değil, işletmenizin kendi yazılımıdır. Müşteri verileriniz sizin kontrolünüzde kalır; sabit aylık abonelik ödersiniz. Online randevu başına komisyon yoktur.",
  },
  {
    q: "Hangi işletmeler için uygun?",
    a: "Güzellik salonları, medikal estetik merkezleri, lazer epilasyon merkezleri, kalıcı makyaj, protez tırnak ve kirpik işletmeleri ile spa ve masaj merkezleri.",
  },
  {
    q: "Ücretsiz deneme ne kadar?",
    a: "14 gün ücretsiz deneme. Kredi kartı gerekmez, taahhüt yoktur. İstediğiniz zaman iptal edebilirsiniz.",
  },
  {
    q: "Treatflow ne kadar?",
    a: "İlk 100 işletme için lansman fiyatları Basic pakette aylık 1.490 TL, Booking pakette aylık 1.990 TL'dir. Randevu başına komisyon yoktur.",
  },
];

const trHomePage: HomePageIntlContent = {
  locale: "tr",
  earlyAccessHref: "https://app.treatflow.io/auth/register?lang=tr",
  pricingHref: "/tr/fiyatlar",
  hero: {
    eyebrow: "Güzellik salonları ve medikal estetik klinikleri için",
    titleLead: "Randevu, müşteri takibi ve",
    titleHighlight: "dijital onam",
    titleTail: "tek uygulamada",
    subtitle:
      "Güzellik salonları, medikal estetik ve lazer epilasyon merkezleri için uçtan uca işletme yönetim yazılımı. 7/24 online randevu, müşteri kaydı, onam formları, işlem dokümantasyonu ve otomatik hatırlatmalar. Pazaryeri komisyonu yok.",
    primaryCta: "Ücretsiz deneyin",
    trustItems: ["Kredi kartı gerekmez", "Hızlı kurulum", "Veri aktarımı desteği", "Türkçe destek"],
    studiosLabel: "Dünya genelinde 500+ işletme",
    ratingValue: "4.6/5",
    image: {
      src: "/images/lifestyle/hero-startseite-tr.png",
      alt: "Treatflow güzellik merkezi yazılımında randevu, müşteri kaydı ve dijital onam ekranları",
    },
  },
  aiCapsules: [
    {
      question: "Treatflow nedir?",
      answer:
        "Treatflow, Türkiye'deki güzellik salonları, medikal estetik ve lazer epilasyon merkezleri için işletme yönetim yazılımıdır. Online randevu, müşteri takibi, dijital onam formları, işlem dokümantasyonu ve öncesi-sonrası fotoğraflar tek panelde birleşir. Veriler KVKK kapsamındaki süreçlerle AB sunucularında saklanır.",
    },
    {
      question: "Treatflow kimler için?",
      answer:
        "Treatflow; randevu, müşteri takibi, dijital onam ve işlem dokümantasyonunu birlikte yönetmek isteyen güzellik salonları, medikal estetik merkezleri, lazer epilasyon işletmeleri, kalıcı makyaj uzmanları ve cilt bakım merkezleri içindir.",
    },
  ],
  trustBar: [
    { icon: Lock, text: "SSL şifreleme" },
    { icon: Server, text: "AB sunucuları" },
    { icon: Shield, text: "Günlük yedekleme" },
    { icon: ShieldCheck, text: "KVKK kapsamında süreçler" },
  ],
  features: {
    title: "İşletmenizin ihtiyaç duyduğu temel süreçler tek ekranda",
    subtitle: "Takvimden müşteri kaydına, onamdan hatırlatmaya kadar – ekibiniz her şeyi hızlı bulur.",
    ctaNote: "Kredi kartı gerekmez. Taahhüt yok, istediğiniz zaman iptal edin.",
    items: [
      { icon: CalendarDays, label: "Randevu takvimi", desc: "Tüm randevular gün, hafta ve ay görünümünde. Personel bazlı planlama.", color: featureColors.calendar },
      { icon: Users, label: "Online randevu", desc: "Instagram, Google ve web siteniz üzerinden 7/24 randevu alın. Komisyon yok.", color: featureColors.booking },
      { icon: ClipboardCheck, label: "Onam formları", desc: "Dijital anamnez ve onam – müşteri gelmeden imzalı.", color: featureColors.consent },
      { icon: FileText, label: "Müşteri takibi", desc: "Kart, geçmiş, notlar ve fotoğraflar tek yerde.", color: featureColors.records },
      { icon: Shield, label: "İşlem kayıtları", desc: "Seans notları, parametreler ve öncesi-sonrası fotoğraflar.", color: featureColors.docs },
      { icon: Bell, label: "Hatırlatmalar", desc: "WhatsApp ve e-posta hatırlatmalarıyla unutulan randevuları ve gelmeme oranını azaltın.", color: featureColors.reminders },
      { icon: Workflow, label: "Tek iş akışı", desc: "Randevudan onama, işlem kaydına kadar her şey aynı sistemde.", color: featureColors.workflows },
    ],
  },
  extras: {
    title: "Treatflow ile daha fazlası",
    subtitle: "Gününüzü kolaylaştıran ekstra özellikler – pakete dahil.",
    items: [
      { icon: BarChart3, label: "Raporlar ve ciro", desc: "Gelir, randevu doluluğu, müşteri hareketleri ve en çok satılan hizmetler tek bakışta." },
      { icon: Mic, label: "Sesli not", desc: "İşlem notlarını konuşarak yazın – Treatflow metne çevirir." },
      { icon: Languages, label: "Çok dilli randevu sayfası", desc: "Müşterileriniz randevu sayfasını kendi dillerinde görür." },
      { icon: Ticket, label: "İndirim kodları", desc: "Online randevuda kampanya ve yeni müşteri kodları." },
      { icon: ListChecks, label: "Ekip notları ve görevler", desc: "Son tarih, sorumlu kişi ve okundu bilgisiyle ekip aynı kaydı görür." },
    ],
  },
  cta: {
    title: "Salonunuzu bugün dijitalleştirin",
    subtitle: "Treatflow'u 14 gün ücretsiz deneyin. Kredi kartı gerekmez, taahhüt yok.",
    note: "14 gün ücretsiz deneme · Kredi kartı gerekmez · İstediğiniz zaman iptal edin",
  },
  faqs: {
    title: "Sıkça sorulan sorular",
    pricingLinkLabel: "Fiyatları gör",
    items: trHomeFaqs,
  },
  schemas: {
    software: {
      ...softwareSchema(
        "tr",
        "/tr",
        "Türkiye'deki güzellik salonları ve medikal estetik klinikleri için salon yönetim yazılımı: online randevu, müşteri takibi, dijital onam formları ve işlem kayıtları."
      ),
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "TRY",
        lowPrice: "1490",
        highPrice: "1990",
        offerCount: "2",
      },
    },
    faq: faqSchema("tr", trHomeFaqs),
  },
};

export const countryHomePages: Record<
  Exclude<CountryHomeMarket, "en">,
  HomePageIntlContent
> = {
  tr: trHomePage,
  us: usHomePage,
  uk: ukHomePage,
  ie: ieHomePage,
  ca: caHomePage,
  au: auHomePage,
  ae: aeHomePage,
  nl: nlHomePage,
  fi: fiHomePage,
};

/** Generische englische Homepage (nicht laenderbezogen). */
function englishHomePage(): HomePageIntlContent {
  const faqs = [
    {
      q: "What is Treatflow?",
      a: "Treatflow is all-in-one beauty salon software for salons and aesthetic clinics. It combines an appointment calendar, online booking without commission, digital client records, consent forms, treatment notes, photo documentation and reminders in one app. Made in Austria, hosted on EU servers.",
    },
    {
      q: "Is Treatflow beauty salon software without booking commission?",
      a: "Yes. Treatflow is studio software, not a marketplace. You keep your client data and pay a transparent monthly fee. There is no commission per booking.",
    },
    {
      q: "Who is Treatflow for?",
      a: "Treatflow is for beauty salons, aesthetic clinics, laser studios, permanent makeup studios, nail and lash studios, spas and massage practices that want fewer no-shows, GDPR-ready consent workflows and structured treatment documentation.",
    },
    {
      q: "Does Treatflow include digital consent forms for aesthetic clinics?",
      a: "Yes. Clients can complete intake and consent forms on their phone before the visit. Answers are stored on the client record, with signatures where required.",
    },
    {
      q: "Can laser hair removal studios document treatments in Treatflow?",
      a: "Yes. Treatment documentation includes parameters, notes and before/after photos. Studios in Germany and Austria can also use NiSV-style consultation protocols.",
    },
    {
      q: "Are digital client records GDPR compliant?",
      a: "Treatflow is hosted on EU servers in Frankfurt, uses SSL encryption and daily backups. Client records, forms and documentation stay in one system designed for GDPR.",
    },
    {
      q: "How much does Treatflow cost?",
      a: "Basic starts at €39/month for client records, forms and documentation. Booking starts at €59/month and adds calendar, online booking and reminders. 14-day free trial, no credit card required.",
    },
    {
      q: "How can I get started?",
      a: "Register at app.treatflow.io and start a 14-day free trial. No credit card required. Cancel anytime.",
    },
  ];

  return {
    locale: "en",
    earlyAccessHref: APP_REGISTER_BY_MARKET.en,
    pricingHref: "/en/pricing",
    hero: {
      eyebrow: "For beauty salons and aesthetic clinics",
      titleLead: "Cut no-shows,",
      titleHighlight: "keep your clients",
      titleTail: "and skip the paperwork",
      subtitle:
        "Appointments, online booking without commission, client records, consent forms and treatment documentation – all in one clear app. Built in Austria for studios worldwide.",
      primaryCta: "Start free trial",
      trustItems: ["No credit card", "Ready in 2 minutes", "Data migration available", "Personal support"],
      studiosLabel: "500+ studios",
      ratingValue: "4.6/5",
      image: {
        ...heroImage,
        alt: "Treatflow appointment calendar open on a laptop in a modern beauty studio",
      },
    },
    aiCapsules: [
      {
        question: "What is Treatflow?",
        answer:
          "Treatflow is all-in-one software for beauty salons and aesthetic clinics. Appointment calendar, online booking with no commission, client records, digital consent forms, treatment notes and photo documentation. Hosted in the EU. 14-day free trial.",
      },
      {
        question: "Does Treatflow charge a booking commission?",
        answer:
          "No. Treatflow is not a marketplace. Studios pay a fixed monthly plan (Basic from €39, Booking from €59) and keep 100% of their booking revenue.",
      },
    ],
    trustBar: [
      { icon: Lock, text: "SSL-encrypted" },
      { icon: Server, text: "EU servers" },
      { icon: Shield, text: "Daily backups" },
      { icon: ShieldCheck, text: "GDPR-ready consent" },
    ],
    features: {
      title: "The most important features at a glance",
      subtitle: "Everything clearly structured so you and your team can work fast.",
      ctaNote: "No credit card. Cancel anytime.",
      items: [
        { icon: CalendarDays, label: "Appointment calendar", desc: "Day, week and month views with staff and room columns.", color: featureColors.calendar },
        { icon: Users, label: "Online booking", desc: "Your own booking link, 24/7. No marketplace, no commission.", color: featureColors.booking },
        { icon: ClipboardCheck, label: "Consent forms", desc: "Digital intake and consent, signed on phone or in studio.", color: featureColors.consent },
        { icon: FileText, label: "Client records", desc: "History, notes, photos and forms in one GDPR-ready record.", color: featureColors.records },
        { icon: Shield, label: "Treatment documentation", desc: "Parameters, notes and before/after photos per visit.", color: featureColors.docs },
        { icon: Bell, label: "Reminders", desc: "Automatic WhatsApp and email reminders that cut no-shows.", color: featureColors.reminders },
        { icon: Workflow, label: "Digital workflows", desc: "From booking to documentation in one system.", color: featureColors.workflows },
      ],
    },
    extras: {
      title: "And Treatflow can do even more",
      subtitle: "Handy extras that make your studio day even easier – already included.",
      items: [
        { icon: BarChart3, label: "Statistics & reports", desc: "Revenue, appointments, clients and top services at a glance." },
        { icon: Mic, label: "AI dictation", desc: "Speak your treatment notes – Treatflow writes them for you." },
        { icon: Languages, label: "Multilingual booking", desc: "Clients book in their own language on your booking page." },
        { icon: Ticket, label: "Discount codes", desc: "Promotions and new-client codes for online booking." },
        { icon: ListChecks, label: "Tasks & team notes", desc: "Tasks with due dates and read receipts for your team." },
      ],
    },
    faqs: {
      title: "Frequently asked questions",
      pricingLinkLabel: "See pricing",
      items: faqs,
    },
    cta: {
      title: "Ready for calmer days and fewer no-shows?",
      subtitle: "Start Treatflow today – 14-day free trial, no credit card required.",
      note: "14-day free trial · No credit card · Cancel anytime",
    },
    schemas: {
      software: {
        ...softwareSchema(
          "en",
          "/en",
          "All-in-one beauty salon software for salons and aesthetic clinics: appointments, online booking without commission, client records, consent forms and treatment documentation. GDPR-ready EU hosting. Made in Austria."
        ),
        offers: [
          {
            "@type": "Offer",
            name: "Basic",
            price: "39",
            priceCurrency: "EUR",
            description: "Client records, forms and treatment documentation",
          },
          {
            "@type": "Offer",
            name: "Booking",
            price: "59",
            priceCurrency: "EUR",
            description: "Calendar, online booking and automatic reminders",
          },
        ],
        featureList: [
          "Appointment calendar with staff and room columns",
          "Online booking without commission",
          "Digital client records",
          "Consent and intake forms",
          "Treatment documentation with photos",
          "WhatsApp and email reminders",
        ],
      },
      faq: faqSchema("en", faqs),
    },
  };
}

function withRewrittenFaqs(
  page: HomePageIntlContent,
  market: CountryHomeMarket
): HomePageIntlContent {
  const items = page.faqs.items.map((item) => ({
    ...item,
    a: rewriteEarlyAccessAnswer(item.a, market),
  }));
  return {
    ...page,
    faqs: { ...page.faqs, items },
    schemas: {
      ...page.schemas,
      faq: faqSchema(page.locale || "en", items),
    },
  };
}

export function getCountryHomePage(market: CountryHomeMarket): HomePageIntlContent {
  if (market === "en") {
    const page = withRewrittenFaqs(englishHomePage(), "en");
    return {
      ...page,
      earlyAccessHref: APP_REGISTER_BY_MARKET.en,
      hero: {
        ...page.hero,
        primaryCta: "Start free trial",
      },
      cta: {
        ...page.cta,
        subtitle: "Start Treatflow today – 14-day free trial, no credit card required.",
        note: "14-day free trial · No credit card · Cancel anytime",
      },
    };
  }

  const page = withRewrittenFaqs(countryHomePages[market], market);
  const isNl = market === "nl";
  const isFi = market === "fi";
  const isTr = market === "tr";

  const primaryCta = isTr
    ? "Ücretsiz deneyin"
    : isNl
      ? "Gratis proberen"
      : isFi
        ? "Aloita ilmainen kokeilu"
        : "Start free trial";

  const ctaSubtitle = isTr
    ? "Treatflow'u hemen deneyin – 14 gün ücretsiz, kredi kartı gerekmez."
    : isNl
      ? "Start direct met Treatflow – 14 dagen gratis, geen creditcard."
      : isFi
        ? "Aloita Treatflow suoraan – 14 päivää ilmaiseksi, ei luottokorttia."
        : "Start Treatflow today – 14-day free trial, no credit card required.";

  const ctaNote = isTr
    ? "14 gün ücretsiz deneme · Kredi kartı gerekmez · İstediğiniz zaman iptal edin"
    : isNl
      ? "14 dagen gratis · Geen creditcard · Opzeggen wanneer je wilt"
      : isFi
        ? "14 päivää ilmaiseksi · Ei luottokorttia · Peruuta milloin tahansa"
        : "14-day free trial · No credit card · Cancel anytime";

  return {
    ...page,
    earlyAccessHref: APP_REGISTER_BY_MARKET[market],
    hero: {
      ...page.hero,
      primaryCta,
    },
    cta: {
      ...page.cta,
      subtitle: ctaSubtitle,
      note: ctaNote,
    },
  };
}

function rewriteEarlyAccessAnswer(answer: string, market: CountryHomeMarket): string {
  if (
    !/early access|early-access|varhaista|vroege toegang|currently available in Germany|momenteel beschikbaar in Duitsland|tällä hetkellä saatavilla Saksassa/i.test(
      answer
    )
  ) {
    return answer;
  }
  if (market === "nl") {
    return "Je kunt je direct registreren en 14 dagen gratis starten – geen creditcard nodig.";
  }
  if (market === "fi") {
    return "Voit rekisteröityä suoraan ja aloittaa 14 päivän ilmaisen kokeilun – luottokorttia ei tarvita.";
  }
  return "You can register directly and start a 14-day free trial – no credit card required.";
}

export const countryHomeMeta: Record<
  CountryHomeMarket,
  { title: string; description: string }
> = {
  en: {
    title: "Salon & Aesthetic Clinic Software",
    description:
      "Treatflow is all-in-one software for beauty salons, aesthetic clinics and treatment businesses. Online booking, client records, digital forms, treatment documentation and reminders. 14-day free trial.",
  },
  tr: {
    title: "Güzellik Salonu Yazılımı: Randevu ve Müşteri Takibi",
    description:
      "Türkiye için salon yönetim yazılımı: komisyonsuz online randevu, müşteri takibi, dijital onam ve işlem kaydı. İlk 100 işletmeye lansman fiyatları: Basic ₺1.490/ay, Booking ₺1.990/ay. 14 gün ücretsiz deneyin.",
  },
  us: {
    title: "Salon & Med Spa Software for the United States",
    description:
      "All-in-one software for beauty salons and med spas in the United States. Appointments, deposits to cut no-shows, digital consent forms and treatment documentation. No booking commissions. Start your free trial.",
  },
  uk: {
    title: "Salon & Aesthetic Clinic Software for the UK",
    description:
      "Software for salons, spas and aesthetic clinics in the United Kingdom. Appointments, GDPR-ready consent forms, client records and treatment documentation. Organised for UK studios. Start your free trial.",
  },
  ie: {
    title: "Salon & Aesthetic Clinic Software for Ireland",
    description:
      "Software for salons, spas and aesthetic clinics in Ireland. Appointments, GDPR-ready consent forms, client records and treatment documentation. Euro pricing. Start your free trial.",
  },
  ca: {
    title: "Salon & Aesthetic Clinic Software for Canada",
    description:
      "Software for beauty salons and aesthetic clinics in Canada. Appointments, deposits, digital consent forms and treatment documentation. No booking commissions. Start your free trial.",
  },
  au: {
    title: "Salon & Aesthetic Clinic Software for Australia",
    description:
      "Software for salons, spas and aesthetic clinics in Australia. Appointments, GST-aware deposits to cut no-shows, digital consent and treatment documentation. Start your free trial.",
  },
  ae: {
    title: "Premium Salon & Spa Software for the UAE",
    description:
      "Premium software for salons and spas in Dubai, Abu Dhabi and the UAE. Appointments, client records, consent forms and treatment documentation. VAT-aware studio management in AED. Start your free trial.",
  },
  nl: {
    title: "Salonsoftware voor kappers, schoonheid & spa in Nederland",
    description:
      "Alles-in-één software voor kappers, schoonheidssalons en spa's in Nederland. Afspraken, aanbetalingen tegen no-shows, GDPR-conforme toestemmingsformulieren en behandeldocumentatie. Start 14 dagen gratis.",
  },
  fi: {
    title: "Kauneushoitolan ohjelmisto Suomeen",
    description:
      "All-in-one-ohjelmisto Suomen kauneushoitoloille ja estetiikkaklinikoille. Ajanvaraus, asiakaskortistot, GDPR-mukaiset suostumuslomakkeet ja hoitodokumentointi. Aloita 14 päivän ilmainen kokeilu.",
  },
};
