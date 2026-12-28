import type { HomeNeuContent } from "./types";

/** Nueva página de inicio, español. Sin funciones exclusivas de DACH. */
export const homeNeuEs: HomeNeuContent = {
  hero: {
    rating: "en Google",
    trust: "Más de 500 centros confían en Treatflow",
    titleBefore: "El software para tu",
    titleHighlight: "centro de estética",
    subtitle:
      "Citas, reservas online, fichas de cliente, formularios y documentación de tratamientos. Todo en una sola app, sin comisión por reserva.",
    primaryCta: "Prueba gratis 14 días",
    demoCta: "Reserva una demo",
    checks: "Sin tarjeta de crédito · En marcha en 2 minutos · Sin permanencia · Configuración y formación personal",
    toasts: [
      { title: "Nueva reserva online", text: "Hydrafacial Signature · jue 10:45" },
      { title: "Recordatorio enviado", text: "por email · Cita confirmada" },
      { title: "Señal recibida", text: "40,00 € · pagado con tarjeta" },
    ],
    alts: {
      calendar: "Agenda de Treatflow con columnas por profesional en Studio Aurora",
      phone: "Treatflow en el móvil: resumen del día con las citas de hoy",
    },
  },

  stats: [
    { value: 500, suffix: "+", label: "centros confían en Treatflow" },
    { value: 4.6, decimals: 1, label: "estrellas en Google" },
    { value: 0, suffix: " %", label: "de comisión por reserva" },
    { value: 14, label: "días de prueba gratis" },
  ],

  industries: {
    title: "Hecho para negocios con tratamientos",
    subtitle: "Faciales, láser o pestañas: Treatflow se adapta a tus servicios, salas y equipos.",
    altPrefix: "Treatflow para",
    items: {
      beauty: "Centro de estética",
      aesthetic: "Estética y medicina",
      laser: "Depilación láser",
      nails: "Salón de uñas",
      lashes: "Pestañas y cejas",
      pmu: "Micropigmentación",
      spa: "Spa y bienestar",
      massage: "Masajes",
      tattoo: "Tatuajes",
    },
  },

  trust: [
    { icon: "shield", label: "Conforme al RGPD" },
    { icon: "map", label: "Servidores en la UE" },
    { icon: "sparkles", label: "Made in Austria" },
  ],

  pillars: {
    title: "Todo lo que tu centro necesita en el día a día",
    subtitle: "Una app en lugar de cinco. Nada se introduce dos veces.",
    items: [
      {
        title: "Organizar",
        text: "Agenda con columnas por profesional y por sala, planificador de turnos, lista de espera y una ficha de cliente donde todo se junta.",
      },
      {
        title: "Crecer",
        text: "Reservas online sin comisión, recordatorios automáticos, newsletters y flujos que hacen volver a tus clientes.",
      },
      {
        title: "Cobrar",
        text: "Pagos online y señales al reservar con Treatflow Pay, y estadísticas para ver cómo va tu negocio.",
      },
    ],
  },

  features: [
    {
      visual: "booking",
      titleBefore: "Tus clientes reservan",
      titleHighlight: "solos",
      titleAfter: ". A cualquier hora.",
      subtitle: "Tu propia página de reservas, sin marketplace y sin comisión por cita.",
      bullets: [
        "Enlace de reservas para Instagram, Google y tu web",
        "Recordatorios automáticos por email contra los plantones",
        "Señal o pago online al reservar, si quieres",
      ],
      more: "Más sobre reservas online",
      href: { page: "online-booking" },
      alts: ["Página de reservas de Studio Aurora con selección de servicios", "Reserva online en el móvil: Hydrafacial Signature seleccionado"],
    },
    {
      visual: "records",
      titleBefore: "Todos tus clientes, cada tratamiento.",
      titleHighlight: "De un vistazo.",
      subtitle: "La ficha de cliente digital sustituye a las fichas de cartulina, las carpetas y las fotos en tu móvil personal.",
      bullets: [
        "Documenta los tratamientos con parámetros, productos y fotos de antes y después",
        "Notas y fotos siempre en la ficha del cliente correcto",
        "Encuentra a cualquier cliente en segundos, con todo su historial",
      ],
      more: "Más sobre las fichas de cliente",
      href: { page: "client-records" },
      alts: ["Lista de clientes en Treatflow con búsqueda y última visita", "Plantillas de tratamiento para hydrafacial, láser y micropigmentación"],
    },
    {
      visual: "forms",
      titleBefore: "Formularios de consulta,",
      titleHighlight: "firmados en digital",
      subtitle: "Tus clientes rellenan la anamnesis y los consentimientos antes de venir. Sin portapapeles y sin papel.",
      bullets: [
        "Envía los formularios por enlace antes de la cita",
        "Firma con el dedo o un lápiz en cualquier dispositivo",
        "Todo llega directamente a la ficha del cliente",
      ],
      more: "Más sobre los formularios",
      href: { page: "forms" },
      alts: ["Formulario de consulta digital con campo de firma"],
    },
  ],

  reviews: {
    title: "Centros que adoran Treatflow",
    subtitle: "Reseñas reales de Google, traducidas del alemán.",
    starsLabel: "5 de 5 estrellas",
    items: [
      {
        title: "Precio inmejorable",
        text: "Treatflow es la solución definitiva para mi consulta. Fácil de usar, y mi petición de conectarlo con un programa de contabilidad se hizo realidad en un día.",
        name: "Stefanie Ruschmann",
        studio: "Reseña de Google",
      },
      {
        title: "Un soporte que de verdad ayuda",
        text: "Estamos más que contentos. El soporte es excelente, siempre amable y orientado a soluciones. Totalmente recomendable.",
        name: "Velura Saarburg",
        studio: "Reseña de Google",
      },
      {
        title: "Me cambié desde Phorest",
        text: "Con Phorest pagaba unos 300 euros al mes, con Treatflow menos de 100. Lo recomiendo con total tranquilidad.",
        name: "Sharon Ulbrich-Decker",
        studio: "Reseña de Google",
      },
      {
        title: "Facilita muchísimo el trabajo",
        text: "Llevo poco tiempo con Treatflow y ya estoy encantada. Facilita muchísimo el trabajo.",
        name: "Nadja Neumann",
        studio: "Reseña de Google",
      },
      {
        title: "Una función hecha a mi medida",
        text: "Se atienden las necesidades individuales. Una función que yo deseaba se desarrolló especialmente para mí.",
        name: "Selina Klingshirn",
        studio: "Reseña de Google",
      },
      {
        title: "Un concepto bien pensado",
        text: "Interfaz fácil de usar y un concepto bien pensado. Lo uso a diario y estoy muy contenta.",
        name: "Pia Patricia",
        studio: "Reseña de Google",
      },
    ],
    film: {
      caption: "Treatflow en un minuto",
      sub: "Así es tu día a día con Treatflow",
      label: "Reproducir el vídeo del producto",
    },
  },

  support: {
    title: "Lo configuramos todo y te formamos personalmente",
    subtitle: "No tienes que descubrirlo todo por tu cuenta. Te acompañamos hasta que todo funcione.",
    items: [
      { icon: "user", title: "Configuración personal", text: "Configuramos Treatflow contigo: servicios, equipo, horarios." },
      { icon: "presentation", title: "Formación personal", text: "En una sesión online de 45 a 60 minutos os enseñamos a ti y a tu equipo todo lo que necesitáis para empezar." },
      { icon: "truck", title: "Importación de datos sencilla", text: "Trae a tus clientes desde tu sistema anterior o desde Excel." },
      { icon: "headphones", title: "Soporte por chat y email", text: "Atendido por las personas que desarrollan Treatflow." },
      { icon: "graduation", title: "Ayuda y Academy", text: "Guías breves y vídeos dentro de la app, para ti y tu equipo." },
      { icon: "lightbulb", title: "Tus deseos cuentan", text: "Muchas funciones existen porque los centros las pidieron." },
      { icon: "shield", title: "Seguro y conforme al RGPD", text: "Datos cifrados en servidores de la UE, con roles y permisos para tu equipo." },
    ],
    note: "La configuración y la formación forman parte de nuestro servicio de puesta en marcha (pago único de 299 € sin IVA).",
    demo: { title: "Demo personal", text: "Repasamos Treatflow juntos, según tu forma de trabajar.", cta: "Elegir hora" },
    contact: { title: "Contacto", text: "Escríbenos tu pregunta y te respondemos personalmente.", cta: "Ir a contacto" },
  },

  pricing: {
    eyebrow: "Precios",
    title: "Precios fijos y justos que crecen con tu centro",
    subtitle: "Sin comisión por reserva. 14 días de prueba gratis.",
    monthly: "Mensual",
    yearly: "Anual · −10 %",
    includesLabel: "Incluye",
    basicTag: "Sin citas",
    popular: "Popular",
    basicIncludes: ["Fichas de cliente y formularios", "Documentación de tratamientos con nota de voz", "Fotos de antes y después", "Soporte por email"],
    bookingIncludes: [
      "Todo lo de Basic",
      "Agenda con columnas por profesional y por sala",
      "Reservas online sin comisión",
      "Recordatorios por email",
      "Soporte prioritario por chat",
    ],
    showList: "Mostrar la lista completa de precios",
    hideList: "Ocultar la lista de precios",
    compareTitle: "Comparar planes",
    groupBoth: "En ambos planes",
    groupBookingOnly: "Además en Booking",
    included: "Incluido",
    notIncluded: "No incluido",
    vatAll: "Todos los precios sin IVA",
  },

  cta: {
    title: "¿Listo para tener menos caos en tu centro?",
    subtitle: "Prueba Treatflow 14 días gratis. Sin tarjeta de crédito y sin permanencia.",
    primary: "Prueba gratis ahora",
    demo: "Reserva una demo",
  },
};
