import type { StatisticsContent } from "./types";

export const statisticsEn: StatisticsContent = {
  meta: {
    title: "Salon Statistics & Reports",
    description:
      "Track revenue, appointments, clients and services: key figures compared with the previous period, busiest days and hours, no-show and cancellation rates – included in every Treatflow plan.",
    keywords: [
      "salon statistics",
      "salon reports software",
      "beauty salon revenue report",
      "salon occupancy",
      "no-show rate salon",
      "beauty salon KPIs",
      "Treatflow statistics",
    ],
  },
  dates: { modified: "2026-12-01", published: "2026-12-01" },
  schema: {
    id: "statistiken",
    webPage: {
      name: "Salon Statistics & Reports",
      description:
        "Analyse revenue, appointments, clients and services for any period, compared with the previous one.",
    },
  },
  breadcrumb: "Statistics",
  hero: {
    eyebrow: "Statistics",
    eyebrowIcon: "bar-chart",
    title: { before: "Numbers that ", highlight: "make decisions easier" },
    description:
      "Revenue, occupancy, clients and services at a glance – for any period and compared with the previous one.",
    chips: ["Any date range", "Compared with previous period", "Included in every plan"],
    secondaryCta: { label: "See pricing", href: { page: "pricing" } },
    capsules: [
      {
        question: "Which reports does Treatflow offer?",
        answer:
          "Treatflow shows revenue, completed appointments, new and returning clients, average revenue, no-show and cancellation rates and the share of documented treatments. On top of that come breakdowns by staff member, weekday, time of day, service and category. The figures come from your appointments and sales, with nothing extra to enter.",
      },
    ],
  },
  understand: {
    title: "Know what is going on",
    description: "The reports are built from what already happens in Treatflow.",
    items: [
      {
        icon: "trending-up",
        title: "Revenue at a glance",
        text: "Revenue per day or week, per staff member and compared with the previous period.",
      },
      {
        icon: "clock",
        title: "Spot your busiest times",
        text: "Which weekdays and hours are in demand – and where there is still room.",
      },
      {
        icon: "users",
        title: "Understand your clients",
        text: "New and returning clients, plus the clients who bring in the most revenue.",
      },
    ],
  },
  howItWorks: {
    description: "Three steps to your report.",
    steps: [
      { title: "Choose a period", text: "Today, the last 7 or 30 days or a custom range." },
      { title: "Read the key figures", text: "Each figure shows the change from the previous period." },
      { title: "Go into detail", text: "Open the tabs for appointments, clients, services and forms." },
    ],
  },
  cards: {
    title: "What you get",
    description: "Every report in one place, with no spreadsheets to maintain.",
    items: [
      {
        icon: "bar-chart",
        title: "Key figures",
        text: "The most important numbers are right at the top.",
        points: ["Revenue and average revenue", "Completed appointments", "New and returning clients"],
      },
      {
        icon: "calendar",
        title: "Appointments",
        text: "When it is busiest and how appointments turn out.",
        points: ["By weekday and time of day", "No-show and cancellation rates", "Status of all appointments"],
      },
      {
        icon: "users",
        title: "Clients",
        text: "Who is new, who comes back and who books the most.",
        points: ["New and returning", "Clients with the most revenue", "Revenue per staff member"],
      },
      {
        icon: "layers",
        title: "Services",
        text: "Which services carry your revenue.",
        points: ["Revenue per service", "Share per category", "Number of appointments"],
      },
      {
        icon: "clipboard-check",
        title: "Treatment records and forms",
        text: "Whether treatments are documented and forms completed.",
        points: ["Share of documented treatments", "Form statistics", "Spot the gaps"],
      },
      {
        icon: "sparkles",
        title: "Newsletter and AI assistants",
        text: "More figures where you need them.",
        points: ["Newsletter: bookings and revenue", "Ask ChatGPT or Claude questions"],
      },
    ],
  },
  faq: {
    title: "Frequently asked questions about statistics",
    items: [
      {
        question: "Which plan includes the statistics?",
        answer:
          "The statistics are included in Basic and Booking at no extra cost.",
      },
      {
        question: "How does Treatflow calculate revenue?",
        answer:
          "From completed appointments and product sales. Cancelled appointments and no-shows are not counted.",
      },
      {
        question: "Can I compare periods?",
        answer:
          "Yes. Each key figure automatically shows the change from the previous period of the same length.",
      },
      {
        question: "Can I see revenue per staff member?",
        answer:
          "Yes. The overview shows revenue per staff member for the selected period.",
      },
      {
        question: "Can I analyse the numbers with AI?",
        answer:
          "Yes. With the AI assistant connection, ChatGPT or Claude can answer questions about revenue, occupancy and bookings. Access is read-only and medical data stays in Treatflow.",
      },
    ],
  },
  related: {
    items: [
      { href: { page: "appointment-calendar" }, title: "Appointment calendar", description: "Manage occupancy day to day" },
      { href: { page: "client-records" }, title: "Client records", description: "History and revenue per client" },
      { href: { page: "newsletter" }, title: "Newsletter", description: "Bookings and revenue per newsletter" },
    ],
  },
  cta: {
    title: "Ready for clear numbers?",
    description: "Try it free for 14 days – statistics are included from day one.",
    secondary: { label: "See pricing", href: { page: "pricing" } },
  },
};
