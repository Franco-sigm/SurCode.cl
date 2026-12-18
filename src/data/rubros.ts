// Páginas por rubro. Reemplazan a las antiguas "industrias", que apuntaban a
// grandes empresas (minería, agroexportación, pesca) que no contratan buscando
// proveedores en Google. Cada rubro aquí es un negocio chico o mediano que sí
// busca, y cada página ofrece las dos cosas: la página web y el sistema a medida.
//
// Regla de redacción: describimos el problema del rubro y cómo se resuelve
// técnicamente. No afirmamos proyectos previos ni experiencia en el sector.

export interface Oferta {
  title: string;
  desc: string;
  features: string[];
  href: string;
  cta: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Rubro {
  slug: string;
  name: string;       // título completo de la página
  short: string;      // versión corta para navbar y tarjetas
  tagline: string;
  context: string;    // una línea para la tarjeta de la home
  intro: string;
  challenges: string[];
  web: Oferta;
  sistema: Oferta;
  useCase: string;
  // Preguntas propias del rubro. Alimentan el FAQPage schema y capturan las
  // búsquedas largas que no pasan por el nombre del rubro a secas.
  faq?: Faq[];
  seoTitle: string;
  seoDescription: string;
}

const CTA_WEB = { href: "/desarrollo-de-paginas-web", cta: "Ver planes de página web" };
const CTA_SIS = { href: "/desarrollo-de-aplicaciones-web", cta: "Ver desarrollo a medida" };

export const rubros: Rubro[] = [
  {
    slug: "medicos-y-clinicas",
    name: "Consultas médicas y clínicas dentales",
    short: "Médicos y clínicas",
    tagline: "Menos tiempo coordinando horas, más tiempo atendiendo.",
    context: "Agenda por WhatsApp, fichas en papel y pacientes que no llegan.",
    intro:
      "Una consulta médica o dental pierde ingresos en dos puntos muy concretos: las horas que quedan vacías porque el paciente no llegó y nadie alcanzó a recordarle, y el tiempo de secretaría que se va coordinando por teléfono lo que un sistema puede hacer solo. Ninguno de los dos es un problema de atención clínica; son problemas de coordinación de información, que es exactamente lo que resuelve el software.",
    challenges: [
      "Las horas se agendan por teléfono o WhatsApp, y cada cambio obliga a revisar una libreta o una planilla.",
      "El paciente no llega y nadie alcanzó a recordarle. Esa hora ya no se recupera.",
      "La ficha de cada paciente está en papel o repartida en carpetas, y encontrarla toma más que la consulta.",
    ],
    web: {
      ...CTA_WEB,
      title: "Tu página web",
      desc: "Es donde alguien que te encontró en Google decide si te escribe o sigue buscando. Se juega en tres cosas: que cargue rápido en el celular, que muestre de inmediato qué atiendes y qué previsión aceptas, y que el botón de contacto esté siempre a la vista.",
      features: [
        "Especialidades, previsiones aceptadas, horarios y ubicación con mapa.",
        "Botón de reserva o WhatsApp visible en todas las secciones, no solo al final.",
        "Preparada para búsquedas del tipo «dentista en tu comuna»: datos estructurados y ficha de negocio local.",
        "Desde $99.990 + IVA, entregada en 3 a 4 días hábiles.",
      ],
    },
    sistema: {
      ...CTA_SIS,
      title: "Tu sistema a medida",
      desc: "Cuando la consulta crece, el cuello de botella deja de ser la web y pasa a ser la coordinación interna. Ahí entra un sistema construido sobre tu forma de atender, en vez de un software genérico al que hay que adaptar la consulta.",
      features: [
        "Agenda por profesional y por box, con las horas ocupadas bloqueadas al instante.",
        "Recordatorio automático por WhatsApp o correo el día antes de la cita.",
        "Ficha digital con historial, adjuntos y acceso restringido por rol.",
        "Datos de salud cifrados y tratados según la Ley 21.719.",
      ],
    },
    useCase:
      "El resultado típico: el paciente reserva desde el celular a las once de la noche, recibe el recordatorio el día antes, y la secretaría deja de dedicarle la mañana al teléfono.",
    faq: [
      {
        q: "¿Cuánto cuesta una página web para una consulta médica o dental?",
        a: "Una landing con especialidades, previsiones, horarios y botón de reserva parte en $99.990 + IVA y se entrega en 3 a 4 días hábiles. Si necesitas varias páginas —una por especialidad o por profesional, que es lo que conviene para competir en Google— el sitio empresarial parte en $299.990 + IVA.",
      },
      {
        q: "¿El sistema de agenda se puede conectar con el que ya uso?",
        a: "En general sí, si el sistema actual tiene API o permite exportar e importar datos. Lo revisamos en el diagnóstico antes de que decidas nada y te decimos con franqueza qué se puede conectar y qué no. Cuando no hay forma de integrar, muchas veces conviene migrar la agenda completa en vez de mantener dos.",
      },
      {
        q: "¿Los recordatorios por WhatsApp son automáticos?",
        a: "Sí. El sistema envía el recordatorio el día antes sin que nadie lo gatille, y registra si se entregó. Es la función que más impacto directo tiene, porque la hora que se pierde por un paciente que no llegó no se recupera.",
      },
      {
        q: "¿Qué pasa con la ficha clínica y la Ley 21.719?",
        a: "Los datos de salud son datos sensibles y tienen exigencias más estrictas. Eso significa cifrado, acceso restringido por rol y registro de quién abrió cada ficha. Construimos la ficha digital considerando esas exigencias desde el diseño; la interpretación legal de tu caso la ve un abogado.",
      },
    ],
    seoTitle: "Páginas Web y Software para Clínicas y Consultas Médicas | SurCode",
    seoDescription:
      "Páginas web y sistemas de agenda para consultas médicas y clínicas dentales en Chile: reserva de horas, recordatorios automáticos y ficha digital. Desde $99.990 + IVA.",
  },

  {
    slug: "abogados",
    name: "Estudios jurídicos y abogados",
    short: "Abogados",
    tagline: "Que el estudio se vea tan serio como el trabajo que hace.",
    context: "Causas en planillas, plazos de memoria y clientes preguntando por WhatsApp.",
    intro:
      "Un estudio jurídico vende confianza, y hoy la primera impresión ya no la da la oficina sino el resultado de Google. Puertas adentro el problema es otro: el seguimiento de causas y sus plazos vive en planillas y en la memoria de quien las lleva. Son dos problemas distintos y se resuelven con dos herramientas distintas.",
    challenges: [
      "El estudio no aparece cuando alguien busca un abogado de esa especialidad en su ciudad.",
      "El estado de cada causa y sus plazos dependen de que alguien se acuerde de revisarlos.",
      "Los clientes preguntan por WhatsApp cómo va su caso, y responder obliga a ir a buscar la información.",
    ],
    web: {
      ...CTA_WEB,
      title: "Tu página web",
      desc: "Una web de estudio jurídico rinde cuando cada área de práctica tiene su propia página. Laboral, familia y tributario son búsquedas distintas: metidas todas en una sola página, compiten entre ellas y no gana ninguna.",
      features: [
        "Una página por área de práctica, cada una compitiendo por su propia búsqueda.",
        "Perfil de los socios con formación y trayectoria profesional.",
        "Formulario de consulta que llega directo a tu correo, más contacto por WhatsApp.",
        "Estructura pensada para búsquedas como «abogado laboral en tu ciudad».",
      ],
    },
    sistema: {
      ...CTA_SIS,
      title: "Tu sistema a medida",
      desc: "Un sistema de causas no reemplaza el criterio jurídico: le quita de encima el trabajo de acordarse. Los plazos son datos con fecha, y avisar de una fecha es lo que mejor hace un computador.",
      features: [
        "Ficha por causa con historial de actuaciones y documentos asociados.",
        "Alertas automáticas con días de anticipación antes de cada plazo.",
        "Portal donde el cliente consulta el estado de su caso sin tener que llamar.",
        "Permisos por rol: cada abogado y cada asistente ve solo lo que le corresponde.",
      ],
    },
    useCase:
      "El resultado típico: el cliente entra con su clave y ve en qué va su causa, y el estudio recibe el aviso del plazo tres días antes en vez de la noche anterior.",
    faq: [
      {
        q: "¿Cuánto cuesta una página web para un estudio jurídico?",
        a: "Desde $99.990 + IVA para una landing con áreas de práctica, equipo y contacto, entregada en 3 a 4 días hábiles. Si quieres una página por área de práctica —que es lo que permite competir en búsquedas como «abogado laboral» en vez de solo por el nombre del estudio— el formato es el sitio empresarial, desde $299.990 + IVA.",
      },
      {
        q: "¿Sirve de algo tener sitio web si los clientes llegan por recomendación?",
        a: "La recomendación casi siempre pasa por una búsqueda: alguien te menciona y la persona googlea tu nombre antes de llamar. Lo que encuentre ahí decide si escribe o no. Un sitio propio también te saca de depender de directorios donde apareces junto a toda la competencia.",
      },
      {
        q: "¿Se puede tener un área privada para que el cliente vea el avance de su causa?",
        a: "Sí, y es de lo que más descomprime la carga de consultas. Un portal donde cada cliente entra con su clave y ve el estado de su causa y los documentos evita buena parte de los llamados de «¿en qué va lo mío?». Se construye a medida según cómo lleves los expedientes.",
      },
      {
        q: "¿Cómo se protege la confidencialidad de la información de los clientes?",
        a: "Con acceso por rol, cifrado y bitácora de quién vio qué documento. En un estudio jurídico esto es doblemente sensible: hay secreto profesional y, además, datos personales regulados por la Ley 21.719. El sistema se construye para que puedas demostrar quién accedió a cada expediente.",
      },
    ],
    seoTitle: "Páginas Web y Software para Estudios Jurídicos y Abogados | SurCode",
    seoDescription:
      "Páginas web y sistemas de gestión de causas para abogados y estudios jurídicos en Chile: control de plazos, portal del cliente y fichas digitales. Desde $99.990 + IVA.",
  },

  {
    slug: "contadores",
    name: "Contadores y oficinas contables",
    short: "Contadores",
    tagline: "El mes se cierra igual; la diferencia es cuánto de eso lo hace un sistema.",
    context: "Perseguir los mismos documentos, a los mismos clientes, todos los meses.",
    intro:
      "El trabajo contable es repetitivo por naturaleza: los mismos documentos, de los mismos clientes, en las mismas fechas. Y la repetición con reglas fijas es justamente lo que un sistema hace mejor que una persona. El valor no está en reemplazar el criterio contable, sino en sacarle de encima la recolección de documentos y el control de vencimientos.",
    challenges: [
      "Cada mes hay que perseguir por correo o WhatsApp los mismos documentos a los mismos clientes.",
      "El estado de cada cliente —qué falta, qué se declaró, qué se pagó— vive en una planilla que hay que actualizar a mano.",
      "Los vencimientos tributarios se controlan con calendario y memoria, no con avisos automáticos.",
    ],
    web: {
      ...CTA_WEB,
      title: "Tu página web",
      desc: "La mayoría de las oficinas contables consigue clientes por recomendación, y ahí la web cumple un rol específico: cuando te recomiendan, la persona te busca antes de escribirte. Si no encuentra nada, la recomendación se enfría.",
      features: [
        "Servicios separados por tipo de cliente: pyme, persona natural, empresa extranjera.",
        "Sección de honorarios o rangos, para filtrar consultas que no calzan.",
        "Formulario de contacto y WhatsApp directo.",
        "Estructura pensada para búsquedas como «contador para pyme en tu ciudad».",
      ],
    },
    sistema: {
      ...CTA_SIS,
      title: "Tu sistema a medida",
      desc: "El sistema útil aquí no es uno que haga contabilidad, es uno que ordene el flujo alrededor de ella: quién entregó qué, qué falta y qué vence. Eso es lo que hoy te consume las horas que no facturas.",
      features: [
        "Portal donde cada cliente sube sus documentos a su propia carpeta.",
        "Tablero con el estado del mes por cliente: al día, pendiente o atrasado.",
        "Recordatorios automáticos al cliente cuando falta documentación.",
        "Alertas internas de vencimientos, con historial de lo ya presentado.",
      ],
    },
    useCase:
      "El resultado típico: en vez de abrir el correo para saber quién falta, abres un tablero donde los clientes atrasados están marcados y ya recibieron su recordatorio automático.",
    faq: [
      {
        q: "¿Cuánto cuesta una página web para una oficina contable?",
        a: "Desde $99.990 + IVA una landing con servicios, tipos de cliente y contacto, en 3 a 4 días hábiles. Desde $299.990 + IVA un sitio con páginas separadas por servicio, que es lo que permite aparecer en búsquedas específicas como «contador para pymes» y no solo por el nombre de la oficina.",
      },
      {
        q: "¿Se puede automatizar la recepción de documentos de los clientes?",
        a: "Sí, y suele ser el mayor ahorro de tiempo del rubro. En vez de perseguir facturas por correo y WhatsApp, cada cliente sube sus documentos a un portal con su clave, el sistema registra qué falta y quién no ha entregado, y avisa solo. Se acaba la revisión manual de quién cumplió.",
      },
      {
        q: "¿El sistema puede avisar los vencimientos tributarios?",
        a: "Sí. Se configuran los plazos que manejas y el sistema alerta por cliente y por obligación, con anticipación. Es un problema de calendario con muchas combinaciones, exactamente el tipo de cosa donde un sistema no se equivoca y una planilla sí.",
      },
      {
        q: "¿Qué responsabilidad tengo sobre los datos de mis clientes?",
        a: "Manejas información tributaria y financiera de terceros, así que la Ley 21.719 te aplica de lleno. Además, si usas servicios externos que tocan esos datos, la responsabilidad sigue siendo tuya. Lo técnico —accesos, cifrado, registro, eliminación— lo resolvemos nosotros; lo legal, un abogado.",
      },
    ],
    seoTitle: "Páginas Web y Software para Contadores y Oficinas Contables | SurCode",
    seoDescription:
      "Páginas web y sistemas para contadores en Chile: portal de documentos por cliente, control de vencimientos y recordatorios automáticos. Desde $99.990 + IVA.",
  },

  {
    slug: "corredoras-de-propiedades",
    name: "Corredoras de propiedades",
    short: "Corredoras de propiedades",
    tagline: "Un catálogo que es tuyo, no arrendado a un portal.",
    context: "Todo el catálogo vive en portales que cobran y no dejan nada propio.",
    intro:
      "Una corredora depende de dos cosas: que sus propiedades se vean bien y que ningún interesado quede sin respuesta. Hoy casi todo el catálogo vive en portales de terceros que cobran por publicar, y el día que dejas de pagar no queda nada tuyo. Un sitio con tus propias fichas es un activo que se queda contigo; el sistema detrás es lo que evita que un contacto se pierda entre WhatsApp y el correo.",
    challenges: [
      "El catálogo completo está en portales de terceros; si dejas de pagar, desaparece.",
      "Publicar una propiedad significa repetir los mismos datos y fotos en tres plataformas distintas.",
      "Los interesados llegan por WhatsApp, correo y portal, y no hay un solo lugar donde estén todos.",
    ],
    web: {
      ...CTA_WEB,
      title: "Tu página web",
      desc: "Aquí la web no es un folleto: es el catálogo. Cada propiedad necesita su propia dirección para poder compartirla por WhatsApp, y para que Google la indexe por separado.",
      features: [
        "Ficha por propiedad con galería, ubicación y características, cada una con su propia URL.",
        "Filtros por comuna, precio, tipo de operación y número de dormitorios.",
        "Formulario de interés asociado a la propiedad, para saber por cuál te escriben.",
        "Estructura pensada para búsquedas como «casas en arriendo en tu comuna».",
      ],
    },
    sistema: {
      ...CTA_SIS,
      title: "Tu sistema a medida",
      desc: "Cargar una propiedad debería ser una vez, no tres. Y cada interesado debería quedar registrado con su seguimiento, porque en este rubro la venta rara vez ocurre en el primer contacto.",
      features: [
        "Cargas la propiedad una vez y queda publicada en tu sitio al instante.",
        "Registro de interesados por propiedad, con historial de contacto y estado.",
        "Agenda de visitas, con aviso automático al interesado y al corredor.",
        "Documentos y comisiones por operación, en un solo lugar.",
      ],
    },
    useCase:
      "El resultado típico: compartes el enlace de una propiedad por WhatsApp, el interesado completa el formulario desde ahí, y esa persona queda registrada con su seguimiento sin que nadie la anote a mano.",
    faq: [
      {
        q: "¿Cuánto cuesta una página web para una corredora de propiedades?",
        a: "Una landing parte en $99.990 + IVA, pero en este rubro casi siempre conviene el sitio empresarial desde $299.990 + IVA: necesitas que cada propiedad tenga su propia página para que Google la indexe por separado, y eso no cabe en una sola landing.",
      },
      {
        q: "¿Puedo cargar y dar de baja propiedades yo mismo?",
        a: "Sí. Se incluye un panel donde publicas una propiedad con sus fotos, precio y características, y la das de baja cuando se vende, sin depender de nadie. En un rubro donde el catálogo cambia todas las semanas, tener que pedir cada cambio es inviable.",
      },
      {
        q: "¿Se puede conectar con los portales inmobiliarios donde ya publico?",
        a: "Depende de qué permita cada portal. Algunos tienen forma de recibir publicaciones automáticamente y otros no. Lo revisamos caso a caso antes de prometer nada; cuando no se puede, igual sirve tener el catálogo propio como fuente única desde donde copiar.",
      },
      {
        q: "¿Por qué necesito sitio propio si publico en los portales grandes?",
        a: "Porque en un portal apareces al lado de toda la competencia y compitiendo por precio. En tu propio sitio, quien llega ya te está buscando a ti. Además, las propiedades publicadas en tu dominio se posicionan a tu nombre y no al del portal.",
      },
    ],
    seoTitle: "Páginas Web y Software para Corredoras de Propiedades | SurCode",
    seoDescription:
      "Páginas web con catálogo de propiedades y sistemas de gestión para corredoras en Chile: fichas, filtros, registro de interesados y agenda de visitas. Desde $99.990 + IVA.",
  },

  {
    slug: "tiendas-y-comercio",
    name: "Tiendas y comercio local",
    short: "Tiendas y comercio",
    tagline: "Vender sin depender solo de Instagram.",
    context: "Pedidos por mensaje directo, stock de memoria y comisiones de plataformas.",
    intro:
      "Muchas tiendas chicas venden bien por redes sociales, pero apoyadas en una base frágil: los pedidos llegan por mensaje directo, el stock se lleva de memoria y el alcance depende de un algoritmo que no controlas. El objetivo no es abandonar las redes, es dejar de depender exclusivamente de ellas y tener un lugar propio donde el cliente pueda comprar o consultar sin intermediarios.",
    challenges: [
      "Los pedidos llegan mezclados entre mensajes directos y comentarios, y alguno siempre se pierde.",
      "El stock del local y el que se publica en redes no calzan, y se vende algo que ya no está.",
      "Las plataformas de venta cobran comisión sobre cada operación y se quedan con la relación con el cliente.",
    ],
    web: {
      ...CTA_WEB,
      title: "Tu página web",
      desc: "El primer paso no siempre es una tienda en línea completa. Muchas veces basta un sitio con el catálogo, los precios y un canal de pedido claro: te saca del algoritmo sin meterte de golpe en la logística de un e-commerce.",
      features: [
        "Catálogo con fotos, precios y descripciones, ordenado por categoría.",
        "Pedido directo por WhatsApp con el producto ya cargado en el mensaje.",
        "Ubicación, horarios y formas de pago del local a la vista.",
        "Desde $99.990 + IVA, entregada en 3 a 4 días hábiles.",
      ],
    },
    sistema: {
      ...CTA_SIS,
      title: "Tu sistema a medida",
      desc: "Cuando el volumen crece, lo que falla no es la venta sino el control: qué queda, qué se despachó y cuánto se vendió realmente. Ahí conviene una tienda en línea propia o un sistema de pedidos e inventario.",
      features: [
        "Tienda en línea propia, con pago en línea y sin comisión por venta.",
        "Inventario que descuenta solo al vender, con alertas de stock bajo.",
        "Estado de cada pedido: recibido, preparado, despachado, entregado.",
        "Reportes de lo que más se vende, sin armar la planilla a mano.",
      ],
    },
    useCase:
      "El resultado típico: el cliente elige del catálogo y el pedido llega ya escrito, con producto y cantidad, en vez de una conversación de quince mensajes para armarlo.",
    faq: [
      {
        q: "¿Cuánto cuesta una tienda en línea?",
        a: "Una tienda con catálogo y pagos no entra en los planes de página web: se cotiza aparte porque el alcance cambia mucho según cuántos productos manejes, si hay variantes (tallas, colores) y qué medios de pago necesites. Si lo que quieres es mostrar productos y vender por WhatsApp sin carro de compra, eso sí parte en $99.990 + IVA.",
      },
      {
        q: "¿Conviene vender por la web o basta con Instagram?",
        a: "Instagram sirve para que te descubran, pero no controlas nada: no aparece en Google, no tienes la base de clientes y un cambio de algoritmo te puede dejar sin alcance de un día para otro. La web es el único canal que es tuyo. Lo habitual es usar los dos: redes para atraer, sitio propio para cerrar.",
      },
      {
        q: "¿Se puede integrar con Transbank o Mercado Pago?",
        a: "Sí, ambas tienen integración disponible. En el diagnóstico definimos cuál te conviene según tus comisiones y tu volumen, porque la diferencia de costo por transacción importa más de lo que parece cuando el ticket promedio es bajo.",
      },
      {
        q: "¿Puedo controlar el stock desde el mismo sistema?",
        a: "Sí, y es lo que evita el problema más caro del comercio en línea: vender algo que ya no tienes. El stock se descuenta al confirmarse la venta y se puede manejar por local si tienes más de un punto.",
      },
    ],
    seoTitle: "Páginas Web y Tiendas en Línea para Comercio Local | SurCode",
    seoDescription:
      "Páginas web con catálogo y tiendas en línea para comercio local en Chile: pedidos por WhatsApp, control de inventario y venta sin comisiones. Desde $99.990 + IVA.",
  },

  {
    slug: "turismo-y-hospedaje",
    name: "Cabañas, hoteles y turismo",
    short: "Turismo y hospedaje",
    tagline: "Que la reserva se pueda hacer sola, incluso a las dos de la mañana.",
    context: "Disponibilidad respondida a mano y comisión sobre cada noche vendida.",
    intro:
      "En hospedaje y turismo hay dos costos que casi nunca se miran juntos: la comisión que se lleva cada plataforma por noche vendida, y las horas que se van respondiendo a mano la misma pregunta sobre disponibilidad. La reserva directa desde tu propio sitio ataca los dos al mismo tiempo, y es un problema puramente técnico: mostrar un calendario real y aceptar una reserva sobre él.",
    challenges: [
      "La disponibilidad se consulta por mensaje y se responde a mano, muchas veces fuera de horario.",
      "Se toma una reserva en un canal sin bloquearla en otro, y aparece la doble reserva.",
      "Las plataformas se llevan una comisión por cada noche y son ellas las que se quedan con el cliente.",
    ],
    web: {
      ...CTA_WEB,
      title: "Tu página web",
      desc: "En este rubro la decisión se toma mirando fotos y precios. El sitio tiene que cargar rápido con imágenes pesadas y dejar la tarifa y el contacto donde se vean, no escondidos tras un formulario.",
      features: [
        "Galería por unidad o habitación, con imágenes optimizadas para que carguen rápido.",
        "Tarifas por temporada y qué incluye cada estadía, sin letra chica.",
        "Contacto y consulta de disponibilidad en un toque, desde el celular.",
        "Estructura pensada para búsquedas como «cabañas en tu localidad».",
      ],
    },
    sistema: {
      ...CTA_SIS,
      title: "Tu sistema a medida",
      desc: "El motor de reservas propio es lo que convierte al sitio en un canal de venta y no solo en una vitrina. Cada reserva que entra por ahí es una que no paga comisión.",
      features: [
        "Calendario de disponibilidad real, actualizado al confirmarse cada reserva.",
        "Reserva y pago o abono en línea, disponible a cualquier hora.",
        "Sincronización con los canales externos que sigas usando, para evitar sobreventa.",
        "Confirmación automática al huésped y registro de cada reserva en un solo lugar.",
      ],
    },
    useCase:
      "El resultado típico: alguien reserva un fin de semana largo a medianoche, el calendario se bloquea solo y tú te enteras a la mañana siguiente con la reserva ya pagada.",
    faq: [
      {
        q: "¿Cuánto cuesta una página web para cabañas u hotel?",
        a: "Desde $99.990 + IVA una landing con fotos, servicios y contacto, en 3 a 4 días hábiles. Si necesitas una página por cabaña o por tipo de habitación, con disponibilidad y tarifas por temporada, el formato es el sitio empresarial desde $299.990 + IVA.",
      },
      {
        q: "¿Puedo recibir reservas directas sin pagar comisión a las plataformas?",
        a: "Sí, y es la razón principal para tener sitio propio en este rubro. Cada reserva que entra por tu web es una que no paga comisión. Lo realista es no reemplazar las plataformas sino usarlas para que te descubran, y que quien vuelve reserve directo contigo.",
      },
      {
        q: "¿Cómo se evita el sobrecupo si también publico en otras plataformas?",
        a: "Con un calendario único que sincroniza la disponibilidad entre tu sitio y las plataformas donde publiques. Sin eso, la doble reserva es cuestión de tiempo, y en temporada alta es el error más caro que puede cometer un alojamiento.",
      },
      {
        q: "¿Se pueden manejar tarifas distintas por temporada?",
        a: "Sí. Se definen los períodos y el sistema aplica la tarifa que corresponde según las fechas que elija el huésped, incluyendo mínimos de noches si los usas en fines de semana largos o temporada alta.",
      },
    ],
    seoTitle: "Páginas Web y Sistemas de Reserva para Cabañas y Hoteles | SurCode",
    seoDescription:
      "Páginas web y motores de reserva para cabañas, hoteles y turismo en Chile: calendario de disponibilidad, pago en línea y reserva directa sin comisiones. Desde $99.990 + IVA.",
  },

  {
    slug: "gimnasios",
    name: "Gimnasios y centros de entrenamiento",
    short: "Gimnasios",
    tagline: "El problema no es traer socios, es que dejen de irse.",
    context: "Mensualidades que vencen sin aviso y acceso controlado en cuaderno.",
    intro:
      "Un gimnasio no vive de la inscripción, vive de la renovación. Y la renovación se pierde por una razón medible: el socio deja de venir, nadie se da cuenta a tiempo y cuando llega el vencimiento ya se desconectó. Detectar eso es un problema de datos —quién entró, cuándo fue la última vez, a quién le vence este mes— y los datos son exactamente lo que un sistema lleva sin que nadie tenga que acordarse.",
    challenges: [
      "El pago de la mensualidad se controla en una planilla, y nadie sabe con certeza quién está al día.",
      "Un socio deja de venir tres semanas y nadie se entera hasta que no renueva.",
      "El acceso se controla anotando en un cuaderno o reconociendo caras en recepción.",
    ],
    web: {
      ...CTA_WEB,
      title: "Tu página web",
      desc: "Quien busca gimnasio compara tres cosas antes de ir: horarios, planes y qué tan cerca queda. Si tu sitio no las muestra en los primeros segundos, la comparación la gana el de al lado.",
      features: [
        "Horario de clases y disciplinas, actualizable sin depender de nosotros.",
        "Planes y precios a la vista, con inscripción o consulta en un toque.",
        "Fotos reales del recinto, el equipamiento y el equipo.",
        "Estructura pensada para búsquedas como «gimnasio en tu comuna».",
      ],
    },
    sistema: {
      ...CTA_SIS,
      title: "Tu sistema a medida",
      desc: "Aquí el software se paga solo si evita fugas. Cobrar automático, saber quién entró y avisar antes de que alguien se desenganche son tres cosas que ningún cuaderno hace.",
      features: [
        "Membresías con cobro recurrente y estado de pago por socio.",
        "Control de acceso por código QR o RUT, con registro de cada entrada.",
        "Reserva de clases con cupo limitado, desde el celular del socio.",
        "Alerta automática de socios que llevan semanas sin asistir.",
      ],
    },
    useCase:
      "El resultado típico: el sistema avisa que doce socios llevan tres semanas sin venir y les manda un mensaje, en vez de que te enteres el día que ninguno renovó.",
    faq: [
      {
        q: "¿Cuánto cuesta una página web para un gimnasio?",
        a: "Desde $99.990 + IVA una landing con planes, horarios y contacto, entregada en 3 a 4 días hábiles. Es de los rubros donde la landing suele bastar, porque lo que decide la conversión es que se vean claros los precios y los horarios, no la cantidad de páginas.",
      },
      {
        q: "¿Se puede controlar el pago de las mensualidades automáticamente?",
        a: "Sí, y es el dolor más concreto del rubro. El sistema registra quién está al día y quién no, avisa antes del vencimiento y te muestra la morosidad sin que tengas que revisar una planilla socio por socio.",
      },
      {
        q: "¿Los socios pueden reservar clases desde el celular?",
        a: "Sí. Se define el cupo por clase y horario, y el socio reserva desde el teléfono. El cupo se bloquea al instante, así que se acaba la clase con más gente que máquinas disponibles.",
      },
      {
        q: "¿Puedo llevar el control de acceso al gimnasio?",
        a: "Sí, se puede vincular el ingreso con el estado de pago del socio, de modo que la validación sea automática en recepción. Si se usa huella o reconocimiento facial, ten presente que son datos biométricos y por lo tanto sensibles bajo la Ley 21.719: exigen medidas reforzadas, que consideramos al construirlo.",
      },
    ],
    seoTitle: "Páginas Web y Software para Gimnasios y Centros de Entrenamiento | SurCode",
    seoDescription:
      "Páginas web y sistemas para gimnasios en Chile: membresías con cobro recurrente, control de acceso, reserva de clases y alertas de socios inactivos. Desde $99.990 + IVA.",
  },

  {
    slug: "centros-deportivos",
    name: "Canchas de pádel, fútbol y tenis",
    short: "Canchas y centros deportivos",
    tagline: "Cada hora sin reservar es una hora que no vuelve.",
    context: "Reservas por WhatsApp, canchas dobleteadas y horas muertas.",
    intro:
      "Arriendes canchas de pádel, de fútbol o de tenis, el negocio es el mismo: lo que vendes es una hora en un lugar, y esa hora vencida no se recupera. Casi todos los recintos administran las reservas por WhatsApp, y ahí es donde alguien tiene que leer la conversación completa para saber qué está libre. De eso salen las dobles reservas y las horas que quedaron vacías sin que nadie alcanzara a ofrecerlas. Es un problema de calendario, y un calendario es de lo más directo de resolver con software.",
    challenges: [
      "Las reservas se toman por mensaje y hay que revisar la conversación para saber qué hora está libre.",
      "Dos grupos reservan la misma cancha a la misma hora porque el registro está en dos lados.",
      "Una hora que se libera a último minuto no alcanza a ofrecerse a nadie y se pierde.",
    ],
    web: {
      ...CTA_WEB,
      title: "Tu página web",
      desc: "La decisión se toma rápido y casi siempre desde el celular: qué canchas hay, cuánto cuesta la hora y dónde queda. Todo lo demás sobra.",
      features: [
        "Cada cancha con sus fotos, superficie, iluminación y si es techada.",
        "Tarifas por horario y por día, sin tener que preguntar.",
        "Ubicación con mapa, estacionamiento y horario de atención.",
        "Una página por disciplina, para competir por separado en «cancha de pádel», «de fútbol» y «de tenis» en tu comuna.",
      ],
    },
    sistema: {
      ...CTA_SIS,
      title: "Tu sistema a medida",
      desc: "Un calendario de reservas en línea convierte el sitio en el que vende, no en el que informa. Y elimina de raíz la doble reserva, porque la hora se bloquea en el instante en que se paga.",
      features: [
        "Calendario por cancha y por hora, con bloqueo automático al confirmarse.",
        "Reserva y pago o abono en línea, a cualquier hora del día.",
        "Arriendos fijos para los grupos que juegan siempre el mismo día y a la misma hora.",
        "Aviso automático cuando se libera una hora, a quienes la estaban buscando.",
      ],
    },
    useCase:
      "El resultado típico: un grupo reserva y paga la cancha del jueves a las once de la noche del martes, y el calendario queda bloqueado sin que nadie conteste un mensaje.",
    faq: [
      {
        q: "¿Cuánto cuesta un sistema de reserva de canchas?",
        a: "El sistema de reservas se cotiza según cuántas canchas manejes, si hay tarifas por horario y si necesitas cobro en línea. La página web donde vive parte en $99.990 + IVA. En el diagnóstico gratis definimos el alcance y te damos una propuesta cerrada antes de empezar.",
      },
      {
        q: "¿La gente puede reservar y pagar en línea?",
        a: "Sí. Se puede exigir pago al reservar, que es lo que reduce las reservas que nadie usa, o dejarlo como pago en el recinto. Lo habitual es pedir al menos un abono en los horarios de mayor demanda.",
      },
      {
        q: "¿Cómo se evita que reserven dos veces la misma hora?",
        a: "El bloque se bloquea en el momento de la reserva, no cuando alguien lo anota después. Es justamente lo que falla con la reserva por WhatsApp: entre que el mensaje llega y alguien lo escribe en el cuaderno, la hora ya se prometió dos veces.",
      },
      {
        q: "¿Sirve para canchas de pádel, fútbol y tenis a la vez?",
        a: "Sí. Se configura cada cancha con su tipo, su tarifa y su duración de bloque, que en pádel y tenis suelen ser distintas a las de fútbol. Todo convive en el mismo calendario.",
      },
    ],
    seoTitle: "Sistema de Reserva de Canchas de Pádel, Fútbol y Tenis | SurCode",
    seoDescription:
      "Páginas web y sistemas de reserva para canchas de pádel, fútbol y tenis en Chile: calendario por cancha, pago en línea, arriendos fijos y cero dobles reservas.",
  },

  {
    slug: "colegios-y-academias",
    name: "Colegios, academias y preuniversitarios",
    short: "Colegios y academias",
    tagline: "Comunicar bien con los apoderados es la mitad del trabajo.",
    context: "Comunicados por WhatsApp, matrículas en papel y pagos que hay que perseguir.",
    intro:
      "En educación la mayor parte del desgaste administrativo no está en enseñar, está en comunicar y en cobrar. Los comunicados se mandan por grupos donde nunca se sabe quién leyó, la matrícula se llena en papel y después se digita, y el estado de pago de cada apoderado vive en una planilla. Las tres cosas son flujos de información repetitivos, con reglas claras: exactamente lo que un sistema hace mejor.",
    challenges: [
      "Los comunicados se mandan por grupos de WhatsApp y nunca se sabe quién los leyó.",
      "La matrícula se llena en papel y después alguien digita los mismos datos otra vez.",
      "El estado de pago de cada apoderado se lleva en una planilla que hay que actualizar a mano.",
    ],
    web: {
      ...CTA_WEB,
      title: "Tu página web",
      desc: "Un apoderado que está eligiendo colegio o preuniversitario compara proyectos educativos, aranceles y resultados. La web es donde esa comparación se gana o se pierde, y el proceso de admisión debería poder empezar ahí mismo.",
      features: [
        "Proyecto educativo, niveles y equipo docente, con páginas propias por nivel.",
        "Proceso de admisión explicado paso a paso, con formulario de postulación.",
        "Calendario académico y sección de noticias que puedes actualizar tú.",
        "Estructura pensada para búsquedas como «colegio en tu comuna» o «preuniversitario».",
      ],
    },
    sistema: {
      ...CTA_SIS,
      title: "Tu sistema a medida",
      desc: "Un portal de apoderados reemplaza los grupos de WhatsApp por un canal donde queda registro de qué se comunicó y quién lo leyó. Y como maneja datos de menores de edad, se construye con las exigencias de la Ley 21.719 desde el principio.",
      features: [
        "Portal donde cada apoderado ve notas, asistencia y comunicados de su pupilo.",
        "Confirmación de lectura por comunicado, con registro de quién falta.",
        "Matrícula en línea: los datos entran una sola vez y quedan en el sistema.",
        "Estado de pago del arancel y recordatorios automáticos de vencimiento.",
      ],
    },
    useCase:
      "El resultado típico: mandas un comunicado y ves en pantalla que lo leyeron 180 de 210 apoderados, en vez de repetirlo tres veces por WhatsApp sin saber si sirvió.",
    faq: [
      {
        q: "¿Cuánto cuesta una página web para un colegio o preuniversitario?",
        a: "Desde $99.990 + IVA una landing con la propuesta educativa, niveles y contacto. Para un colegio suele convenir el sitio empresarial desde $299.990 + IVA, con páginas separadas por nivel y una sección de admisión, que es la que recibe las visitas en temporada de matrícula.",
      },
      {
        q: "¿Se puede manejar la matrícula en línea?",
        a: "Sí. El apoderado completa el formulario, adjunta los documentos y queda registrado sin pasar por secretaría. En temporada de admisión eso concentra semanas de trabajo manual en un flujo que corre solo.",
      },
      {
        q: "¿Los apoderados pueden ver notas y asistencia?",
        a: "Sí, con un portal donde cada apoderado entra con su clave y ve solo la información de su pupilo. Reduce mucho la carga de consultas por teléfono, sobre todo cerca del cierre de semestre.",
      },
      {
        q: "¿Qué cuidado especial hay con los datos de menores de edad?",
        a: "Es el punto más delicado del rubro. Los datos de menores tienen protección reforzada bajo la Ley 21.719, y a eso se suma que un colegio suele manejar también información de salud. El sistema se construye con acceso estrictamente segmentado y registro de accesos; la parte legal la debe revisar un abogado.",
      },
    ],
    seoTitle: "Páginas Web y Software para Colegios, Academias y Preuniversitarios | SurCode",
    seoDescription:
      "Páginas web y portales de apoderados para colegios y academias en Chile: comunicados con confirmación de lectura, matrícula en línea y control de aranceles. Desde $99.990 + IVA.",
  },

  {
    slug: "constructoras",
    name: "Constructoras y contratistas",
    short: "Constructoras",
    tagline: "El avance de obra no debería vivir en fotos sueltas de WhatsApp.",
    context: "Avance en fotos por chat, estados de pago en Excel y materiales sin control.",
    intro:
      "En construcción la información se genera lejos de la oficina: en la obra, desde un teléfono, muchas veces sin buena señal. Por eso termina en fotos de WhatsApp y planillas que cada quien versiona por su lado, y por eso nadie tiene una vista única de en qué va cada obra. El problema no es de gestión, es de captura: si registrar el avance no se puede hacer en treinta segundos desde el celular, no se va a hacer.",
    challenges: [
      "El avance de cada obra se reporta con fotos por chat, sin quedar asociado a una partida.",
      "Los estados de pago y las partidas se llevan en planillas que cada quien versiona aparte.",
      "No hay un solo lugar donde ver, al mismo tiempo, en qué va cada obra en curso.",
    ],
    web: {
      ...CTA_WEB,
      title: "Tu página web",
      desc: "En este rubro la web cumple una función concreta: dar respaldo. Quien va a entregarte una obra quiere ver trabajos anteriores, especialidades y que la empresa exista de verdad antes de llamar.",
      features: [
        "Portafolio de obras con fotos, ubicación y tipo de trabajo ejecutado.",
        "Especialidades, certificaciones e inscripciones que respaldan a la empresa.",
        "Formulario de solicitud de cotización con los datos que necesitas de entrada.",
        "Estructura pensada para búsquedas como «constructora en tu ciudad».",
      ],
    },
    sistema: {
      ...CTA_SIS,
      title: "Tu sistema a medida",
      desc: "El sistema útil en obra es el que se usa desde el celular, en terreno y en pocos toques. Si exige sentarse en un computador, la información vuelve a WhatsApp en una semana.",
      features: [
        "Ficha por obra con avance por partida y fotos fechadas y geolocalizadas.",
        "Estados de pago y presupuesto por partida, sin planillas paralelas.",
        "Control de materiales y solicitudes desde terreno.",
        "Acceso del mandante para que vea el avance sin tener que pedir un informe.",
      ],
    },
    useCase:
      "El resultado típico: el jefe de obra registra el avance desde el celular con dos fotos, y el mandante lo ve esa misma tarde sin que nadie arme un informe.",
    faq: [
      {
        q: "¿Cuánto cuesta una página web para una constructora?",
        a: "Desde $99.990 + IVA una landing con portafolio de obras, especialidades y solicitud de cotización, en 3 a 4 días hábiles. Si quieres una página por tipo de obra o especialidad, el sitio empresarial parte en $299.990 + IVA.",
      },
      {
        q: "¿El sistema de control de obra funciona sin señal en terreno?",
        a: "Es una restricción real y hay que diseñarla desde el principio: la captura se puede hacer de modo que el registro y las fotos queden guardados en el teléfono y se sincronicen al recuperar señal. Si no se contempla, el sistema no se usa en obra y la información vuelve a WhatsApp.",
      },
      {
        q: "¿El mandante puede ver el avance sin que yo le mande un informe?",
        a: "Sí, con un acceso limitado donde ve el avance y las fotos de su obra, y nada más. Es lo que corta la rutina de armar un informe cada vez que alguien pregunta en qué va el proyecto.",
      },
      {
        q: "¿Se puede llevar el estado de pago por partida?",
        a: "Sí. El avance se registra por partida y de ahí sale el estado de pago, sin la planilla paralela que suele terminar desalineada con lo que realmente se ejecutó en terreno.",
      },
    ],
    seoTitle: "Páginas Web y Software para Constructoras y Contratistas | SurCode",
    seoDescription:
      "Páginas web y sistemas de control de obra para constructoras en Chile: avance por partida, estados de pago, control de materiales y acceso del mandante. Desde $99.990 + IVA.",
  },

  {
    slug: "logistica-y-transporte",
    name: "Logística, transporte y distribución",
    short: "Logística y transporte",
    tagline: "Saber dónde va cada carga sin tener que llamar al conductor.",
    context: "Hojas de ruta en papel, entregas confirmadas por WhatsApp y cobros que se atrasan.",
    intro:
      "En transporte y distribución la operación avanza más rápido de lo que alcanza a registrarse. El despacho sale con una hoja de ruta impresa, el conductor confirma por WhatsApp, y la prueba de entrega llega a la oficina dos días después, cuando el cliente ya llamó a reclamar. El costo no está en el viaje sino en lo que pasa alrededor: responder dónde va un pedido obliga a llamar por teléfono, y facturar obliga a esperar papeles que se traspapelan.",
    challenges: [
      "Responder «¿dónde va mi carga?» exige llamar al conductor, porque no hay un estado consultable.",
      "La prueba de entrega es una firma en papel o una foto suelta en un chat, y se pierde justo cuando hay que respaldar un cobro.",
      "Las hojas de ruta se arman a mano cada mañana, sin una vista de qué camión tiene capacidad disponible.",
      "La facturación se atrasa esperando que lleguen los documentos físicos desde terreno.",
    ],
    web: {
      ...CTA_WEB,
      title: "Tu página web",
      desc: "Quien busca un transportista compara rápido y por criterios muy concretos: qué zonas cubres, qué tipo de carga mueves y si respondes. La web tiene que contestar eso antes de que la persona vuelva a Google.",
      features: [
        "Zonas de cobertura, tipos de carga y flota, explicados sin tener que escribir.",
        "Formulario de cotización que pide de entrada origen, destino, volumen y frecuencia.",
        "Espacio para seguimiento de pedidos, si decides ofrecerlo a tus clientes.",
        "Estructura pensada para búsquedas como «transporte de carga en tu región».",
      ],
    },
    sistema: {
      ...CTA_SIS,
      title: "Tu sistema a medida",
      desc: "El sistema que sirve en este rubro es el que se usa con una mano, en la cabina y sin buena señal. Si registrar una entrega toma más que unos toques, la información vuelve al papel en una semana.",
      features: [
        "Hoja de ruta digital en el celular del conductor, con el orden de las paradas.",
        "Prueba de entrega con firma, foto y hora, asociada al pedido y no a un chat.",
        "Estado de cada carga consultable por tu cliente, sin que tenga que llamarte.",
        "Cierre de ruta que deja los datos listos para facturar el mismo día.",
      ],
    },
    useCase:
      "El resultado típico: el conductor cierra la entrega con firma y foto desde el celular, el cliente ve el estado sin llamar, y la factura sale ese mismo día en vez del viernes siguiente.",
    faq: [
      {
        q: "¿Cuánto cuesta un software de gestión de transporte?",
        a: "Depende del alcance: no es lo mismo llevar la hoja de ruta de tres camiones que operar una flota con seguimiento para clientes. Partimos con un diagnóstico gratis, definimos qué entra en la primera versión y entregamos una propuesta cerrada. La página web, en cambio, sí tiene precio publicado: desde $99.990 + IVA.",
      },
      {
        q: "¿Mis clientes pueden ver dónde va su carga?",
        a: "Sí. Se les da un acceso donde consultan el estado de su pedido sin llamarte. Es la función que más reduce el volumen de llamados de la oficina, y la que más se nota cuando la operación crece.",
      },
      {
        q: "¿La prueba de entrega con firma tiene validez para cobrar?",
        a: "Queda registrada con firma, foto, hora y ubicación, asociada al pedido. Eso es mucho más respaldo que una foto suelta en un chat, y es lo que te permite resolver una disputa de cobro sin discutir contra la memoria de nadie.",
      },
      {
        q: "¿Funciona si el conductor no tiene buena señal?",
        a: "Se diseña para eso: el registro queda en el teléfono y sube cuando hay cobertura. En rutas interurbanas es la diferencia entre un sistema que se usa y uno que el conductor abandona a la semana.",
      },
    ],
    seoTitle: "Software y Páginas Web para Empresas de Logística y Transporte | SurCode",
    seoDescription:
      "Desarrollo de software para logística y transporte en Chile: hojas de ruta digitales, prueba de entrega con firma y foto, y seguimiento de cargas. Páginas web desde $99.990 + IVA.",
  },
];
