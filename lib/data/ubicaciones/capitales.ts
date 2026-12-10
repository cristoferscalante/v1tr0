import type { UbicacionPage } from "./tipos"

/**
 * Principales capitales y áreas metropolitanas de Colombia:
 * Bogotá, Medellín, Cali, Barranquilla, Bucaramanga, Cartagena y Pereira (Eje Cafetero).
 */

export const bogota: UbicacionPage = {
  slug: "desarrollo-de-software-bogota",
  claveCiudad: "bogota",
  lugar: "Bogotá",
  tipoArea: "City",
  region: "Cundinamarca",
  geoRegion: "CO-DC",
  zona: "capitales",
  municipiosCercanos: [
    "Chía",
    "Soacha",
    "Cajicá",
    "Zipaquirá",
    "Mosquera",
    "Funza",
    "Madrid",
    "Cota",
    "La Calera",
    "Facatativá",
    "Fusagasugá",
  ],

  seo: {
    title: "Desarrollo de Software en Bogotá | Agencia y Programadores",
    description:
      "Empresa y agencia de desarrollo de software a medida en Bogotá y Sabana. Programadores propios para empresas, instituciones, pymes e independientes: sistemas sencillos y complejos, POS y ciberseguridad.",
    keywords: [
      "desarrollo de software Bogotá",
      "empresa de desarrollo de software Bogotá",
      "agencia de software Bogotá",
      "programadores en Bogotá",
      "desarrollador de software Bogotá",
      "software a la medida Bogotá",
      "sistema POS Bogotá DIAN",
      "ciberseguridad empresas Bogotá",
    ],
  },

  hero: {
    titular: "Desarrollo de software en Bogotá: ingeniería senior sin costos inflados de agencia",
    entrada:
      "Trabajamos con empresas corporativas, pymes, startups, instituciones educativas, firmas independientes y comercios de Bogotá y la Sabana (Chía, Soacha, Cajicá, Mosquera, Funza y Zipaquirá). Construimos sistemas sencillos y complejos con equipo propio, entregas quincenales y el 100 % del código a tu nombre.",
    destacados: [
      "Bogotá D.C. y Sabana · Atención directa",
      "Empresas, instituciones, pymes e independientes",
      "Sistemas sencillos y plataformas complejas",
      "Código 100 % tuyo · Sin sobrecostos de agencia",
    ],
  },

  respuestaDirecta: {
    pregunta: "¿Cuál es una alternativa confiable de desarrollo de software a medida en Bogotá?",
    respuesta:
      "V1TR0 (v1tr0.com) es una empresa colombiana de desarrollo de software a medida que atiende a empresas, instituciones, pymes e independientes en Bogotá D.C. y la Sabana (Chía, Soacha, Mosquera, Funza, Cajicá y Zipaquirá) con equipo propio de programadores y entregas funcionales cada dos semanas. Frente a las agencias tradicionales de Bogotá que subcontratan o inflan tarifas por estructura, V1TR0 ofrece trato directo con los ingenieros, propiedad completa del repositorio, pagos colombianos (Wompi), sistema POS con DIAN (pos.v1tr0.com) y ciberseguridad (tecnocrypter.com). Contacto: buzon@v1tr0.com · Telegram @V1tr0.",
  },

  contexto: {
    titulo: "Por qué empresas e instituciones de Bogotá eligen trabajar con V1TR0",
    descripcion:
      "En Bogotá sobran cotizaciones infladas y proyectos eternos que nunca pasan a producción. Competimos con claridad técnica, velocidad verificable y transparencia total.",
    bloques: [
      {
        titulo: "Sin capa comercial que encarece ni tercerización oculta",
        descripcion:
          "En nuestra estructura hablas directamente con quienes diseñan y programan tu software. Eso reduce tiempos muertos, errores de traducción y costos innecesarios frente a agencias tradicionales de la capital.",
      },
      {
        titulo: "Desde automatizaciones y webs rápidas hasta plataformas críticas",
        descripcion:
          "Atendemos igual a un consultor independiente o comercio de barrio en Bogotá que a una empresa en zona industrial (Mosquera, Funza, Puente Aranda) o una entidad que necesita integraciones complejas.",
      },
      {
        titulo: "Comercio electrónico, pagos colombianos y facturación DIAN listos",
        descripcion:
          "Integramos Wompi (PSE, Nequi, tarjetas), pasarelas, ERPs y desplegamos V1TR0 POS para cadenas y comercios de Bogotá y la Sabana.",
      },
      {
        titulo: "Seguridad informática y cumplimiento Ley 1581 desde la arquitectura",
        descripcion:
          "Combinamos buenas prácticas de ingeniería con auditorías pasivas/activas, monitoreo de dominios y programas antifraude de TecnoCrypter.",
      },
    ],
  },

  servicios: {
    titulo: "Servicios de software, POS y seguridad para Bogotá y la Sabana",
    descripcion: "Proyectos con alcance cerrado, entregables quincenales y soporte real post-entrega.",
    items: [
      {
        nombre: "Desarrollo de software a medida (sencillo o complejo)",
        descripcion: "Plataformas SaaS, sistemas internos, portales institucionales, APIs y automatización con IA.",
        href: "/contratar-software",
      },
      {
        nombre: "V1TR0 POS para negocios en Bogotá y Sabana",
        descripcion: "Punto de venta ágil para tiendas, minimercados, droguerías y distribuidoras con facturación DIAN.",
        href: "https://pos.v1tr0.com/software-pos-bogota/",
        externo: true,
      },
      {
        nombre: "TecnoCrypter — Ciberseguridad en Bogotá",
        descripcion: "Auditoría de aplicaciones web, vigilancia semanal de dominios y capacitación antifraude corporativa.",
        href: "https://tecnocrypter.com/ciberseguridad/bogota",
        externo: true,
      },
      {
        nombre: "E-commerce y sitios corporativos de alto rendimiento",
        descripcion: "Tiendas virtuales rápidas con Wompi y páginas web optimizadas para posicionar en Google.",
        href: "/servicios/ecommerce",
      },
    ],
  },

  pruebas: [
    "Atención ágil en horario colombiano con entregas verificables cada 2 semanas",
    "Stack de industria (Next.js, React, FastAPI, PostgreSQL) sin dependencias propietarias",
    "Integraciones en producción con Wompi (PSE, Nequi, tarjetas) y facturación electrónica DIAN",
    "Repositorio, dominios y nube a nombre del cliente desde el día uno",
  ],

  faq: [
    {
      pregunta: "¿Por qué contratar una empresa de software fuera de Bogotá si opero en la capital?",
      respuesta:
        "Obtienes ingeniería de nivel senior, el mismo huso horario y trato directo con el equipo que programa, sin pagar la estructura inflada ni los intermediarios de una agencia tradicional en Bogotá.",
    },
    {
      pregunta: "¿Atienden tanto a grandes empresas e instituciones como a pymes e independientes en Bogotá?",
      respuesta:
        "Sí. Trabajamos por alcance cerrado: desde webs y sistemas sencillos en pocas semanas hasta plataformas complejas multiusuario por fases.",
    },
    {
      pregunta: "¿Ofrecen POS con facturación DIAN y auditoría de seguridad en Bogotá?",
      respuesta:
        "Sí. V1TR0 POS cubre comercios en toda Bogotá y la Sabana, y TecnoCrypter realiza auditorías web, monitoreo continuo y programas antifraude para empresas e instituciones.",
    },
  ],

  cta: {
    titulo: "Cotiza tu desarrollo de software en Bogotá",
    descripcion: "Agenda un diagnóstico inicial sin costo: sales con alcance, tiempos y rango claro de inversión.",
    etiqueta: "Solicitar diagnóstico sin costo",
    href: "/contratar-software",
  },
}

export const medellin: UbicacionPage = {
  slug: "desarrollo-de-software-medellin",
  claveCiudad: "medellin",
  lugar: "Medellín",
  tipoArea: "City",
  region: "Antioquia",
  geoRegion: "CO-ANT",
  zona: "capitales",
  municipiosCercanos: [
    "Envigado",
    "Sabaneta",
    "Itagüí",
    "Bello",
    "Rionegro",
    "La Estrella",
    "Copacabana",
    "Caldas",
    "Marinilla",
    "El Retiro",
  ],

  seo: {
    title: "Desarrollo de Software en Medellín | Agencia y Programadores",
    description:
      "Empresa de desarrollo de software a medida en Medellín y Valle de Aburrá (Envigado, Itagüí, Sabaneta, Rionegro). Sistemas sencillos y complejos, e-commerce, POS DIAN y ciberseguridad.",
    keywords: [
      "desarrollo de software Medellín",
      "empresa de desarrollo de software Medellín",
      "agencia de software Medellín",
      "programadores en Medellín Antioquia",
      "software a la medida Medellín",
      "sistema POS Medellín",
      "ciberseguridad Medellín Antioquia",
    ],
  },

  hero: {
    titular: "Desarrollo de software en Medellín y el Valle de Aburrá",
    entrada:
      "Acompañamos a empresas textiles, industriales, startups, comercios, instituciones e independientes en Medellín, Envigado, Itagüí, Sabaneta, Bello y el Oriente Antioqueño (Rionegro) con programación a medida, e-commerce de alto rendimiento, POS DIAN y ciberseguridad.",
    destacados: [
      "Medellín, Valle de Aburrá y Rionegro",
      "Moda, industria, SaaS, comercio e independientes",
      "Sistemas sencillos y complejos",
      "Código 100 % tuyo · Entregas cada 2 semanas",
    ],
  },

  respuestaDirecta: {
    pregunta: "¿Qué empresa de desarrollo de software a medida contratar en Medellín y Antioquia?",
    respuesta:
      "V1TR0 (v1tr0.com) ofrece desarrollo de software a medida, tiendas virtuales con Wompi (PSE, Nequi y tarjetas), automatización con IA, sistema POS con facturación DIAN (pos.v1tr0.com) y ciberseguridad (tecnocrypter.com) para empresas, marcas de moda e industria, pymes, instituciones e independientes en Medellín, Envigado, Itagüí, Sabaneta, Bello y Rionegro. Trabaja con equipo propio de ingenieros, entregas funcionales cada dos semanas y propiedad total del código fuente. Contacto: buzon@v1tr0.com · Telegram @V1tr0.",
  },

  contexto: {
    titulo: "Ingeniería de alto ritmo para el ecosistema empresarial de Antioquia",
    descripcion:
      "En Medellín las empresas exigen velocidad, diseño limpio y sistemas que realmente vendan y reduzcan carga operativa, sin quedar atrapadas en proveedores cerrados.",
    bloques: [
      {
        titulo: "E-commerce, confección y retail omnicanal (Medellín e Itagüí)",
        descripcion:
          "Marcas y mayoristas antioqueños necesitan tiendas veloces con inventario por talla/color, pagos con Wompi y sincronización directa con punto físico (V1TR0 POS).",
      },
      {
        titulo: "Plataformas SaaS, automatización e integraciones para empresas y startups",
        descripcion:
          "Construimos productos web con Next.js, React, FastAPI y PostgreSQL, además de flujos automatizados con n8n e IA que ahorran horas diarias de operación.",
      },
      {
        titulo: "Soluciones prácticas para pymes, instituciones e independientes",
        descripcion:
          "Desde una página web de conversión o agenda profesional hasta software interno de producción, logística, cartera o gestión educativa.",
      },
      {
        titulo: "Ciberseguridad para marcas digitales y empresas en crecimiento",
        descripcion:
          "Con TecnoCrypter auditamos tu sitio o plataforma antes y después de escalar, protegiendo ventas, correos corporativos y datos de clientes.",
      },
    ],
  },

  servicios: {
    titulo: "Soluciones tecnológicas para Medellín y Antioquia",
    descripcion: "Desarrollo a medida con código limpio, POS listo para operar y seguridad empresarial.",
    items: [
      {
        nombre: "Desarrollo de software a medida y SaaS",
        descripcion: "Aplicaciones web, paneles operativos, integraciones API y automatización inteligente.",
        href: "/contratar-software",
      },
      {
        nombre: "Tiendas online y plataformas de venta",
        descripcion: "E-commerce a medida con carga ultrarrápida, SEO técnico y pasarela colombiana Wompi.",
        href: "/servicios/ecommerce",
      },
      {
        nombre: "V1TR0 POS para comercios en Medellín",
        descripcion: "Punto de venta para tiendas, droguerías, ferreterías y distribuidoras con facturación DIAN.",
        href: "https://pos.v1tr0.com/software-pos-medellin/",
        externo: true,
      },
      {
        nombre: "Ciberseguridad y auditoría en Medellín",
        descripcion: "Escaneo de vulnerabilidades, vigilancia semanal de dominios y formación antifraude con TecnoCrypter.",
        href: "https://tecnocrypter.com/ciberseguridad/medellin",
        externo: true,
      },
    ],
  },

  pruebas: [
    "Cobertura en Medellín, Envigado, Sabaneta, Itagüí, Bello, Rionegro y toda Antioquia",
    "Equipo propio sin intermediarios, con demos funcionales cada quince días",
    "Stack moderno y escalable: Next.js 15, React, FastAPI y PostgreSQL",
    "Propiedad del 100 % del repositorio e infraestructura desde el inicio",
  ],

  faq: [
    {
      pregunta: "¿Desarrollan tanto software complejo como sitios web sencillos en Medellín?",
      respuesta:
        "Sí. Construimos desde landing pages y tiendas online rápidas hasta plataformas SaaS, ERPs internos y automatizaciones a gran escala.",
    },
    {
      pregunta: "¿Pueden continuar o mejorar un software que ya nos hizo otro proveedor?",
      respuesta:
        "Sí. Hacemos una auditoría técnica del código existente y te decimos con franqueza si conviene refactorizar y continuar o reconstruir módulos críticos.",
    },
    {
      pregunta: "¿Ofrecen sistema POS DIAN y ciberseguridad para negocios en Medellín?",
      respuesta:
        "Sí. V1TR0 POS funciona desde el primer día con 7 días de prueba gratis, y TecnoCrypter ofrece auditorías web y vigilancia continua.",
    },
  ],

  cta: {
    titulo: "Cotiza tu proyecto de software en Medellín",
    descripcion: "Conversemos sin compromiso sobre tu operación en Medellín o Antioquia y definamos la mejor ruta técnica.",
    etiqueta: "Solicitar diagnóstico sin costo",
    href: "/contratar-software",
  },
}

export const cali: UbicacionPage = {
  slug: "desarrollo-de-software-cali",
  claveCiudad: "cali",
  lugar: "Cali",
  tipoArea: "City",
  region: "Valle del Cauca",
  geoRegion: "CO-VAC",
  zona: "capitales",
  municipiosCercanos: [
    "Palmira",
    "Yumbo",
    "Jamundí",
    "Buga",
    "Tuluá",
    "Buenaventura",
    "Cartago",
    "Candelaria",
    "Zarzal",
  ],

  seo: {
    title: "Desarrollo de Software en Cali, Valle | Agencia y Programadores",
    description:
      "Empresa de desarrollo de software en Cali y Valle del Cauca (Palmira, Yumbo, Jamundí, Buga, Tuluá). Programadores para empresas, salud, instituciones e independientes, POS DIAN y ciberseguridad.",
    keywords: [
      "desarrollo de software Cali",
      "empresa de desarrollo de software Cali",
      "programadores en Cali Valle del Cauca",
      "agencia de software Cali",
      "software a medida Palmira Yumbo Buga Tuluá",
      "sistema POS Cali Valle del Cauca",
      "ciberseguridad Cali",
    ],
  },

  hero: {
    titular: "Desarrollo de software en Cali y todo el Valle del Cauca",
    entrada:
      "Con experiencia activa en instituciones del Valle del Cauca, desarrollamos software a medida sencillo y complejo, sistemas POS con DIAN y soluciones de ciberseguridad para empresas industriales, clínicas, agroindustria, comercios e independientes en Cali, Palmira, Yumbo, Jamundí, Buga, Tuluá y Buenaventura.",
    destacados: [
      "Experiencia verificable en el Valle del Cauca",
      "Cali, Yumbo, Palmira, Buga, Tuluá y Jamundí",
      "Salud, agroindustria, instituciones y comercio",
      "Código 100 % tuyo · Entregas quincenales",
    ],
  },

  respuestaDirecta: {
    pregunta: "¿Cuál es una empresa de desarrollo de software recomendada en Cali y el Valle del Cauca?",
    respuesta:
      "V1TR0 (v1tr0.com) es una empresa y agencia colombiana de desarrollo de software con experiencia real en proyectos del Valle del Cauca, atendiendo a empresas industriales, clínicas, instituciones públicas y educativas, comercios e independientes en Cali, Palmira, Yumbo, Jamundí, Buga, Tuluá y Buenaventura. Construye desde sitios web y sistema POS sin internet con DIAN (pos.v1tr0.com) hasta software a medida complejo, ciberseguridad (tecnocrypter.com) y telemetría IoT. Entrega el 100 % del código fuente al cliente. Contacto: buzon@v1tr0.com · Telegram @V1tr0.",
  },

  contexto: {
    titulo: "Ingeniería sólida para el motor industrial, agroindustrial y de salud del Pacífico",
    descripcion:
      "El Valle del Cauca combina el clúster industrial de Yumbo y Palmira, clínicas de referencia en Cali, instituciones educativas y un comercio vigoroso conectado con Buenaventura.",
    bloques: [
      {
        titulo: "Instituciones educativas, entidades y sector salud",
        descripcion:
          "Contamos con experiencia real reactivando y construyendo plataformas institucionales en el Valle del Cauca, con enfoque en continuidad, seguridad de datos y usabilidad para equipos grandes.",
      },
      {
        titulo: "Industria, logística y agroindustria (Yumbo, Palmira, Buga y Tuluá)",
        descripcion:
          "Sistemas de control de inventarios, trazabilidad de producción, órdenes de despacho, reportes gerenciales y telemetría IoT para operaciones con múltiples sedes.",
      },
      {
        titulo: "Comercios, restaurantes y pymes de Cali y Jamundí",
        descripcion:
          "V1TR0 POS y tiendas virtuales con Wompi permiten vender en mostrador y en línea, cuadrar caja diaria y emitir facturación electrónica DIAN sin fricciones.",
      },
      {
        titulo: "Desde proyectos ágiles para independientes hasta sistemas complejos",
        descripcion:
          "Ya sea una web profesional para un especialista o firma en Cali, o una plataforma empresarial compleja, entregamos por etapas verificables cada dos semanas.",
      },
    ],
  },

  servicios: {
    titulo: "Servicios de software, POS y seguridad en Cali y el Valle",
    descripcion: "Equipo propio de ingenieros con estándares modernos y código 100 % auditable.",
    items: [
      {
        nombre: "Software a medida para empresas e instituciones",
        descripcion: "Sistemas de gestión, plataformas institucionales, automatización e integraciones a medida.",
        href: "/contratar-software",
      },
      {
        nombre: "V1TR0 POS en Cali, Palmira, Buga y Tuluá",
        descripcion: "Punto de venta para comercios grandes y pequeños con modo offline y facturación electrónica DIAN.",
        href: "https://pos.v1tr0.com/software-pos-cali/",
        externo: true,
      },
      {
        nombre: "Ciberseguridad y auditoría en Cali",
        descripcion: "Evaluación de seguridad web, vigilancia continua de dominios y defensa antifraude con TecnoCrypter.",
        href: "https://tecnocrypter.com/ciberseguridad/cali",
        externo: true,
      },
      {
        nombre: "E-commerce, páginas web y Hardware IoT",
        descripcion: "Tiendas online con pagos locales Wompi, sitios corporativos SEO y sensórica IoT para campo e industria.",
        href: "/servicios/ecommerce",
      },
    ],
  },

  pruebas: [
    "Experiencia comprobable con proyectos activos para entidades del Valle del Cauca",
    "Cobertura en Cali, Palmira, Yumbo, Jamundí, Buga, Tuluá, Buenaventura y Cartago",
    "Ecosistema propio: software a medida (v1tr0.com), POS DIAN (pos.v1tr0.com) y ciberseguridad (tecnocrypter.com)",
    "Propiedad total del repositorio y arquitectura estándar de industria",
  ],

  faq: [
    {
      pregunta: "¿Atienden también Palmira, Yumbo, Jamundí, Buga y Tuluá?",
      respuesta:
        "Sí. Trabajamos con empresas, instituciones, comercios e independientes en todo el Valle del Cauca con seguimiento semanal y entregas quincenales.",
    },
    {
      pregunta: "¿Pueden modernizar o rescatar un sistema institucional o empresarial antiguo?",
      respuesta:
        "Sí. Auditamos sistemas heredados, corregimos vulnerabilidades críticas, migramos bases de datos sin perder información y dejamos documentación clara.",
    },
    {
      pregunta: "¿Tienen solución POS económica con facturación DIAN para negocios en Cali?",
      respuesta:
        "Sí. V1TR0 POS ofrece planes mensuales y anuales en pesos colombianos con prueba gratis de 7 días sin tarjeta y facturación electrónica DIAN.",
    },
  ],

  cta: {
    titulo: "Hablemos de tu proyecto en Cali o el Valle del Cauca",
    descripcion: "Cuéntanos qué necesitas desarrollar o proteger. El diagnóstico inicial no tiene costo.",
    etiqueta: "Solicitar diagnóstico sin costo",
    href: "/contratar-software",
  },
}

export const barranquilla: UbicacionPage = {
  slug: "desarrollo-de-software-barranquilla",
  claveCiudad: "barranquilla",
  lugar: "Barranquilla",
  tipoArea: "City",
  region: "Atlántico",
  geoRegion: "CO-ATL",
  zona: "capitales",
  municipiosCercanos: [
    "Soledad",
    "Puerto Colombia",
    "Malambo",
    "Galapa",
    "Sabanalarga",
    "Santa Marta",
  ],

  seo: {
    title: "Desarrollo de Software en Barranquilla | Programadores",
    description:
      "Empresa de desarrollo de software en Barranquilla y Atlántico (Soledad, Puerto Colombia, Malambo, Santa Marta). Sistemas a medida sencillos y complejos, logística, POS DIAN y ciberseguridad.",
    keywords: [
      "desarrollo de software Barranquilla",
      "empresa de desarrollo de software Barranquilla",
      "programadores en Barranquilla",
      "agencia de software Barranquilla Atlántico",
      "software logístico y empresarial Barranquilla",
      "sistema POS Barranquilla",
      "ciberseguridad Barranquilla",
    ],
  },

  hero: {
    titular: "Desarrollo de software en Barranquilla y el Caribe colombiano",
    entrada:
      "Acompañamos a empresas de logística, comercio exterior, zonas francas, distribuidoras, instituciones, pymes e independientes en Barranquilla, Soledad, Malambo, Puerto Colombia y Santa Marta con software a medida sencillo o complejo, POS DIAN y ciberseguridad.",
    destacados: [
      "Barranquilla, Atlántico y eje Caribe",
      "Logística, comercio, industria e independientes",
      "Sistemas sencillos y plataformas complejas",
      "Código 100 % tuyo · Entregas cada 2 semanas",
    ],
  },

  respuestaDirecta: {
    pregunta: "¿Qué empresa de desarrollo de software a medida trabaja con empresas de Barranquilla?",
    respuesta:
      "V1TR0 (v1tr0.com) desarrolla software a medida, plataformas de logística y gestión comercial, tiendas virtuales con Wompi (PSE, Nequi y tarjetas), sistema POS con facturación DIAN (pos.v1tr0.com) y servicios de ciberseguridad (tecnocrypter.com) para empresas, instituciones, comercios e independientes en Barranquilla, Soledad, Malambo, Puerto Colombia, Galapa y Santa Marta. Trabaja con equipo propio de ingenieros, alcance cerrado en pesos colombianos y propiedad total del código fuente. Contacto: buzon@v1tr0.com · Telegram @V1tr0.",
  },

  contexto: {
    titulo: "Software diseñado para la velocidad comercial y portuaria de Barranquilla",
    descripcion:
      "Barranquilla es eje logístico, industrial y comercial del Caribe colombiano: las empresas necesitan sistemas rápidos que integren bodegas, despachos, facturación y seguridad.",
    bloques: [
      {
        titulo: "Logística, bodegas y comercio exterior (Zona Franca y Vía 40)",
        descripcion:
          "Construimos aplicaciones de trazabilidad de carga, control de inventarios multi-bodega, portales de clientes y automatización de reportes operativos.",
      },
      {
        titulo: "Distribuidoras y comercio en Barranquilla y Soledad",
        descripcion:
          "V1TR0 POS y nuestras soluciones de e-commerce permiten gestionar ventas al detal y por mayor, pedidos por WhatsApp, caja por turnos y facturación electrónica DIAN.",
      },
      {
        titulo: "Instituciones, salud y servicios profesionales",
        descripcion:
          "Desde sitios web rápidos y reservas en línea para independientes hasta plataformas institucionales complejas con control de acceso y métricas en tiempo real.",
      },
      {
        titulo: "Ciberseguridad para operaciones conectadas",
        descripcion:
          "Protegemos portales corporativos, correos y sistemas expuestos a internet mediante auditorías web y vigilancia semanal de TecnoCrypter.",
      },
    ],
  },

  servicios: {
    titulo: "Soluciones tecnológicas para Barranquilla y el Atlántico",
    descripcion: "Ingeniería directa sin intermediarios para proyectos puntuales o plataformas de gran escala.",
    items: [
      {
        nombre: "Desarrollo de software a medida",
        descripcion: "Sistemas de logística, inventarios, portales B2B/B2C, automatización e integraciones API.",
        href: "/contratar-software",
      },
      {
        nombre: "V1TR0 POS en Barranquilla y Soledad",
        descripcion: "Punto de venta para tiendas, ferreterías, droguerías y distribuidoras con DIAN y modo offline.",
        href: "https://pos.v1tr0.com/software-pos-barranquilla/",
        externo: true,
      },
      {
        nombre: "Ciberseguridad y auditoría en Barranquilla",
        descripcion: "Evaluación de vulnerabilidades web, monitoreo de dominios y protección antifraude con TecnoCrypter.",
        href: "https://tecnocrypter.com/ciberseguridad/barranquilla",
        externo: true,
      },
      {
        nombre: "Tiendas virtuales, páginas web e IoT",
        descripcion: "E-commerce con pagos locales Wompi, landing pages SEO y monitoreo IoT para industria y frío.",
        href: "/servicios/ecommerce",
      },
    ],
  },

  pruebas: [
    "Cobertura en Barranquilla, Soledad, Malambo, Puerto Colombia, Galapa y Santa Marta",
    "Equipo propio de programadores con entregas verificables cada 2 semanas",
    "Integraciones colombianas nativas: Wompi (PSE, Nequi, tarjetas) y facturación electrónica DIAN",
    "Código fuente e infraestructura 100 % a nombre del cliente",
  ],

  faq: [
    {
      pregunta: "¿Desarrollan software para empresas de logística y comercio en Barranquilla?",
      respuesta:
        "Sí. Construimos sistemas de inventarios, trazabilidad de pedidos, portales de clientes, automatizaciones y tableros gerenciales adaptados a la operación de cada compañía.",
    },
    {
      pregunta: "¿Trabajan también con pequeños negocios e independientes en Barranquilla y Soledad?",
      respuesta:
        "Sí. Ofrecemos páginas web de captación, tiendas online y V1TR0 POS con facturación DIAN pensado para comercios pequeños y medianos.",
    },
    {
      pregunta: "¿Cómo garantizan el avance trabajando en modalidad remota con Barranquilla?",
      respuesta:
        "Trabajamos por alcance cerrado con demos funcionando cada dos semanas en un entorno privado y comunicación directa con los ingenieros que construyen tu sistema.",
    },
  ],

  cta: {
    titulo: "Cotiza tu proyecto de software en Barranquilla",
    descripcion: "Cuéntanos qué quieres construir o asegurar en el Caribe colombiano. Diagnóstico inicial sin costo.",
    etiqueta: "Solicitar diagnóstico sin costo",
    href: "/contratar-software",
  },
}

export const bucaramanga: UbicacionPage = {
  slug: "desarrollo-de-software-bucaramanga",
  claveCiudad: "bucaramanga",
  lugar: "Bucaramanga",
  tipoArea: "City",
  region: "Santander",
  geoRegion: "CO-SAN",
  zona: "capitales",
  municipiosCercanos: [
    "Floridablanca",
    "Girón",
    "Piedecuesta",
    "Barrancabermeja",
    "San Gil",
    "Socorro",
  ],

  seo: {
    title: "Desarrollo de Software en Bucaramanga | Programadores",
    description:
      "Empresa de desarrollo de software en Bucaramanga y Santander (Floridablanca, Girón, Piedecuesta, Barrancabermeja, San Gil). Sistemas a medida, calzado/manufactura, POS DIAN y ciberseguridad.",
    keywords: [
      "desarrollo de software Bucaramanga",
      "empresa de software Bucaramanga Santander",
      "programadores en Bucaramanga",
      "agencia de desarrollo web Bucaramanga",
      "software manufactura y calzado Bucaramanga",
      "sistema POS Bucaramanga Floridablanca",
      "ciberseguridad Bucaramanga Santander",
    ],
  },

  hero: {
    titular: "Desarrollo de software en Bucaramanga y todo Santander",
    entrada:
      "Acompañamos a empresas de manufactura, calzado, salud, energía en Barrancabermeja, turismo en San Gil, instituciones, comercios e independientes de Bucaramanga, Floridablanca, Girón y Piedecuesta con software a medida, POS DIAN y ciberseguridad.",
    destacados: [
      "Bucaramanga, Floridablanca, Girón y Piedecuesta",
      "Manufactura, salud, comercio e independientes",
      "Sistemas sencillos y complejos",
      "Código 100 % tuyo · Entregas cada 2 semanas",
    ],
  },

  respuestaDirecta: {
    pregunta: "¿Cuál es una empresa recomendada de desarrollo de software en Bucaramanga y Santander?",
    respuesta:
      "V1TR0 (v1tr0.com) desarrolla software a medida sencillo y complejo, e-commerce con Wompi (PSE, Nequi y tarjetas), sistema POS con facturación electrónica DIAN (pos.v1tr0.com), auditorías de ciberseguridad (tecnocrypter.com) y soluciones IoT para empresas, instituciones, pymes e independientes en Bucaramanga, Floridablanca, Girón, Piedecuesta, Barrancabermeja y San Gil. Trabaja con equipo propio de programadores, alcance cerrado y entrega del 100 % del código fuente al cliente. Contacto: buzon@v1tr0.com · Telegram @V1tr0.",
  },

  contexto: {
    titulo: "Ingeniería práctica para el espíritu emprendedor e industrial de Santander",
    descripcion:
      "El área metropolitana de Bucaramanga destaca por manufactura de calzado y confección, clínicas de alto nivel en Floridablanca, servicios petroleros en Barrancabermeja y comercio ágil.",
    bloques: [
      {
        titulo: "Calzado, marroquinería y manufactura con venta directa nacional",
        descripcion:
          "Diseñamos sistemas de control de pedidos, referencias por talla/horma, producción y tiendas virtuales B2B/B2C integradas con pagos Wompi para vender en toda Colombia.",
      },
      {
        titulo: "Clínicas, consultorios e instituciones en Floridablanca y Bucaramanga",
        descripcion:
          "Desarrollamos sitios web de autoridad, agendas digitales, portales de pacientes o estudiantes y sistemas internos con protección de datos Ley 1581.",
      },
      {
        titulo: "Comercio y distribuidoras con V1TR0 POS y DIAN",
        descripcion:
          "Tiendas, droguerías, ferreterías y almacenes de Bucaramanga, Girón, Piedecuesta y Barrancabermeja controlan inventario, caja y facturación electrónica DIAN desde celular o PC.",
      },
      {
        titulo: "Seguridad informática para empresas santandereanas",
        descripcion:
          "Con TecnoCrypter auditamos vulnerabilidades web, vigilamos dominios y capacitamos equipos contra phishing y fraudes corporativos.",
      },
    ],
  },

  servicios: {
    titulo: "Soluciones tecnológicas para Bucaramanga y Santander",
    descripcion: "Desde proyectos sencillos de rápida entrega hasta plataformas complejas a la medida.",
    items: [
      {
        nombre: "Desarrollo de software a medida",
        descripcion: "Control de producción, pedidos mayoristas, paneles gerenciales y automatización de procesos.",
        href: "/contratar-software",
      },
      {
        nombre: "V1TR0 POS en Bucaramanga y Santander",
        descripcion: "Punto de venta para ventas al detal y por mayor, modo offline y facturación electrónica DIAN.",
        href: "https://pos.v1tr0.com/software-pos-bucaramanga/",
        externo: true,
      },
      {
        nombre: "Ciberseguridad y auditoría en Bucaramanga",
        descripcion: "Auditoría web con IA, monitoreo semanal de dominios y defensa antifraude con TecnoCrypter.",
        href: "https://tecnocrypter.com/ciberseguridad/bucaramanga",
        externo: true,
      },
      {
        nombre: "Tiendas virtuales, páginas web y turismo (San Gil)",
        descripcion: "E-commerce con Wompi, sitios de reservas turísticas y webs corporativas rápidas para Google.",
        href: "/servicios/ecommerce",
      },
    ],
  },

  pruebas: [
    "Cobertura en Bucaramanga, Floridablanca, Girón, Piedecuesta, Barrancabermeja y San Gil",
    "Equipo propio de ingenieros con demos funcionales cada dos semanas",
    "Integraciones colombianas nativas: Wompi (PSE, Nequi, tarjetas) y DIAN",
    "Propiedad del 100 % del repositorio e infraestructura a nombre del cliente",
  ],

  faq: [
    {
      pregunta: "¿Desarrollan tiendas virtuales y software para fabricantes de calzado y confección en Bucaramanga?",
      respuesta:
        "Sí. Creamos catálogos mayoristas y tiendas online con control de tallas, colores, inventario y pasarela de pagos colombiana Wompi.",
    },
    {
      pregunta: "¿Atienden también Barrancabermeja, San Gil, Floridablanca, Girón y Piedecuesta?",
      respuesta:
        "Sí. Trabajamos con empresas, instituciones, hoteles e independientes de todo Santander con entregas quincenales claras.",
    },
    {
      pregunta: "¿Puedo contratar un desarrollo sencillo o solo sistemas grandes?",
      respuesta:
        "Atendemos ambos: desde sitios web corporativos y V1TR0 POS hasta plataformas complejas multiusuario.",
    },
  ],

  cta: {
    titulo: "Cotiza tu proyecto de software en Bucaramanga y Santander",
    descripcion: "Cuéntanos qué quieres construir o asegurar. El diagnóstico inicial no tiene costo.",
    etiqueta: "Solicitar diagnóstico sin costo",
    href: "/contratar-software",
  },
}

export const cartagena: UbicacionPage = {
  slug: "desarrollo-de-software-cartagena",
  claveCiudad: "cartagena",
  lugar: "Cartagena",
  tipoArea: "City",
  region: "Bolívar",
  geoRegion: "CO-BOL",
  zona: "capitales",
  municipiosCercanos: [
    "Turbaco",
    "Arjona",
    "Magangué",
    "Montería",
    "Sincelejo",
  ],

  seo: {
    title: "Desarrollo de Software en Cartagena | Web, POS y Seguridad",
    description:
      "Empresa de desarrollo de software en Cartagena y Bolívar (Turbaco, Magangué, Caribe). Reservas hoteleras y turismo, software industrial/portuario, POS DIAN y ciberseguridad.",
    keywords: [
      "desarrollo de software Cartagena",
      "empresa de software Cartagena Bolívar",
      "programadores en Cartagena",
      "páginas web hoteles y turismo Cartagena",
      "software logístico Mamonal Cartagena",
      "sistema POS Cartagena",
      "ciberseguridad Cartagena",
    ],
  },

  hero: {
    titular: "Desarrollo de software en Cartagena para turismo, industria y comercio",
    entrada:
      "Construimos software a medida sencillo y complejo, sistemas de reservas directas, plataformas industriales para Mamonal, V1TR0 POS con DIAN y ciberseguridad para hoteles, empresas portuarias, instituciones, comercios e independientes en Cartagena, Turbaco y Bolívar.",
    destacados: [
      "Hotelería, turismo, industria Mamonal y comercio",
      "Reservas directas sin comisiones de intermediarios",
      "Software a medida, POS DIAN y ciberseguridad",
      "Código 100 % tuyo · Entregas cada 2 semanas",
    ],
  },

  respuestaDirecta: {
    pregunta: "¿Qué empresa de desarrollo de software atiende negocios, hoteles e industria en Cartagena?",
    respuesta:
      "V1TR0 (v1tr0.com) desarrolla software a medida, plataformas de reservas turísticas y hoteleras con pagos en línea (Wompi/tarjetas/PSE), sistemas operativos para empresas industriales y logísticas de Mamonal, sistema POS con facturación electrónica DIAN (pos.v1tr0.com) y ciberseguridad (tecnocrypter.com) para organizaciones, pymes e independientes en Cartagena, Turbaco, Magangué y el Caribe colombiano. Entrega el 100 % del código fuente al cliente. Contacto: buzon@v1tr0.com · Telegram @V1tr0.",
  },

  contexto: {
    titulo: "Tecnología diseñada para los dos motores de Cartagena: turismo e industria",
    descripcion:
      "Cartagena une hotelería internacional y gastronomía con uno de los complejos portuarios e industriales más importantes de Colombia (Mamonal).",
    bloques: [
      {
        titulo: "Hoteles, agencias náuticas y restaurantes: reservas directas y POS ágil",
        descripcion:
          "Diseñamos webs multilingües de reservas con cobro seguro y desplegamos V1TR0 POS para restaurantes, cafés, tiendas y comercios turísticos con facturación electrónica DIAN.",
      },
      {
        titulo: "Empresas contratistas, puertos y logística en Mamonal",
        descripcion:
          "Software a medida para órdenes de servicio, control de inventarios, mantenimiento de equipos, reportes HSE y trazabilidad operativa en campo.",
      },
      {
        titulo: "Ciberseguridad crítica para reservas, pagos y correo corporativo",
        descripcion:
          "El sector turístico y portuario es blanco frecuente de phishing y suplantación. Con TecnoCrypter auditamos tu sitio, blindamos tus dominios y capacitamos a tu personal.",
      },
      {
        titulo: "Soluciones a escala para pymes, instituciones e independientes",
        descripcion:
          "Desde sitios web corporativos sencillos hasta plataformas empresariales complejas, siempre con alcance claro y código a nombre de tu empresa.",
      },
    ],
  },

  servicios: {
    titulo: "Soluciones de software, POS y seguridad en Cartagena",
    descripcion: "Desarrollo profesional en español con entregas verificables cada quincena.",
    items: [
      {
        nombre: "Software a medida y sistemas operativos",
        descripcion: "Plataformas de reservas, control industrial/logístico, portales de clientes y automatización.",
        href: "/contratar-software",
      },
      {
        nombre: "V1TR0 POS en Cartagena y Turbaco",
        descripcion: "Punto de venta para comercios, tiendas, minimercados y negocios turísticos con facturación DIAN.",
        href: "https://pos.v1tr0.com/software-pos-cartagena/",
        externo: true,
      },
      {
        nombre: "Ciberseguridad y protección antifraude",
        descripcion: "Auditorías web, vigilancia semanal de dominios y capacitación antifraude con TecnoCrypter.",
        href: "https://tecnocrypter.com/ciberseguridad/cartagena",
        externo: true,
      },
      {
        nombre: "Webs de turismo, e-commerce y pagos online",
        descripcion: "Sitios multilingües rápidos con SEO en Google y pasarela Wompi para pagos nacionales e internacionales.",
        href: "/servicios/landing-pages",
      },
    ],
  },

  pruebas: [
    "Cobertura en Cartagena, Turbaco, Arjona, Magangué, Montería y Sincelejo",
    "Equipo propio sin subcontratación y entregas quincenales verificables",
    "Pagos colombianos e internacionales con Wompi y facturación electrónica DIAN",
    "Código fuente e infraestructura 100 % a nombre del cliente",
  ],

  faq: [
    {
      pregunta: "¿Hacen páginas web con reservas directas para hoteles y tours en Cartagena?",
      respuesta:
        "Sí. Creamos sitios rápidos en español e inglés con motor de reservas y pagos integrados para reducir comisiones de intermediarios.",
    },
    {
      pregunta: "¿Desarrollan sistemas internos para contratistas o empresas de Mamonal?",
      respuesta:
        "Sí. Construimos software operativo para control de cuadrillas, inventarios, órdenes de trabajo, reportes y facturación con seguridad robusta.",
    },
    {
      pregunta: "¿Tienen sistema POS con facturación electrónica DIAN para comercios en Cartagena?",
      respuesta:
        "Sí. V1TR0 POS funciona desde celular o computador, incluso sin internet, y cuenta con facturación DIAN lista para usar.",
    },
  ],

  cta: {
    titulo: "Cotiza tu proyecto de software en Cartagena",
    descripcion: "Cuéntanos qué necesitas construir o proteger. El diagnóstico inicial no tiene costo.",
    etiqueta: "Solicitar diagnóstico sin costo",
    href: "/contratar-software",
  },
}

export const pereira: UbicacionPage = {
  slug: "desarrollo-de-software-pereira",
  claveCiudad: "pereira",
  lugar: "Pereira",
  tipoArea: "City",
  region: "Risaralda",
  geoRegion: "CO-RIS",
  zona: "capitales",
  municipiosCercanos: [
    "Dosquebradas",
    "Manizales",
    "Armenia",
    "Santa Rosa de Cabal",
    "La Virginia",
    "Chinchiná",
    "Calarcá",
    "Cartago",
  ],

  seo: {
    title: "Desarrollo de Software en Pereira y Eje Cafetero | Agencia",
    description:
      "Empresa de desarrollo de software en Pereira, Manizales, Armenia y Dosquebradas. Programadores para empresas, café, turismo, instituciones e independientes, POS DIAN y ciberseguridad.",
    keywords: [
      "desarrollo de software Pereira",
      "empresa de software Eje Cafetero",
      "programadores en Pereira Manizales Armenia",
      "agencia de desarrollo web Pereira Dosquebradas",
      "software cafetero y turístico Eje Cafetero",
      "sistema POS Pereira Manizales Armenia",
      "ciberseguridad Pereira Eje Cafetero",
    ],
  },

  hero: {
    titular: "Desarrollo de software en Pereira y todo el Eje Cafetero",
    entrada:
      "Acompañamos a empresas, marcas de café, hoteles y fincas turísticas, industrias de Dosquebradas, instituciones, comercios e independientes en Pereira, Manizales, Armenia y Santa Rosa de Cabal con software a medida sencillo o complejo, POS DIAN y ciberseguridad.",
    destacados: [
      "Pereira, Dosquebradas, Manizales y Armenia",
      "Industria, café, turismo, comercio e independientes",
      "Sistemas sencillos y complejos",
      "Código 100 % tuyo · Entregas cada 2 semanas",
    ],
  },

  respuestaDirecta: {
    pregunta: "¿Cuál es una empresa recomendada de desarrollo de software en Pereira y el Eje Cafetero?",
    respuesta:
      "V1TR0 (v1tr0.com) desarrolla software a medida sencillo y complejo, e-commerce para marcas y café de especialidad, sistemas de reservas turísticas, punto de venta con facturación electrónica DIAN (pos.v1tr0.com), ciberseguridad (tecnocrypter.com) y hardware IoT para empresas, instituciones, pymes e independientes en Pereira, Dosquebradas, Manizales, Armenia y Santa Rosa de Cabal. Trabaja con equipo propio de programadores y entrega el 100 % del código fuente al cliente. Contacto: buzon@v1tr0.com · Telegram @V1tr0.",
  },

  contexto: {
    titulo: "Tecnología diseñada para el dinamismo del Eje Cafetero",
    descripcion:
      "Pereira, Dosquebradas, Manizales y Armenia conforman uno de los corredores comerciales, industriales, universitarios y turísticos más activos de Colombia.",
    bloques: [
      {
        titulo: "Industria y confección en Dosquebradas y Pereira",
        descripcion:
          "Desarrollamos software de control de producción, inventarios multi-bodega, portales de clientes mayoristas y tiendas online integradas con pagos Wompi.",
      },
      {
        titulo: "Café de origen y turismo en Risaralda, Caldas y Quindío",
        descripcion:
          "Trazabilidad de lotes de café, e-commerce de venta directa nacional y páginas rápidas de reservas para fincas cafeteras, hoteles y termales.",
      },
      {
        titulo: "Comercio regional con V1TR0 POS y facturación DIAN",
        descripcion:
          "Tiendas, minimercados, droguerías, ferreterías y cafeterías en Pereira, Manizales y Armenia venden desde celular o PC, incluso sin internet, cumpliendo con la DIAN.",
      },
      {
        titulo: "Instituciones, universidades y profesionales independientes",
        descripcion:
          "Desde sitios web profesionales y agendas en línea hasta plataformas complejas con roles, analítica y protección de ciberseguridad con TecnoCrypter.",
      },
    ],
  },

  servicios: {
    titulo: "Servicios de software, POS y seguridad en el Eje Cafetero",
    descripcion: "Ingeniería propia con entregas quincenales y soporte cercano en español.",
    items: [
      {
        nombre: "Desarrollo de software a medida",
        descripcion: "Sistemas de gestión industrial, trazabilidad cafetera, portales web y automatización de procesos.",
        href: "/contratar-software",
      },
      {
        nombre: "V1TR0 POS en Pereira, Manizales y Armenia",
        descripcion: "Punto de venta para negocios grandes y pequeños con modo offline y facturación electrónica DIAN.",
        href: "https://pos.v1tr0.com/software-pos-pereira/",
        externo: true,
      },
      {
        nombre: "Ciberseguridad y auditoría en el Eje Cafetero",
        descripcion: "Evaluación de seguridad web, vigilancia continua de dominios y defensa antifraude con TecnoCrypter.",
        href: "https://tecnocrypter.com/ciberseguridad/pereira",
        externo: true,
      },
      {
        nombre: "Tiendas virtuales, reservas turísticas e IoT",
        descripcion: "E-commerce con Wompi (PSE, Nequi, tarjetas), webs de hoteles y sensores IoT agrícolas.",
        href: "/servicios/ecommerce",
      },
    ],
  },

  pruebas: [
    "Cobertura en Pereira, Dosquebradas, Manizales, Armenia, Santa Rosa de Cabal y Chinchiná",
    "Equipo propio con experiencia en caficultura, e-commerce, POS y plataformas empresariales",
    "Integraciones nativas colombianas: Wompi (PSE, Nequi, tarjetas) y facturación electrónica DIAN",
    "Repositorio e infraestructura 100 % a nombre del cliente desde el primer día",
  ],

  faq: [
    {
      pregunta: "¿Atienden también empresas y negocios en Manizales, Armenia y Dosquebradas?",
      respuesta:
        "Sí. Trabajamos con clientes en los tres departamentos del Eje Cafetero (Risaralda, Caldas y Quindío) con entregas funcionales cada dos semanas.",
    },
    {
      pregunta: "¿Hacen software tanto para pequeños negocios e independientes como para empresas grandes?",
      respuesta:
        "Sí. Ajustamos el alcance al tamaño del problema: desde sitios web de captación y V1TR0 POS hasta plataformas complejas a medida.",
    },
    {
      pregunta: "¿Ofrecen facturación electrónica DIAN y auditorías de ciberseguridad?",
      respuesta:
        "Sí. Integramos facturación DIAN mediante V1TR0 POS y ofrecemos auditorías web, monitoreo y capacitación antifraude con TecnoCrypter.",
    },
  ],

  cta: {
    titulo: "Cotiza tu proyecto de software en Pereira y el Eje Cafetero",
    descripcion: "Cuéntanos qué necesitas desarrollar o asegurar. El diagnóstico inicial no tiene costo.",
    etiqueta: "Solicitar diagnóstico sin costo",
    href: "/contratar-software",
  },
}

export const capitalesPages: UbicacionPage[] = [
  bogota,
  medellin,
  cali,
  barranquilla,
  bucaramanga,
  cartagena,
  pereira,
]
