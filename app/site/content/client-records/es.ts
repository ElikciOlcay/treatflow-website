import type { ClientRecordsContent } from "./types";

export const clientRecordsEs: ClientRecordsContent = {
  meta: {
    title: "Fichas de cliente digitales para centros de estética",
    description:
      "Fichas de cliente digitales para tu centro de estética: historial de tratamientos, notas y fotos en un solo lugar. Cumple el RGPD y los datos se alojan en la UE.",
    keywords: [
      "ficha de cliente centro de estética",
      "ficha de cliente estética digital",
      "programa de gestión de clientes salón de belleza",
      "CRM para centros de estética",
      "historial de tratamientos estética",
      "RGPD datos de clientes centro de estética",
    ],
  },
  dates: { modified: "2026-12-01", published: "2024-06-01" },
  schema: {
    id: "kundenverwaltung",
    webPage: {
      name: "Software de fichas de cliente para centros de estética",
      description:
        "Fichas de cliente digitales para tu centro de estética: historial de tratamientos, notas y fotos en un solo lugar. Conforme al RGPD.",
    },
    software: {
      name: "Fichas de cliente de Treatflow",
      description: "Fichas de cliente digitales para centros de estética con historial de tratamientos, notas y fotos.",
      price: "39",
      currency: "EUR",
    },
  },
  breadcrumb: "Fichas de cliente",
  hero: {
    eyebrow: "Fichas de cliente digitales",
    eyebrowIcon: "users",
    title: { before: "Todos los datos de tus clientes en un solo ", highlight: "lugar" },
    description: "Fichas de cliente ilimitadas, con historial, importación y búsqueda. Conforme al RGPD y en servidores de la UE.",
    chips: ["Conforme al RGPD", "Importación de datos", "Clientes ilimitados"],
    secondaryCta: { label: "Formularios digitales", href: { page: "forms" } },
    capsules: [
      {
        question: "¿Qué programa uso para gestionar los clientes de un centro de estética?",
        answer:
          "Treatflow ofrece una gestión de clientes pensada para centros de estética: fichas de cliente digitales, historial de tratamientos, fotos y alojamiento de datos en la UE conforme al RGPD. Tienes los datos de tus clientes a mano en el ordenador, la tablet y el móvil. Pruébalo gratis 14 días.",
      },
    ],
    image: {
      src: "/images/mockups/es/kundenverwaltung-overview.png",
      alt: "Fichas de cliente de Treatflow: resumen con búsqueda y vista de detalle",
    },
  },
  understand: {
    title: "Todos los datos de tus clientes en un solo lugar",
    description:
      "Una ficha por cliente con datos de contacto, historial de tratamientos y fotos, disponible en cualquier momento y desde cualquier dispositivo.",
    items: [
      {
        icon: "shield",
        title: "Seguro y conforme al RGPD",
        text: "Los datos de tus clientes se guardan cifrados en servidores de la UE, y puedes atender en cualquier momento las solicitudes de acceso y supresión.",
      },
      {
        icon: "upload",
        title: "Trae tus datos actuales",
        text: "¿Ya tienes una lista de clientes? Impórtala sin complicaciones como archivo CSV, por ejemplo exportado desde Excel.",
      },
      {
        icon: "database",
        title: "Clientes ilimitados",
        text: "Tengas 50 o 5.000 clientes: sin límite y sin coste adicional por contacto.",
      },
    ],
  },
  howItWorks: {
    description: "Tus fichas de cliente digitales en tres pasos.",
    steps: [
      { title: "Añade o importa clientes", text: "Da de alta clientes a mano o importa tu lista actual como archivo CSV. Los duplicados se detectan solos." },
      { title: "Completa la ficha", text: "Guarda en la ficha los datos de contacto, alergias, notas y fotos. Los formularios rellenados se añaden automáticamente." },
      { title: "Todo a punto para la próxima visita", text: "Abre la ficha antes del tratamiento: ves al momento qué se hizo la última vez y qué debes tener en cuenta." },
    ],
  },
  cards: {
    title: "Qué incluye",
    description: "Fichas de cliente digitales sin límites, con importación, búsqueda y conformes al RGPD.",
    items: [
      { icon: "database", title: "Clientes ilimitados", text: "Todas las fichas que necesite tu centro, sin recargo por contacto.", points: ["Sin límite de clientes", "Siempre rápido", "Copias de seguridad automáticas"] },
      { icon: "upload", title: "Importación de datos", text: "Trae tus listas actuales como archivo CSV, también exportadas desde Excel.", points: ["Importación CSV", "Asignación de campos", "Detección de duplicados"] },
      { icon: "shield", title: "Conforme al RGPD", text: "Datos alojados en la UE y cifrados, con acceso y supresión a petición del cliente.", points: ["Servidores en la UE", "Cifrado", "Derecho de supresión"] },
      { icon: "search", title: "Búsqueda rápida", text: "Encuentra fichas por nombre, teléfono, email o tratamiento en segundos.", points: ["Búsqueda de texto completo", "Filtros", "Ordenación"] },
      { icon: "camera", title: "Fotos e historial", text: "Fotos de antes y después y tratamientos directamente en la ficha, no en carpetas sueltas.", points: ["Fotos en la ficha", "Historial de tratamientos", "Notas"] },
      { icon: "users", title: "Siempre a mano", text: "Funciona en el navegador del móvil, la tablet y el ordenador, sin instalar ninguna app.", points: ["Móvil", "Tablet junto a la camilla", "Ordenador"] },
      { icon: "mail", title: "Emails a clientes", text: "Escribe directamente desde la ficha del cliente, sin pasar por tu programa de correo. Incluido en el plan Booking.", points: ["Entregado, abierto, con clic", "Respuestas en la ficha", "Dirección de remitente propia"] },
      { icon: "clock", title: "Historial en la ficha", text: "Todo lo ocurrido hasta ahora, desde la creación de la ficha hasta la última venta.", points: ["Desde el alta hasta la última venta", "Emails y respuestas", "De un vistazo"] },
      { icon: "calendar", title: "Vista rápida en el calendario", text: "Al crear una cita, lo esencial del cliente aparece justo al lado.", points: ["Teléfono y email con un toque", "Notas y últimas citas", "Últimos tratamientos con parámetros"] },
    ],
  },
  faq: {
    title: "Preguntas frecuentes sobre las fichas de cliente",
    items: [
      {
        question: "¿Qué app es la adecuada para gestionar los clientes de un centro de estética?",
        answer:
          "Treatflow es un programa de gestión de clientes pensado para centros de estética, con fichas de cliente digitales, historial de tratamientos, fotos, notas y datos alojados en la UE conforme al RGPD. Pruébalo gratis 14 días.",
      },
      {
        question: "¿Qué son las fichas de cliente digitales para centros de estética?",
        answer:
          "Son la versión digital de la ficha de papel: guardan en un solo lugar los datos de cada cliente, el historial de tratamientos, las fotos de antes y después y las notas. A diferencia de las fichas en papel, cumplen el RGPD, se pueden buscar al instante y están disponibles desde cualquier dispositivo.",
      },
      {
        question: "¿Las fichas de cliente digitales cumplen el RGPD?",
        answer:
          "Sí. Treatflow guarda todos los datos de los clientes cifrados en servidores de la UE y cumple los requisitos del RGPD. Tus clientes pueden consultar sus datos y pedir que se borren en cualquier momento.",
      },
      {
        question: "¿Qué información debe contener la ficha de un cliente en un centro de estética?",
        answer:
          "Una ficha de cliente profesional debe incluir datos de contacto, historial de tratamientos, alergias e intolerancias, fotos de antes y después, formularios rellenados (anamnesis, consentimiento informado), notas e historial de citas.",
      },
      {
        question: "¿Puedo importar los datos de mis clientes actuales?",
        answer:
          "Sí. Treatflow importa datos de clientes desde archivos CSV: exporta tus listas de Excel o de tu programa anterior como CSV. Al importar asignas los campos y los duplicados se detectan solos.",
      },
      {
        question: "¿Puede Treatflow enviar mensajes automáticos a mis clientes?",
        answer:
          "Sí. Treatflow incluye mensajes automáticos: recordatorios de citas, felicitaciones de cumpleaños y seguimientos después de cada tratamiento para fidelizar a tus clientes sin esfuerzo extra.",
      },
      {
        question: "¿Puedo escribir a mis clientes directamente desde Treatflow?",
        answer:
          "Sí. En la ficha del cliente hay una pestaña «Emails». Ves si un email se ha entregado, abierto o si han hecho clic. Las respuestas aparecen en la ficha y además se reenvían a tu dirección de contacto. Como remitente usas una dirección de Treatflow o tu propio dominio. La función está incluida en el plan Booking.",
      },
    ],
  },
  related: {
    items: [
      { href: { page: "appointment-calendar" }, title: "Agenda de citas", description: "Abre la ficha del cliente desde la cita" },
      { href: { page: "forms" }, title: "Formularios", description: "Los formularios rellenados van directos a la ficha" },
      { href: { page: "treatment-documentation" }, title: "Documentación", description: "El historial de tratamientos, en la ficha" },
    ],
  },
  cta: {
    title: "Ten las fichas de tus clientes siempre en orden",
    description: "Pruébalo gratis 14 días, sin tarjeta de crédito: importación, historial y cumplimiento del RGPD en una sola app.",
    secondary: { label: "Formularios digitales", href: { page: "forms" } },
  },
};
