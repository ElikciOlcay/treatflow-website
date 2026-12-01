import type { NewsletterContent } from "./types";

export const newsletterEs: NewsletterContent = {
  meta: {
    title: "Newsletter para Salones de Belleza y Clínicas",
    description:
      "Envía newsletters directamente desde Treatflow: más de 30 plantillas con tu logo y tus colores, grupos de destinatarios, envío inmediato, programado o automático, con aperturas, clics, reservas e ingresos de cada newsletter.",
    keywords: [
      "newsletter salón de belleza",
      "email marketing salón de belleza",
      "software newsletter estética",
      "plantillas newsletter belleza",
      "recuperar clientes email",
      "email de cumpleaños salón",
      "Treatflow newsletter",
    ],
  },
  dates: { modified: "2026-12-01", published: "2026-12-01" },
  schema: {
    id: "newsletter",
    webPage: {
      name: "Newsletter para Salones de Belleza y Clínicas",
      description:
        "Crea newsletters con plantillas, envíalas a grupos de clientes y mide aperturas, clics, reservas e ingresos.",
    },
  },
  breadcrumb: "Newsletter",
  hero: {
    eyebrow: "Newsletter",
    eyebrowIcon: "mail",
    title: { before: "Newsletters que ", highlight: "traen citas" },
    description:
      "Elige la plantilla, define los destinatarios y envía. Después verás cuántas reservas y cuántos ingresos ha generado.",
    chips: ["Más de 30 plantillas", "Programada y automática", "Resultados hasta la reserva"],
    secondaryCta: { label: "Ver precios", href: { page: "pricing" } },
    capsules: [
      {
        question: "¿Cómo envío newsletters a mis clientes?",
        answer:
          "En Treatflow eliges una de las más de 30 plantillas, editas textos e imágenes en el editor por bloques y decides quién recibe el email: todos los que han dado su consentimiento o un grupo, como los clientes nuevos. Puedes enviarla al momento, a una hora programada o de forma automática, por ejemplo en el cumpleaños.",
      },
      {
        question: "¿Cuánto cuesta la newsletter?",
        answer:
          "La newsletter es una app que puedes añadir a cualquier plan: 9 € al mes por 1.000 emails, 19 € por 5.000 o 39 € por 15.000. La pruebas gratis durante 14 días con 250 emails.",
      },
    ],
  },
  understand: {
    title: "Del borrador a la reserva en un solo lugar",
    description: "Tus clientes, servicios y huecos libres ya están ahí: la newsletter los usa directamente.",
    items: [
      {
        icon: "palette",
        title: "Lista en pocos minutos",
        text: "Plantillas para estaciones, festivos, ofertas, vales y novedades. Tu logo y tus colores ya vienen aplicados.",
      },
      {
        icon: "users",
        title: "A los clientes adecuados",
        text: "Todos los que han dado su consentimiento o un grupo: clientes nuevos, cumpleaños, hace tiempo que no vienen o un servicio concreto.",
      },
      {
        icon: "trending-up",
        title: "Mira lo que ha conseguido",
        text: "Aperturas, clics, reservas e ingresos de cada newsletter, y todo junto en las estadísticas.",
      },
    ],
  },
  howItWorks: {
    description: "Tres pasos hasta tu primera newsletter.",
    steps: [
      { title: "Elige la plantilla", text: "Escoge una plantilla y ajusta bloques como texto, imagen, servicio o código de descuento." },
      { title: "Define los destinatarios", text: "Selecciona a todos los que han dado su consentimiento o a un grupo. Quien se ha dado de baja queda siempre excluido." },
      { title: "Envía y mide", text: "Envía al momento, programa o automatiza, y después revisa aperturas, clics y reservas." },
    ],
  },
  cards: {
    title: "Lo que obtienes",
    description: "Crea, envía y mide, sin un segundo programa.",
    items: [
      {
        icon: "layout",
        title: "Plantillas y editor por bloques",
        text: "Más de 30 plantillas que combinas libremente con bloques.",
        points: ["Cabecera, texto, imágenes, vídeo", "Botón, enlace, formulario", "Servicio, huecos libres, código de descuento"],
      },
      {
        icon: "users",
        title: "Grupos de destinatarios",
        text: "Cada newsletter llega solo a quien le interesa.",
        points: ["Todos con consentimiento", "Clientes nuevos, cumpleaños, hace tiempo que no vienen", "Por servicio reservado"],
      },
      {
        icon: "send",
        title: "Al momento, programada o automática",
        text: "Lo configuras una vez y el envío funciona solo.",
        points: ["Hora de envío a tu elección", "Cumpleaños, bienvenida, «Te echamos de menos»", "Prueba de asunto con dos versiones"],
      },
      {
        icon: "bar-chart",
        title: "Resultados",
        text: "Cada newsletter muestra lo que ha conseguido.",
        points: ["Aperturas y clics", "Reservas e ingresos", "Todo junto en las estadísticas"],
      },
      {
        icon: "sparkles",
        title: "Ideas de la IA",
        text: "Tres propuestas acordes con tus reservas, la época del año y las próximas fechas señaladas.",
        points: ["Tema y texto como borrador", "Grupo de destinatarios adecuado", "También desde ChatGPT o Claude"],
      },
      {
        icon: "shield-check",
        title: "Consentimiento y baja",
        text: "El envío respeta el consentimiento de tus clientes.",
        points: ["Enlace de baja en cada email", "Quien se da de baja queda siempre excluido", "Aviso legal para clientes sin consentimiento"],
      },
    ],
  },
  faq: {
    title: "Preguntas frecuentes sobre la newsletter",
    items: [
      {
        question: "¿Cuánto cuesta la newsletter en Treatflow?",
        answer:
          "Hay tres tamaños: S con 1.000 emails por 9 € al mes, M con 5.000 emails por 19 € y L con 15.000 emails por 39 €. Con pago anual son 97 €, 205 € o 421 €. Si un mes te quedas sin cupo, añades 1.000 emails por 5 €. Todos los precios sin IVA.",
      },
      {
        question: "¿Puedo probar la newsletter gratis?",
        answer:
          "Sí. La app es gratuita durante 14 días y en ese tiempo puedes enviar hasta 250 emails.",
      },
      {
        question: "¿En qué plan está disponible la newsletter?",
        answer:
          "Puedes añadir la app a Basic y a Booking. En el plan Basic no hay bloques de reserva: los botones llevan a una llamada o a un enlace propio. La dirección de remitente propia está disponible en el plan Booking.",
      },
      {
        question: "¿Quién recibe mi newsletter?",
        answer:
          "Por defecto, todos los clientes que han aceptado recibirla o un grupo de ellos: por ejemplo clientes nuevos, quienes cumplen años, quienes llevan tiempo sin venir o los clientes de un servicio concreto. Puedes incluir de forma opcional a clientes ya existentes sin consentimiento; Treatflow muestra un aviso legal al hacerlo. Quien se ha dado de baja no vuelve a recibir ninguna newsletter.",
      },
      {
        question: "¿Puedo enviar newsletters automáticamente?",
        answer:
          "Sí. Además del envío inmediato y programado, hay newsletters automáticas de cumpleaños, de bienvenida para clientes nuevos y para clientes que llevan tiempo sin venir.",
      },
      {
        question: "¿Cómo sé si una newsletter ha traído reservas?",
        answer:
          "En cada newsletter ves aperturas, clics, reservas y los ingresos que han generado. En las estadísticas aparecen los datos de todas las newsletters juntos.",
      },
      {
        question: "¿Qué hace la IA en la newsletter?",
        answer:
          "Te propone tres ideas de newsletter acordes con tus reservas, la época del año y las fechas señaladas. Con el acceso para asistentes de IA también puedes crear borradores directamente desde ChatGPT o Claude.",
      },
    ],
  },
  related: {
    items: [
      { href: { page: "messaging" }, title: "Recordatorios", description: "Emails antes de la cita" },
      { href: { page: "customer-workflows" }, title: "Flujos de clientes", description: "Seguimiento y recuperación" },
      { href: { page: "client-records" }, title: "Fichas de clientes", description: "Grupos y consentimientos" },
    ],
  },
  cta: {
    title: "¿Lista tu primera newsletter?",
    description: "Prueba gratis 14 días, con 250 emails y todas las plantillas.",
    secondary: { label: "Ver precios", href: { page: "pricing" } },
  },
};
