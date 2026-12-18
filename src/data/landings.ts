// Landings de servicio orientadas a SEO. Cada una ataca un grupo de búsquedas
// concreto ("desarrollo de páginas web en Chile", "aplicaciones web a medida")
// con su propia URL, su propio H1 y contenido extenso, en vez de competir todas
// desde la home. El componente ServicioLanding.astro las renderiza.

export interface Bloque {
  title: string;
  desc: string;
  // Clave del ícono en ServicioLanding.astro. Si no viene, se muestra el número.
  icon?: string;
}

export interface Faq {
  q: string;
  a: string;
}

// Plan con precio y plazo publicados. Sólo lo usan las landings donde el alcance
// está lo bastante acotado como para poder comprometer un número.
export interface Plan {
  name: string;
  desc: string;
  price: string;      // valor visible, ej. "$99.990"
  priceNumber: number; // mismo valor en número, para el schema de Google
  priceNote: string;  // ej. "+ IVA"
  plazo: string;
  features: string[];
  destacado?: boolean;
}

export interface Landing {
  slug: string;
  eyebrow: string;
  h1: string;
  lead: string;
  seoTitle: string;
  seoDescription: string;

  incluyeTitle: string;
  incluye: Bloque[];

  paraQuienTitle: string;
  paraQuien: string[];

  precioTitle: string;
  precioIntro: string;
  planes?: Plan[];
  precioFactores: string[];
  precioFactoresTitle?: string;

  faqTitle: string;
  faq: Faq[];

  // Enlace cruzado a la otra landing (refuerza el enlazado interno)
  cruce: { texto: string; href: string; cta: string };
}

export const landings: Record<string, Landing> = {
  "paginas-web": {
    slug: "desarrollo-de-paginas-web",
    eyebrow: "Servicio",
    h1: "Desarrollo de páginas web en Chile",
    lead: "Diseñamos y programamos sitios web rápidos, que se ven bien en el celular y que están hechos para que tus clientes te encuentren en Google. Desde $99.990 + IVA, con entrega en 3 a 4 días hábiles. Sin plantillas genéricas y sin dejarte amarrado a una plataforma que después no puedes mover.",
    seoTitle: "Páginas Web en Chile desde $99.990 | Entrega en 4 días | SurCode",
    seoDescription: "Desarrollo de páginas web en Chile desde $99.990 + IVA, entrega en 3 a 4 días hábiles. Sitios a medida, optimizados para Google y para celular. Hosting y dominio incluidos.",

    incluyeTitle: "Cómo está hecha una página web de SurCode",
    incluye: [
      {
        icon: "design",
        title: "Diseño a medida, no una plantilla",
        desc: "No partimos de un tema comprado al que hay que meterle el contenido a la fuerza. Diseñamos la estructura en torno a lo que tu negocio necesita comunicar y a la acción que quieres que tome quien te visita.",
      },
      {
        icon: "mobile",
        title: "Pensado primero para el celular",
        desc: "La mayoría de tus visitas van a llegar desde un teléfono. Por eso revisamos cada pantalla en móvil antes que en escritorio, no al revés: los textos se leen, los botones se alcanzan con el pulgar y nada se corta.",
      },
      {
        icon: "speed",
        title: "Velocidad de carga real",
        desc: "Un sitio lento pierde visitas antes de mostrar nada, y Google lo sabe. Servimos el sitio como archivos estáticos, con las imágenes comprimidas y sin la carga de plugins que arrastra un gestor genérico. Menos peso que descargar es menos tiempo de espera.",
      },
      {
        icon: "seo",
        title: "SEO técnico desde el primer día",
        desc: "Títulos y descripciones por página, estructura de encabezados correcta, datos estructurados, sitemap y URLs limpias. Es la base que permite que el contenido después compita: sin ella, da lo mismo qué escribas.",
      },
      {
        icon: "chat",
        title: "Contacto sin fricción",
        desc: "Formulario que llega a tu correo y botón directo a WhatsApp. Que alguien interesado pueda escribirte en un toque, sin buscar cómo hacerlo. Cada paso extra entre la duda y el mensaje es un contacto que pierdes.",
      },
      {
        icon: "key",
        title: "Sin plataformas que te amarren",
        desc: "No te dejamos dentro de un constructor con suscripción mensual del que después no puedes salir. El código, el dominio y los accesos son tuyos, y el sitio se puede mover a cualquier hosting sin rehacerlo.",
      },
    ],

    paraQuienTitle: "Para quién es este servicio",
    paraQuien: [
      "Empresas que hoy no tienen sitio web y solo existen en redes sociales, donde no controlan nada.",
      "Profesionales independientes que necesitan un portafolio serio para mostrar su trabajo y cobrar mejor.",
      "Negocios con una web antigua, lenta o que se ve mal en el celular, que está espantando clientes en vez de traerlos.",
      "Empresas que quieren dejar de depender de la pauta pagada y empezar a recibir contactos desde Google.",
    ],

    precioTitle: "Precios y plazos de entrega",
    precioIntro: "Publicamos los valores porque preguntar cuánto cuesta no debería costarte una reunión. Estos son los dos formatos que más nos piden, con su precio y su plazo. Ambos incluyen hosting, dominio y certificado de seguridad durante el primer año, y el sitio queda a tu nombre.",
    planes: [
      {
        name: "Landing esencial",
        desc: "Una sola página con todo lo importante en scroll. El formato correcto cuando lo que necesitas es presencia profesional y un canal claro para que te contacten.",
        price: "$99.990",
        priceNumber: 99990,
        priceNote: "+ IVA · valor desde",
        plazo: "3 a 4 días hábiles",
        features: [
          "Una página con secciones: presentación, servicios, sobre la empresa y contacto.",
          "Diseño a medida, revisado primero en celular.",
          "Formulario de contacto a tu correo y botón directo a WhatsApp.",
          "SEO técnico base: títulos, descripciones, sitemap y URLs limpias.",
          "Hosting, dominio y certificado HTTPS incluidos el primer año.",
          "Dominio, accesos y código quedan a tu nombre.",
        ],
      },
      {
        name: "Sitio empresarial",
        desc: "Varias páginas con contenido propio cada una. Es el formato que necesitas si quieres competir en Google por más de una búsqueda y no sólo por el nombre de tu empresa.",
        price: "$299.990",
        priceNumber: 299990,
        priceNote: "+ IVA · valor desde",
        plazo: "7 a 8 días hábiles",
        features: [
          "Todo lo del plan esencial, más:",
          "Hasta 6 páginas internas: servicios, rubros, nosotros, blog o las que definamos.",
          "Cada página con su propio título y descripción, para competir en distintas búsquedas.",
          "Datos estructurados y configuración de Google Search Console y Analytics.",
          "Panel para que edites textos, imágenes y precios por tu cuenta.",
          "Integraciones a medida: agendamiento, pasarela de pago o el sistema que ya uses.",
        ],
        destacado: true,
      },
    ],
    precioFactoresTitle: "Qué puede mover el valor final",
    precioFactores: [
      "Más páginas de las que trae el plan, o secciones con lógica propia (buscadores, filtros, calculadoras).",
      "Funcionalidades que no vienen incluidas: reservas en línea, multi-idioma, área privada de clientes.",
      "Integraciones con sistemas que ya uses y que requieran desarrollo específico.",
      "Si los textos y las fotos hay que producirlos en vez de que los entregues tú. Esto además es lo que más estira el plazo.",
      "Tienda en línea con catálogo y pagos: eso ya no es una página web, se cotiza aparte.",
    ],

    faqTitle: "Preguntas frecuentes sobre páginas web",
    faq: [
      {
        q: "¿Cuánto cuesta hacer una página web en Chile?",
        a: "En SurCode una landing de una página parte en $99.990 + IVA y un sitio empresarial de hasta seis páginas en $299.990 + IVA. Ambos incluyen hosting, dominio y certificado de seguridad el primer año. Si tu proyecto necesita funcionalidades fuera de esos planes, te entregamos una propuesta cerrada antes de empezar: sabes el valor total desde el principio y no aparecen cobros a mitad de camino.",
      },
      {
        q: "¿Cuánto se demora el desarrollo de una página web?",
        a: "Una landing de una página se entrega en 3 a 4 días hábiles y un sitio empresarial en 7 a 8 días hábiles. El plazo se cuenta desde que tenemos el contenido en mano: textos, fotos y logo. Eso es lo único que suele estirar una entrega, así que si lo tienes listo desde el principio, los plazos se cumplen tal cual.",
      },
      {
        q: "¿Cuál es la diferencia entre una página web y una aplicación web?",
        a: "Una página web está hecha para comunicar: presenta tu empresa, tus servicios y te trae contactos. Una aplicación web está hecha para operar: los usuarios entran con una cuenta y hacen cosas dentro de ella, como registrar ventas o administrar inventario. Muchos negocios parten con una página web y después suman una aplicación cuando necesitan ordenar su operación.",
      },
      {
        q: "¿Mi página va a aparecer en Google?",
        a: "La dejamos técnicamente preparada para eso: estructura correcta, velocidad, datos estructurados y sitemap enviado a Google. Ahora, aparecer primero en una búsqueda muy competida no depende solo de la programación, sino también del contenido y del tiempo. Te explicamos con honestidad qué esperar y en qué búsquedas sí puedes competir.",
      },
      {
        q: "¿Puedo editar los textos yo mismo después?",
        a: "Sí, si lo incluimos en el proyecto. Montamos un panel simple donde cambias textos, imágenes o precios sin saber programar. Si prefieres no preocuparte de eso, también podemos encargarnos nosotros de las actualizaciones.",
      },
      {
        q: "¿Incluye el hosting y el dominio?",
        a: "Sí, ambos van incluidos el primer año, junto con el certificado de seguridad (HTTPS). Después queda todo a tu nombre y decides si renuevas con nosotros o por tu cuenta.",
      },
      {
        q: "¿El sitio queda de mi propiedad?",
        a: "Completamente. El dominio, los accesos y el código son tuyos. No usamos plataformas cerradas que te obliguen a quedarte con nosotros para siempre.",
      },
    ],

    cruce: {
      texto: "¿Lo que necesitas no es un sitio para mostrar tu negocio, sino un sistema para operarlo? Eso es una aplicación web, y también las construimos.",
      href: "/desarrollo-de-aplicaciones-web",
      cta: "Ver desarrollo de aplicaciones web",
    },
  },

  "aplicaciones-web": {
    slug: "desarrollo-de-aplicaciones-web",
    eyebrow: "Servicio",
    h1: "Desarrollo de aplicaciones web a medida en Chile",
    lead: "Construimos aplicaciones que funcionan en el navegador, sin instalar nada: sistemas de gestión, portales y plataformas hechas a la medida del proceso real de tu empresa. Se entra con usuario y clave, desde el computador o el celular, estés donde estés.",
    seoTitle: "Desarrollo de Aplicaciones Web a Medida en Chile | SurCode",
    seoDescription: "Desarrollo de aplicaciones web a medida en Chile: sistemas de gestión, portales y plataformas empresariales. Integraciones, reportes y datos protegidos. Diagnóstico gratis.",

    incluyeTitle: "Qué incluye una aplicación web a medida",
    incluye: [
      {
        icon: "process",
        title: "Entendemos el proceso antes de programar",
        desc: "Antes de escribir una línea de código nos sentamos a mapear cómo funciona hoy tu operación, dónde se pierde tiempo y qué se hace dos veces. Esa conversación define el sistema; saltársela es la forma más rápida de construir algo que nadie usa.",
      },
      {
        icon: "modules",
        title: "Módulos que calzan con tu operación",
        desc: "Nada de adaptar tu forma de trabajar a un software genérico. Construimos exactamente los módulos que necesitas, con los campos y las reglas que tu negocio usa de verdad.",
      },
      {
        icon: "users",
        title: "Usuarios, roles y permisos",
        desc: "Cada persona ve y edita solo lo que le corresponde. Un vendedor no accede a la información financiera y un externo no ve los datos de tus clientes.",
      },
      {
        icon: "chart",
        title: "Paneles de control y reportes",
        desc: "La información que hoy tienes que armar a mano en una planilla, disponible al instante y siempre actualizada. Reportes exportables para cuando necesites presentarlos.",
      },
      {
        icon: "link",
        title: "Integración con lo que ya usas",
        desc: "Conectamos la aplicación con tus otros sistemas mediante APIs: facturación, correo, planillas o el software que ya tengas funcionando. La idea es sumar, no obligarte a partir de cero.",
      },
      {
        icon: "devices",
        title: "Acceso desde cualquier dispositivo",
        desc: "Al ser web, no hay que instalar ni actualizar nada en cada equipo. Se entra desde el navegador del computador, del tablet o del teléfono, dentro o fuera de la oficina.",
      },
      {
        icon: "shield",
        title: "Datos protegidos y conforme a la ley",
        desc: "Contraseñas cifradas, respaldos y control de accesos. Y si tu aplicación va a manejar datos personales, la construimos considerando lo que exige la Ley 21.719.",
      },
      {
        icon: "steps",
        title: "Entrega por etapas",
        desc: "No desapareces seis meses esperando un resultado. Partimos por una primera versión funcional con lo esencial, la pones a andar y desde ahí crecemos con lo que el uso real vaya pidiendo.",
      },
    ],

    paraQuienTitle: "Para quién es este servicio",
    paraQuien: [
      "Empresas que hoy operan a punta de planillas de Excel y grupos de WhatsApp, donde la información se pierde o se duplica.",
      "Negocios que compraron un software genérico que no calza con su forma de trabajar y terminan llevando procesos por fuera.",
      "Equipos que pierden horas cada semana en tareas manuales y repetitivas que un sistema podría hacer solo.",
      "Empresas donde varias personas necesitan trabajar sobre la misma información sin pisarse ni tener versiones distintas.",
    ],

    precioTitle: "Cuánto cuesta desarrollar una aplicación web",
    precioIntro: "A diferencia de una página web, una aplicación a medida no se puede poner en catálogo: no es lo mismo un registro de pedidos para cinco personas que una plataforma con varios perfiles e integraciones. Por eso partimos con un diagnóstico gratis donde revisamos tu proceso y definimos juntos qué entra en la primera versión. Recién ahí te entregamos una propuesta cerrada, con el valor total conocido antes de empezar y sin cobros que aparecen a mitad de camino.",
    precioFactoresTitle: "Qué determina el valor",
    precioFactores: [
      "La cantidad de módulos y qué tan complejas son sus reglas de negocio.",
      "Cuántos tipos de usuario hay y qué puede hacer cada uno.",
      "Las integraciones con sistemas externos que haya que conectar.",
      "Si hay que migrar información que ya tienes en planillas u otro sistema.",
      "El volumen de datos y de usuarios que tiene que soportar.",
    ],

    faqTitle: "Preguntas frecuentes sobre aplicaciones web",
    faq: [
      {
        q: "¿Qué es una aplicación web?",
        a: "Es un programa que funciona dentro del navegador, sin que haya que instalar nada en el computador. Entras a una dirección, inicias sesión y trabajas ahí: registras información, generas reportes, administras usuarios. Gmail o un sistema de facturación en línea son ejemplos de aplicaciones web.",
      },
      {
        q: "¿Cuál es la diferencia entre una página web y una aplicación web?",
        a: "Una página web está hecha para comunicar y atraer clientes: cualquiera entra y lee. Una aplicación web está hecha para trabajar: se entra con una cuenta y se ejecutan acciones que modifican información. Si necesitas mostrar tu negocio, es una página web; si necesitas operarlo, es una aplicación web.",
      },
      {
        q: "¿Cuánto cuesta desarrollar una aplicación web a medida?",
        a: "Depende del alcance: no es lo mismo un sistema de inventario para un equipo de cinco personas que una plataforma con varios perfiles de usuario e integraciones. Hacemos un diagnóstico gratis, definimos el alcance de la primera versión y te entregamos una propuesta cerrada, con el valor total conocido antes de empezar.",
      },
      {
        q: "¿Cuánto se demora un desarrollo a medida?",
        a: "Trabajamos por etapas justamente para que no tengas que esperar hasta el final. La primera versión funcional, con lo esencial, suele estar en algunas semanas y ya puedes usarla. Desde ahí seguimos incorporando módulos según lo que el uso real vaya mostrando como prioritario.",
      },
      {
        q: "¿Funciona en el celular?",
        a: "Sí. Las construimos adaptadas a pantallas chicas, así que se puede trabajar desde el teléfono o el tablet sin instalar nada. Es especialmente útil cuando hay gente en terreno que necesita registrar información en el momento.",
      },
      {
        q: "¿Se puede integrar con el sistema que ya tengo?",
        a: "En general sí, siempre que el sistema actual tenga una API o alguna forma de exportar e importar datos. Lo revisamos en el diagnóstico y te decimos con franqueza qué es posible conectar y qué no antes de que decidas.",
      },
      {
        q: "¿Qué pasa con los datos personales de mis clientes?",
        a: "Los tratamos como lo que son: una responsabilidad legal tuya. Ciframos contraseñas, controlamos accesos por rol y dejamos registro de quién hace qué. Si tu aplicación va a manejar datos personales, la construimos considerando las exigencias de la Ley 21.719 de Protección de Datos.",
      },
      {
        q: "¿El código de la aplicación queda mío?",
        a: "Sí. Te entregamos el código, la base de datos y todos los accesos. No quedas atrapado con nosotros: si en el futuro quieres continuar con otro equipo, puedes hacerlo sin trabas.",
      },
    ],

    cruce: {
      texto: "¿Todavía no tienes dónde mostrar tu empresa en internet? Antes de un sistema interno, quizá lo que necesitas es un sitio que te traiga clientes. Esos sí tienen precio publicado: desde $99.990 + IVA, entregados en 3 a 4 días hábiles.",
      href: "/desarrollo-de-paginas-web",
      cta: "Ver desarrollo de páginas web",
    },
  },

  // Landing de la Ley 21.719. Ataca búsquedas informacionales ("qué exige la ley
  // 21719", "multas ley de protección de datos") que son nacionales y no
  // geográficas: justo lo que sirve cuando se atiende remoto a todo Chile.
  // No lleva planes porque el alcance depende de cuántos datos trate cada empresa.
  // Regla de redacción: hablamos de la parte técnica, que es la que ejecutamos.
  // La interpretación legal se deriva a un abogado, y se dice explícitamente.
  "ley-21719": {
    slug: "ley-21719-proteccion-de-datos",
    eyebrow: "Ley 21.719",
    h1: "Ley 21.719 de Protección de Datos: qué exige y cómo preparar tus sistemas",
    lead: "El 1 de diciembre de 2026 entra en vigencia la nueva Ley de Protección de Datos Personales en Chile. Deja de ser un tema de abogados en el momento en que te preguntas dónde están guardados los datos de tus clientes, quién puede verlos y qué pasa si alguien pide que los borres. Esa parte es software, y es la que resolvemos.",
    seoTitle: "Ley 21.719 de Protección de Datos en Chile | Cómo Cumplirla | SurCode",
    seoDescription: "Qué exige la Ley 21.719 de Protección de Datos Personales en Chile, a quién aplica, qué multas contempla y cómo preparar tus sistemas antes del 1 de diciembre de 2026.",

    incluyeTitle: "Qué te exige la ley en la práctica, traducido a software",
    incluye: [
      {
        icon: "key",
        title: "Una base legal para cada dato que guardas",
        desc: "La ley pide que exista una razón válida para tratar cada dato personal, y el consentimiento es solo una de ellas. En términos de sistema esto significa registrar cuándo y para qué la persona aceptó, y poder demostrarlo después. Una casilla marcada por defecto en un formulario no cumple.",
      },
      {
        icon: "users",
        title: "Derechos ARCOP que alguien puede ejercer",
        desc: "Acceso, rectificación, cancelación, oposición y portabilidad. Cualquier persona puede pedirte una copia de sus datos, que los corrijas o que los elimines. Si tu información vive repartida entre planillas, correos y un sistema antiguo, responder una sola de esas solicitudes se vuelve un problema real.",
      },
      {
        icon: "process",
        title: "Registro de actividades de tratamiento",
        desc: "Saber qué datos tienes, de dónde salieron, para qué los usas, quién accede a ellos y cuándo se eliminan. Es el inventario que hay que tener escrito, y armarlo suele ser el momento en que una empresa descubre cuántas copias de su base de clientes andan dando vueltas.",
      },
      {
        icon: "shield",
        title: "Medidas de seguridad demostrables",
        desc: "Cifrado de contraseñas y de datos sensibles, control de acceso por rol, respaldos y registro de quién hizo qué. No basta con tenerlas: hay que poder mostrarlas. Un sistema sin bitácora de accesos no permite demostrar nada.",
      },
      {
        icon: "chat",
        title: "Protocolo de notificación de brechas",
        desc: "Ante una vulneración de seguridad hay que notificar, y el reloj corre desde que la detectas. Eso exige que el sistema sea capaz de detectarla: sin monitoreo ni alertas, una filtración se descubre cuando ya es tarde.",
      },
      {
        icon: "chart",
        title: "Datos sensibles con tratamiento reforzado",
        desc: "Salud, biometría, origen étnico, afiliación sindical y situación socioeconómica tienen exigencias más estrictas. Si tu negocio maneja fichas clínicas, huellas digitales o evaluaciones de riesgo, esta categoría te aplica directamente.",
      },
      {
        icon: "link",
        title: "Responsabilidad sobre tus proveedores",
        desc: "Si un tercero trata datos por encargo tuyo —un CRM, una pasarela, un servicio de correo masivo— la responsabilidad sigue siendo tuya. Hay que saber qué proveedores tocan datos personales y bajo qué condiciones.",
      },
      {
        icon: "steps",
        title: "Eliminación cuando el dato ya no sirve",
        desc: "Los datos no se guardan para siempre por si acaso. Cada tipo de dato necesita un plazo de conservación definido y un mecanismo que efectivamente lo borre al cumplirse. Guardar todo indefinidamente pasa de ser cómodo a ser un incumplimiento.",
      },
    ],

    paraQuienTitle: "A quién le aplica esto",
    paraQuien: [
      "A cualquier empresa o persona que trate datos de personas que están en Chile, sin importar su tamaño. No hay un mínimo de facturación ni de empleados que te deje fuera.",
      "A negocios con una base de clientes en planillas, en un CRM o en un sistema propio: si hay nombres, correos, teléfonos o RUT, hay datos personales.",
      "Con más exigencia, a quienes tratan datos sensibles: consultas médicas y dentales, laboratorios, colegios, gimnasios con datos de salud, y cualquiera que use huella o reconocimiento facial.",
      "A quien vende en línea y guarda direcciones, historiales de compra o medios de pago.",
      "A empresas que contratan servicios externos que tocan sus datos: la responsabilidad no se traspasa al proveedor por haberlo contratado.",
    ],

    precioTitle: "Qué cuesta preparar tus sistemas",
    precioIntro: "No lo ponemos en catálogo porque el alcance varía demasiado: no es lo mismo una empresa con una planilla de contactos que una con tres sistemas, un CRM externo y datos de salud. Partimos con un diagnóstico gratis donde revisamos qué datos tratas hoy y dónde están, y de ahí sale una propuesta cerrada con el valor conocido antes de empezar. Una aclaración honesta: nosotros resolvemos la parte técnica —cómo están guardados, quién accede, cómo se eliminan, cómo se demuestra—. La interpretación legal de tu caso y los documentos que deba firmar tu empresa son trabajo de un abogado, y conviene que los dos vayan en paralelo.",
    precioFactoresTitle: "Qué determina el trabajo",
    precioFactores: [
      "Cuántos sistemas distintos tratan datos hoy, y si conversan entre sí o cada uno guarda su propia copia.",
      "Si hay datos sensibles involucrados, que exigen medidas reforzadas.",
      "El estado del sistema actual: a veces basta con agregar bitácora y control de accesos, y a veces la base de datos no distingue qué dato es de quién.",
      "Si hay que construir el flujo para responder solicitudes ARCOP, o alcanza con un procedimiento manual documentado.",
      "La cantidad de proveedores externos que tocan datos y que hay que mapear.",
    ],

    faqTitle: "Preguntas frecuentes sobre la Ley 21.719",
    faq: [
      {
        q: "¿Qué es la Ley 21.719?",
        a: "Es la ley que reemplaza el antiguo régimen chileno de protección de datos personales, publicada en diciembre de 2024. Define qué se puede hacer con los datos de las personas, qué derechos tienen ellas sobre su propia información, y crea una Agencia de Protección de Datos Personales con facultades para fiscalizar y sancionar. Su entrada en vigencia es el 1 de diciembre de 2026.",
      },
      {
        q: "¿Desde cuándo empieza a regir?",
        a: "El 1 de diciembre de 2026. El plazo existe justamente porque adecuar sistemas toma tiempo: mapear qué datos tienes, ordenar dónde están y construir lo que falte no es algo que se resuelva en una semana, sobre todo si la información está repartida en varios lugares.",
      },
      {
        q: "¿Le aplica a una empresa chica?",
        a: "Sí. La ley no fija un umbral de tamaño: si tratas datos personales de gente que está en Chile, te aplica. Lo que sí cambia con el tamaño y el tipo de datos es la exigencia de las medidas: no se le pide lo mismo a una consulta médica con fichas clínicas que a una tienda que solo guarda correos para despachar pedidos.",
      },
      {
        q: "¿Cuáles son las multas de la Ley 21.719?",
        a: "La ley clasifica las infracciones en leves, graves y gravísimas, con multas que escalan según esa gravedad y que en el tramo más alto llegan a miles de UTM. Más allá de la cifra, el punto práctico es que la fiscalización parte de poder demostrar lo que hiciste: sin registros ni bitácoras, no hay forma de acreditar diligencia. Para saber qué tramo aplica a tu caso concreto, consulta a un abogado.",
      },
      {
        q: "¿Qué son los derechos ARCOP?",
        a: "Son los cinco derechos que la ley le da a las personas sobre sus datos: Acceso (pedir una copia de lo que tienes sobre ellas), Rectificación (corregir lo que está errado), Cancelación (pedir que los borres), Oposición (negarse a un uso determinado) y Portabilidad (llevarse sus datos a otro proveedor). Tu sistema tiene que poder responder a cada uno en plazos acotados.",
      },
      {
        q: "¿Qué se considera un dato sensible?",
        a: "Datos de salud, biométricos (huella, reconocimiento facial), origen racial o étnico, afiliación política o sindical, creencias, vida sexual y situación socioeconómica. Tratarlos exige medidas más estrictas y, en general, un consentimiento específico. Si tu negocio maneja alguno, esta es la parte que conviene revisar primero.",
      },
      {
        q: "¿Necesito un delegado de protección de datos?",
        a: "Depende del tipo y volumen de tratamiento que hagas; no es una exigencia universal para toda empresa. Es una de las preguntas que conviene resolver con un abogado, porque la respuesta depende de cómo se califique tu actividad y no de una regla técnica.",
      },
      {
        q: "¿Ustedes son abogados?",
        a: "No, y por eso somos explícitos con el límite. Somos desarrolladores: construimos y adecuamos los sistemas para que cumplan lo que la ley exige en términos técnicos —control de accesos, cifrado, bitácoras, eliminación de datos, flujos para responder solicitudes—. La calificación legal de tu caso, las cláusulas contractuales y los documentos internos los ve un abogado. Lo ideal es que ambas partes avancen en paralelo, porque un informe legal sin sistema que lo sostenga no cumple nada.",
      },
      {
        q: "¿Por dónde parto si no tengo nada hecho?",
        a: "Por el inventario: saber qué datos personales tratas, dónde están guardados, quién tiene acceso y con qué proveedores externos los compartes. Suena básico y es justamente el paso que casi nadie tiene documentado. Sin ese mapa no se puede decidir qué falta, y es lo primero que revisamos en el diagnóstico gratis.",
      },
    ],

    cruce: {
      texto: "Si además de adecuarte necesitas el sistema donde van a vivir esos datos, construimos aplicaciones web a medida con control de accesos, cifrado y bitácoras desde el diseño, no parchados después.",
      href: "/desarrollo-de-aplicaciones-web",
      cta: "Ver desarrollo de aplicaciones web",
    },
  },
};
