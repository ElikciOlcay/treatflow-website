import type { NewsletterContent } from "./types";

export const newsletterEn: NewsletterContent = {
  meta: {
    title: "Newsletter Software for Beauty Salons & Clinics",
    description:
      "Send newsletters straight from Treatflow: 30+ templates in your logo and colours, recipient groups, send now, scheduled or automatically – with opens, clicks, bookings and revenue per newsletter.",
    keywords: [
      "newsletter beauty salon",
      "email marketing beauty salon",
      "salon newsletter software",
      "salon newsletter templates",
      "win back salon clients email",
      "birthday email salon",
      "Treatflow newsletter",
    ],
  },
  dates: { modified: "2026-12-01", published: "2026-12-01" },
  schema: {
    id: "newsletter",
    webPage: {
      name: "Newsletter Software for Beauty Salons & Clinics",
      description:
        "Design newsletters from templates, send them to client groups and track opens, clicks, bookings and revenue.",
    },
  },
  breadcrumb: "Newsletter",
  hero: {
    eyebrow: "Newsletter",
    eyebrowIcon: "mail",
    title: { before: "Newsletters that ", highlight: "fill your calendar" },
    description:
      "Pick a template, choose recipients, send. Afterwards you see how many bookings and how much revenue it brought in.",
    chips: ["30+ templates", "Scheduled & automatic", "Tracked through to booking"],
    secondaryCta: { label: "See pricing", href: { page: "pricing" } },
    capsules: [
      {
        question: "How do I send newsletters to my clients?",
        answer:
          "In Treatflow you pick one of more than 30 templates, edit text and images in the block editor and decide who receives the email – everyone who has given consent or a group such as new clients. You can send right away, at a scheduled time or automatically, for example on a client's birthday.",
      },
      {
        question: "How much does the newsletter cost?",
        answer:
          "The newsletter is an app you can add to any plan: €9 per month for 1,000 emails, €19 for 5,000 or €39 for 15,000. You can try it free for 14 days with 250 emails.",
      },
    ],
  },
  understand: {
    title: "From draft to booking in one place",
    description: "Your clients, services and free slots are already there – the newsletter uses them directly.",
    items: [
      {
        icon: "palette",
        title: "Ready in minutes",
        text: "Templates for seasons, holidays, offers, vouchers and news. Your logo and colours are set up for you.",
      },
      {
        icon: "users",
        title: "To the right clients",
        text: "Everyone with consent, or a group: new clients, birthdays, not seen for a while or a specific service.",
      },
      {
        icon: "trending-up",
        title: "See what it achieved",
        text: "Opens, clicks, bookings and revenue for each newsletter – and combined in your statistics.",
      },
    ],
  },
  howItWorks: {
    description: "Three steps to your first newsletter.",
    steps: [
      { title: "Pick a template", text: "Choose a template and adjust blocks such as text, image, service or discount code." },
      { title: "Choose recipients", text: "Select everyone with consent or a group. Unsubscribed clients are always excluded." },
      { title: "Send and review", text: "Send now, schedule or automate – then check opens, clicks and bookings." },
    ],
  },
  cards: {
    title: "What you get",
    description: "Design, send and measure – without a second tool.",
    items: [
      {
        icon: "layout",
        title: "Templates and block editor",
        text: "More than 30 templates you can combine freely with blocks.",
        points: ["Header, text, images, video", "Button, link, form", "Service, free slots, discount code"],
      },
      {
        icon: "users",
        title: "Recipient groups",
        text: "Each newsletter only goes to the people it fits.",
        points: ["Everyone with consent", "New clients, birthdays, not seen for a while", "By booked service"],
      },
      {
        icon: "send",
        title: "Now, scheduled or automatic",
        text: "Set it up once and sending takes care of itself.",
        points: ["Pick any send time", "Birthday, welcome, “We miss you”", "Subject line test with two versions"],
      },
      {
        icon: "bar-chart",
        title: "Results",
        text: "Every newsletter shows what it achieved.",
        points: ["Opens and clicks", "Bookings and revenue", "Combined in your statistics"],
      },
      {
        icon: "sparkles",
        title: "Ideas from AI",
        text: "Three suggestions that match your bookings, the season and upcoming occasions.",
        points: ["Topic and text as a draft", "A matching recipient group", "Also works via ChatGPT or Claude"],
      },
      {
        icon: "shield-check",
        title: "Consent and unsubscribe",
        text: "Sending follows the consent your clients have given.",
        points: ["Unsubscribe link in every email", "Unsubscribed clients always excluded", "Legal notice for existing clients without consent"],
      },
    ],
  },
  faq: {
    title: "Frequently asked questions about the newsletter",
    items: [
      {
        question: "How much does the newsletter cost in Treatflow?",
        answer:
          "There are three sizes: S with 1,000 emails for €9 per month, M with 5,000 emails for €19 and L with 15,000 emails for €39. Paid yearly, that is €97, €205 or €421. If you run out in a given month, you can add 1,000 emails for €5. All prices plus VAT.",
      },
      {
        question: "Can I try the newsletter for free?",
        answer:
          "Yes. The app is free for 14 days, and you can send up to 250 emails during that time.",
      },
      {
        question: "Which plan includes the newsletter?",
        answer:
          "You can add the app to Basic and to Booking. On the Basic plan there are no booking blocks: buttons lead to a phone call or to a link of your own. Your own sender address is available on the Booking plan.",
      },
      {
        question: "Who receives my newsletter?",
        answer:
          "By default, all clients who have agreed to receive it, or a group of them – for example new clients, birthdays, clients you have not seen for a while or clients of a specific service. You can optionally include existing clients without consent; Treatflow shows you a legal notice for this. Anyone who has unsubscribed never receives a newsletter again.",
      },
      {
        question: "Can I send newsletters automatically?",
        answer:
          "Yes. Besides sending now or at a scheduled time, there are automatic newsletters for birthdays, for welcoming new clients and for clients who have not visited in a while.",
      },
      {
        question: "How do I see whether a newsletter led to bookings?",
        answer:
          "For each newsletter you see opens, clicks, bookings and the revenue from them. Your statistics show the figures for all newsletters combined.",
      },
      {
        question: "What does the AI do for newsletters?",
        answer:
          "It suggests three newsletter ideas that match your bookings, the season and upcoming occasions. With the AI assistant connection you can also have drafts created directly in ChatGPT or Claude.",
      },
    ],
  },
  related: {
    items: [
      { href: { page: "messaging" }, title: "Reminders", description: "Emails before the appointment" },
      { href: { page: "customer-workflows" }, title: "Client workflows", description: "Aftercare & win-back" },
      { href: { page: "client-records" }, title: "Client records", description: "Groups and consent" },
    ],
  },
  cta: {
    title: "Ready for your first newsletter?",
    description: "Try it free for 14 days – with 250 emails and every template.",
    secondary: { label: "See pricing", href: { page: "pricing" } },
  },
};
