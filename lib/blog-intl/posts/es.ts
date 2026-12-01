import type { BlogArticle } from "../types";

/**
 * Blog en español (/es/blog). Público: centros de estética, clínicas de
 * medicina estética, depilación láser, uñas, pestañas y micropigmentación.
 * España primero, sin excluir Latinoamérica.
 */
export const posts: BlogArticle[] = [
  // ─────────────────────────────────────────────────────────────
  // 1. Elegir software
  // ─────────────────────────────────────────────────────────────
  {
    topic: "choose-salon-software",
    lang: "es",
    slug: "como-elegir-software-centro-estetica",
    title: "Cómo elegir software para tu centro de estética: guía y checklist 2026",
    metaTitle: "Cómo elegir software para centros de estética (2026)",
    description:
      "Guía para elegir software para tu centro de estética: funciones clave, RGPD, costes reales y comisiones, con una checklist práctica para comparar programas.",
    excerpt:
      "Agenda, reservas online, fichas de clientas y consentimientos en un solo sitio: qué debe tener un buen programa de gestión y cómo compararlo sin perder semanas.",
    category: "Software y gestión",
    keywords: [
      "software para centros de estética",
      "programa de gestión centro de estética",
      "software estética",
      "agenda online centro de estética",
      "software clínica estética",
      "programa para salón de belleza",
      "comparativa software estética",
    ],
    publishedAt: "2026-11-01",
    updatedAt: "2026-11-01",
    readMinutes: 8,
    answer:
      "Un buen software para centros de estética reúne en una sola herramienta la agenda por profesional y cabina, las reservas online sin comisiones, la ficha de clienta con historial y fotos, los consentimientos con firma digital y los recordatorios automáticos. Elige uno con servidores en la UE, precio fijo transparente y periodo de prueba gratuito, y pruébalo con tus servicios reales antes de decidir.",
    takeaways: [
      "Prioriza agenda, reservas online, ficha de clienta, consentimientos digitales y recordatorios: el resto es secundario.",
      "Compara el coste total (cuota, SMS, comisiones por reserva, tiempo de gestión), no solo la cuota mensual.",
      "Exige servidores en la UE, contrato de encargado del tratamiento y control de accesos por rol (RGPD).",
      "Un marketplace te trae visibilidad, pero cobra comisión y compite por tus clientas; un software propio te deja el control.",
      "Prueba el programa durante al menos una semana real de trabajo con todo el equipo antes de migrar.",
    ],
    intro: [
      "Agenda en papel, WhatsApp personal para las citas, consentimientos impresos en una carpeta y un Excel para los bonos: así funcionan todavía muchos centros de estética. Mientras el negocio es pequeño, aguanta. Cuando entra la segunda profesional, una cabina de láser o una clínica con medicina estética, ese sistema empieza a costarte horas, citas y tranquilidad.",
      "Esta guía te ayuda a elegir un software para tu centro de estética con criterio: qué funciones importan de verdad, cómo calcular lo que cuesta, qué exige el RGPD y cómo probar un programa sin poner en riesgo tu día a día.",
    ],
    sections: [
      {
        heading: "¿Qué debe hacer un software para centros de estética?",
        paragraphs: [
          "Un programa genérico de citas sirve para una peluquería sencilla. Un centro de estética necesita algo más, porque trabaja con datos sensibles, tratamientos por sesiones y documentación. Estas son las funciones que deberían estar sí o sí:",
        ],
        bullets: [
          "**Agenda por profesional y por cabina**, con duraciones distintas por servicio y tiempos de preparación.",
          "**Reservas online 24/7** con tu propio enlace, que puedas poner en Instagram, Google y tu web.",
          "**Ficha de clienta digital** con historial de citas, notas, alergias, fotos de antes y después.",
          "**Fichas de anamnesis y consentimientos informados** que la clienta rellena y firma antes de llegar.",
          "**Documentación de tratamientos**: parámetros de láser, pigmentos, productos y observaciones por sesión.",
          "**Recordatorios automáticos** por email, SMS o WhatsApp para reducir citas perdidas.",
          "**Bonos y tarjetas regalo**, muy habituales en estética y en depilación láser.",
        ],
      },
      {
        heading: "¿Plataforma con comisión o software propio?",
        paragraphs: [
          "Es la primera decisión, y condiciona todo lo demás. Los marketplaces de belleza te muestran junto a otros centros de tu zona y suelen cobrar por cada clienta nueva o por reserva. El software de gestión, en cambio, cobra una cuota fija y no se queda con nada de tus reservas.",
        ],
        table: {
          headers: ["Criterio", "Marketplace de belleza", "Software propio (cuota fija)"],
          rows: [
            ["Coste", "Comisión por reserva o clienta nueva, más extras", "Cuota mensual fija"],
            ["Relación con la clienta", "La plataforma también es dueña del contacto", "La clienta es tuya"],
            ["Competencia", "Tu ficha aparece junto a otros centros", "Tu enlace solo muestra tu centro"],
            ["Documentación y consentimientos", "Limitada o inexistente", "Normalmente integrada"],
            ["Ideal para", "Captar visibilidad al principio", "Centros que quieren crecer con su propia marca"],
          ],
        },
        callout:
          "Puedes combinar ambos: algunos centros usan un marketplace para captar y un software propio para gestionar y fidelizar. Lo importante es saber cuánto pagas por cada canal.",
      },
      {
        heading: "¿Qué funciones necesitas según tu tipo de centro?",
        paragraphs: [
          "No todos los centros necesitan lo mismo. Antes de pedir demos, apunta qué es imprescindible para ti:",
        ],
        table: {
          headers: ["Tipo de centro", "Funciones imprescindibles"],
          rows: [
            ["Centro de estética", "Agenda por cabina, bonos de sesiones, ficha con alergias y productos"],
            ["Clínica de medicina estética", "Consentimiento informado firmado, historial detallado, fotos, control de accesos"],
            ["Depilación láser", "Fototipo, parámetros por zona y sesión, seguimiento de bonos"],
            ["Salón de uñas", "Reservas rápidas, recordatorios de relleno, servicios encadenados"],
            ["Pestañas", "Recordatorio de relleno, ficha de alergias, fotos del diseño"],
            ["Micropigmentación", "Consentimiento, pigmentos y lote, fotos de antes y después, cita de retoque"],
          ],
        },
      },
      {
        heading: "¿Cómo saber si un programa cumple el RGPD?",
        paragraphs: [
          "En estética tratas datos de salud: alergias, medicación, embarazo, enfermedades de la piel. Según el RGPD son datos de categoría especial y la LOPDGDD los protege con especial cuidado. Por eso el software no puede ser cualquiera. Pregunta por escrito:",
        ],
        bullets: [
          "¿Dónde están los servidores? Lo más sencillo es que estén en la Unión Europea.",
          "¿Firman contigo un contrato de encargado del tratamiento (art. 28 RGPD)?",
          "¿Hay conexión cifrada (SSL) y copias de seguridad diarias?",
          "¿Puedo limitar qué ve cada empleada según su rol?",
          "¿Puedo exportar y borrar los datos de una clienta si me lo pide?",
        ],
        callout:
          "Treatflow, por ejemplo, aloja los datos en servidores de la UE (Frankfurt), con SSL y copias de seguridad diarias. El centro sigue siendo el propietario de los datos de sus clientas.",
      },
      {
        heading: "¿Cuánto cuesta realmente un software de gestión?",
        paragraphs: [
          "La cuota mensual es solo una parte. Para comparar bien, calcula el **coste total**: cuota, módulos extra, envío de SMS, comisiones por reserva o por pago, formación y, sobre todo, el tiempo que te ahorra o te hace perder.",
          "Como referencia, en Treatflow el plan Basic cuesta 39 € al mes (35 € con pago anual) e incluye fichas de clientas, formularios y documentación de tratamientos. El plan Booking cuesta 59 € al mes (53 € con pago anual) y añade agenda, reservas online y automatización de SMS y email. Sin comisión por reserva.",
          "Haz esta cuenta sencilla: si el programa te ahorra una hora de WhatsApp y llamadas al día y evita un par de citas perdidas al mes, normalmente se paga solo. Si te obliga a pagar por cada clienta nueva, el coste crece justo cuando más trabajas.",
        ],
      },
      {
        heading: "¿Cómo probar un software antes de decidir?",
        paragraphs: [
          "Las demos están bien, pero la verdad aparece cuando lo usas con tus servicios, tus horarios y tu equipo. Aprovecha el periodo de prueba así:",
        ],
        steps: [
          "Configura tus servicios reales con duraciones y precios, y las cabinas o equipos que tengas.",
          "Da de alta a todo el equipo y asigna horarios y permisos.",
          "Crea tu ficha de anamnesis y un consentimiento informado, y envíatelos como si fueras clienta.",
          "Haz una reserva online desde el móvil y comprueba el recordatorio que llega.",
          "Documenta un tratamiento completo con fotos y notas.",
          "Pregunta cómo se importan tus clientas actuales y cuánto tarda la migración.",
          "Escribe al soporte con una duda real y mide cuánto tardan y cómo responden.",
        ],
      },
      {
        heading: "Checklist final para comparar programas",
        paragraphs: [
          "Imprime esta lista y puntúa cada opción del 1 al 5. La que gane en lo que tú consideras imprescindible es la buena, aunque no tenga cien funciones más.",
        ],
        bullets: [
          "Agenda por profesional y cabina, cómoda en el móvil",
          "Enlace de reservas propio sin comisión",
          "Ficha de clienta con historial, fotos y notas",
          "Anamnesis y consentimientos digitales con firma",
          "Recordatorios por email, SMS o WhatsApp",
          "Bonos y tarjetas regalo",
          "Servidores en la UE y contrato de encargado",
          "Precio claro, sin permanencia y con prueba gratuita",
          "Soporte que responde rápido y en un idioma que entiendas",
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuál es el mejor software para un centro de estética?",
        a: "No hay uno perfecto para todos. El mejor es el que cubre tus imprescindibles (agenda, reservas online, ficha de clienta, consentimientos y recordatorios), cumple el RGPD con servidores en la UE y tiene un precio que puedes predecir. Compara al menos dos o tres opciones con una prueba real.",
      },
      {
        q: "¿Hay software para centros de estética sin comisiones?",
        a: "Sí. Los programas de gestión con cuota fija no cobran por reserva. Treatflow, por ejemplo, funciona con tu propio enlace de reservas, sin comisión, desde 39 € al mes.",
      },
      {
        q: "¿Puedo pasar mis clientas del sistema antiguo al nuevo?",
        a: "Normalmente sí, mediante una importación de un archivo Excel o CSV con nombre, teléfono, email y otros datos básicos. Pregunta antes cómo se hace y si el proveedor te ayuda con la migración.",
      },
      {
        q: "¿Necesito un software distinto para una clínica de medicina estética?",
        a: "Necesitas uno que gestione bien el consentimiento informado, el historial clínico, las fotos y el control de accesos por rol. Muchos programas de estética lo cubren; comprueba en la prueba que la documentación es lo bastante detallada para tu actividad.",
      },
      {
        q: "¿Cuánto dura la puesta en marcha?",
        a: "Para un centro pequeño, configurar servicios, equipo y formularios suele llevar unas horas. Lo que más tiempo cuesta es la migración de datos y acostumbrar al equipo, por eso conviene empezar en una semana tranquila.",
      },
    ],
    related: [
      { pageKey: "beauty-salon-software", label: "Software para salones y centros de estética" },
      { pageKey: "features", label: "Todas las funciones de Treatflow" },
      { pageKey: "pricing", label: "Precios y planes" },
      { pageKey: "software-comparison", label: "Comparativa de software de estética" },
    ],
    sources: [
      { label: "Reglamento General de Protección de Datos (RGPD), EUR-Lex", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj" },
      { label: "Agencia Española de Protección de Datos (AEPD)", url: "https://www.aepd.es" },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 2. Citas perdidas
  // ─────────────────────────────────────────────────────────────
  {
    topic: "reduce-no-shows",
    lang: "es",
    slug: "reducir-citas-perdidas-centro-estetica",
    title: "Cómo reducir las citas perdidas (no-shows) en tu centro de estética",
    metaTitle: "Cómo reducir las citas perdidas en tu centro de estética",
    description:
      "Recordatorios por WhatsApp, SMS y email, política de cancelación clara y una agenda bien organizada: así reduces las citas perdidas en tu centro de estética.",
    excerpt:
      "Cada hueco vacío es dinero que no vuelve. Recordatorios bien programados, una política de cancelación clara y reservas sencillas reducen los no-shows de forma notable.",
    category: "Agenda y citas",
    keywords: [
      "reducir citas perdidas",
      "no-shows centro de estética",
      "recordatorio de citas WhatsApp",
      "recordatorio cita SMS",
      "política de cancelación centro de estética",
      "clientas que no se presentan",
    ],
    publishedAt: "2026-11-01",
    updatedAt: "2026-11-01",
    readMinutes: 7,
    answer:
      "Las citas perdidas se reducen sobre todo con recordatorios automáticos (uno 24–48 horas antes y otro corto el mismo día), una forma fácil de cancelar o cambiar la cita y una política de cancelación clara que la clienta acepta al reservar. Si además rellenas los huecos libres rápido, el impacto en tu facturación se nota en pocas semanas.",
    takeaways: [
      "La mayoría de no-shows son olvidos, no mala fe: un buen recordatorio resuelve gran parte del problema.",
      "Combina canales: confirmación por email al reservar y recordatorio por SMS o WhatsApp antes de la cita.",
      "Facilita cancelar: una clienta que avisa con tiempo es mejor que una que no aparece.",
      "Una política de cancelación escrita y aceptada al reservar evita discusiones.",
      "Mide tus no-shows cada mes para saber si las medidas funcionan.",
    ],
    intro: [
      "Tienes la cabina preparada, el láser encendido y la hora reservada. La clienta no aparece y no contesta al teléfono. Si te pasa una vez al mes, molesta. Si te pasa varias veces por semana, es un agujero en tu facturación que muchas veces ni siquiera se mide.",
      "La buena noticia: las citas perdidas no son inevitables. Con unos pocos cambios en cómo confirmas, recuerdas y gestionas las citas, la mayoría de centros de estética reducen los no-shows de forma clara. Te contamos cómo hacerlo, paso a paso.",
    ],
    sections: [
      {
        heading: "¿Cuánto te cuesta realmente una cita perdida?",
        paragraphs: [
          "Haz la cuenta con tus propios números. Un ejemplo: si pierdes tres citas por semana con un precio medio de 60 €, son 180 € a la semana. En 48 semanas de trabajo, más de 8.600 € al año. Y eso sin contar el sueldo de la profesional que esperaba, el producto preparado o la clienta que no pudo reservar porque el hueco estaba ocupado.",
          "En tratamientos largos, como una sesión de micropigmentación o un tratamiento de medicina estética, una sola ausencia puede costar más que todo un día de manicuras.",
        ],
        callout:
          "Apunta durante un mes cuántas citas se pierden y cuántas se cancelan con menos de 24 horas. Sin ese dato no sabrás si las medidas funcionan.",
      },
      {
        heading: "¿Por qué no se presentan las clientas?",
        paragraphs: [
          "Si hablas con tus clientas, casi nunca es mala intención. Las causas más habituales son:",
        ],
        bullets: [
          "**Olvido**, sobre todo en citas reservadas con semanas de antelación.",
          "**Cancelar da pereza o vergüenza**: hay que llamar, y en horario de cabina nadie coge el teléfono.",
          "**Imprevistos** de trabajo, niños o salud, sin una forma rápida de avisar.",
          "**Confusión con la hora o el día**, cuando la cita se cerró de palabra o por un mensaje perdido en un chat.",
          "**Poco compromiso**: una cita gratuita o sin ninguna condición se percibe como menos importante.",
        ],
      },
      {
        heading: "¿Qué recordatorios funcionan mejor: WhatsApp, SMS o email?",
        paragraphs: [
          "Cada canal tiene su papel. Lo que mejor funciona es combinarlos y automatizarlos para no depender de que alguien se acuerde de escribir.",
        ],
        table: {
          headers: ["Canal", "Ventaja", "Úsalo para"],
          rows: [
            ["Email", "Gratis, admite detalles y enlaces", "Confirmación al reservar, instrucciones previas, ficha de anamnesis"],
            ["SMS", "Llega siempre, se lee rápido", "Recordatorio 24 horas antes"],
            ["WhatsApp", "El canal que tus clientas ya usan a diario", "Recordatorio y respuesta rápida"],
          ],
        },
        callout:
          "Con Treatflow los recordatorios por email, SMS o WhatsApp salen solos según las reglas que definas, y la clienta recibe en el mismo mensaje cómo cambiar o cancelar su cita.",
      },
      {
        heading: "¿Cuándo enviar los recordatorios de cita?",
        paragraphs: [
          "No hay un horario mágico, pero este esquema funciona en la mayoría de centros:",
        ],
        steps: [
          "Al reservar: confirmación inmediata con fecha, hora, dirección y servicio.",
          "Si el tratamiento lo requiere: la ficha de anamnesis o el consentimiento unos días antes, para rellenar en casa.",
          "24–48 horas antes: recordatorio con opción de cambiar o cancelar.",
          "El mismo día (opcional): un mensaje breve unas horas antes para citas largas o primeras visitas.",
          "Después de la cita: agradecimiento y, si procede, invitación a reservar la siguiente sesión.",
        ],
      },
      {
        heading: "¿Necesitas una política de cancelación?",
        paragraphs: [
          "Sí, y por escrito. Una política clara protege tu tiempo y evita conversaciones incómodas. Debe ser sencilla, razonable y visible **antes** de que la clienta reserve: en tu web, en la página de reservas y en la confirmación.",
          "Lo habitual es pedir aviso con al menos 24 horas. Algunos centros piden una señal para tratamientos largos o para clientas que ya han faltado antes. Si decides cobrar por cancelaciones tardías, explícalo de forma transparente y aplícalo con criterio: una clienta fiel con una urgencia no merece el mismo trato que alguien que falta por tercera vez.",
        ],
        bullets: [
          "Plazo de aviso (por ejemplo, 24 horas).",
          "Cómo cancelar: enlace, teléfono o WhatsApp.",
          "Qué pasa si no se avisa o si la clienta llega muy tarde.",
          "Excepciones (enfermedad, causas de fuerza mayor).",
        ],
      },
      {
        heading: "¿Qué hacer con los huecos que quedan libres?",
        paragraphs: [
          "Una cancelación con tiempo no es un problema si puedes volver a llenar el hueco. Para eso ayuda tener las **reservas online** abiertas: el hueco liberado aparece al instante y cualquier clienta puede cogerlo, también fuera de horario.",
          "Además, ten una lista de clientas que te han dicho que les vendría bien adelantar su cita y publica en tus historias de Instagram los huecos de última hora. Un mensaje del tipo «se ha quedado libre mañana a las 11:00» suele funcionar bien.",
        ],
      },
      {
        heading: "¿Cómo tratar a las clientas que faltan a menudo?",
        paragraphs: [
          "Anota cada ausencia en la ficha de la clienta. Así sabes, sin depender de la memoria, quién falta de forma repetida. A partir de la segunda o tercera vez puedes pedir confirmación activa, una señal o reservar solo por teléfono.",
          "Hazlo con tacto: un mensaje personal del tipo «te echamos de menos en tu cita de ayer, ¿todo bien?» recupera más clientas que un reproche.",
        ],
      },
      {
        heading: "¿Cómo poner todo esto en marcha en una semana?",
        paragraphs: [
          "No hace falta cambiarlo todo de golpe. Este plan de siete días es realista incluso con la agenda llena:",
        ],
        steps: [
          "Día 1: cuenta las citas perdidas y las cancelaciones tardías del último mes.",
          "Día 2: redacta tu política de cancelación en cinco líneas, clara y amable.",
          "Día 3: publícala en tu web, en la página de reservas y en tu perfil de Google.",
          "Día 4: activa la confirmación automática por email y el recordatorio por SMS o WhatsApp.",
          "Día 5: añade en cada recordatorio un enlace para cambiar o cancelar la cita.",
          "Día 6: explica el nuevo sistema al equipo y cómo anotar las ausencias en la ficha.",
          "Día 7: decide cómo vas a rellenar los huecos de última hora (reservas online, lista de clientas, historias de Instagram).",
        ],
        callout:
          "Al cabo de un mes, vuelve a contar. Si las ausencias han bajado, sigue igual. Si no, revisa el momento de los recordatorios o si las clientas encuentran fácilmente cómo cancelar.",
      },
    ],
    faq: [
      {
        q: "¿Cuánto antes debo enviar el recordatorio de la cita?",
        a: "Lo más habitual es entre 24 y 48 horas antes. Así la clienta tiene tiempo de cancelar y tú de volver a ocupar el hueco. Para citas largas o primeras visitas puedes añadir un segundo aviso corto el mismo día.",
      },
      {
        q: "¿Puedo enviar recordatorios por WhatsApp a mis clientas?",
        a: "Sí, los recordatorios de una cita que la clienta ha reservado forman parte del servicio. Informa en tu política de privacidad de que usas ese canal y no mezcles el recordatorio con promociones si no tienes su consentimiento para comunicaciones comerciales.",
      },
      {
        q: "¿Es legal cobrar una penalización por no presentarse?",
        a: "En general puedes fijar condiciones de cancelación si las informas de forma clara antes de la reserva y la clienta las acepta. Deben ser proporcionadas. Si tienes dudas sobre tu caso concreto, consulta con una asesoría o con la normativa de consumo de tu comunidad autónoma o país.",
      },
      {
        q: "¿Las reservas online aumentan los no-shows?",
        a: "No necesariamente. Si cada reserva online recibe confirmación y recordatorio automáticos y la clienta puede cancelar con un clic, el efecto suele ser el contrario: avisa más y falta menos.",
      },
      {
        q: "¿Qué tasa de no-shows es normal?",
        a: "Depende mucho del tipo de servicio, de la antelación de la reserva y de tu clientela. Más que compararte con otros, mide tu propia tasa cada mes y comprueba que baja tras introducir recordatorios.",
      },
    ],
    related: [
      { pageKey: "messaging", label: "Recordatorios automáticos por email, SMS y WhatsApp" },
      { pageKey: "online-booking", label: "Reservas online para tu centro" },
      { pageKey: "appointment-calendar", label: "Calendario de citas" },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 3. Reservas online
  // ─────────────────────────────────────────────────────────────
  {
    topic: "online-booking-salon",
    lang: "es",
    slug: "reservas-online-centro-estetica",
    title: "Reservas online para tu centro de estética: ventajas y cómo configurarlas",
    metaTitle: "Reservas online para centros de estética: guía práctica",
    description:
      "Por qué tu centro de estética necesita reservas online, qué servicios abrir, cómo configurar tu agenda online paso a paso y dónde poner tu enlace de reservas.",
    excerpt:
      "Tus clientas quieren reservar a las once de la noche desde el sofá. Así montas una agenda online que trabaja por ti sin perder el control de tus cabinas.",
    category: "Agenda y citas",
    keywords: [
      "reservas online centro de estética",
      "agenda online estética",
      "sistema de reservas online",
      "reservar cita online belleza",
      "enlace de reservas Instagram",
      "citas online salón de belleza",
    ],
    publishedAt: "2026-11-01",
    updatedAt: "2026-11-01",
    readMinutes: 7,
    answer:
      "Las reservas online permiten que tus clientas reserven a cualquier hora sin llamar ni escribir por WhatsApp, lo que libera tiempo del equipo, llena huecos fuera del horario de atención y reduce errores de agenda. Lo ideal es usar un enlace de reservas propio, sin comisiones, conectado a tu agenda y con confirmación y recordatorios automáticos.",
    takeaways: [
      "Muchas clientas reservan fuera de tu horario: sin reservas online, esas citas se pierden o se retrasan.",
      "Un enlace de reservas propio no cobra comisión y no te pone al lado de la competencia.",
      "No todos los servicios deben ser reservables online: las primeras sesiones de láser o de medicina estética pueden requerir valoración previa.",
      "Pon tu enlace en Instagram, Google, WhatsApp Business y tu web.",
      "Conecta las reservas con recordatorios automáticos para que no aumenten las ausencias.",
    ],
    intro: [
      "Son las diez de la noche. Tu clienta acaba de ver en Instagram los resultados de un tratamiento facial y quiere reservar. Te escribe por WhatsApp, pero tú estás en casa y contestas a la mañana siguiente. Para entonces, quizá ya ha reservado en otro sitio.",
      "Las reservas online resuelven justo eso: tu agenda está abierta cuando tus clientas tienen tiempo, no solo cuando tú puedes atender el teléfono. En esta guía verás las ventajas reales, cómo configurarlas bien y los errores que conviene evitar.",
    ],
    sections: [
      {
        heading: "¿Qué ventajas tienen las reservas online para un centro de estética?",
        paragraphs: [
          "No se trata solo de modernizarse. Las reservas online cambian la forma de trabajar del equipo:",
        ],
        bullets: [
          "**Reservas 24/7**: también por la noche, en fin de semana y en festivos.",
          "**Menos interrupciones**: nadie tiene que dejar a una clienta en la camilla para coger el teléfono.",
          "**Menos errores**: la clienta elige servicio, profesional y hora; no hay malentendidos de horario.",
          "**Agenda siempre actualizada**: las cancelaciones liberan el hueco al momento.",
          "**Mejor primera impresión**: reservar en un minuto transmite profesionalidad.",
          "**Datos completos**: nombre, teléfono y email llegan directamente a la ficha de la clienta.",
        ],
      },
      {
        heading: "¿Marketplace o enlace de reservas propio?",
        paragraphs: [
          "Hay dos formas de ofrecer reservas online. En un **marketplace** tu centro aparece en un directorio junto a otros, y la plataforma suele cobrar por reserva o por clienta nueva. Con un **enlace de reservas propio**, la clienta reserva directamente contigo, en una página con tu nombre, tus servicios y tus precios.",
          "Con Treatflow tienes tu enlace de reservas personal, conectado a tu agenda, sin comisión por reserva y sin que tu clienta vea otros centros. La relación y los datos siguen siendo tuyos.",
        ],
      },
      {
        heading: "¿Cómo configurar tu agenda online paso a paso?",
        paragraphs: [
          "Una buena configuración evita la mayoría de problemas. Sigue este orden:",
        ],
        steps: [
          "Revisa tu carta de servicios: nombres claros, duración real (incluida la preparación de cabina) y precio o precio desde.",
          "Define qué profesional y qué cabina o equipo hace cada servicio.",
          "Configura horarios, descansos y días festivos de cada persona.",
          "Decide con cuánta antelación mínima se puede reservar y hasta cuándo se puede cancelar online.",
          "Activa la confirmación por email y los recordatorios por SMS o WhatsApp.",
          "Añade tu política de cancelación y, si aplica, la ficha de anamnesis que debe rellenarse antes.",
          "Haz tres reservas de prueba desde el móvil, como si fueras clienta, y corrige lo que no se entienda.",
        ],
      },
      {
        heading: "¿Qué servicios conviene dejar reservar online?",
        paragraphs: [
          "No todo tiene que estar abierto. Una regla útil: abre online los servicios repetitivos y bien definidos, y deja para una consulta previa los que necesitan valoración profesional.",
        ],
        table: {
          headers: ["Servicio", "¿Reserva online?", "Comentario"],
          rows: [
            ["Manicura, pedicura, relleno de uñas", "Sí", "Ideal para reservas rápidas y repetidas"],
            ["Relleno de pestañas, lifting", "Sí", "Con recordatorio automático para el próximo relleno"],
            ["Tratamientos faciales y corporales", "Sí", "Indica bien la duración y la preparación"],
            ["Sesiones de depilación láser (bono en curso)", "Sí", "La primera sesión, mejor tras valoración y prueba"],
            ["Micropigmentación", "Consulta previa", "Abre online la consulta o el retoque"],
            ["Medicina estética", "Consulta o valoración", "El tratamiento se decide tras la valoración médica"],
          ],
        },
      },
      {
        heading: "¿Dónde colocar tu enlace de reservas?",
        paragraphs: [
          "El mejor sistema de reservas no sirve si nadie lo encuentra. Pon tu enlace en todos los sitios donde tus clientas ya te buscan:",
        ],
        bullets: [
          "En la biografía de Instagram y en los destacados de tus historias.",
          "En tu perfil de empresa de Google, con el botón de reservar o el enlace a tu web.",
          "Como respuesta rápida en WhatsApp Business.",
          "En tu web, con un botón visible en todas las páginas.",
          "En la firma de tu email y en un código QR en recepción.",
        ],
        callout:
          "Si todavía no tienes web, Treatflow ofrece de forma opcional una web para tu centro con el botón de reserva ya integrado.",
      },
      {
        heading: "¿Qué errores conviene evitar?",
        paragraphs: [
          "Estos fallos son los que más frustran a las clientas y al equipo:",
        ],
        bullets: [
          "Duraciones irreales que provocan retrasos en cadena.",
          "Demasiados servicios con nombres parecidos: la clienta no sabe cuál elegir.",
          "Agenda online y agenda de recepción separadas, con riesgo de citas dobles.",
          "No enviar confirmación ni recordatorio.",
          "Dejar que se reserve con minutos de antelación sin poder preparar la cabina.",
        ],
      },
      {
        heading: "¿Cómo combinar las reservas online con bonos y tratamientos por sesiones?",
        paragraphs: [
          "En estética y depilación láser muchas clientas compran un bono de varias sesiones. Lo ideal es que la reserva online y el bono estén conectados: la clienta reserva su siguiente sesión, y tú ves en su ficha cuántas le quedan y cuándo fue la última.",
          "Para tratamientos con intervalos fijos, como el láser (varias semanas entre sesiones) o el relleno de pestañas, configura un recordatorio que invite a reservar justo cuando toca. Así la clienta no tiene que acordarse y tú mantienes el ritmo del tratamiento, que también influye en el resultado.",
          "Y si el tratamiento requiere una ficha de anamnesis o un consentimiento, haz que se envíe automáticamente al reservar. Llegará a la cita con todo rellenado y firmado, y tú ganarás minutos de cabina en cada visita.",
        ],
      },
      {
        heading: "¿Cómo saber si tus reservas online funcionan?",
        paragraphs: [
          "Tras uno o dos meses, revisa estos datos: qué porcentaje de citas llega por el enlace, a qué horas se reserva (te sorprenderá cuántas reservas entran de noche), qué servicios se reservan más online y si las ausencias se mantienen bajas. Con esa información puedes ajustar horarios, abrir más servicios o reforzar el enlace en el canal que mejor funciona.",
        ],
      },
      {
        heading: "¿Se pierde el trato personal con las reservas online?",
        paragraphs: [
          "Al contrario. Si el equipo no pasa el día contestando mensajes para cuadrar horas, tiene más tiempo para lo que de verdad importa: la conversación en cabina, el asesoramiento y el seguimiento. Y quien prefiera llamar puede seguir haciéndolo; las reservas online son una opción más, no la única.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta un sistema de reservas online para un centro de estética?",
        a: "Depende del modelo. Los marketplaces suelen cobrar comisión por reserva o por clienta nueva. Los programas de gestión cobran una cuota fija. En Treatflow, la agenda con reservas online está incluida en el plan Booking por 59 € al mes (53 € con pago anual), sin comisión por reserva.",
      },
      {
        q: "¿Puedo poner el enlace de reservas en Instagram?",
        a: "Sí. Es uno de los lugares más eficaces. Ponlo en la biografía y recuérdalo en tus historias y publicaciones con un llamado claro, por ejemplo «reserva tu cita en el enlace de la bio».",
      },
      {
        q: "¿Qué pasa si una clienta reserva un servicio que no le conviene?",
        a: "Por eso conviene dejar los tratamientos que requieren valoración como «consulta previa». Además, una ficha de anamnesis enviada antes de la cita te permite detectar contraindicaciones y reorganizar la cita a tiempo.",
      },
      {
        q: "¿Puede la clienta cancelar o cambiar su cita online?",
        a: "Sí, si lo permites. Lo recomendable es dejar cambiar o cancelar online hasta un plazo que tú decides, por ejemplo 24 horas antes. Pasado ese plazo, la clienta debe contactar contigo directamente.",
      },
      {
        q: "¿Las clientas mayores usan las reservas online?",
        a: "Cada vez más, sobre todo si el proceso es sencillo y funciona bien en el móvil. Para quien no quiera, mantener el teléfono o WhatsApp como alternativa es lo más sensato.",
      },
    ],
    related: [
      { pageKey: "online-booking", label: "Reservas online sin comisiones" },
      { pageKey: "appointment-calendar", label: "Calendario de citas por profesional y cabina" },
      { pageKey: "studio-website", label: "Web para tu centro con botón de reserva" },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 4. Ficha de cliente y consentimiento
  // ─────────────────────────────────────────────────────────────
  {
    topic: "digital-consultation-forms",
    lang: "es",
    slug: "ficha-cliente-digital-estetica",
    title: "Ficha de cliente y consentimiento informado digital en estética: guía completa",
    metaTitle: "Ficha de cliente y consentimiento digital en estética",
    description:
      "Qué debe incluir la ficha de cliente en estética, cuándo necesitas consentimiento informado, si vale la firma digital y cómo pasar del papel al formato digital.",
    excerpt:
      "La ficha de anamnesis y el consentimiento informado protegen a tu clienta y a tu centro. Te explicamos qué preguntar según el tratamiento y cómo digitalizarlo sin complicaciones.",
    category: "Fichas y documentación",
    keywords: [
      "ficha de cliente estética",
      "ficha de anamnesis estética",
      "consentimiento informado estética",
      "consentimiento informado depilación láser",
      "consentimiento informado micropigmentación",
      "firma digital consentimiento",
      "ficha técnica cliente estética",
    ],
    publishedAt: "2026-11-01",
    updatedAt: "2026-11-01",
    readMinutes: 8,
    answer:
      "La ficha de cliente (o ficha de anamnesis) recoge antes del tratamiento los datos de salud relevantes, como alergias, medicación, embarazo o problemas de piel, y el consentimiento informado documenta que la clienta conoce los riesgos y acepta el tratamiento. En formato digital, la clienta los rellena y firma desde el móvil antes de la cita y quedan guardados en su ficha, ordenados y protegidos.",
    takeaways: [
      "La ficha de anamnesis detecta contraindicaciones; el consentimiento informado documenta que la clienta acepta el tratamiento y sus riesgos.",
      "Adapta las preguntas a cada tratamiento: láser, micropigmentación, pestañas y medicina estética necesitan preguntas distintas.",
      "Los datos de salud son categoría especial según el RGPD: guárdalos con acceso restringido y en servidores seguros.",
      "Enviar los formularios antes de la cita ahorra tiempo en cabina y permite reorganizar si hay contraindicaciones.",
      "Actualiza la ficha periódicamente y siempre que cambie la salud o la medicación de la clienta.",
    ],
    intro: [
      "Una clienta llega a su primera sesión de láser. Rellena a mano una ficha en recepción, con prisa, y se olvida de mencionar que toma un antibiótico fotosensibilizante. Ese olvido puede acabar en una quemadura y en un problema serio para tu centro.",
      "La ficha de cliente y el consentimiento informado no son burocracia: son la base de un tratamiento seguro. En esta guía te contamos qué deben incluir, en qué se diferencian y cómo digitalizarlos para que tus clientas los rellenen con calma, antes de llegar.",
    ],
    sections: [
      {
        heading: "¿Qué es la ficha de cliente o ficha de anamnesis en estética?",
        paragraphs: [
          "Es el cuestionario que recoge la información que necesitas para decidir si un tratamiento es adecuado y cómo hacerlo. Incluye datos de contacto, antecedentes de salud relevantes, hábitos y expectativas. En medicina estética forma parte de la historia clínica; en un centro de estética es tu herramienta para trabajar con seguridad.",
          "Junto a la anamnesis está la **ficha técnica** o documentación del tratamiento: qué hiciste, con qué parámetros o productos y cómo reaccionó la piel. Las dos juntas te dan el historial completo de cada clienta.",
        ],
      },
      {
        heading: "¿Qué preguntas debe incluir según el tratamiento?",
        paragraphs: [
          "Hay preguntas comunes a todos (alergias, medicación, embarazo o lactancia, enfermedades de la piel) y otras específicas. Esta tabla te sirve como punto de partida; revísala con tu formación y, en medicina estética, con el criterio médico.",
        ],
        table: {
          headers: ["Tratamiento", "Preguntas clave"],
          rows: [
            ["Depilación láser / IPL", "Fototipo, exposición solar o autobronceador reciente, medicación fotosensibilizante, tatuajes en la zona, historial de herpes"],
            ["Micropigmentación", "Anticoagulantes, tendencia a queloides, herpes labial, diabetes, tratamientos previos en la zona"],
            ["Pestañas y lifting", "Alergias a adhesivos o cosméticos, cirugía ocular reciente, lentillas, conjuntivitis"],
            ["Tratamientos faciales y peelings", "Retinoides o isotretinoína, sensibilidad, rosácea, procedimientos recientes"],
            ["Medicina estética", "Alergias, medicación, enfermedades autoinmunes, rellenos o toxina previos, expectativas"],
            ["Uñas", "Alergias a acrílicos o geles, hongos, problemas de circulación"],
          ],
        },
      },
      {
        heading: "¿Qué diferencia hay entre la ficha y el consentimiento informado?",
        paragraphs: [
          "La ficha de anamnesis pregunta; el consentimiento informa y documenta la aceptación. En el consentimiento explicas en qué consiste el tratamiento, sus riesgos y efectos habituales, los cuidados posteriores y las alternativas. La clienta confirma que lo ha entendido y lo firma.",
          "En el ámbito sanitario, la Ley 41/2002 de autonomía del paciente exige el consentimiento por escrito en procedimientos invasivos, lo que afecta de lleno a las clínicas de medicina estética. En un centro de estética no sanitario no siempre es una obligación legal expresa, pero un consentimiento firmado es tu mejor prueba de que informaste bien a la clienta, sobre todo en láser y micropigmentación.",
        ],
        callout:
          "Los requisitos concretos pueden variar según tu actividad, tu comunidad autónoma o tu país. Si tienes una clínica o dudas sobre tu caso, revisa tus modelos con una asesoría especializada.",
      },
      {
        heading: "¿Es válida la firma digital en un consentimiento?",
        paragraphs: [
          "Sí. El Reglamento europeo eIDAS establece que no se puede negar efecto jurídico a una firma electrónica solo por ser electrónica. Para un centro de estética, una firma en pantalla vinculada al formulario, con fecha y hora y guardada en la ficha de la clienta, es mucho más fácil de localizar y demostrar que una hoja en un archivador.",
          "Lo importante es que el documento firmado no se pueda modificar después, que quede asociado a la clienta y a la fecha, y que puedas recuperarlo cuando lo necesites.",
        ],
      },
      {
        heading: "¿Cómo funciona la ficha digital paso a paso?",
        paragraphs: [
          "Un flujo típico, como el que usan los centros con Treatflow, es este:",
        ],
        steps: [
          "Creas tus plantillas de anamnesis y consentimiento una sola vez, una por tipo de tratamiento.",
          "La clienta reserva y recibe automáticamente el formulario que corresponde a su servicio.",
          "Lo rellena en casa, desde el móvil, y lo firma en la pantalla.",
          "Las respuestas y la firma se guardan en su ficha de clienta.",
          "Antes de la cita revisas las respuestas y detectas contraindicaciones a tiempo.",
          "Tras el tratamiento documentas parámetros, notas y fotos de antes y después en la misma ficha.",
        ],
        callout:
          "En Treatflow también puedes dictar las notas del tratamiento por voz en lugar de escribirlas, y la nota queda guardada en la visita.",
      },
      {
        heading: "¿Qué errores son los más habituales en las fichas de clientas?",
        paragraphs: [
          "Estos fallos se repiten en muchos centros, en papel y también en digital:",
        ],
        bullets: [
          "Preguntas demasiado genéricas («¿tienes alguna enfermedad?») que no detectan contraindicaciones concretas.",
          "Fichas larguísimas que la clienta rellena sin leer.",
          "Consentimientos copiados de internet que no corresponden a tu técnica ni a tu equipo.",
          "Respuestas que nadie revisa antes de empezar el tratamiento.",
          "Fotos de antes y después guardadas en el móvil personal o en chats.",
          "Fichas antiguas que nunca se actualizan.",
        ],
      },
      {
        heading: "¿Cada cuánto hay que actualizar la ficha de cliente?",
        paragraphs: [
          "Como mínimo, una vez al año para clientas habituales, y siempre que haya cambios: embarazo, nueva medicación, una intervención o un problema de piel. Un buen hábito es preguntar al inicio de cada sesión «¿ha cambiado algo desde la última vez?» y anotarlo.",
          "Para tratamientos por bono, como la depilación láser, revisa especialmente la exposición solar y la medicación antes de cada sesión.",
        ],
      },
      {
        heading: "¿Cuánto tiempo hay que guardar las fichas y consentimientos?",
        paragraphs: [
          "En los centros sanitarios, la Ley 41/2002 obliga a conservar la documentación clínica como mínimo cinco años desde el alta de cada proceso, y algunas comunidades autónomas fijan plazos más largos. En un centro de estética no sanitario, el RGPD exige guardarlos solo el tiempo necesario, que normalmente incluye el plazo en que podrías tener que defenderte de una reclamación.",
          "Define un plazo por escrito, aplícalo a todas las clientas y borra o anonimiza lo que ya no necesites.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Es obligatorio el consentimiento informado en un centro de estética?",
        a: "En clínicas de medicina estética y procedimientos invasivos, sí, por escrito. En centros de estética no sanitarios no siempre existe una obligación expresa, pero para láser, micropigmentación o peelings es muy recomendable: protege a la clienta y documenta que la informaste.",
      },
      {
        q: "¿Puedo usar el mismo consentimiento para todos los tratamientos?",
        a: "No es buena idea. Cada tratamiento tiene riesgos y cuidados distintos. Lo correcto es tener un consentimiento por tipo de tratamiento, con un lenguaje claro y adaptado.",
      },
      {
        q: "¿Qué hago con las fichas en papel que ya tengo?",
        a: "Puedes seguir guardándolas de forma segura hasta que venza su plazo de conservación y empezar con fichas digitales para las nuevas visitas. Si digitalizas fichas antiguas, guarda las copias con el mismo nivel de protección y destruye el papel de forma segura.",
      },
      {
        q: "¿Puede la clienta rellenar la ficha en recepción en una tablet?",
        a: "Sí, es una buena alternativa para quien no la haya rellenado en casa. Aun así, enviarla antes de la cita ahorra tiempo en cabina y da a la clienta tranquilidad para responder bien.",
      },
      {
        q: "¿Quién puede ver la ficha de salud de una clienta?",
        a: "Solo las personas que la necesitan para el tratamiento. Por eso conviene un software con permisos por rol, en lugar de carpetas compartidas o fotos en el móvil personal.",
      },
    ],
    related: [
      { pageKey: "forms", label: "Fichas y consentimientos digitales" },
      { pageKey: "treatment-documentation", label: "Documentación de tratamientos" },
      { pageKey: "client-records", label: "Fichas de clientes" },
    ],
    sources: [
      { label: "Ley 41/2002, básica reguladora de la autonomía del paciente (BOE)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2002-22188" },
      { label: "Reglamento (UE) 910/2014 eIDAS, EUR-Lex", url: "https://eur-lex.europa.eu/eli/reg/2014/910/oj" },
      { label: "Agencia Española de Protección de Datos (AEPD)", url: "https://www.aepd.es" },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 5. Fidelización
  // ─────────────────────────────────────────────────────────────
  {
    topic: "client-retention",
    lang: "es",
    slug: "fidelizar-clientes-centro-estetica",
    title: "Cómo fidelizar clientas en tu centro de estética: 7 estrategias que funcionan",
    metaTitle: "Cómo fidelizar clientas en tu centro de estética",
    description:
      "Siete estrategias para fidelizar clientas en tu centro de estética: próxima cita reservada, mensajes automáticos, bonos, trato personal y recuperar inactivas.",
    excerpt:
      "Captar clientas nuevas cuesta mucho más que conservar las que ya tienes. Estas siete estrategias convierten una primera visita en una relación de años.",
    category: "Marketing y fidelización",
    keywords: [
      "fidelizar clientes centro de estética",
      "fidelización clientes estética",
      "estrategias de fidelización belleza",
      "bonos de sesiones estética",
      "recuperar clientes inactivos",
      "marketing para centros de estética",
    ],
    publishedAt: "2026-11-01",
    updatedAt: "2026-11-01",
    readMinutes: 7,
    answer:
      "Para fidelizar clientas en un centro de estética, lo más eficaz es reservar la próxima cita antes de que se vaya, enviar mensajes automáticos en el momento justo (recordatorio de relleno, cumpleaños, seguimiento) y personalizar cada visita con la información de su ficha. Los bonos de sesiones y las tarjetas regalo refuerzan el vínculo, y una campaña para clientas inactivas recupera a quienes se han alejado.",
    takeaways: [
      "La segunda visita es la más importante: propón la siguiente cita antes de que la clienta salga.",
      "Automatiza los mensajes que dependen del calendario: rellenos, retoques, sesiones de bono y cumpleaños.",
      "Usa la ficha de clienta para recordar preferencias y personalizar el trato.",
      "Los bonos de sesiones y las tarjetas regalo crean compromiso y traen clientas nuevas.",
      "Para enviar promociones necesitas consentimiento o una relación previa, según la LSSI.",
    ],
    intro: [
      "Inviertes en Instagram, en promociones de bienvenida y quizá en algún marketplace para que te conozcan. Llega una clienta nueva, queda encantada… y no vuelve. No porque le haya ido mal, sino porque nadie le propuso la siguiente cita y la vida se cruzó por medio.",
      "Fidelizar no es cuestión de suerte ni de descuentos constantes. Es un sistema: pequeños gestos en el momento adecuado. Aquí tienes siete estrategias que puedes aplicar desde esta semana.",
    ],
    sections: [
      {
        heading: "¿Por qué fidelizar es más rentable que captar clientas nuevas?",
        paragraphs: [
          "Una clienta que ya te conoce no necesita publicidad para reservar, confía en tu criterio para probar nuevos tratamientos y te recomienda a su entorno. Captar a una desconocida, en cambio, exige anuncios, ofertas y tiempo. Por eso, cada punto que mejoras en repetición suele tener más impacto en tu facturación que muchas campañas de captación.",
        ],
      },
      {
        heading: "¿Qué hace que una clienta quiera repetir la experiencia?",
        paragraphs: [
          "Más allá del resultado, las clientas vuelven por cómo se sienten en tu centro. Puntualidad, una cabina limpia y tranquila, una explicación clara de lo que vas a hacer y unos cuidados posteriores por escrito marcan la diferencia. Un mensaje unos días después para preguntar qué tal la piel o las pestañas cuesta segundos y se recuerda durante meses.",
          "Revisa tu proceso completo con ojos de clienta: cómo reserva, qué recibe antes de la cita, cómo la recibes, qué se lleva a casa y qué pasa después. Cada punto flojo es una oportunidad de mejora.",
        ],
      },
      {
        heading: "1. ¿Cómo conseguir que la clienta vuelva tras la primera visita?",
        paragraphs: [
          "Proponiendo la siguiente cita antes de que se vaya. En uñas, pestañas o depilación láser el siguiente paso es evidente: el relleno o la siguiente sesión. Dilo con naturalidad: «para que el resultado se mantenga, lo ideal es vernos en tres semanas, ¿te va bien el jueves 14?».",
          "Si prefiere no reservar en ese momento, anótalo en su ficha y programa un recordatorio para unos días antes de cuando debería volver.",
        ],
      },
      {
        heading: "2. ¿Qué mensajes automáticos merece la pena enviar?",
        paragraphs: [
          "Los que aportan algo a la clienta en el momento oportuno. Con un software como Treatflow se envían solos por email, SMS o WhatsApp:",
        ],
        table: {
          headers: ["Mensaje", "Cuándo", "Objetivo"],
          rows: [
            ["Confirmación y recordatorio", "Al reservar y 24–48 h antes", "Evitar olvidos"],
            ["Cuidados posteriores", "El mismo día del tratamiento", "Mejor resultado y menos dudas"],
            ["Seguimiento", "Pocos días después", "Mostrar interés y detectar problemas"],
            ["Recordatorio de relleno o sesión", "Según el ciclo del tratamiento", "Que reserve a tiempo"],
            ["Felicitación de cumpleaños", "En su cumpleaños", "Detalle personal, con o sin regalo"],
          ],
        },
      },
      {
        heading: "3. ¿Cómo personalizar el trato con la ficha de clienta?",
        paragraphs: [
          "Recordar que prefiere el té sin azúcar, que tiene la piel sensible en invierno o que la última vez eligió un tono nude marca la diferencia. Nadie puede acordarse de todo con decenas de clientas a la semana, pero la ficha digital sí.",
          "Anota preferencias, productos usados, fotos de resultados y comentarios personales relevantes. Antes de cada cita, échale un vistazo de 30 segundos: tu clienta notará que la conoces.",
        ],
      },
      {
        heading: "4. ¿Funcionan los bonos de sesiones y las tarjetas regalo?",
        paragraphs: [
          "Sí, y en España son un clásico. Un bono de varias sesiones de láser, de tratamientos faciales o de masajes asegura que la clienta vuelva y te da previsibilidad. Las tarjetas regalo, además, traen clientas nuevas recomendadas por las actuales, sobre todo en Navidad, San Valentín y el Día de la Madre.",
          "La clave es controlarlos bien: cuántas sesiones quedan, fecha de caducidad y quién lo canjea. Un Excel o un cuaderno acaban dando problemas; un sistema de vales integrado evita discusiones.",
        ],
      },
      {
        heading: "5. ¿Cómo convertir a tus clientas en embajadoras?",
        paragraphs: [
          "Las recomendaciones son la publicidad más creíble. Facilítalas:",
        ],
        bullets: [
          "Pide una reseña en Google justo después de una cita en la que la clienta se ha ido feliz.",
          "Ofrece un detalle a quien traiga a una amiga, y otro a la amiga.",
          "Comparte resultados en redes, siempre con el consentimiento expreso de la clienta para usar sus fotos.",
        ],
      },
      {
        heading: "6. ¿Cómo recuperar a las clientas inactivas?",
        paragraphs: [
          "Revisa cada mes qué clientas llevan más tiempo del habitual sin venir. Para una clienta de uñas pueden ser seis semanas; para un facial, tres meses.",
        ],
        steps: [
          "Filtra en tu software las clientas sin cita desde hace un tiempo definido.",
          "Envía un mensaje personal y breve, sin presión: «hace tiempo que no te vemos, ¿te reservo un hueco?».",
          "Si quieres, añade un pequeño incentivo con fecha límite.",
          "Anota la respuesta en la ficha: si se ha mudado o ya no le interesa, no insistas.",
        ],
      },
      {
        heading: "7. ¿Qué indicadores debes medir?",
        paragraphs: [
          "Lo que no se mide no mejora. Con estos cuatro datos sabrás si tu fidelización funciona:",
        ],
        table: {
          headers: ["Indicador", "Qué te dice"],
          rows: [
            ["Tasa de repetición", "Qué porcentaje de clientas nuevas vuelve a reservar"],
            ["Tiempo entre visitas", "Si las clientas vuelven cuando deberían"],
            ["Clientas inactivas", "A cuántas has perdido el rastro"],
            ["Valor medio por clienta", "Cuánto factura de media cada clienta al año"],
          ],
        },
        callout:
          "Ojo con el RGPD y la LSSI: los recordatorios de citas forman parte del servicio, pero para enviar promociones por email, SMS o WhatsApp necesitas el consentimiento de la clienta o una relación previa con productos similares, y siempre una forma sencilla de darse de baja.",
      },
      {
        heading: "¿Cómo organizar la fidelización sin perder tiempo cada día?",
        paragraphs: [
          "La fidelización falla cuando depende de que alguien se acuerde. Por eso conviene dividirla en tres bloques: lo que se automatiza, lo que se hace en cada cita y lo que se revisa una vez al mes.",
        ],
        bullets: [
          "**Automático**: confirmaciones, recordatorios, cuidados posteriores, recordatorios de relleno y cumpleaños.",
          "**En cada cita**: proponer la siguiente, actualizar la ficha y anotar preferencias.",
          "**Cada mes**: revisar clientas inactivas, bonos a punto de caducar y los cuatro indicadores.",
        ],
        callout:
          "Con este reparto, la parte manual se queda en unos minutos al día y el resto lo hace el sistema. Así la fidelización deja de ser un propósito y se convierte en rutina.",
      },
    ],
    faq: [
      {
        q: "¿Qué es más eficaz para fidelizar: descuentos o atención personalizada?",
        a: "La atención personalizada. Los descuentos atraen, pero si son constantes devalúan tu servicio. Recordar preferencias, hacer seguimiento y proponer la siguiente cita crea un vínculo más duradero.",
      },
      {
        q: "¿Cada cuánto debo escribir a mis clientas?",
        a: "Solo cuando aportes algo: recordatorio, cuidados, seguimiento o una novedad relevante. Para promociones, una o dos veces al mes suele ser suficiente; más puede provocar bajas.",
      },
      {
        q: "¿Puedo enviar felicitaciones de cumpleaños por WhatsApp?",
        a: "Sí, si tienes la fecha de nacimiento con su permiso y la clienta ha aceptado recibir mensajes. Si la felicitación incluye una oferta, se considera comunicación comercial y necesitas su consentimiento.",
      },
      {
        q: "¿Qué hago si una clienta deja de venir tras una mala experiencia?",
        a: "Escríbele de forma personal, reconoce lo ocurrido sin excusas y ofrécele una solución concreta. Muchas clientas vuelven si sienten que las has escuchado. Anota lo aprendido para que no se repita.",
      },
      {
        q: "¿Cómo gestiono los bonos de sesiones sin errores?",
        a: "Con un sistema que registre cuántas sesiones quedan, la caducidad y cada canje, vinculado a la ficha de la clienta. Así cualquier persona del equipo puede consultarlo sin depender de tarjetas de cartón.",
      },
    ],
    related: [
      { pageKey: "messaging", label: "Mensajes automáticos para tus clientas" },
      { pageKey: "client-records", label: "Fichas de clientes con historial" },
    ],
    sources: [
      { label: "Ley 34/2002, de servicios de la sociedad de la información (LSSI), BOE", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758" },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 6. RGPD
  // ─────────────────────────────────────────────────────────────
  {
    topic: "gdpr-beauty-salon",
    lang: "es",
    slug: "rgpd-centro-estetica",
    title: "RGPD y LOPDGDD en tu centro de estética: guía práctica de protección de datos",
    metaTitle: "RGPD en centros de estética: guía práctica y checklist",
    description:
      "Qué exigen el RGPD y la LOPDGDD a un centro de estética: datos de salud, consentimientos, fotos, WhatsApp, brechas de seguridad y checklist de documentos.",
    excerpt:
      "Alergias, medicación, fotos de antes y después: en estética manejas datos de salud. Esto es lo que debes tener en orden según el RGPD y la LOPDGDD.",
    category: "Protección de datos",
    keywords: [
      "RGPD centro de estética",
      "protección de datos centro de estética",
      "LOPDGDD estética",
      "datos de salud RGPD",
      "AEPD centro de estética",
      "fotos antes y después RGPD",
      "protección de datos clínica estética",
    ],
    publishedAt: "2026-11-01",
    updatedAt: "2026-11-01",
    readMinutes: 9,
    answer:
      "Un centro de estética en España debe cumplir el RGPD y la LOPDGDD, y como trata datos de salud de sus clientas (alergias, medicación, embarazo, fotos de tratamientos) tiene que aplicar medidas reforzadas. Lo básico es informar a la clienta, tener una base legal para cada uso de sus datos, llevar un registro de actividades de tratamiento, firmar contratos con los proveedores que acceden a los datos y proteger la información con acceso restringido y sistemas seguros.",
    takeaways: [
      "Las fichas de anamnesis contienen datos de salud: son categoría especial según el art. 9 del RGPD.",
      "Necesitas cláusula informativa, registro de actividades, contratos de encargado y un procedimiento para atender derechos.",
      "Para usar fotos en redes sociales necesitas un consentimiento específico y aparte.",
      "Las promociones por email, SMS o WhatsApp requieren consentimiento o relación previa (LSSI).",
      "Ante una brecha de seguridad grave tienes 72 horas para notificarla a la AEPD.",
    ],
    intro: [
      "Muchos centros de estética creen que la protección de datos es cosa de grandes empresas o de hospitales. Pero piensa en lo que guardas: nombre, teléfono, alergias, medicación, embarazos, fotos de la cara o del cuerpo. Son datos muy personales, y la ley los protege con especial cuidado.",
      "Esta guía resume, en lenguaje claro, lo que el RGPD y la LOPDGDD esperan de un centro de estética, una clínica de medicina estética o un centro de depilación láser. No sustituye al asesoramiento jurídico, pero te ayuda a saber qué tienes que revisar.",
    ],
    sections: [
      {
        heading: "¿Qué normas de protección de datos se aplican a un centro de estética?",
        paragraphs: [
          "En España se aplican dos normas principales: el **Reglamento General de Protección de Datos (RGPD)**, común a toda la Unión Europea, y la **Ley Orgánica 3/2018 de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD)**, que lo concreta. La autoridad de control es la **Agencia Española de Protección de Datos (AEPD)**.",
          "Si envías comunicaciones comerciales por medios electrónicos, también entra en juego la **LSSI**. Y si tienes una clínica de medicina estética, la Ley 41/2002 de autonomía del paciente regula la historia clínica y el consentimiento informado.",
        ],
        callout:
          "Si tu centro está en Latinoamérica, aplica la ley de protección de datos de tu país. Muchos principios son parecidos (informar, pedir consentimiento, proteger los datos), pero los requisitos concretos cambian.",
      },
      {
        heading: "¿Son datos de salud los que recoges en la ficha de clienta?",
        paragraphs: [
          "Sí, en buena parte. Alergias, medicación, enfermedades de la piel, embarazo o tratamientos previos son **datos relativos a la salud**, una categoría especial del artículo 9 del RGPD. Su tratamiento está prohibido salvo excepciones, como el consentimiento explícito de la clienta o, en el ámbito sanitario, la prestación de asistencia sanitaria.",
          "En la práctica, para un centro de estética lo habitual es pedir el **consentimiento explícito** de la clienta para tratar esos datos con la finalidad del tratamiento estético, y recoger solo lo que realmente necesitas.",
        ],
      },
      {
        heading: "¿Qué documentos necesita tu centro para cumplir el RGPD?",
        paragraphs: [
          "Esta es la lista mínima que deberías tener preparada:",
        ],
        bullets: [
          "**Cláusula informativa** para clientas: quién eres, qué datos tratas, para qué, cuánto tiempo los guardas y cómo ejercer sus derechos.",
          "**Registro de actividades de tratamiento**: clientas, empleadas, proveedores, videovigilancia si la tienes.",
          "**Consentimientos** separados: datos de salud para el tratamiento, uso de fotos en redes, comunicaciones comerciales.",
          "**Contratos de encargado del tratamiento** con tu software, tu gestoría, tu proveedor de email o SMS.",
          "**Compromiso de confidencialidad** firmado por cada persona del equipo.",
          "**Procedimiento para atender derechos** (acceso, rectificación, supresión, oposición, limitación y portabilidad) en el plazo de un mes.",
          "**Procedimiento ante brechas de seguridad** y un registro de incidentes.",
          "**Política de privacidad y de cookies** en tu web.",
        ],
        callout:
          "La AEPD ofrece en su web guías y herramientas gratuitas para pequeñas empresas que tratan datos de bajo riesgo. Con datos de salud, conviene además revisar tu documentación con una asesoría.",
      },
      {
        heading: "¿Necesitas un delegado de protección de datos (DPD)?",
        paragraphs: [
          "Depende de tu actividad. La LOPDGDD obliga, entre otros, a los centros sanitarios legalmente obligados a mantener historias clínicas, con excepción de los profesionales sanitarios que ejercen a título individual. Una clínica de medicina estética con varios profesionales puede estar en este caso.",
          "Un centro de estética no sanitario normalmente no está obligado, aunque puede nombrar uno de forma voluntaria. Si no estás segura, consúltalo: el coste de un DPD externo suele ser asumible y te quita dudas.",
        ],
      },
      {
        heading: "¿Puedes hacer y publicar fotos de antes y después?",
        paragraphs: [
          "Hacer fotos para documentar el tratamiento es razonable y forma parte de la ficha, siempre que la clienta esté informada. **Publicarlas** en Instagram, en tu web o en un anuncio es otra finalidad y necesita un **consentimiento específico, aparte y revocable**.",
        ],
        bullets: [
          "Guarda las fotos en la ficha de la clienta, no en el móvil personal ni en chats.",
          "Pide el consentimiento para redes por separado, nunca escondido en el consentimiento del tratamiento.",
          "Si la clienta lo retira, deja de usar las fotos y retíralas de tus canales.",
          "Evita que se vean rasgos identificables si no son necesarios.",
        ],
      },
      {
        heading: "¿Puedes enviar recordatorios y promociones por WhatsApp o email?",
        paragraphs: [
          "Los **recordatorios de cita** y los mensajes sobre un servicio contratado forman parte de la relación con la clienta. Infórmale del canal que usas en tu cláusula informativa.",
          "Las **promociones** son otra cosa. Según la LSSI, necesitas su consentimiento previo, salvo que ya sea clienta y le ofrezcas productos o servicios similares a los que contrató, y siempre con una forma fácil y gratuita de darse de baja en cada mensaje. Usa una cuenta de empresa, no tu WhatsApp personal, y no compartas contactos en grupos donde todas ven los números de todas.",
        ],
      },
      {
        heading: "¿Qué hacer si sufres una brecha de seguridad?",
        paragraphs: [
          "Un móvil robado con fotos de clientas, un email enviado a la persona equivocada o un acceso indebido al programa son brechas de seguridad. Actúa así:",
        ],
        steps: [
          "Contén el problema: cambia contraseñas, bloquea el dispositivo o retira el acceso.",
          "Valora el riesgo para las clientas afectadas: qué datos, cuántas personas, si incluye datos de salud.",
          "Si hay riesgo para sus derechos, notifícalo a la AEPD en un máximo de 72 horas desde que lo conoces.",
          "Si el riesgo es alto, informa también a las clientas afectadas.",
          "Documenta la brecha y las medidas tomadas, aunque no tengas que notificarla.",
        ],
      },
      {
        heading: "¿Qué debe ofrecer tu software para ayudarte con el RGPD?",
        paragraphs: [
          "El software no te hace cumplir por sí solo, pero puede ponértelo mucho más fácil:",
        ],
        table: {
          headers: ["Requisito", "Qué buscar en el software"],
          rows: [
            ["Seguridad", "Conexión cifrada (SSL), copias de seguridad, acceso con contraseña personal"],
            ["Ubicación de los datos", "Servidores en la Unión Europea"],
            ["Contrato de encargado", "Contrato disponible y claro"],
            ["Acceso restringido", "Permisos por rol para el equipo"],
            ["Consentimientos", "Formularios con firma digital guardados en la ficha"],
            ["Derechos de la clienta", "Exportar, corregir y borrar datos fácilmente"],
          ],
        },
        callout:
          "Treatflow aloja los datos en servidores de la UE (Frankfurt), con SSL y copias de seguridad diarias, y guarda fichas, consentimientos firmados y fotos en la ficha de cada clienta. El centro sigue siendo el responsable y el propietario de los datos.",
      },
    ],
    faq: [
      {
        q: "¿Tengo que registrar mi centro en la AEPD?",
        a: "No. Desde el RGPD ya no existe la inscripción de ficheros en la AEPD. En su lugar debes llevar internamente un registro de actividades de tratamiento y tener tu documentación al día por si te la solicitan.",
      },
      {
        q: "¿Puedo guardar las fichas de clientas en papel?",
        a: "Sí, el RGPD también se aplica al papel. Deben estar en un armario cerrado con llave, con acceso solo para quien las necesita, y destruirse de forma segura cuando venza el plazo de conservación.",
      },
      {
        q: "¿Cuánto tiempo puedo guardar los datos de una clienta?",
        a: "El necesario para la finalidad y para cumplir obligaciones legales. En centros sanitarios, la documentación clínica se conserva al menos cinco años desde el alta según la Ley 41/2002, y algunas comunidades exigen más. Define tus plazos por escrito y aplícalos.",
      },
      {
        q: "¿Qué pasa si una clienta pide que borre sus datos?",
        a: "Debes atender la solicitud en el plazo de un mes. Borra lo que ya no necesites y conserva, bloqueado, solo lo que estés obligada a guardar por ley, explicándoselo a la clienta.",
      },
      {
        q: "¿Puedo usar WhatsApp para enviar la ficha de anamnesis?",
        a: "Es mejor no enviar ni recibir datos de salud por chat. Envía por WhatsApp o email un enlace a un formulario seguro, para que las respuestas se guarden directamente en la ficha de la clienta.",
      },
      {
        q: "¿Qué multas puede imponer la AEPD?",
        a: "El RGPD prevé multas que dependen de la gravedad y del tamaño de la empresa, además de apercibimientos. Para un centro pequeño, más que la cuantía, preocupa el daño a la confianza de las clientas: por eso merece la pena tener lo básico en orden.",
      },
    ],
    related: [
      { pageKey: "client-records", label: "Fichas de clientes seguras" },
      { pageKey: "forms", label: "Consentimientos con firma digital" },
      { pageKey: "treatment-documentation", label: "Documentación de tratamientos" },
    ],
    sources: [
      { label: "Agencia Española de Protección de Datos (AEPD)", url: "https://www.aepd.es" },
      { label: "Reglamento General de Protección de Datos (RGPD), EUR-Lex", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj" },
      { label: "Ley Orgánica 3/2018 (LOPDGDD), BOE", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673" },
      { label: "Ley 34/2002 (LSSI), BOE", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758" },
      { label: "Ley 41/2002 de autonomía del paciente, BOE", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2002-22188" },
    ],
  },
  // ---------------------------------------------------------------------------
  // 7. Calcular precios de tratamientos
  // ---------------------------------------------------------------------------
  {
    topic: "pricing-beauty-treatments",
    lang: "es",
    slug: "como-calcular-precios-centro-de-estetica",
    title: "Cómo calcular los precios de tu centro de estética: método paso a paso por tratamiento",
    metaTitle: "Cómo calcular los precios de un centro de estética",
    description:
      "Cómo calcular los precios de tus tratamientos: coste por hora mínimo, tiempo, producto y margen por servicio, comparación con la competencia y una tarifa clara.",
    excerpt:
      "Copiar la tarifa del centro de enfrente no es una estrategia. Aquí tienes el cálculo de tu coste por hora, cuatro ejemplos de precio y claves para una tarifa que da confianza.",
    category: "Gestión del centro",
    keywords: [
      "cómo calcular precios centro de estética",
      "precios centro de estética",
      "tarifa de precios estética",
      "coste por hora esteticista",
      "cuánto cobrar por una limpieza facial",
      "estrategia de precios salón de belleza",
      "precio extensiones de pestañas",
    ],
    publishedAt: "2026-11-03",
    updatedAt: "2026-11-03",
    readMinutes: 8,
    answer:
      "El precio correcto de un tratamiento se calcula de abajo arriba, desde tus costes, y solo al final se contrasta con el mercado. Primero saca tu coste por hora mínimo: gastos fijos mensuales más el sueldo que necesitas, dividido entre las horas que de verdad facturas. Multiplica esa tarifa por el tiempo total que ocupa el tratamiento (con preparación y limpieza), suma el producto consumido y un margen del 10–20 %.",
    takeaways: [
      "Coste por hora mínimo = (gastos fijos + tu sueldo) ÷ horas facturables, y son muchas menos que tus horas de apertura.",
      "Calcula todo el tiempo que el tratamiento ocupa la cabina y a la profesional, no solo los minutos en camilla.",
      "Suma el material fungible de cada servicio y un margen para reservas, reparaciones y crecimiento.",
      "Los precios de la competencia indican lo que acepta el mercado, no lo que tú necesitas ganar.",
      "Una tarifa clara, por niveles y visible online genera confianza y facilita que suban de categoría.",
    ],
    intro: [
      "Muchas dueñas de centros fijan sus precios una sola vez, al abrir, mirando lo que cobran los salones del barrio. Unos años después, el alquiler, el producto, la luz y los sueldos han subido, pero la tarifa apenas se ha movido. La agenda está llena; la cuenta del banco, no. Estar ocupada y ser rentable no son lo mismo.",
      "En esta guía verás cómo calcular precios que cubren tus costes y te pagan bien. Sirve para centros de estética, clínicas de medicina estética, centros de uñas, pestañas y micropigmentación, centros de depilación láser, spas y centros de masaje. Las cifras de los ejemplos son orientativas: cámbialas por las tuyas y tendrás un precio mínimo sólido para cada servicio.",
    ],
    sections: [
      {
        heading: "¿Por qué tantos centros de estética cobran de menos?",
        paragraphs: [
          "El motivo más habitual es que los precios se copian en lugar de calcularse. No conoces el alquiler, la plantilla ni la financiación del centro que tomas como referencia, así que heredas sus suposiciones y, quizá, también sus pérdidas.",
          "El segundo motivo es el miedo: a perder clientas fijas, a parecer cara, a tener huecos en la agenda. En la práctica, quien vuelve por el resultado y la experiencia rara vez se va por un precio razonable y bien explicado. Quien solo busca lo más barato se irá de todos modos a la siguiente oferta.",
          "El tercer motivo es el tiempo invisible. Un facial de 60 minutos, sumando la ficha previa, preparar la cabina, limpiar, desinfectar y anotar el tratamiento, te ocupa fácilmente 75 minutos. Si ese tiempo no está en el precio, lo estás regalando.",
        ],
      },
      {
        heading: "¿Cómo se calcula el coste por hora mínimo?",
        paragraphs: [
          "Tu coste por hora mínimo es lo que tiene que generar cada hora facturable para cubrir todos los gastos y pagarte un sueldo justo. Recalcúlalo al menos una vez al año y siempre que cambie un gasto importante, como un nuevo alquiler o un equipo nuevo.",
        ],
        steps: [
          "Suma tus gastos fijos mensuales: alquiler, suministros, seguros, software, marketing, gestoría, formación, renting o financiación de equipos y todo lo que pagas vengan o no las clientas.",
          "Decide el sueldo que necesitas como titular, incluyendo IRPF y la cuota de autónomos. Si tienes empleadas, añade su coste empresa completo.",
          "Calcula tus horas facturables: días laborables al mes × horas al día, menos el tiempo de gestión, pausas, limpieza entre clientas, bajas y huecos de agenda. Para la mayoría de centros es realista restar un 20–30 %.",
          "Divide gastos fijos más sueldo entre las horas facturables. Ese es tu precio por hora de equilibrio.",
          "Añade un margen de entre el 10 y el 20 % para reservas, averías, meses flojos e inversiones.",
        ],
        table: {
          headers: ["Concepto (ejemplo)", "Al mes"],
          rows: [
            ["Alquiler", "900 €"],
            ["Luz y agua", "150 €"],
            ["Seguros", "80 €"],
            ["Software de gestión", "59 €"],
            ["Marketing", "200 €"],
            ["Gestoría", "120 €"],
            ["Formación", "100 €"],
            ["Renting de aparatología", "350 €"],
            ["Otros", "141 €"],
            ["**Total gastos fijos**", "**2.100 €**"],
            ["Sueldo de la titular con IRPF y cuota de autónomos", "3.500 €"],
            ["Horas facturables (20 días × 8 h menos 25 %)", "120 h"],
            ["Equilibrio: 5.600 € ÷ 120 h", "46,67 €/h"],
            ["Tarifa objetivo con margen del 15 %", "≈ 54 €/h"],
          ],
        },
        callout:
          "El error más frecuente está en las horas facturables. Si calculas con 160 horas pero en realidad atiendes clientas 110, cada precio de tu tarifa está aproximadamente un tercio por debajo de lo que debería.",
      },
      {
        heading: "¿Cómo pasas del precio por hora al precio del tratamiento?",
        paragraphs: [
          "Para cada servicio, toma el tiempo total que la cabina y la profesional están ocupadas, multiplícalo por tu tarifa objetivo y suma el fungible de cada sesión: mascarillas, ampollas, gel, pestañas, adhesivo, agujas o material desechable. Si el renting del equipo ya está en tus gastos fijos, no lo cuentes otra vez.",
          "El resultado es tu precio mínimo. Puedes cobrar más por experiencia, demanda o una línea de producto premium, pero no deberías cobrar menos de forma habitual.",
        ],
        table: {
          headers: ["Tratamiento", "Tiempo ocupado", "Tiempo × 54 €", "Fungible", "Precio mínimo"],
          rows: [
            ["Limpieza facial clásica", "75 min", "67,50 €", "8 €", "≈ 76 €"],
            ["Manicura semipermanente", "70 min", "63,00 €", "5 €", "≈ 68 €"],
            ["Extensiones de pestañas, puesta completa", "130 min", "117,00 €", "12 €", "≈ 129 €"],
            ["Depilación láser de axilas", "25 min", "22,50 €", "4 €", "≈ 27 €"],
          ],
        },
        bullets: [
          "Los tratamientos cortos con aparatología, como el láser, suelen tener precios muy por encima de su mínimo por tiempo, por la inversión, la formación y la demanda. Está bien, siempre que el mínimo quede cubierto.",
          "Los tratamientos largos con poco producto, como los masajes, son los que más a menudo se cobran por debajo de su valor. Revísalos primero.",
        ],
      },
      {
        heading: "¿Cuánto deben pesar los precios de la competencia?",
        paragraphs: [
          "Fíjate en cinco a diez centros con los que tu clienta ideal te compararía de verdad, no en todos los de tu ciudad. Anota los precios de tus tres o cuatro tratamientos clave y cómo se posiciona cada centro: low cost, gama media o premium.",
          "Después compáralo con tu precio mínimo. Si el mercado está claramente por encima, tienes margen para fijar precios según el valor. Si está por debajo, la guerra de precios es una carrera perdida: refuerza lo que te diferencia, como especialización, resultados, documentación cuidadosa, comodidad o disponibilidad, y pon precio en consecuencia.",
        ],
        bullets: [
          "El posicionamiento low cost exige mucho volumen y procesos muy ágiles.",
          "La gama media exige una experiencia constante y una buena tasa de repetición.",
          "El premium exige experiencia visible, una consulta previa cuidada y un recorrido de clienta impecable desde la reserva hasta el cuidado posterior.",
        ],
      },
      {
        heading: "¿Cómo crear una tarifa de precios que tus clientas entiendan?",
        paragraphs: [
          "Una buena tarifa ayuda a decidir rápido y hace que la opción de más valor parezca natural. Mantenla corta, pon la duración junto al precio y describe el resultado, no solo los pasos.",
        ],
        bullets: [
          "Ofrece dos o tres niveles en los tratamientos principales, por ejemplo un facial de 45, 75 y 90 minutos. Cuando las diferencias se entienden, muchas clientas eligen el del medio.",
          "Pon precio aparte a los extras (contorno de ojos, mascarilla adicional, parafina, nail art) para que puedan mejorar el servicio sin que descuentes el principal.",
          "Agrupa los tratamientos por sesiones, como el láser o los programas faciales, en bonos con un número de sesiones definido y un ahorro moderado.",
          "Decide si la valoración inicial es gratuita, de pago o descontable del primer tratamiento, y dilo con claridad.",
          "Muestra precios finales con IVA incluido y usa los precios 'desde' solo cuando el importe dependa de verdad de la zona o la longitud.",
          "Usa los mismos precios en todas partes: web, página de reservas online, Instagram y centro.",
        ],
        callout:
          "En la reserva online cada servicio tiene su duración y su precio, así que la clienta ve qué reserva antes de confirmar. Con Treatflow, la página de reservas está en tu propio enlace y no pagas comisión por cita: solo una cuota fija de 39 o 59 € al mes, con 14 días de prueba gratis y sin tarjeta.",
      },
      {
        heading: "¿Cuándo y cómo subir los precios?",
        paragraphs: [
          "Revisa tu cálculo al menos una vez al año y después de cada subida importante de costes. Los ajustes pequeños y periódicos se aceptan mucho mejor que un gran salto tras varios años.",
        ],
        steps: [
          "Recalcula tu precio por hora con los costes actuales y compara cada servicio con su mínimo.",
          "Anuncia los nuevos precios con cuatro a seis semanas de antelación por email, mensaje y en el centro.",
          "Da un motivo breve y sincero, como la subida del producto, la energía o la formación, sin pedir perdón.",
          "Mantén el precio antiguo en las citas ya reservadas para que nadie se sienta sorprendida.",
          "Prepara a tu equipo para que todas respondan a las preguntas con la misma calma.",
        ],
      },
      {
        heading: "¿Qué errores de precio le cuestan más dinero a un centro?",
        paragraphs: [
          "Casi todos los problemas de precio nacen de unos pocos hábitos que se cuelan con el tiempo. Revisa tu tarifa con esta lista una vez al año.",
        ],
        bullets: [
          "Ofertas de bienvenida que nunca terminan y enseñan a las clientas a esperar el descuento.",
          "Descuentos personales improvisados, sin registrar, que acaban siendo lo normal.",
          "No incluir preparación, limpieza y documentación en la duración de los servicios.",
          "No tener normas para cancelaciones tardías y citas no presentadas, de modo que cada hueco lo pagas tú.",
          "Pasar años sin subir precios y luego subirlos mucho de golpe.",
          "No comprobar nunca qué servicios dejan dinero y cuáles solo llenan la agenda.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Cómo se calcula el precio de un tratamiento estético?",
        a: "Primero calcula tu precio por hora: gastos fijos mensuales más tu sueldo, divididos entre tus horas facturables reales, más un 10–20 % de margen. Multiplícalo por el tiempo total del tratamiento con preparación y limpieza, y suma el fungible. El resultado es tu precio mínimo.",
      },
      {
        q: "¿Cuánto cobrar por una limpieza facial?",
        a: "No hay un precio único, porque el alquiler, los sueldos y el posicionamiento cambian según la ciudad. Con una tarifa de ejemplo de 54 € la hora y 75 minutos de tiempo ocupado, una limpieza facial clásica debería costar al menos unos 76 €. Haz el cálculo con tus cifras y compáralo con los centros entre los que eligen tus clientas.",
      },
      {
        q: "¿Puedo simplemente cobrar lo mismo que la competencia?",
        a: "Usa sus precios como comprobación del mercado, no como punto de partida. No conoces sus costes ni sabes si son rentables. Si tu mínimo está por encima del mercado local, trabaja tu posicionamiento en lugar de bajar por debajo de coste.",
      },
      {
        q: "¿Conviene publicar los precios en la web y en Instagram?",
        a: "En la mayoría de los casos, sí. Los precios visibles reducen los mensajes de '¿cuánto cuesta?', filtran a clientas que no encajan y facilitan la reserva online. Si el precio depende de la zona o la longitud, indica un 'desde' claro y explica qué influye en el importe final.",
      },
      {
        q: "¿Cada cuánto hay que subir los precios de un centro de estética?",
        a: "Revisa los precios al menos una vez al año y tras cambios importantes de costes. Un ajuste anual moderado, avisado con unas semanas de antelación, suele recibirse mucho mejor que una subida fuerte tras años sin tocar la tarifa.",
      },
    ],
    related: [
      { pageKey: "pricing", label: "Precios y planes" },
      { pageKey: "client-records", label: "Fichas de clientes con historial" },
      { pageKey: "features", label: "Todas las funciones" },
    ],
  },
  // ---------------------------------------------------------------------------
  // 8. Política de cancelación centro de estética
  // ---------------------------------------------------------------------------
  {
    topic: "cancellation-policy-salon",
    lang: "es",
    slug: "politica-de-cancelacion-centro-de-estetica",
    title: "Política de cancelación para tu centro de estética: plazos, penalizaciones, señal y plantilla",
    metaTitle: "Política de cancelación centro de estética: plantilla",
    description:
      "Cómo redactar la política de cancelación de tu centro de estética: plazos justos, cobro por cancelación tardía o no presentarse, señal y una plantilla lista.",
    excerpt:
      "Una política de cancelación solo protege tu facturación si la clienta la ve antes de reservar y tú la aplicas siempre igual. Plazos, importes, señal, una plantilla y frases para las conversaciones incómodas.",
    category: "Gestión",
    keywords: [
      "política de cancelación centro de estética",
      "cobrar por no presentarse a una cita",
      "señal reserva centro de estética",
      "penalización cancelación cita",
      "plantilla política de cancelación",
      "citas no presentadas",
      "no show centro de estética",
    ],
    publishedAt: "2026-11-10",
    updatedAt: "2026-11-10",
    readMinutes: 8,
    answer:
      "Una buena política de cancelación para un centro de estética fija hasta cuándo se puede cancelar gratis (normalmente 24 o 48 horas antes), un cargo moderado por cancelación tardía (a menudo el 50 % del precio) y un cargo mayor si la clienta no se presenta (hasta el precio completo o la pérdida de la señal). Solo funciona si la clienta la conoce antes de reservar, la recibe por escrito y tú la aplicas con coherencia, dejando margen para las urgencias reales.",
    takeaways: [
      "La clienta debe ver y aceptar la política antes de reservar, no descubrirla después.",
      "Adapta plazo e importe al tratamiento: un diseño de cejas de 20 minutos no es una extensión de pestañas de tres horas.",
      "El cargo debe compensar tu pérdida real, no castigar; un importe moderado es mucho más defendible.",
      "Anota cada cancelación tardía y cada ausencia en la ficha de la clienta para que todo el equipo actúe igual.",
      "Recordatorios, cambios de cita fáciles y lista de espera salvan más ingresos que cualquier penalización.",
    ],
    intro: [
      "Una clienta que cancela dos horas antes de un facial de 90 minutos te deja un hueco que casi nunca vas a poder llenar. A la esteticista le pagas igual y los productos quizá ya estaban preparados. Si pasa tres o cuatro veces al mes, la pérdida llega fácilmente a varios cientos de euros. Aun así, muchas dueñas de centros no cobran nada por miedo a perder clientas fieles o a parecer poco amables.",
      "No tienes que elegir entre ser cercana y proteger tu facturación. Una política de cancelación clara y justa protege tu agenda y facilita las cosas a la clienta, que conoce las reglas desde el principio. En esta guía verás qué incluir, qué plazos e importes son razonables, cómo encaja la señal y cómo aplicarla sin estropear la relación. Son recomendaciones prácticas, no asesoramiento jurídico.",
    ],
    sections: [
      {
        heading: "¿Puede un centro de estética cobrar por cancelar o no presentarse?",
        paragraphs: [
          "En general, sí. Cuando una clienta reserva una cita concreta, se establece un acuerdo y tú bloqueas un tiempo que no puedes vender a nadie más. Si no se presenta o cancela tan tarde que no puedes recolocar el hueco, pedir una compensación es legítimo.",
          "Hay dos condiciones clave. Primero, la clienta tiene que conocer las condiciones antes de reservar; un cargo que aparece solo después es muy difícil de defender. Segundo, el importe debe ser proporcionado. La Ley General para la Defensa de los Consumidores y Usuarios considera abusivas las cláusulas que imponen al consumidor una indemnización desproporcionadamente alta. Un cargo ligado a tu pérdida real, es decir, el tiempo bloqueado y el material preparado, es mucho más sólido que una cantidad fija elevada.",
        ],
        callout:
          "Si quieres aplicar cargos altos o quedarte con señales importantes, pide una vez a un abogado o a tu asociación profesional que revise el texto.",
      },
      {
        heading: "¿Qué debe incluir la política de cancelación de un centro de estética?",
        paragraphs: [
          "Una norma que se entiende en diez segundos funciona mucho mejor que una página de texto legal. Incluye estos puntos con lenguaje sencillo:",
        ],
        table: {
          headers: ["Elemento", "Qué indicar", "Ejemplo"],
          rows: [
            ["Cancelación gratuita", "Con cuánta antelación se puede cancelar o cambiar sin coste", "Hasta 24 horas antes"],
            ["Cancelación tardía", "Qué se cobra dentro de ese plazo", "50 % del precio del tratamiento"],
            ["No presentarse", "Qué se cobra si la clienta no viene ni avisa", "100 % del precio"],
            ["Retrasos", "Cuándo se acorta o se anula el tratamiento", "Con más de 15 minutos de retraso se acorta"],
            ["Cómo cancelar", "El canal que debe usar", "Desde el enlace del email de confirmación o por teléfono"],
            ["Excepciones", "Cómo actúas ante urgencias", "En caso de enfermedad o imprevisto buscamos una solución"],
            ["Señal", "Si la pides, cuándo se descuenta o se pierde", "Se descuenta del precio y se pierde si no vienes"],
          ],
        },
        bullets: [
          "Habla de 'condiciones de reserva' o 'política de cancelación', no de 'multa'. El tono cambia cómo se percibe la misma regla.",
          "Explica el porqué en una frase: ese tiempo está reservado solo para ella.",
          "Usa el mismo texto en todas partes: web, página de reservas, confirmación, recordatorio y recepción.",
        ],
      },
      {
        heading: "¿Qué plazo y qué cargo son justos según el tratamiento?",
        paragraphs: [
          "No hay una cifra válida para todo. Depende de cuánto tiempo bloquea el tratamiento, de su precio y de lo fácil que sea llenar el hueco a última hora. Muchos centros trabajan con un modelo por tramos:",
        ],
        table: {
          headers: ["Tipo de tratamiento", "Cancelación gratuita", "Cancelación tardía", "No presentarse"],
          rows: [
            ["Cortos, menos de 30 min (cejas, tinte, depilación rápida)", "12–24 h", "Sin cargo o importe fijo pequeño", "50 %"],
            ["Estándar, 45–90 min (facial, manicura, masaje)", "24 h", "50 %", "100 %"],
            ["Largos o caros (pestañas, micropigmentación, bonos láser, novias)", "48 h", "50–100 %", "Pérdida de la señal"],
            ["Grupos y eventos", "72 h o más", "Según acuerdo", "Pérdida de la señal"],
          ],
        },
        callout:
          "Si tras una cancelación tardía consigues llenar el hueco, renuncia al cargo o redúcelo. Es justo, genera confianza y, en la práctica, no has sufrido ninguna pérdida.",
      },
      {
        heading: "¿Señal al reservar o cargo después?",
        paragraphs: [
          "Un cargo que reclamas después de una ausencia solo vale si consigues cobrarlo. Muchas clientas pagan sin problema, pero otras simplemente no contestan, y perseguir importes pequeños cuesta tiempo y buen ambiente. Una señal al reservar resuelve el problema y frena las reservas impulsivas.",
          "Indica siempre por escrito qué es esa cantidad: que se descuenta del precio final y que se pierde si la clienta no cancela a tiempo. Ten en cuenta que la señal añade un paso más y algunas clientas de toda la vida pueden sentirla como desconfianza. Un término medio razonable es pedirla solo donde el riesgo es mayor:",
        ],
        bullets: [
          "Clientas nuevas que reservan por primera vez un tratamiento largo o caro.",
          "Clientas que ya han cancelado tarde o faltado varias veces.",
          "Tratamientos para los que pides o preparas material con antelación, como pigmentos de micropigmentación o sets de pestañas especiales.",
          "Franjas muy solicitadas, como el viernes por la tarde o las semanas antes de Navidad.",
        ],
      },
      {
        heading: "Plantilla de política de cancelación para tu centro",
        paragraphs: [
          "Aquí tienes un texto que puedes adaptar. Cambia los números y mantén un tono cercano pero claro:",
          "**«Reservamos el tiempo de tu cita solo para ti. Puedes cancelar o cambiar tu cita sin coste hasta 24 horas antes. Si cancelas en las 24 horas previas, cobramos el 50 % del precio del tratamiento; si no vienes sin avisar, el precio completo. Si llegas más de 15 minutos tarde, puede que tengamos que acortar el tratamiento. Si te surge una urgencia de verdad, llámanos y buscaremos juntas una solución justa.»**",
          "Para tratamientos largos añade una línea, por ejemplo: «En citas de dos horas o más, la cancelación gratuita es posible hasta 48 horas antes». Si pides señal, explica que se descuenta del precio y en qué casos se pierde.",
        ],
      },
      {
        heading: "¿Cómo te aseguras de que las clientas ven la política?",
        paragraphs: [
          "La mayoría de los conflictos no son por el importe, sino por el «no lo sabía». Integra la política en cada paso de la reserva:",
        ],
        steps: [
          "Publícala en tu web, junto a precios o reservas, y enlázala desde tu página de reservas online.",
          "Menciónala en la descripción de los tratamientos largos o caros, donde se aplican reglas más estrictas.",
          "Repite la frase clave en la confirmación, junto con fecha, hora y forma de cancelar.",
          "Inclúyela otra vez en el recordatorio por email 24–48 horas antes, cuando todavía se puede cancelar gratis.",
          "En reservas por teléfono o en el centro, dila en una frase y anota en la ficha de la clienta que lo hiciste.",
          "Ten una versión corta visible en recepción para que nunca sea una sorpresa.",
        ],
      },
      {
        heading: "¿Cómo aplicas la política sin perder clientas?",
        paragraphs: [
          "Lo que hace justa una política es la coherencia. Si a una clienta le cobras y a la siguiente no, las dos lo notan. Al mismo tiempo, ser estricta con una clienta fiel de hace diez años en su primera ausencia rara vez compensa. Decide tu criterio de antemano para que no dependa del humor ni de quién esté en recepción.",
        ],
        steps: [
          "Registra cada cancelación tardía y cada ausencia en la ficha de la clienta, con fecha y motivo.",
          "Primera vez con una buena clienta: sin cargo, pero recuérdale con amabilidad la política.",
          "Segunda vez: aplica el cargo previsto con un mensaje breve y cordial.",
          "Ausencias repetidas: pide señal para las próximas citas.",
          "Urgencias reales, como una enfermedad repentina o un accidente: ofrece cambiar la cita en lugar de cobrar.",
        ],
        callout:
          "Una frase que funciona: «Hoy te echamos de menos y esperamos que todo esté bien. Como indican nuestras condiciones de reserva, en las cancelaciones de última hora cobramos el 50 %. ¿Te buscamos ya una nueva cita? El jueves tenemos hueco.» Tranquila, concreta y centrada en la próxima visita.",
      },
      {
        heading: "¿Cómo te ayuda un software para centro de estética con las cancelaciones?",
        paragraphs: [
          "La mejor penalización es la que nunca tienes que cobrar. Un software de gestión ayuda a prevenir cancelaciones y a gestionar mejor las que se producen. Con Treatflow tus clientas reservan desde tu propio enlace sin comisiones, antes de cada cita se envía automáticamente un recordatorio por email y los huecos que se liberan puedes ofrecerlos a las clientas de la lista de espera. Las notas en la ficha muestran a todo el equipo quién ha cancelado tarde antes, así la política se aplica igual para todas. Los datos se guardan en servidores de la UE en Fráncfort, conforme al RGPD.",
          "Puedes probarlo gratis durante 14 días, sin tarjeta de crédito, y comprobar si bajan las cancelaciones tardías y las citas no presentadas.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuánto puede cobrar un centro de estética por no presentarse?",
        a: "Muchos centros cobran el 50 % del precio por cancelaciones dentro del plazo y hasta el 100 % si la clienta no se presenta. En tratamientos cortos suele ser más justo un importe fijo pequeño. El cargo debe reflejar tu pérdida real y no ser desproporcionado.",
      },
      {
        q: "¿Es mejor un plazo de 24 o de 48 horas?",
        a: "24 horas funciona para la mayoría de tratamientos estándar. Usa 48 horas en citas largas o caras, como extensiones de pestañas completas, micropigmentación o maquillaje de novia, donde es difícil llenar el hueco a última hora.",
      },
      {
        q: "¿Puedo quedarme con la señal si la clienta no viene?",
        a: "Sí, si antes de reservar quedó claro por escrito que la señal se pierde en caso de no presentarse o cancelar fuera de plazo. Si no lo indicaste, lo más prudente es devolverla o descontarla de una nueva cita.",
      },
      {
        q: "¿Puedo cobrar si la clienta no conocía la política?",
        a: "Es complicado. Sin prueba de que la clienta vio las condiciones antes de reservar, tu posición es débil. Muestra la política al reservar, en la confirmación y en el recordatorio.",
      },
      {
        q: "¿Puedo anotar en la ficha que una clienta no se presentó?",
        a: "Sí, una nota breve y objetiva sobre citas no realizadas forma parte de la gestión de reservas. Según el RGPD, guarda solo lo necesario e infórmalo en tu política de privacidad; la AEPD ofrece guías para pequeños negocios.",
      },
    ],
    related: [
      { pageKey: "online-booking", label: "Reservas online con tu propio enlace" },
      { pageKey: "messaging", label: "Recordatorios automáticos por email" },
      { pageKey: "appointment-calendar", label: "Calendario de citas" },
    ],
    sources: [
      {
        label: "EUR-Lex: Directiva 93/13/CEE sobre las cláusulas abusivas en los contratos celebrados con consumidores",
        url: "https://eur-lex.europa.eu/eli/dir/1993/13/oj",
      },
    ],
  },
  // ---------------------------------------------------------------------------
  // 9. Reseñas de Google centro de estética
  // ---------------------------------------------------------------------------
  {
    topic: "google-reviews-salon",
    lang: "es",
    slug: "resenas-google-centro-de-estetica",
    title: "Reseñas de Google para tu centro de estética: cómo conseguir más (y mejores) opiniones",
    metaTitle: "Cómo conseguir reseñas en Google para tu centro de estética",
    description:
      "Cómo conseguir reseñas en Google para tu centro de estética: cuándo pedirlas, frases y plantilla de email, qué está prohibido y cómo responder a las negativas.",
    excerpt:
      "Las reseñas de Google deciden si una clienta nueva te llama a ti o al centro de al lado. Cuándo y cómo pedirlas, qué está prohibido, plantillas listas para usar y cómo responder a una crítica.",
    category: "Marketing",
    keywords: [
      "cómo conseguir reseñas en google",
      "reseñas google centro de estética",
      "pedir reseñas a clientes",
      "responder reseñas negativas ejemplos",
      "enlace para reseñas de google",
      "opiniones google salón de belleza",
      "software para centro de estética",
    ],
    publishedAt: "2026-11-17",
    updatedAt: "2026-11-17",
    readMinutes: 8,
    answer:
      "Para conseguir más reseñas en Google, pide la opinión a todas tus clientas justo después del tratamiento, cuando están contentas, y envíales ese mismo día o al siguiente un email con el enlace directo para reseñas de tu Perfil de Empresa de Google. Responde a todas las reseñas, también a las negativas, y no compres opiniones ni ofrezcas descuentos o regalos a cambio: está prohibido y Google puede eliminarlas.",
    takeaways: [
      "En Google Maps cuentan la valoración media, el número de reseñas, lo recientes que son, el texto y tus respuestas.",
      "El mejor momento para pedir una reseña es justo al terminar el tratamiento, con un email de seguimiento el mismo día o al siguiente.",
      "Un enlace directo y un código QR en recepción eliminan casi todo el esfuerzo para la clienta.",
      "Reseñas compradas, falsas o a cambio de descuentos están prohibidas; pide la opinión a todas, no solo a las satisfechas.",
      "Una respuesta tranquila y profesional a una reseña negativa convence más a futuras clientas que la propia crítica.",
    ],
    intro: [
      "Piensa en cómo busca hoy una clienta nueva: escribe «centro de estética cerca de mí» o «depilación láser» más el nombre de su barrio, abre Google Maps y compara. En segundos decide entre tres o cuatro centros, y lo que más pesa son las estrellas y lo que cuentan otras clientas. Un centro con decenas de opiniones recientes y detalladas transmite una confianza que ninguna foto de cabina consigue.",
      "El problema es que las clientas contentas casi nunca escriben por iniciativa propia, mientras que una clienta molesta sí lo hace. Si no pides reseñas de forma activa, tu perfil no refleja la realidad de tu trabajo. En esta guía verás qué valora Google, cuándo y cómo pedir opiniones sin resultar pesada, qué está permitido y qué no, frases y una plantilla de email listas para usar, y cómo responder a una crítica. Son recomendaciones prácticas, no asesoramiento jurídico.",
    ],
    sections: [
      {
        heading: "¿Por qué son tan importantes las reseñas de Google para un centro de estética?",
        paragraphs: [
          "Las reseñas cumplen dos funciones a la vez. Por un lado, influyen en tu visibilidad en la búsqueda local: Google indica que la cantidad de reseñas y su valoración forman parte de la «prominencia» de un negocio, uno de los factores que deciden qué centros aparecen arriba en Google Maps. Por otro lado, generan confianza, y en estética eso es decisivo.",
          "Un tratamiento de micropigmentación, una sesión de láser o unas extensiones de pestañas se hacen sobre la cara o la piel de la clienta. Antes de reservar quiere saber si el resultado es natural, si la profesional es cuidadosa con la higiene y si el trato es agradable. Las opiniones de otras clientas responden justo a esas preguntas, con palabras que tu publicidad nunca podría usar con la misma credibilidad.",
        ],
      },
      {
        heading: "¿Qué cuenta en tus reseñas, además de las estrellas?",
        paragraphs: [
          "Una media de 4,9 con cinco opiniones de hace dos años convence menos que un 4,7 con muchas reseñas del último mes. Las clientas, y Google, miran el conjunto:",
        ],
        table: {
          headers: ["Factor", "Por qué importa", "Qué puedes hacer"],
          rows: [
            ["Valoración media", "Es lo primero que se ve en Google Maps", "Cuida la experiencia completa y pide opinión de forma constante"],
            ["Número de reseñas", "Muchas opiniones hacen la media más creíble", "Pide reseñas a todas las clientas, no de vez en cuando"],
            ["Actualidad", "Las reseñas antiguas dicen poco del centro de hoy", "Mantén un ritmo regular en lugar de campañas puntuales"],
            ["Texto de la reseña", "Menciona tratamientos y detalles que otras buscan", "Pide a la clienta que cuente qué se hizo y cómo se sintió"],
            ["Tus respuestas", "Muestran que escuchas y cómo resuelves problemas", "Responde a todas, positivas y negativas, en pocos días"],
          ],
        },
        callout:
          "Si una clienta menciona el tratamiento en su reseña, por ejemplo «laminado de cejas» o «manicura semipermanente», ese texto ayuda a otras personas que buscan exactamente eso a entender qué ofreces.",
      },
      {
        heading: "¿Cuándo y cómo pedir una reseña a tus clientas?",
        paragraphs: [
          "El momento ideal es al terminar el tratamiento, cuando la clienta se mira al espejo y está contenta con el resultado. Pedirlo en persona funciona mejor que cualquier cartel, pero la mayoría no va a escribir la reseña en ese momento. Por eso conviene combinar varios pasos:",
        ],
        steps: [
          "Crea tu enlace directo para reseñas desde tu Perfil de Empresa de Google (en el panel del perfil, en la opción para pedir reseñas). Al abrirlo, la clienta llega directamente a la ventana para valorar.",
          "Pide la opinión en persona al despedirte, con una frase natural y sin presión.",
          "Envía un email de seguimiento el mismo día o al siguiente, con el enlace directo y, si encaja, consejos de cuidado posterior.",
          "Coloca un código QR con el enlace en recepción o en la zona de pago. Las herramientas del Perfil de Empresa de Google te permiten obtenerlo, y también puedes generarlo con cualquier generador de QR.",
          "Añade el enlace a tu web y a la firma de tus emails, donde no molesta pero siempre está a mano.",
          "No insistas más de una vez. Si la clienta no escribe tras el email, déjalo estar.",
        ],
        callout:
          "En tratamientos con resultado diferido, como la depilación láser o la micropigmentación con retoque, pide la reseña tras una sesión en la que la clienta ya note el resultado o tras el retoque.",
      },
      {
        heading: "¿Qué está permitido y qué está prohibido al pedir reseñas?",
        paragraphs: [
          "Pedir opiniones es totalmente legítimo. Lo que no se puede es manipularlas. La Directiva Ómnibus (UE) 2019/2161, incorporada en España a la normativa de protección de consumidores, considera práctica desleal publicar reseñas falsas o encargarlas a terceros. Además, las políticas de Google sobre contenido prohibido no permiten opiniones falsas ni incentivadas, y Google puede eliminarlas o restringir tu perfil.",
        ],
        table: {
          headers: ["Permitido", "Prohibido"],
          rows: [
            ["Pedir una reseña a todas tus clientas", "Comprar reseñas o encargarlas a agencias"],
            ["Enviar el enlace directo por email tras la cita", "Publicar reseñas falsas o escribirlas tú misma"],
            ["Poner un código QR en recepción", "Ofrecer descuentos, regalos o sorteos a cambio de una reseña"],
            ["Explicar por qué las reseñas te ayudan", "Pedir reseñas solo a las clientas que sabes que están contentas"],
            ["Responder a todas las reseñas", "Pedir a empleadas, familiares o amigas que te valoren"],
            ["Denunciar reseñas que incumplen las políticas", "Presionar a una clienta para que cambie o borre su opinión"],
          ],
        },
        bullets: [
          "Filtrar primero con una encuesta interna y enviar el enlace de Google solo a quien puntúa alto se considera selectivo y va contra las políticas de Google.",
          "Tampoco vale «solo esta vez» un pequeño detalle por la reseña: cualquier incentivo cuenta.",
        ],
      },
      {
        heading: "¿Qué frases y qué email puedes usar para pedir reseñas?",
        paragraphs: [
          "Lo más eficaz es sonar como tú. Estas frases sirven de punto de partida para pedirlo en persona:",
          "«¿Te ha gustado el resultado? Nos ayudaría muchísimo que contaras tu experiencia en Google. Te llega el enlace por email, es un minuto.»",
          "«Somos un centro pequeño y la mayoría de clientas nuevas nos encuentran por las reseñas. Si te apetece dejarnos una, el código QR está aquí en recepción.»",
          "Y una plantilla de email de seguimiento que puedes adaptar:",
          "**Asunto:** «Gracias por tu visita, [nombre]»",
          "«Hola, [nombre]: gracias por venir hoy a [nombre del centro]. Esperamos que estés encantada con tu [tratamiento]. Para que el resultado dure, te recordamos: [consejo de cuidado posterior]. Si tienes un minuto, nos encantaría conocer tu opinión en Google: [enlace directo para reseñas]. Tu experiencia ayuda a otras personas a encontrarnos y a nosotras a seguir mejorando. Un abrazo, [tu nombre].»",
        ],
        bullets: [
          "Un único enlace y una única petición: no mezcles el email con promociones.",
          "Personaliza el nombre y el tratamiento; un email genérico se ignora fácilmente.",
          "Incluye siempre una forma sencilla de darse de baja de los emails.",
        ],
      },
      {
        heading: "¿Cómo responder a una reseña negativa?",
        paragraphs: [
          "Una crítica duele, sobre todo cuando cuidas cada detalle. Pero quien lee tu perfil no busca un centro perfecto, busca un centro que se toma en serio los problemas. Tu respuesta pública la leen todas las futuras clientas, así que escríbela para ellas tanto como para quien se queja.",
        ],
        steps: [
          "Espera unas horas antes de contestar; no respondas en caliente.",
          "Agradece la opinión y nombra el problema concreto sin justificarte de entrada.",
          "No reveles datos de salud ni detalles del tratamiento de la clienta: la respuesta es pública.",
          "Ofrece hablarlo en privado, con un teléfono o email de contacto.",
          "Si hay un error, reconócelo y explica qué cambias. Si los hechos no son ciertos, corrígelos con calma y sin acusar.",
        ],
        callout:
          "Plantilla de respuesta: «Hola, [nombre]: gracias por contarnos tu experiencia. Sentimos mucho que tu visita no fuera como esperabas; no es el trato que queremos dar. Nos gustaría entender qué pasó y buscar una solución contigo. ¿Puedes escribirnos a [email] o llamarnos al [teléfono]? Un saludo, [tu nombre], [nombre del centro].»",
      },
      {
        heading: "¿Cuándo puedes denunciar una reseña y cómo cuidas el RGPD?",
        paragraphs: [
          "Una opinión negativa pero real no se puede eliminar solo porque no te guste. Sí puedes denunciar desde tu Perfil de Empresa de Google las reseñas que incumplen sus políticas: contenido ofensivo o discriminatorio, spam, reseñas de alguien que nunca fue clienta, de la competencia o con conflicto de intereses, o que no tratan sobre tu negocio. Documenta tus motivos y ten paciencia, la revisión puede tardar.",
          "Al enviar peticiones de reseña por email, recuerda que tratas datos personales. Según el RGPD necesitas una base legal y debes informar de ello en tu política de privacidad. A las clientas existentes puedes enviarles un email relacionado con el servicio que acaban de recibir, siempre con una opción clara y sencilla para darse de baja. Los emails comerciales están regulados además por la LSSI, así que no conviertas la petición de reseña en publicidad. La AEPD ofrece guías prácticas para pequeños negocios.",
        ],
      },
      {
        heading: "¿Cómo te ayuda un software para centro de estética a conseguir reseñas?",
        paragraphs: [
          "El paso que más se olvida en el día a día es el email de seguimiento. Con Treatflow puedes enviarlo de forma automática tras cada tratamiento, con consejos de cuidado posterior y una petición de opinión en la que incluyes tu enlace de reseñas de Google. Con los flujos de clientes montas secuencias de varios emails con tiempos de espera y condiciones, por ejemplo para que la secuencia se detenga si la clienta ya ha vuelto a reservar.",
          "Además, tus clientas reservan desde tu propio enlace sin comisiones, reciben recordatorios de cita por email y, si lo necesitas, Treatflow te crea una web a medida para tu centro, adaptada al móvil y pensada para las reservas, donde también puedes enlazar tus reseñas. En la ficha de cliente anotas lo que hace falta para que todo el equipo actúe igual. Las automatizaciones, los recordatorios y la reserva online están en el plan Booking (59 €/mes, IVA no incluido); el plan Basic cuesta 39 €/mes. Puedes probarlo 14 días gratis, sin tarjeta de crédito.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Cómo consigo el enlace directo para reseñas de Google?",
        a: "Entra en tu Perfil de Empresa de Google y busca la opción para pedir reseñas. Ahí puedes copiar el enlace y, en muchos casos, también obtener un código QR para imprimir.",
      },
      {
        q: "¿Puedo ofrecer un descuento a cambio de una reseña?",
        a: "No. Las políticas de Google prohíben las reseñas incentivadas, y Google puede eliminarlas. Tampoco valen regalos, sorteos ni pequeños detalles vinculados a la reseña.",
      },
      {
        q: "¿Puedo borrar una reseña negativa?",
        a: "No puedes borrarla tú. Solo puedes denunciarla si incumple las políticas de Google, por ejemplo si es ofensiva, spam o de alguien que nunca fue clienta. Si es una crítica real, responde con calma y ofrece hablarlo en privado.",
      },
      {
        q: "¿Cada cuánto debo pedir reseñas?",
        a: "De forma continua, a todas las clientas tras su tratamiento, y una sola vez por visita. Un ritmo constante mantiene tus reseñas recientes, algo que las clientas valoran más que una campaña puntual.",
      },
      {
        q: "¿Necesito consentimiento para enviar el email pidiendo una reseña?",
        a: "Para clientas existentes, un email relacionado con el servicio recibido y con baja sencilla suele ser el enfoque habitual, pero debes informarlo en tu política de privacidad según el RGPD. Si tienes dudas, consulta las guías de la AEPD o a un asesor.",
      },
    ],
    related: [
      { pageKey: "messaging", label: "Emails automáticos tras el tratamiento" },
      { pageKey: "online-booking", label: "Reservas online con tu propio enlace" },
      { pageKey: "studio-website", label: "Web a medida para tu centro" },
    ],
    sources: [
      {
        label: "EUR-Lex: Directiva (UE) 2019/2161 (Directiva Ómnibus)",
        url: "https://eur-lex.europa.eu/eli/dir/2019/2161/oj",
      },
    ],
  },
  {
    topic: "win-back-clients",
    lang: "es",
    slug: "recuperar-clientes-centro-de-estetica",
    title: "Cómo recuperar clientas perdidas en tu centro de estética: segmentos, momentos y mensajes",
    metaTitle: "Cómo recuperar clientas en tu centro de estética",
    description:
      "Cómo recuperar clientas que ya no vienen a tu centro de estética: cuándo está inactiva, plantillas de email y llamada, ofertas sin descuentos y reglas RGPD.",
    excerpt:
      "En toda base de datos hay clientas que simplemente dejaron de venir. Con segmentos claros, un mensaje personal en el momento adecuado y un enlace de reserva sencillo, muchas vuelven, sin grandes descuentos.",
    category: "Marketing y fidelización",
    keywords: [
      "recuperar clientes centro de estética",
      "recuperar clientas perdidas",
      "reactivar clientes inactivos",
      "mensaje para recuperar clientes",
      "fidelizar clientes centro de estética",
      "software para centro de estética",
    ],
    publishedAt: "2026-11-24",
    updatedAt: "2026-11-24",
    readMinutes: 8,
    answer:
      "Para recuperar clientas perdidas, define primero cuándo una clienta está realmente inactiva según el ritmo habitual de cada tratamiento y después divídelas en pocos grupos según cuánto tiempo llevan sin venir y cuánto valían para tu centro. Envía a cada grupo un mensaje corto y personal con un enlace directo a la reserva, haz un solo recordatorio y ofrece valor añadido en lugar de grandes descuentos. Escribe solo a quien puedas contactar según el RGPD y la LSSI, y para en cuanto reserve o se dé de baja.",
    takeaways: [
      "“Inactiva” depende del tratamiento: una clienta de extensiones de pestañas que se salta dos rellenos se ha ido mucho antes que quien viene una vez al año.",
      "Segmenta por tiempo de ausencia y valor: una antigua clienta habitual merece una llamada, no un email masivo.",
      "Mensajes cortos y personales con un único enlace de reserva funcionan mejor que newsletters largas y descuentos altos.",
      "Dos o tres contactos por campaña son suficientes; después, deja espacio.",
      "Los flujos automáticos que se detienen cuando la clienta reserva convierten la recuperación en una rutina.",
    ],
    intro: [
      "Ordena tus fichas de cliente por fecha de última visita. Casi todos los centros de estética encuentran decenas, a veces cientos, de personas que venían con regularidad y luego desaparecieron sin decir nada. Pocas veces por una mala experiencia: la vida se complicó, se rompió la costumbre, una amiga recomendó un centro más cerca del trabajo o, simplemente, nadie se lo recordó.",
      "Estas clientas ya conocen tu centro, tus precios y tu trabajo, así que recuperarlas suele ser más fácil que convencer a una desconocida de reservar por primera vez. En esta guía verás cómo definir la inactividad según tus tratamientos, cómo segmentar, cómo escribir mensajes que no parezcan spam, qué ofertas no devalúan tus precios, qué dicen el RGPD y la LSSI y cómo automatizar todo el proceso. Es una guía práctica, no asesoramiento legal.",
    ],
    sections: [
      {
        heading: "¿Cuándo se considera inactiva a una clienta?",
        paragraphs: [
          "No hay una cifra válida para todos. Una clienta está inactiva cuando se ha salido claramente de su ritmo habitual. Con rellenos de pestañas cada dos o tres semanas, ocho semanas de silencio son una señal de alarma. Con un facial cada cuatro a seis semanas, tres meses es mucho. En la depilación láser, la verdadera señal es un bono de sesiones abandonado a la mitad, mientras que en una revisión anual de la piel doce meses son lo normal.",
          "Apunta el intervalo típico de tus tratamientos principales y considera inactiva a una clienta a partir de unas dos o tres veces ese intervalo. Así obtienes grupos que realmente significan algo:",
        ],
        table: {
          headers: ["Grupo", "Definición típica", "Mejor enfoque"],
          rows: [
            ["Con retraso", "Se ha saltado una o dos citas habituales", "Recordatorio amable con enlace de reserva"],
            ["Dormida", "Unos 3–6 meses sin venir", "Mensaje personal con un pequeño valor añadido"],
            ["Perdida", "Más de 12 meses sin venir", "Mensaje corto y sin presión, y después dejarla ir"],
            ["Antigua VIP", "Venía mucho o gastaba mucho y ya no viene", "Llamada personal de la dueña o de su esteticista"],
            ["Bono a medias", "Dejó a medias láser, peelings o micropigmentación", "Explicar por qué conviene terminar y proponer un horario cómodo"],
          ],
        },
      },
      {
        heading: "¿Por qué dejan de venir las clientas y por qué merece la pena recuperarlas?",
        paragraphs: [
          "Entender el motivo te ayuda a elegir el mensaje correcto. Las razones más comunes son cotidianas: una mudanza, un trabajo nuevo, un bebé, un presupuesto más ajustado, la esteticista favorita que se fue del centro o simplemente olvidar reservar después de la última cita. A veces hubo una pequeña decepción que la clienta nunca comentó.",
          "Recuperar clientas merece la pena porque ya confían en ti. No tienen que descubrirte en Google ni comparar reseñas: tienes su historial, sus preferencias y sus datos de contacto. Un mensaje bien enviado puede llenar huecos de la agenda de la semana que viene, mientras que la publicidad para captar clientas nuevas suele tardar más y costar más. Y aunque la clienta no vuelva, su respuesta muchas veces te dice algo útil sobre tu servicio.",
        ],
        callout:
          "Haz a las clientas que ya no vienen una pregunta sencilla: “¿Hay algo que podríamos haber hecho mejor?”. Las respuestas a menudo valen más que las reservas.",
      },
      {
        heading: "¿Cómo encuentras a las clientas inactivas en tus fichas de cliente?",
        paragraphs: [
          "La recuperación solo funciona si tus datos son fiables. Si las citas están repartidas entre una agenda de papel, el móvil y mensajes sueltos, no sabrás quién falta. Una ficha de cliente digital con todo el historial de visitas convierte la lista en cuestión de minutos.",
        ],
        steps: [
          "Filtra a tus clientas por fecha de la última cita, por ejemplo hace más de 90 días, y apunta qué tratamientos reservaban normalmente.",
          "Quita a quien haya pedido no recibir mensajes, a quien no tenga un email válido y a quien tenga una queja sin resolver.",
          "Divide al resto en los grupos de la tabla y marca aparte a las antiguas clientas habituales y los bonos a medias.",
          "Revisa las notas de la ficha: una clienta que se mudó o quedó descontenta necesita otro mensaje que una que simplemente se olvidó.",
          "Guarda el filtro para repetir la misma acción cada mes o cada trimestre.",
        ],
      },
      {
        heading: "¿Qué escribir para que una clienta vuelva? Plantillas de email y llamada",
        paragraphs: [
          "Un buen mensaje de recuperación es corto, cercano y concreto. Usa el nombre de la clienta, menciona el tratamiento que solía reservar y pon un solo enlace directo a tu página de reservas. Evita los reproches (“¡Hace siglos que no te vemos!”) y procura que no suene automático, aunque lo sea.",
          "**Email para clientas con retraso o dormidas**",
          "Asunto: “[Nombre], ¿te apetece tu próximo [tratamiento]?” Texto: “Hola, [nombre]: ha pasado un tiempo desde tu último [tratamiento] con nosotras y queríamos saber qué tal estás. Si te apetece volver, aquí tienes todos los huecos libres: [enlace de reserva]. Y si la última vez algo no fue como esperabas, responde a este email sin problema: de verdad queremos saberlo. Un abrazo, [nombre] de [nombre del centro]”",
          "**Recordatorio a la semana, si no hay respuesta**",
          "“Hola, [nombre]: solo un mensaje rápido. El [días] todavía tenemos algunos huecos para tu [tratamiento]. Reserva aquí en un minuto: [enlace de reserva]. Si ahora no es buen momento, no pasa nada.”",
          "**Guion de llamada para antiguas clientas VIP**",
          "“Hola, [nombre], soy [nombre] de [nombre del centro]. Hace tiempo que no te vemos y solo quería preguntarte qué tal estás. ¿Va todo bien? ¿Podemos hacer algo por ti?” Primero escucha; menciona un hueco libre solo si la conversación lo permite.",
        ],
      },
      {
        heading: "¿Qué ofertas funcionan sin devaluar tus precios?",
        paragraphs: [
          "Un descuento del 30 % es tentador, pero acostumbra a las clientas a esperar la próxima promoción y atrae a personas que desaparecen en cuanto termina. El valor añadido protege tus precios y aun así da un motivo para reservar ahora:",
        ],
        bullets: [
          "Un diagnóstico de piel o una breve consulta gratis antes del tratamiento para actualizar su plan.",
          "Una pequeña mejora: masaje más largo, mascarilla extra o un complemento del tratamiento.",
          "Una muestra o un formato de viaje de tus productos para el cuidado posterior.",
          "Prioridad durante un tiempo limitado en los horarios más buscados, como tardes o sábados.",
          "Para bonos a medias: explicar con claridad qué se consigue terminándolos y proponer un horario cómodo.",
          "Si usas un descuento, que sea pequeño, personal, de un solo uso y con fecha límite, por ejemplo como código de descuento para la reserva online.",
        ],
      },
      {
        heading: "¿Cuándo y cuántas veces contactar con las clientas inactivas?",
        paragraphs: [
          "El momento importa tanto como las palabras. Escribe a las clientas con retraso poco después de que se salten su ritmo, cuando la costumbre aún está fresca. Para las dormidas y las perdidas funciona bien una acción fija cada mes o cada trimestre. Evita tus semanas de más trabajo: recuperar clientas sirve sobre todo para llenar las épocas tranquilas.",
          "Mantén la campaña corta: un mensaje, un recordatorio a la semana y, para las antiguas clientas habituales, una llamada. Después, para. Insistir resulta pesado y aumenta las bajas. Luego mide los resultados para mejorar la siguiente acción:",
        ],
        bullets: [
          "¿A cuántas clientas de cada grupo has contactado?",
          "¿Cuántas han reservado en 30 días y para qué tratamientos?",
          "¿Cuántas han respondido, se han dado de baja o te han dicho por qué dejaron de venir?",
          "¿Qué asunto, oferta o canal ha funcionado mejor?",
        ],
      },
      {
        heading: "¿Qué dicen el RGPD y la LSSI sobre los emails para recuperar clientas?",
        paragraphs: [
          "Un email para recuperar clientas suele ser una comunicación comercial, así que se aplican el RGPD, la LOPDGDD y la LSSI. En España, según la LSSI, necesitas el consentimiento previo, salvo que ya exista una relación con la clienta, obtuvieras su email de forma lícita y le ofrezcas productos o servicios similares a los que contrató. En todos los casos debes ofrecer una forma fácil y gratuita de darse de baja en cada mensaje. La Agencia Española de Protección de Datos (AEPD) publica guías útiles para pequeños negocios.",
        ],
        bullets: [
          "Escribe solo a clientas que no se hayan opuesto ni dado de baja, y aplica cada baja al momento.",
          "Incluye en cada email un enlace de baja claro y los datos de contacto de tu centro.",
          "Indica en tu política de privacidad que puedes contactar con tus clientas sobre tratamientos similares.",
          "No menciones nunca datos de salud ni detalles sensibles del tratamiento en emails comerciales.",
          "Borra o anonimiza a las clientas que ya no tengas motivo para conservar, según tus plazos de conservación.",
        ],
      },
      {
        heading: "¿Cómo automatiza la recuperación de clientas un software para centro de estética?",
        paragraphs: [
          "El mayor problema de recuperar clientas no es el texto, sino la constancia. En una semana con mucho trabajo, nadie se acuerda de enviarlo. Con los flujos de clientes de Treatflow creas una secuencia de emails en varios pasos que empieza cuando una clienta lleva tiempo sin venir, por ejemplo entre 60 y 90 días, espera, comprueba si ha vuelto a reservar y solo si no lo ha hecho envía un recordatorio. Si reserva, la secuencia se detiene, así nadie recibe un recordatorio después de haber reservado.",
          "La ficha de cliente muestra todo el historial de tratamientos, las notas y la última visita, para que tus llamadas a antiguas clientas habituales sean realmente personales. Tu enlace de reservas online sin comisiones lleva a la clienta directamente a los huecos libres y los recordatorios por email ayudan a que la clienta que vuelve acuda de verdad. Flujos automáticos, recordatorios, códigos de descuento y reservas online están incluidos en el plan Booking por 59 € al mes (Basic 39 €, ambos IVA no incluido). Puedes probar Treatflow 14 días gratis, sin tarjeta de crédito.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuánto tiempo espero para escribir a una clienta que ya no viene?",
        a: "Depende del tratamiento. Una regla práctica es dos o tres veces el intervalo habitual: unas seis a ocho semanas en rellenos de pestañas y unos tres meses en faciales periódicos. Muchos centros envían un mensaje general tras 60 a 90 días sin visita.",
      },
      {
        q: "¿Tengo que hacer descuentos para recuperar clientas?",
        a: "No como primer paso. Un valor añadido como una consulta gratis, una mejora o una muestra de producto protege mejor tus precios. Si das un descuento, que sea pequeño, personal, de un solo uso y con fecha límite.",
      },
      {
        q: "¿Cuántas veces puedo contactar con una clienta inactiva?",
        a: "Dos o tres veces por campaña son suficientes: un email, un recordatorio a la semana y, para antiguas clientas habituales, una llamada personal. Si no hay respuesta, espera unos meses antes de volver a intentarlo.",
      },
      {
        q: "¿Necesito consentimiento para enviar estos emails?",
        a: "Según la LSSI, sí, salvo que ya sea clienta tuya y le ofrezcas servicios similares a los que contrató, con opción de baja al recoger su email y en cada mensaje. Para contactos nuevos u otros productos necesitas consentimiento previo. Nunca escribas a quien se haya dado de baja.",
      },
      {
        q: "¿Qué hago si una clienta me dice que se fue porque estaba descontenta?",
        a: "Agradécele la sinceridad, discúlpate por su experiencia y pregúntale qué podría arreglarlo. Anota el comentario en su ficha y compártelo con el equipo. Aunque no vuelva, su respuesta te ayuda a no perder a otras clientas.",
      },
    ],
    related: [
      { pageKey: "customer-workflows", label: "Flujos automáticos para recuperar clientas" },
      { pageKey: "client-records", label: "Fichas de cliente con historial completo" },
      { pageKey: "messaging", label: "Recordatorios de citas por email" },
    ],
    sources: [
      { label: "Agencia Española de Protección de Datos (AEPD)", url: "https://www.aepd.es" },
      { label: "Ley 34/2002, de servicios de la sociedad de la información (LSSI), BOE", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758" },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // Mercado ES: agenda online / programa de citas
  // ─────────────────────────────────────────────────────────────
  {
    topic: "es-online-agenda-beauty-centre",
    lang: "es",
    slug: "agenda-online-centro-de-estetica",
    title: "Agenda online para tu centro de estética: cómo pasar del papel a un programa de citas",
    metaTitle: "Agenda online centro de estética: programa de citas",
    description:
      "Cómo pasar de la agenda de papel a una agenda online en tu centro de estética: cabinas, duraciones, turnos, lista de espera y qué pedir a un programa de citas.",
    excerpt:
      "La agenda de papel aguanta hasta que tienes dos cabinas, tres profesionales y clientas que cambian la cita por WhatsApp. Así organizas una agenda online que el equipo entiende desde el primer día.",
    category: "Agenda y citas",
    keywords: [
      "agenda online centro de estética",
      "programa de citas estética",
      "agenda para centro de estética",
      "programa de citas para centro de estética",
      "agenda de citas por cabinas",
      "agenda digital salón de belleza",
      "software de citas estética",
    ],
    publishedAt: "2026-11-24",
    updatedAt: "2026-11-24",
    readMinutes: 8,
    answer:
      "Una agenda online para tu centro de estética es un programa de citas en el que todo el equipo ve, desde el ordenador, la tablet o el móvil, quién atiende a quién, en qué cabina y durante cuánto tiempo. Para que funcione, configura primero servicios con su duración real, profesionales con sus turnos y cabinas como columnas, y después pasa las citas futuras del papel en una fecha fija.",
    takeaways: [
      "La agenda de papel falla cuando hay varias cabinas, varios profesionales o cambios de cita frecuentes: no avisa de solapes ni se ve fuera del centro.",
      "Un buen programa de citas de estética organiza la agenda por profesional y por cabina, con duraciones que incluyen preparación y limpieza.",
      "El cambio sale bien con un plan corto: configurar, importar clientas, pasar las citas futuras y fijar un día a partir del cual solo vale la agenda online.",
      "Lista de espera y recordatorios por email ayudan a llenar huecos y a reducir plantones sin trabajo extra en recepción.",
      "Con la agenda online lista, abrir las reservas online para tus clientas es un paso pequeño.",
    ],
    intro: [
      "Lunes, 9:40. Una clienta llama para cambiar su sesión de láser, otra pregunta por WhatsApp si queda hueco para un relleno de pestañas el sábado y tu compañera ha apuntado a lápiz una higiene facial en la cabina 2… que ya estaba ocupada. La agenda de papel ha funcionado durante años, pero llega un momento en que cuesta más tiempo del que ahorra.",
      "En esta guía verás qué es exactamente una agenda online para un centro de estética, qué debe tener un programa de citas para que el equipo lo use de verdad y cómo hacer el cambio desde el papel o el Excel sin perder ninguna cita por el camino. No es una guía sobre reservas online para clientas: aquí hablamos de la agenda interna, la que manda en tu día a día.",
    ],
    sections: [
      {
        heading: "¿Qué es una agenda online para un centro de estética y en qué se diferencia del papel?",
        paragraphs: [
          "Una agenda online es tu agenda de siempre, pero guardada en un programa al que accede todo el equipo a la vez y desde cualquier dispositivo. La diferencia no está en apuntar citas, sino en todo lo que pasa alrededor: avisos de solape, historial de la clienta, recordatorios y cambios que se ven al instante.",
          "Muchos centros pasan antes por una fase intermedia con Excel o con un calendario genérico del móvil. Sirve para empezar, pero no conoce tus cabinas, tus servicios ni tus fichas de cliente. Esta comparación te ayuda a ver dónde estás:",
        ],
        table: {
          headers: ["Criterio", "Agenda de papel", "Excel o calendario genérico", "Programa de citas de estética"],
          rows: [
            ["Ver la agenda fuera del centro", "No", "Sí", "Sí, en ordenador, tablet y móvil"],
            ["Columnas por profesional y cabina", "A mano", "Limitado", "Sí"],
            ["Cambios visibles para todo el equipo al momento", "No", "Según cómo se comparta", "Sí"],
            ["Historial y ficha de la clienta", "En otro cuaderno", "En otra hoja", "Unido a la cita"],
            ["Recordatorios automáticos", "No", "No", "Sí, por email"],
            ["Reservas online de clientas", "No", "No", "Sí, sobre la misma agenda"],
          ],
        },
      },
      {
        heading: "¿Qué debe tener un buen programa de citas de estética?",
        paragraphs: [
          "Antes de probar nada, ten clara la lista de lo imprescindible. Un programa de citas para estética no es un calendario cualquiera: tiene que entender que una cita ocupa a una persona, una cabina y a veces un aparato concreto.",
        ],
        bullets: [
          "**Vista por día, semana y mes**, con columnas por profesional y por cabina.",
          "**Servicios con duración propia**, para no calcular a ojo cada vez cuánto dura un tratamiento.",
          "**Turnos, vacaciones y ausencias** del equipo, de modo que no se citen horas en las que nadie trabaja.",
          "**Ficha de cliente unida a la cita**: historial, notas y tratamientos anteriores a un clic.",
          "**Lista de espera** para avisar cuando se libera un hueco.",
          "**Recordatorios automáticos por email** antes de cada cita.",
          "**Reservas online** que escriben directamente en la misma agenda, sin duplicados.",
          "**Acceso por roles**, para que cada persona vea y cambie solo lo que le corresponde.",
        ],
        callout:
          "En Treatflow, la agenda tiene vista por día, semana y mes con columnas por profesional y cabina, y el planificador de turnos hace que la reserva online solo muestre horas dentro de los turnos de cada persona.",
      },
      {
        heading: "¿Cómo organizar la agenda por cabinas, aparatos y profesionales?",
        paragraphs: [
          "Muchos líos de agenda en un centro de estética no vienen de las personas, sino de las cabinas. Dos profesionales libres no sirven de nada si solo hay una cabina con camilla eléctrica o un único equipo de láser. Por eso conviene pensar la agenda en dos dimensiones: quién hace el tratamiento y dónde se hace.",
          "Una forma práctica de empezar es apuntar en una hoja qué servicio necesita qué cabina o equipo, y usar esa lista al configurar el programa:",
        ],
        table: {
          headers: ["Servicio", "Cabina o recurso", "Profesionales"],
          rows: [
            ["Depilación láser", "Cabina con el equipo de láser", "Solo personal formado en el equipo"],
            ["Higiene facial, peeling", "Cabina de facial", "Esteticistas"],
            ["Presoterapia o tratamientos corporales", "Cabina corporal", "Esteticistas"],
            ["Manicura y pedicura", "Mesa o sillón de uñas", "Técnicas de uñas"],
            ["Extensiones y lifting de pestañas", "Camilla de pestañas", "Técnicas de pestañas"],
          ],
        },
        callout:
          "Si un aparato se comparte entre cabinas, trátalo en la planificación como un recurso más: así nunca citarás dos sesiones a la vez con el mismo equipo.",
      },
      {
        heading: "¿Cómo calcular la duración real de cada servicio?",
        paragraphs: [
          "Las duraciones irreales son una de las causas más habituales de retrasos en cadena. Una higiene facial «de 60 minutos» que en realidad ocupa la cabina 75 minutos hace que a las 13:00 vayas media hora tarde. Antes de pasar a la agenda online, revisa cada servicio con este método:",
        ],
        steps: [
          "Cronometra el tratamiento real durante una semana, desde que la clienta entra en cabina hasta que sale.",
          "Suma la preparación y la limpieza de la cabina, y en láser o micropigmentación el tiempo de explicación y fotos.",
          "Separa primeras visitas de visitas de seguimiento: la primera suele necesitar más tiempo para la ficha y la valoración.",
          "Redondea a bloques fáciles de leer, por ejemplo de 15 minutos.",
          "Revisa las duraciones al cabo de un mes con el equipo y ajusta las que siguen generando retrasos.",
        ],
      },
      {
        heading: "¿Cómo pasar de la agenda de papel a la agenda online sin perder citas?",
        paragraphs: [
          "El error más común es tener las dos agendas en marcha durante semanas: al final nadie sabe cuál manda. Lo que mejor funciona es un plan corto con una fecha de corte clara.",
        ],
        steps: [
          "Configura servicios, duraciones, profesionales, turnos y cabinas en el programa de citas.",
          "Importa tus clientas actuales; en Treatflow puedes subir un archivo CSV con asignación de campos y detección de duplicados.",
          "Elige un día de corte, idealmente uno tranquilo, por ejemplo un lunes por la mañana.",
          "Pasa todas las citas futuras del papel a la agenda online y revísalas en pareja: una persona lee y otra comprueba.",
          "Desde el día de corte, cualquier cita nueva o cambio se apunta solo en la agenda online.",
          "Guarda la agenda de papel unas semanas como consulta, pero sin apuntar nada nuevo en ella.",
          "Cuando la agenda interna funcione con soltura, abre las reservas online para tus clientas.",
        ],
        callout:
          "Dedica una reunión corta a enseñar la agenda al equipo y deja que cada persona cree y mueva unas cuantas citas de prueba antes del día de corte.",
      },
      {
        heading: "¿Cómo llenar huecos y evitar plantones desde la agenda online?",
        paragraphs: [
          "Una agenda bien organizada no solo evita errores: también te ayuda a facturar más con las mismas horas. Estas son las palancas más útiles en un centro de estética:",
        ],
        bullets: [
          "**Recordatorios por email** automáticos antes de cada cita, para que a nadie se le olvide.",
          "**Lista de espera**: cuando alguien cancela, ofreces el hueco a quien estaba esperando esa franja.",
          "**Próxima cita antes de salir**: en láser, pestañas o uñas, deja reservada la siguiente sesión al terminar la actual.",
          "**Bloques de descanso y de formación** marcados en la agenda, para que no se citen por error.",
          "**Revisión semanal de huecos**: mira qué franjas se quedan vacías y decide si conviene cambiar turnos o abrir esos horarios a reservas online.",
        ],
      },
      {
        heading: "¿Qué pasa con la protección de datos (RGPD) en una agenda online?",
        paragraphs: [
          "Tu agenda contiene datos personales: nombres, teléfonos, emails y, a menudo, pistas sobre la salud de tus clientas. Por eso el RGPD y la LOPDGDD también se aplican a la agenda. En términos generales, conviene elegir un programa con datos alojados en la UE, dar acceso solo a quien lo necesita y no escribir información de salud en el título de la cita, sino en la ficha o en la documentación del tratamiento.",
          "Treatflow aloja los datos cifrados en servidores de la UE en Fráncfort, con copias de seguridad diarias, y los datos de tus clientas siguen siendo tuyos: puedes exportarlos en cualquier momento. Para dudas concretas sobre tus obligaciones, consulta a la Agencia Española de Protección de Datos (AEPD) o a un asesor especializado.",
        ],
      },
      {
        heading: "¿Cuánto cuesta una agenda online para un centro de estética?",
        paragraphs: [
          "Hay dos modelos habituales: programas con cuota mensual fija y plataformas que cobran comisión por reserva o por clienta nueva. Para un centro con clientela fija, una cuota fija suele ser más fácil de calcular.",
          "En Treatflow, la agenda de citas con reservas online, lista de espera y recordatorios por email está en el plan **Booking por 59 € al mes** (53 € al mes con pago anual), IVA no incluido y sin comisión por reserva. El plan Basic, por 39 € al mes, incluye fichas de cliente, formularios y documentación, pero no la agenda. Puedes probarlo **14 días gratis, sin tarjeta de crédito**.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Puedo usar la agenda online desde el móvil?",
        a: "Sí. Un programa de citas en el navegador funciona en ordenador, tablet y móvil sin instalar nada. Así puedes consultar o mover una cita aunque no estés en el centro.",
      },
      {
        q: "¿Cuánto tiempo se tarda en pasar de la agenda de papel a la agenda online?",
        a: "No hay una cifra fija: depende del número de servicios, profesionales y citas futuras. Con un plan con fecha de corte, el trabajo se concentra en configurar, importar clientas y pasar las citas futuras; a partir de ese día se apunta solo en la agenda online.",
      },
      {
        q: "¿Mis compañeras pueden ver solo su propia agenda?",
        a: "Con roles y permisos puedes decidir qué ve y qué puede cambiar cada persona del equipo. Es útil también por protección de datos: cada una accede solo a lo que necesita para su trabajo.",
      },
      {
        q: "¿Puedo conectar la agenda online con Google Calendar?",
        a: "Treatflow tiene integración con Google Calendar, además de Zapier y asistentes de IA. Están incluidas en el plan Booking.",
      },
      {
        q: "¿Qué diferencia hay entre agenda online y reservas online?",
        a: "La agenda online es tu herramienta interna para organizar citas, cabinas y equipo. Las reservas online son la página donde tus clientas eligen hora por sí mismas. Lo ideal es que ambas trabajen sobre la misma agenda, para que nunca haya citas dobles.",
      },
    ],
    related: [
      { pageKey: "appointment-calendar", label: "Agenda de citas por profesional y cabina" },
      { pageKey: "online-booking", label: "Reservas online sin comisiones" },
      { pageKey: "client-records", label: "Fichas de cliente unidas a cada cita" },
    ],
  },
  {
    topic: "open-beauty-salon",
    lang: "es",
    slug: "como-abrir-un-centro-de-estetica",
    title: "Cómo abrir un centro de estética: costes, requisitos, local y plan de lanzamiento",
    metaTitle: "Cómo abrir un centro de estética: guía paso a paso",
    description:
      "Cómo abrir un centro de estética en España: concepto, costes, requisitos (alta, licencia, seguro), local, carta de precios, RGPD y plan de lanzamiento.",
    excerpt:
      "Abrir un centro de estética es mucho más que tener buenas manos: concepto, números, trámites, local y las primeras clientas. Esta guía te lleva paso a paso, con una tabla de costes y un calendario hasta el día de la apertura.",
    category: "Gestión del centro",
    keywords: [
      "cómo abrir un centro de estética",
      "montar un centro de estética",
      "cuánto cuesta abrir un centro de estética",
      "requisitos para abrir un centro de estética",
      "licencia para centro de estética",
      "plan de negocio centro de estética",
      "programa de gestión para centro de estética",
    ],
    publishedAt: "2026-11-24",
    updatedAt: "2026-11-24",
    readMinutes: 9,
    answer:
      "Para abrir un centro de estética define primero tu concepto (especialidad, público y nivel de precios), calcula la inversión inicial y los gastos fijos mensuales y comprueba cuántos tratamientos necesitas para cubrirlos. Después date de alta en Hacienda y en la Seguridad Social, consulta en tu ayuntamiento qué licencia o declaración responsable necesita tu local y, si haces láser, micropigmentación o tatuaje, pregunta a la consejería de sanidad de tu comunidad. Deja preparados la carta de tratamientos, los formularios y la reserva online antes de abrir, para que las primeras clientas puedan reservar desde el primer día.",
    takeaways: [
      "Un concepto claro (qué haces, para quién y a qué precio) decide el local, el equipamiento y la inversión.",
      "Calcula con los gastos fijos mensuales y un colchón de varios meses, no solo con la inversión inicial.",
      "Los trámites dependen de tu ayuntamiento y de tu comunidad autónoma: pregunta antes de firmar el alquiler y apóyate en un gestor.",
      "Empieza con una carta de tratamientos corta y precios calculados, no copiados de la competencia.",
      "Agenda, reserva online, formularios y recordatorios deben funcionar antes del primer día, no después.",
    ],
    intro: [
      "Muchas esteticistas sueñan con su propio centro después de años trabajando para otros. La parte técnica la dominan; lo que asusta es todo lo demás: cuánto dinero hace falta, qué papeles hay que presentar, qué local elegir y cómo llenar la agenda cuando nadie te conoce todavía. La buena noticia es que casi todo se puede planificar con orden.",
      "En esta guía verás qué decidir primero, qué costes tener en cuenta, qué trámites suelen hacer falta en España, cómo elegir el local, cómo montar una carta de precios rentable, qué exige el RGPD y cómo preparar el software y el lanzamiento. Es una guía práctica y general: los requisitos concretos cambian según el municipio y la comunidad autónoma, así que confírmalos siempre con tu ayuntamiento y con un gestor o asesor. No es asesoramiento legal ni fiscal.",
    ],
    sections: [
      {
        heading: "¿Qué tienes que decidir antes de montar un centro de estética?",
        paragraphs: [
          "Antes de buscar local o comprar aparatología, escribe en una página tu concepto. Cuanto más concreto sea, más fáciles serán todas las decisiones siguientes: el tamaño del local, la inversión, la carta de tratamientos y hasta el tono de tu Instagram.",
        ],
        bullets: [
          "**Especialidad:** estética facial y corporal, uñas, pestañas y cejas, depilación láser, micropigmentación, masajes o una combinación. Un centro especializado se explica mejor que uno que lo hace todo.",
          "**Clienta ideal:** edad, barrio, poder adquisitivo y qué busca: rapidez, resultados, relajación o asesoramiento experto.",
          "**Posicionamiento de precio:** económico, medio o premium. Determina la decoración, los productos y cuánto tiempo dedicas a cada clienta.",
          "**Sola o con equipo:** trabajar sola reduce costes y riesgos; con equipo puedes abrir más horas, pero asumes nóminas, cuotas de Seguridad Social y organización de turnos.",
          "**Tipo de espacio:** alquilar una cabina o un puesto dentro de otro centro, un local propio, una sala en casa o un servicio a domicilio. Empezar alquilando una cabina es una forma prudente de probar tu clientela antes de firmar un local.",
        ],
        callout:
          "Haz un plan de negocio sencillo aunque no pidas financiación: concepto, clienta ideal, carta y precios, inversión, gastos mensuales y previsión de citas. Si vas a pedir un préstamo, el banco te lo pedirá de todos modos.",
      },
      {
        heading: "¿Cuánto cuesta abrir un centro de estética?",
        paragraphs: [
          "No existe una cifra única: un puesto alquilado con una camilla y un local de 120 m² con aparatología láser no tienen nada que ver. En lugar de fiarte de una media, pide presupuestos reales y separa los **costes únicos** de inicio de los **gastos mensuales** que pagarás aunque no tengas ninguna cita.",
        ],
        table: {
          headers: ["Partida", "Tipo", "Qué incluye"],
          rows: [
            ["Local", "Único + mensual", "Fianza y garantías, posible traspaso, alquiler mensual, comunidad"],
            ["Reforma y mobiliario", "Único", "Obra, fontanería, electricidad, ventilación, recepción, cabinas, camillas, iluminación"],
            ["Aparatología y material", "Único", "Equipos (por ejemplo láser o radiofrecuencia), esterilización, lámparas, carros, menaje"],
            ["Stock inicial de producto", "Único", "Producto profesional para cabina y, si vendes, producto para la venta"],
            ["Trámites y asesoría", "Único + mensual", "Licencia o declaración responsable, tasas municipales, proyecto técnico si hace falta, gestor"],
            ["Seguros", "Mensual o anual", "Responsabilidad civil profesional, seguro del local y del contenido"],
            ["Suministros y cuota de autónomo", "Mensual", "Luz, agua, internet, teléfono, cuota del RETA"],
            ["Web y software", "Único + mensual", "Dominio, web, programa de gestión y reservas online"],
            ["Marketing", "Único + mensual", "Rótulo, fotos, inauguración, anuncios y tarjetas"],
            ["Colchón de tesorería", "Reserva", "Varios meses de gastos fijos para el arranque"],
          ],
        },
      },
      {
        heading: "¿Cuántos tratamientos necesitas para cubrir gastos?",
        paragraphs: [
          "El dato más útil antes de abrir es tu punto de equilibrio: cuántos tratamientos tienes que hacer al mes solo para pagar los gastos fijos. La fórmula es sencilla: **gastos fijos mensuales ÷ margen medio por tratamiento = tratamientos necesarios**. El margen es el precio sin IVA menos el coste del producto y el material de ese tratamiento.",
          "**Ejemplo ilustrativo, no datos de mercado:** si tus gastos fijos (alquiler, cuota de autónomo, seguros, suministros, software, asesoría y un sueldo mínimo para ti) suman 3.000 € al mes y cada tratamiento te deja de media 40 € de margen, necesitas 75 tratamientos al mes, unos 19 por semana, antes de ganar el primer euro. Con este número puedes comprobar si tus horarios, tu precio medio y tu capacidad son realistas. Si no salen las cuentas, ajusta el local, los precios o el concepto antes de firmar nada.",
        ],
      },
      {
        heading: "¿Qué requisitos necesitas para abrir un centro de estética en España?",
        paragraphs: [
          "Los trámites básicos son parecidos en toda España, pero los detalles dependen de tu ayuntamiento y de tu comunidad autónoma. Un gestor o asesor te ahorrará tiempo y errores. Esta es una lista orientativa para preparar la conversación:",
        ],
        steps: [
          "**Elige la forma jurídica:** autónoma (persona física) o sociedad, por ejemplo una sociedad limitada. Habla con tu asesor sobre impuestos, responsabilidad y costes de cada opción.",
          "**Alta en Hacienda:** declaración censal de inicio de actividad (modelo 036) con el epígrafe de actividad que corresponda; tu asesor te indicará cuál.",
          "**Alta en la Seguridad Social:** en el Régimen Especial de Trabajadores Autónomos (RETA) si eres autónoma. Si contratas personal, tendrás que inscribirte como empresa y dar de alta a cada trabajadora.",
          "**Licencia del local:** consulta en tu ayuntamiento si tu actividad necesita licencia de actividad o apertura, una declaración responsable o una comunicación previa, y qué documentación técnica piden. Hazlo **antes** de firmar el contrato de alquiler.",
          "**Requisitos sanitarios:** algunos tratamientos, como láser, micropigmentación o tatuaje, tienen normas higiénico-sanitarias propias en muchas comunidades autónomas, y los tratamientos médicos como inyectables requieren un médico y un centro sanitario autorizado. Pregunta a la consejería de sanidad de tu comunidad.",
          "**Formación y titulación:** consulta qué formación se exige para cada técnica en tu comunidad y guarda tus títulos y certificados de los cursos de aparatología.",
          "**Seguro de responsabilidad civil:** muy recomendable desde el primer tratamiento, y a menudo exigido por el arrendador o la normativa autonómica.",
          "**Obligaciones de cara a la clienta:** precios visibles, información al consumidor y, según tu comunidad, hojas de reclamaciones y su cartel informativo. Tu ayuntamiento o la oficina de consumo te lo confirman.",
        ],
        callout:
          "Si alguien te da un nombre de permiso o una tasa concreta, confírmalo por escrito con el ayuntamiento o la consejería. Las normas cambian entre municipios y comunidades.",
      },
      {
        heading: "¿Cómo elegir el local para tu centro de estética?",
        paragraphs: [
          "Decide primero si quieres un **centro de paso** en una calle comercial, donde la visibilidad atrae clientas nuevas pero el alquiler es más alto, o un **centro de destino**, donde la clienta viene expresamente a por ti y pesan más la reputación, el aparcamiento y las reseñas. Un primer piso o un local en una calle secundaria puede funcionar muy bien si tu marketing es bueno.",
          "Antes de firmar, revisa el local con esta lista:",
        ],
        bullets: [
          "¿El uso de centro de estética está permitido en ese local según el ayuntamiento?",
          "Agua caliente en las cabinas o cerca de ellas, desagües y una zona de lavado y esterilización.",
          "Ventilación suficiente, especialmente para uñas (polvo y vapores) y para la cera.",
          "Potencia eléctrica y enchufes suficientes para la aparatología prevista.",
          "Cabinas cerradas con intimidad, aseo para clientas y un pequeño almacén.",
          "Accesibilidad: entrada sin escalones, puertas anchas y aseo adaptado si la normativa lo exige.",
          "Aparcamiento o transporte público cercano y una fachada visible.",
          "Contrato: duración, fianza (en locales, la legal es de dos mensualidades), garantías adicionales, quién paga la reforma, posibilidad de traspaso y meses de carencia mientras haces obra.",
        ],
      },
      {
        heading: "¿Cómo crear la carta de tratamientos y fijar los precios?",
        paragraphs: [
          "Empieza con una carta corta: diez o quince tratamientos que domines y que encajen con tu concepto. Una carta enorme confunde a la clienta, obliga a tener mucho stock y complica la agenda. Siempre puedes ampliar cuando veas qué se reserva de verdad.",
          "Calcula cada precio de abajo arriba: **minutos de cabina** (incluida la preparación y la limpieza) multiplicados por tu coste por minuto, más el **producto y el material**, más tu **margen**, y después el IVA. Tu coste por minuto sale de dividir los gastos fijos mensuales entre los minutos que de verdad puedes facturar. Mira los precios de la competencia solo como referencia: el error más común al abrir es poner precios bajos para atraer clientas y descubrir meses después que no cubren los gastos. Subir precios más adelante cuesta mucho más que empezar con precios correctos.",
        ],
      },
      {
        heading: "¿Qué exige el RGPD a un centro de estética nuevo?",
        paragraphs: [
          "Desde la primera clienta tratarás datos personales y, en muchos casos, datos de salud: alergias, medicación, embarazo o enfermedades de la piel en la ficha de anamnesis. El RGPD y la Ley Orgánica de Protección de Datos (LOPDGDD) se aplican también a un centro pequeño, y la Agencia Española de Protección de Datos (AEPD) es la autoridad de control. Prepara lo básico antes de abrir:",
        ],
        bullets: [
          "Una ficha de anamnesis y un consentimiento informado para cada tratamiento con riesgo, firmados antes de empezar.",
          "Información clara sobre protección de datos: quién trata los datos, para qué, cuánto tiempo y cómo ejercer los derechos.",
          "Consentimiento separado y expreso para usar fotos de antes y después en redes sociales o en tu web.",
          "Consentimiento o base legal adecuada para enviar comunicaciones comerciales, con opción de baja en cada mensaje.",
          "Fichas guardadas bajo llave o en un sistema con acceso protegido, nunca en el móvil personal sin control.",
          "Un registro de actividades de tratamiento y contratos de encargado con los proveedores que traten datos por ti, como tu software.",
        ],
        callout: "Esto es orientación general, no asesoramiento legal. Ante dudas concretas, consulta la web de la AEPD o a un especialista en protección de datos.",
      },
      {
        heading: "¿Qué programa de gestión necesitas antes del día de la apertura?",
        paragraphs: [
          "El mejor momento para elegir un programa de gestión para tu centro de estética es antes de abrir, cuando aún no tienes prisa ni datos que migrar. Así, el primer día ya tienes tus servicios, tus horarios y un enlace de reserva que puedes compartir en Instagram y en Google.",
          "Con Treatflow configuras tus tratamientos con duración y precio, la agenda con columnas por profesional y cabina, y tu enlace de reservas online sin comisión por reserva. Las fichas de anamnesis y los consentimientos se rellenan y firman digitalmente desde un enlace antes de la cita, la documentación de tratamientos admite fotos de antes y después y notas de voz, y los recordatorios automáticos por email ayudan a reducir los plantones. Si ya tienes una lista de clientas de tu trabajo anterior y puedes usarla legalmente, puedes importarla como archivo CSV. El plan Basic cuesta 39 € al mes (fichas, formularios y documentación, sin agenda) y el plan Booking, con agenda, reservas online, recordatorios por email y flujos de clientes, 59 € al mes, ambos IVA no incluido. Puedes probarlo 14 días gratis, sin tarjeta de crédito.",
          "Para cobrar con tarjeta en el centro necesitarás además un datáfono de tu banco o de un proveedor de pagos, y para la contabilidad y los impuestos lo más práctico es contar con tu gestor.",
        ],
      },
      {
        heading: "¿Cómo planificar el lanzamiento y conseguir las primeras clientas?",
        paragraphs: [
          "Una apertura funciona mejor con un calendario. Este es un ejemplo que puedes adaptar:",
        ],
        steps: [
          "**12 semanas antes:** concepto y plan de negocio cerrados, consulta al ayuntamiento y al gestor, búsqueda de local y presupuestos de reforma y aparatología.",
          "**8 semanas antes:** contrato de alquiler firmado, trámites de licencia presentados, obra en marcha, seguros contratados, perfiles de Instagram y de Google Business Profile creados.",
          "**4 semanas antes:** carta y precios definitivos, software configurado con servicios, horarios, formularios y enlace de reservas, fotos del local y primeras publicaciones.",
          "**1 semana antes:** altas en Hacienda y Seguridad Social hechas, stock recibido, prueba completa de una reserva online con su recordatorio por email, y una apertura suave para familia, amigas y conocidas.",
          "**Primer mes:** pide una reseña en Google a cada clienta contenta, ofrece un pequeño detalle por cada amiga recomendada y reserva la siguiente cita antes de que la clienta se vaya.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuánto dinero necesito para abrir un centro de estética?",
        a: "Depende sobre todo del local, la reforma y la aparatología. Alquilar una cabina en otro centro requiere poca inversión; un local propio con láser, mucha más. Pide presupuestos reales, suma los gastos fijos mensuales y reserva un colchón para varios meses.",
      },
      {
        q: "¿Necesito licencia para abrir un centro de estética?",
        a: "Normalmente el local necesita una licencia de actividad o apertura, o una declaración responsable o comunicación previa, según el ayuntamiento. Consulta en tu ayuntamiento antes de firmar el alquiler y, para láser, micropigmentación o tatuaje, también en la consejería de sanidad.",
      },
      {
        q: "¿Puedo abrir un centro de estética en casa?",
        a: "En algunos casos sí, pero depende de la normativa urbanística de tu municipio, de los requisitos sanitarios de tu comunidad y de los estatutos de tu comunidad de vecinos. Pregunta en el ayuntamiento antes de invertir en la sala.",
      },
      {
        q: "¿Me doy de alta como autónoma o creo una sociedad?",
        a: "La mayoría de centros pequeños empiezan como autónomos por ser más sencillo y barato. Una sociedad puede compensar con más ingresos, socias o más riesgo. Decídelo con un gestor o asesor según tus números.",
      },
      {
        q: "¿Cuándo debo empezar con el programa de gestión?",
        a: "Unas cuatro semanas antes de abrir. Así tienes tiempo de configurar servicios, horarios y formularios, probar la reserva online y compartir tu enlace antes del primer día.",
      },
    ],
    related: [
      { pageKey: "beauty-salon-software", label: "Software para centros de estética" },
      { pageKey: "features", label: "Todas las funciones de Treatflow" },
      { pageKey: "pricing", label: "Precios de Treatflow" },
    ],
    sources: [
      { label: "Reglamento (UE) 2016/679 (RGPD), EUR-Lex", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj" },
      { label: "Ley Orgánica 3/2018 de Protección de Datos (LOPDGDD), BOE", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673" },
      { label: "Agencia Española de Protección de Datos (AEPD)", url: "https://www.aepd.es" },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  // Registro de tratamientos
  // ─────────────────────────────────────────────────────────────
  {
    topic: "treatment-documentation-guide",
    lang: "es",
    slug: "registro-tratamientos-centro-de-estetica",
    title: "Registro de tratamientos en tu centro de estética: qué anotar en cada sesión, fotos y RGPD",
    metaTitle: "Registro de tratamientos en estética: guía práctica",
    description:
      "Cómo llevar el historial de tratamientos de tu centro de estética: qué anotar en cada sesión, fotos de antes y después con consentimiento, RGPD y plantillas.",
    excerpt:
      "Cada sesión que no queda anotada es una sesión que no puedes repetir, explicar ni defender. Te enseñamos qué apuntar en la ficha de tratamiento según el servicio, cómo hacer buenas fotos y cómo guardar todo conforme al RGPD.",
    category: "Fichas y documentación",
    keywords: [
      "registro de tratamientos estéticos",
      "historial de tratamientos centro de estética",
      "ficha técnica estética",
      "ficha de tratamiento",
      "fotos antes y después consentimiento",
      "programa para centro de estética",
      "documentación de tratamientos estética",
    ],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-01",
    readMinutes: 8,
    answer:
      "Un buen registro de tratamientos anota en cada sesión qué se hizo, con qué producto o parámetros, en qué zona, cómo reaccionó la piel y qué se recomendó después, firmado por la profesional que lo hizo. Así puedes repetir los buenos resultados, cualquier compañera puede continuar el tratamiento y, si hay una reclamación, tienes pruebas de lo que pasó. Como incluye datos de salud y fotos, debe guardarse con acceso restringido y conforme al RGPD y la LOPDGDD.",
    takeaways: [
      "La ficha de anamnesis se rellena antes; el registro de tratamiento se escribe en cada sesión. Necesitas los dos.",
      "Anota siempre lo mismo: fecha, profesional, zona, producto o parámetros, reacción, cuidados recomendados y próxima cita.",
      "Las fotos de antes y después solo sirven si se hacen siempre con la misma luz, el mismo ángulo y con consentimiento.",
      "Los datos de salud son categoría especial: nada de fotos en el móvil personal ni carpetas sin llave.",
      "Una plantilla común por tipo de tratamiento hace que todo el equipo documente igual y en menos tiempo.",
    ],
    intro: [
      "Una clienta vuelve tres meses después y te pide «el mismo peeling de la otra vez, que me fue genial». Si en su ficha solo pone «peeling, bien», no sabes qué ácido usaste, a qué concentración ni cuánto tiempo lo dejaste actuar. Tienes que empezar de cero y el resultado ya no está garantizado. Y si la sesión hubiera acabado en una irritación, tampoco podrías demostrar qué hiciste.",
      "En esta guía hablamos del **registro de tratamientos**, también llamado ficha técnica o ficha de tratamiento: lo que anotas en cada sesión. No es lo mismo que la ficha de anamnesis y el consentimiento informado, que la clienta rellena antes de empezar; de eso tienes una guía aparte en nuestro blog. Aquí verás por qué merece la pena, qué apuntar según el servicio, una rutina rápida para el día a día, cómo hacer y guardar las fotos, qué dice el RGPD y los errores más comunes.",
    ],
    sections: [
      {
        heading: "¿Por qué llevar un historial de tratamientos en tu centro de estética?",
        paragraphs: [
          "El historial de tratamientos es la memoria de tu centro. Lo que no está escrito depende de que tú o tu compañera lo recordéis, y con decenas de clientas a la semana eso no funciona. Un registro ordenado te aporta cuatro cosas muy concretas:",
        ],
        bullets: [
          "**Resultados repetibles:** sabes exactamente qué funcionó con cada clienta y puedes repetirlo o ajustarlo con criterio, sesión a sesión.",
          "**Continuidad en el equipo:** si la clienta cambia de profesional, por vacaciones o una baja, la compañera ve en un minuto qué se hizo y cómo reaccionó la piel.",
          "**Protección ante reclamaciones:** si una clienta dice que sufrió una quemadura o una alergia, el registro muestra qué se hizo, con qué parámetros, qué se le explicó y qué cuidados se le recomendaron.",
          "**Mejor asesoramiento y más confianza:** enseñar a la clienta su evolución con datos y fotos explica el valor de un bono de sesiones mucho mejor que cualquier discurso.",
        ],
      },
      {
        heading: "¿Qué hay que anotar en cada ficha de tratamiento?",
        paragraphs: [
          "La ficha técnica de cada sesión no tiene que ser larga, pero sí completa. Estos son los datos básicos que deberían aparecer siempre, sea cual sea el servicio:",
        ],
        bullets: [
          "Fecha, hora y nombre de la profesional que hizo el tratamiento.",
          "Tratamiento realizado y zona tratada.",
          "Estado de la piel o de la zona antes de empezar y cualquier cambio desde la última visita (medicación, embarazo, sol, nuevas alergias).",
          "Productos utilizados, con marca y, si aplica, lote; o parámetros del aparato.",
          "Reacción durante y justo después: enrojecimiento, molestias, sensibilidad, incidencias.",
          "Cuidados explicados a la clienta y producto recomendado para casa.",
          "Próximo paso: intervalo hasta la siguiente sesión o cambios previstos.",
          "Referencia a la anamnesis y al consentimiento firmados que se aplican a ese tratamiento.",
        ],
        callout:
          "Escribe hechos, no valoraciones. «Eritema leve en mejillas, desaparece en 15 minutos» sirve; «todo bien» no sirve para nada.",
      },
      {
        heading: "¿Qué datos registrar según el tipo de tratamiento?",
        paragraphs: [
          "Además de lo básico, cada servicio tiene sus propios datos clave. Esta tabla te sirve como punto de partida para crear tus plantillas de registro de tratamientos estéticos:",
        ],
        table: {
          headers: ["Tratamiento", "Qué anotar además", "Por qué importa"],
          rows: [
            ["Higiene facial y peeling", "Producto y concentración, tiempo de exposición, número de capas, neutralización, reacción de la piel", "Ajustar la intensidad sesión a sesión y evitar irritaciones"],
            ["Depilación láser e IPL", "Equipo, fototipo, zona, fluencia, duración de pulso, tamaño de spot, refrigeración, prueba de parche, exposición solar reciente", "Repetir parámetros seguros y justificar cada ajuste"],
            ["Pestañas y cejas", "Tipo de fibra, curvatura, grosor y largo, adhesivo y lote, mapa de diseño, tinte y tiempo", "Reproducir el diseño y localizar el origen de una reacción"],
            ["Uñas", "Sistema (gel, acrílico, semipermanente), marca y color, forma y largo, estado de la uña natural", "Repetir el servicio y detectar problemas de la uña natural"],
            ["Depilación con cera", "Tipo de cera, temperatura, zonas, reacciones previas, uso de retinoides o exfoliantes", "Evitar arrancamientos de piel y quemaduras"],
            ["Micropigmentación", "Pigmento y lote, aguja, técnica, zonas, dibujo previo aprobado, fotos, fecha del retoque", "Planificar el retoque y responder a dudas sobre el color"],
          ],
        },
      },
      {
        heading: "¿Cómo documentar rápido: antes, durante y después de la sesión?",
        paragraphs: [
          "El motivo más habitual para no documentar es la falta de tiempo. La solución no es escribir menos, sino escribir siempre en el mismo orden y en el momento adecuado. Esta rutina cabe en dos o tres minutos por clienta:",
        ],
        steps: [
          "**Antes:** abre la ficha de la clienta, revisa la última sesión y comprueba que la anamnesis y el consentimiento estén firmados y al día. Pregunta por cambios de salud o medicación y anótalos.",
          "**Foto de antes:** si el tratamiento lo requiere y la clienta ha dado su consentimiento, haz la foto con tu configuración estándar.",
          "**Durante:** apunta en el momento los datos que se olvidan fácilmente: parámetros, concentración, tiempos, lote del producto.",
          "**Justo después:** anota la reacción de la piel, haz la foto de después y registra los cuidados que has explicado.",
          "**Antes de que llegue la siguiente clienta:** cierra la ficha con la recomendación y la próxima cita. Nunca lo dejes para el final del día: a las ocho de la tarde ya no recuerdas los detalles de las diez de la mañana.",
        ],
      },
      {
        heading: "¿Cómo hacer fotos de antes y después con consentimiento?",
        paragraphs: [
          "Las fotos son la parte más valiosa del historial, porque muestran la evolución mejor que cualquier texto. Pero solo sirven si son comparables, y como permiten identificar a la persona y a menudo muestran el estado de su piel, son datos personales que hay que tratar con cuidado.",
          "Separa dos consentimientos distintos. Uno, para hacer fotos con fines de documentación del tratamiento. Otro, aparte, expreso y que se pueda retirar, para usarlas en redes sociales, tu web o publicidad. Que una clienta acepte lo primero no significa que acepte lo segundo, y nunca debería ser condición para recibir el tratamiento.",
        ],
        bullets: [
          "Misma luz siempre: luz natural indirecta o una lámpara fija, sin flash directo.",
          "Mismo fondo neutro y misma distancia; marca en el suelo dónde se coloca la clienta.",
          "Mismos ángulos: frente, perfil izquierdo, perfil derecho y, si hace falta, detalle de la zona.",
          "Sin maquillaje ni producto en la foto de antes.",
          "Guarda las fotos en la ficha de la clienta, nunca en el carrete del móvil personal ni en un chat.",
        ],
      },
      {
        heading: "¿Qué dice el RGPD y cuánto tiempo guardar el registro de tratamientos?",
        paragraphs: [
          "Muchos datos del historial, como alergias, medicación, enfermedades de la piel o reacciones, son **datos de salud** y, por tanto, una categoría especial de datos según el RGPD. Para tratarlos necesitas una base legal adecuada, en un centro de estética normalmente el consentimiento explícito de la clienta, e informarle de forma clara de quién trata sus datos, para qué y cuánto tiempo. La LOPDGDD completa el RGPD en España y la Agencia Española de Protección de Datos (AEPD) es la autoridad de control.",
          "En la práctica: acceso solo para quien trata a la clienta, contraseñas personales y no compartidas, nada de fichas a la vista en recepción ni fotos en dispositivos privados, y un contrato de encargado del tratamiento con tu proveedor de software. Si una clienta te pide acceso a su historial, tienes que poder dárselo.",
          "Sobre el plazo de conservación, el principio es guardar los datos solo mientras los necesites para la finalidad y para defenderte de posibles reclamaciones durante los plazos de prescripción que se apliquen. Si tu centro es un centro sanitario autorizado, puede haber normas específicas sobre documentación clínica. Fija una política de conservación por escrito, aplícala a todas las clientas y borra o anonimiza lo que ya no necesites. Confirma los plazos concretos con tu asesor.",
        ],
        callout:
          "Esto es información general, no asesoramiento legal. Ante dudas concretas, consulta la web de la AEPD o a un especialista en protección de datos.",
      },
      {
        heading: "¿Ficha en papel o programa para centro de estética?",
        paragraphs: [
          "Las fichas en papel funcionan mientras el centro es pequeño, pero tienen límites claros: la letra no siempre se entiende, las fotos no se pueden adjuntar, solo una persona puede consultarlas a la vez, se pierden o se mojan, y protegerlas exige un armario con llave. Las fotos acaban en el móvil de la profesional, que es justo lo que no debería pasar.",
          "Un programa para centro de estética reúne todo en la ficha de la clienta. En Treatflow, por ejemplo, documentas cada tratamiento con notas, parámetros, productos y fotos de antes y después, y puedes dictar las notas por voz mientras recoges la cabina. El historial de tratamientos, las notas y las fotos quedan en la ficha de cada clienta, junto a la anamnesis y los consentimientos digitales con firma digital, que la clienta rellena desde un enlace antes de la cita. Con empleados y roles decides quién ve qué, y las notas y tareas del equipo ayudan a pasar información entre compañeras. Los datos se cifran y se alojan en servidores de la UE en Fráncfort, con copias de seguridad diarias, y puedes exportarlos completos cuando quieras. Si tienes una lista de clientas, la importas como archivo CSV.",
          "El plan Basic, con fichas de cliente, formularios y documentación de tratamientos, cuesta 39 € al mes; el plan Booking añade agenda, reservas online y recordatorios por email por 59 € al mes, ambos IVA no incluido. Puedes probarlo 14 días gratis, sin tarjeta de crédito.",
        ],
      },
      {
        heading: "¿Qué errores son los más comunes al documentar tratamientos?",
        paragraphs: [
          "La mayoría de los problemas no vienen de no documentar, sino de documentar de forma desigual. Revisa si alguno de estos te suena y acuerda con tu equipo un estándar común: una plantilla por tipo de tratamiento, abreviaturas permitidas y quién revisa las fichas una vez al mes.",
        ],
        bullets: [
          "Notas genéricas como «bien» o «igual que siempre», sin parámetros ni productos.",
          "Documentar al final del día, de memoria.",
          "No anotar los cambios de salud o medicación que la clienta menciona de pasada.",
          "Fotos con luz y ángulos distintos en cada sesión, imposibles de comparar.",
          "Fotos guardadas en el móvil personal o enviadas por chat.",
          "Cada profesional con su propio sistema, de modo que nadie entiende las notas de las demás.",
          "Consentimientos que no corresponden al tratamiento realizado o que están caducados.",
          "Guardar fichas indefinidamente sin una política de conservación.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué diferencia hay entre la ficha de anamnesis y el registro de tratamientos?",
        a: "La ficha de anamnesis recoge antes del tratamiento la salud y las contraindicaciones de la clienta. El registro de tratamientos documenta cada sesión: qué se hizo, con qué productos o parámetros, cómo reaccionó la piel y qué se recomendó. Se complementan.",
      },
      {
        q: "¿Es obligatorio documentar los tratamientos en un centro de estética?",
        a: "En un centro no sanitario no siempre hay una obligación expresa para cada tratamiento, pero documentar es la mejor forma de trabajar con seguridad y de demostrar qué hiciste si surge una reclamación. En láser, peelings o micropigmentación es especialmente recomendable.",
      },
      {
        q: "¿Puedo publicar en Instagram las fotos de antes y después?",
        a: "Solo con un consentimiento expreso y separado para ese uso, que la clienta puede retirar cuando quiera. El consentimiento para hacer fotos de documentación no basta para publicarlas.",
      },
      {
        q: "¿Cuánto tiempo debo guardar el historial de tratamientos?",
        a: "Solo el tiempo necesario para la finalidad y para defenderte de posibles reclamaciones. Fija una política de conservación por escrito y confirma los plazos concretos con tu asesor, sobre todo si tu centro es sanitario.",
      },
      {
        q: "¿Puede otra compañera ver el historial de mis clientas?",
        a: "Sí, si lo necesita para tratar a esa clienta. Limita el acceso a quien lo necesita y usa usuarios personales, para saber quién ha hecho cada anotación.",
      },
    ],
    related: [
      { pageKey: "treatment-documentation", label: "Documentación de tratamientos con fotos y notas de voz" },
      { pageKey: "client-records", label: "Fichas de cliente con historial de tratamientos" },
      { pageKey: "forms", label: "Consentimientos digitales con firma" },
    ],
    sources: [
      { label: "Reglamento (UE) 2016/679 (RGPD), EUR-Lex", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj" },
      { label: "Ley Orgánica 3/2018 de Protección de Datos (LOPDGDD), BOE", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673" },
      { label: "Agencia Española de Protección de Datos (AEPD)", url: "https://www.aepd.es" },
    ],
  },
];
