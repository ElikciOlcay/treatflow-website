import type { StatisticsContent } from "./types";

export const statisticsEs: StatisticsContent = {
  meta: {
    title: "Estadísticas para Salones de Belleza y Clínicas",
    description:
      "Analiza ingresos, citas, clientes y servicios: indicadores comparados con el periodo anterior, días y horas con más demanda, ausencias y cancelaciones, incluidas en todos los planes de Treatflow.",
    keywords: [
      "estadísticas salón de belleza",
      "informes software salón",
      "ingresos salón de belleza",
      "ocupación salón de belleza",
      "tasa de ausencias citas",
      "indicadores centro de estética",
      "Treatflow estadísticas",
    ],
  },
  dates: { modified: "2026-12-01", published: "2026-12-01" },
  schema: {
    id: "statistiken",
    webPage: {
      name: "Estadísticas para Salones de Belleza y Clínicas",
      description:
        "Analiza ingresos, citas, clientes y servicios de cualquier periodo, en comparación con el anterior.",
    },
  },
  breadcrumb: "Estadísticas",
  hero: {
    eyebrow: "Estadísticas",
    eyebrowIcon: "bar-chart",
    title: { before: "Cifras que ", highlight: "facilitan las decisiones" },
    description:
      "Ingresos, ocupación, clientes y servicios de un vistazo, para cualquier periodo y en comparación con el anterior.",
    chips: ["Periodo a elegir", "Comparación con el periodo anterior", "Incluidas en todos los planes"],
    secondaryCta: { label: "Ver precios", href: { page: "pricing" } },
    capsules: [
      {
        question: "¿Qué informes ofrece Treatflow?",
        answer:
          "Treatflow muestra ingresos, citas realizadas, clientes nuevos y recurrentes, ingreso medio, tasa de ausencias y de cancelaciones y el porcentaje de tratamientos documentados. A eso se suman los desgloses por empleado, día de la semana, hora, servicio y categoría. Las cifras salen de tus citas y ventas, sin introducir nada más.",
      },
    ],
  },
  understand: {
    title: "Saber qué está pasando",
    description: "Los informes se generan con lo que ya ocurre en Treatflow.",
    items: [
      {
        icon: "trending-up",
        title: "Ingresos a la vista",
        text: "Ingresos por día o semana, por empleado y en comparación con el periodo anterior.",
      },
      {
        icon: "clock",
        title: "Detecta tus mejores horas",
        text: "Qué días y horas tienen más demanda, y dónde queda hueco.",
      },
      {
        icon: "users",
        title: "Entiende a tus clientes",
        text: "Clientes nuevos y recurrentes, y quienes más ingresos generan.",
      },
    ],
  },
  howItWorks: {
    description: "Tres pasos hasta tu informe.",
    steps: [
      { title: "Elige el periodo", text: "Hoy, los últimos 7 o 30 días o un intervalo propio." },
      { title: "Lee los indicadores", text: "Cada indicador muestra la variación respecto al periodo anterior." },
      { title: "Entra en detalle", text: "Abre las pestañas de citas, clientes, servicios y formularios." },
    ],
  },
  cards: {
    title: "Lo que obtienes",
    description: "Todos los informes en un solo lugar, sin hojas de cálculo.",
    items: [
      {
        icon: "bar-chart",
        title: "Indicadores",
        text: "Los valores más importantes aparecen arriba.",
        points: ["Ingresos e ingreso medio", "Citas realizadas", "Clientes nuevos y recurrentes"],
      },
      {
        icon: "calendar",
        title: "Citas",
        text: "Cuándo hay más actividad y cómo terminan las citas.",
        points: ["Por día de la semana y hora", "Ausencias y cancelaciones", "Estado de todas las citas"],
      },
      {
        icon: "users",
        title: "Clientes",
        text: "Quién es nuevo, quién vuelve y quién reserva más.",
        points: ["Nuevos y recurrentes", "Clientes con más ingresos", "Ingresos por empleado"],
      },
      {
        icon: "layers",
        title: "Servicios",
        text: "Qué servicios sostienen tus ingresos.",
        points: ["Ingresos por servicio", "Peso de cada categoría", "Número de citas"],
      },
      {
        icon: "clipboard-check",
        title: "Documentación y formularios",
        text: "Si los tratamientos están documentados y los formularios rellenados.",
        points: ["Porcentaje de tratamientos documentados", "Estadísticas de formularios", "Detecta lo que falta"],
      },
      {
        icon: "sparkles",
        title: "Newsletter y asistentes de IA",
        text: "Más cifras donde las necesitas.",
        points: ["Newsletter: reservas e ingresos", "Pregunta a ChatGPT o Claude"],
      },
    ],
  },
  faq: {
    title: "Preguntas frecuentes sobre las estadísticas",
    items: [
      {
        question: "¿En qué plan están incluidas las estadísticas?",
        answer:
          "Las estadísticas están incluidas en Basic y Booking, sin coste adicional.",
      },
      {
        question: "¿Cómo calcula Treatflow los ingresos?",
        answer:
          "A partir de las citas realizadas y las ventas de productos. Las citas canceladas y las ausencias no se cuentan.",
      },
      {
        question: "¿Puedo comparar periodos?",
        answer:
          "Sí. Cada indicador muestra automáticamente la variación respecto al periodo anterior de la misma duración.",
      },
      {
        question: "¿Veo los ingresos por empleado?",
        answer:
          "Sí. El resumen muestra los ingresos por empleado en el periodo elegido.",
      },
      {
        question: "¿Puedo analizar las cifras con IA?",
        answer:
          "Sí. Con el acceso para asistentes de IA, ChatGPT o Claude responden preguntas sobre ingresos, ocupación y reservas. El acceso es solo de lectura y los datos médicos permanecen en Treatflow.",
      },
    ],
  },
  related: {
    items: [
      { href: { page: "appointment-calendar" }, title: "Calendario de citas", description: "Gestiona la ocupación día a día" },
      { href: { page: "client-records" }, title: "Fichas de clientes", description: "Historial e ingresos por cliente" },
      { href: { page: "newsletter" }, title: "Newsletter", description: "Reservas e ingresos por newsletter" },
    ],
  },
  cta: {
    title: "¿Listo para tener cifras claras?",
    description: "Prueba gratis 14 días: las estadísticas están incluidas desde el primer día.",
    secondary: { label: "Ver precios", href: { page: "pricing" } },
  },
};
