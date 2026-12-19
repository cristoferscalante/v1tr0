import type { UbicacionPage } from "./tipos"

/**
 * Ciudades y departamentos del Sur de Colombia:
 * Florencia (Caquetá), Popayán (Cauca), Mocoa/Puerto Asís (Putumayo),
 * Pasto/Ipiales (Nariño) e Ibagué (Tolima).
 */

export const florencia: UbicacionPage = {
  slug: "desarrollo-de-software-florencia",
  claveCiudad: "florencia",
  lugar: "Florencia",
  tipoArea: "City",
  region: "Caquetá",
  geoRegion: "CO-CAQ",
  zona: "sur-colombia",
  municipiosCercanos: [
    "San Vicente del Caguán",
    "Puerto Rico",
    "El Doncello",
    "El Paujil",
    "Belén de los Andaquíes",
    "Morelia",
    "Cartagena del Chairá",
    "Curillo",
    "La Montañita",
  ],

  seo: {
    title: "Desarrollo de Software en Florencia, Caquetá | Programadores",
    description:
      "Empresa y agencia de desarrollo de software en Florencia y Caquetá. Programadores a medida para empresas, instituciones, ganadería, pymes e independientes, POS DIAN y ciberseguridad.",
    keywords: [
      "desarrollo de software Florencia Caquetá",
      "programador Florencia Caquetá",
      "empresa de desarrollo de software Caquetá",
      "agencia de páginas web Florencia Caquetá",
      "software ganadero y lácteo Caquetá",
      "sistema POS Florencia Caquetá",
      "ciberseguridad Florencia Caquetá",
    ],
  },

  hero: {
    titular: "Desarrollo de software en Florencia y todo el Caquetá",
    entrada:
      "A menos de tres horas por la vía Suaza–Florencia desde nuestra sede en Pitalito, acompañamos a empresas, entidades públicas y privadas, ganaderías, distribuidoras, comercios e independientes de Florencia, San Vicente del Caguán, El Doncello, Puerto Rico y todo el Caquetá.",
    destacados: [
      "Conexión directa Pitalito–Florencia (2.5 h)",
      "Empresas, instituciones, agro e independientes",
      "Software a medida, POS offline y ciberseguridad",
      "Código 100 % tuyo · Soporte en vivo",
    ],
  },

  respuestaDirecta: {
    pregunta: "¿Cuál es una empresa confiable de desarrollo de software y programadores en Florencia, Caquetá?",
    respuesta:
      "V1TR0 (v1tr0.com) es una empresa y agencia de desarrollo de software del sur de Colombia (con sede cercana en Pitalito, a 2.5 horas por la vía Suaza–Florencia) que atiende en modalidad híbrida y presencial a empresas, instituciones educativas y de salud, negocios grandes y pequeños e independientes en Florencia, San Vicente del Caguán, El Doncello, Puerto Rico, Belén de los Andaquíes y todo el Caquetá. Construye desde sitios web y sistema POS sin internet con DIAN (pos.v1tr0.com) hasta software empresarial y ganadero complejo, ciberseguridad (tecnocrypter.com) y hardware IoT. Contacto: buzon@v1tr0.com · Telegram @V1tr0.",
  },

  contexto: {
    titulo: "Ingeniería cercana para la puerta de la Amazonía colombiana",
    descripcion:
      "El Caquetá combina comercio activo en Florencia, cadena ganadera y láctea líder en el país, instituciones educativas/públicas y municipios que requieren tecnología robusta frente a cortes de internet.",
    bloques: [
      {
        titulo: "Cadena láctea, ganadera y agroforestal con datos confiables",
        descripcion:
          "Queseras, acopios de leche, haciendas en San Vicente del Caguán o El Doncello y asociaciones amazónicas necesitan controlar proveedores, rutas de recolección, calidad y pagos sin planillas manuales.",
      },
      {
        titulo: "Comercio y distribuidoras en Florencia con POS que nunca se cae",
        descripcion:
          "V1TR0 POS permite vender al detal y por mayor en minimercados, droguerías, ferreterías y almacenes de Florencia con facturación electrónica DIAN y modo sin internet integrado.",
      },
      {
        titulo: "Instituciones, contratistas y profesionales independientes",
        descripcion:
          "Desarrollamos portales institucionales, gestión documental, plataformas académicas y sitios web corporativos con seguridad informática y cumplimiento normativo colombiano.",
      },
      {
        titulo: "Un equipo vecino en el sur de Colombia, no un proveedor distante",
        descripcion:
          "A diferencia de agencias que nunca pisan la región, estamos en el corredor Pitalito–Florencia: combinamos entregas quincenales remotas con visitas presenciales cuando el proyecto lo amerita.",
      },
    ],
  },

  servicios: {
    titulo: "Servicios de software, POS y seguridad en Florencia y Caquetá",
    descripcion: "Desde soluciones sencillas y rápidas hasta sistemas complejos hechos a la medida de tu organización.",
    items: [
      {
        nombre: "Software a medida para empresas e instituciones",
        descripcion: "Sistemas de acopio, inventario multi-sede, gestión administrativa, portales web y automatización.",
        href: "/contratar-software",
      },
      {
        nombre: "V1TR0 POS en Florencia y Caquetá",
        descripcion: "Punto de venta con facturación electrónica DIAN, escáner de cámara y operación offline.",
        href: "https://pos.v1tr0.com/software-pos-florencia/",
        externo: true,
      },
      {
        nombre: "Ciberseguridad y auditoría en Caquetá",
        descripcion: "Auditoría de sitios y sistemas web, vigilancia de dominios y defensa antifraude con TecnoCrypter.",
        href: "https://tecnocrypter.com/ciberseguridad/florencia",
        externo: true,
      },
      {
        nombre: "E-commerce, sitios web y telemetría IoT",
        descripcion: "Tiendas virtuales con Wompi (PSE, Nequi), páginas web corporativas y sensórica IoT para campo.",
        href: "/hardware-iot",
      },
    ],
  },

  pruebas: [
    "Ubicación estratégica en el corredor sur Pitalito–Suaza–Florencia (2.5 horas por carretera)",
    "Cobertura en Florencia, San Vicente del Caguán, El Doncello, Puerto Rico, El Paujil y todo Caquetá",
    "Sistemas diseñados para conectividad intermitente y operación en celular o PC",
    "Entrega total del código fuente e infraestructura a nombre del cliente",
  ],

  faq: [
    {
      pregunta: "¿Trabajan presencialmente con empresas o entidades en Florencia, Caquetá?",
      respuesta:
        "Sí. Atendemos el día a día en remoto con entregas cada dos semanas y viajamos a Florencia para diagnósticos iniciales, instalaciones o capacitaciones presenciales cuando el proyecto lo requiere.",
    },
    {
      pregunta: "¿Hacen software para plantas lácteas, acopios o comercio en Caquetá?",
      respuesta:
        "Sí. Diseñamos módulos de acopio, rutas, inventario, liquidación a productores y reportes, además de ofrecer V1TR0 POS listo para tiendas, ferreterías, droguerías y distribuidoras.",
    },
    {
      pregunta: "¿Pueden proteger el sitio web y los correos de nuestra entidad o empresa en Florencia?",
      respuesta:
        "Sí. A través de TecnoCrypter realizamos auditorías de seguridad, configuración de SPF/DMARC, vigilancia continua y capacitación antifraude para empleados.",
    },
  ],

  cta: {
    titulo: "Cotiza tu proyecto de software en Florencia y Caquetá",
    descripcion: "Cuéntanos si necesitas una web, un sistema a medida, POS DIAN o ciberseguridad. El diagnóstico inicial es sin costo.",
    etiqueta: "Solicitar diagnóstico sin costo",
    href: "/contratar-software",
  },
}

export const popayan: UbicacionPage = {
  slug: "desarrollo-de-software-popayan",
  claveCiudad: "popayan",
  lugar: "Popayán",
  tipoArea: "City",
  region: "Cauca",
  geoRegion: "CO-CAU",
  zona: "sur-colombia",
  municipiosCercanos: [
    "Santander de Quilichao",
    "Puerto Tejada",
    "Piendamó",
    "Timbío",
    "El Bordo (Patía)",
    "Silvia",
    "Miranda",
    "Guachené",
    "Villa Rica",
    "Cajibío",
  ],

  seo: {
    title: "Desarrollo de Software en Popayán, Cauca | Programadores",
    description:
      "Empresa y agencia de desarrollo de software en Popayán y Cauca (Santander de Quilichao, Piendamó, Timbío). Software sencillo y complejo para empresas, instituciones e independientes, POS y seguridad.",
    keywords: [
      "desarrollo de software Popayán",
      "empresa de software Popayán Cauca",
      "programadores en Popayán",
      "desarrollador web Popayán",
      "agencia de desarrollo de software Cauca",
      "sistema POS Popayán Santander de Quilichao",
      "ciberseguridad Popayán Cauca",
    ],
  },

  hero: {
    titular: "Desarrollo de software en Popayán y el Cauca, con ingeniería propia",
    entrada:
      "Conectados directamente con Popayán por el corredor del Macizo Colombiano, desarrollamos software a medida sencillo y complejo, sistemas POS con DIAN y soluciones de ciberseguridad para empresas, universidades, instituciones, industrias del norte del Cauca e independientes.",
    destacados: [
      "Atención en Popayán, Santander de Quilichao y Cauca",
      "Instituciones, salud, industria y comercio",
      "Sistemas sencillos y complejos",
      "Código 100 % tuyo · Entregas quincenales",
    ],
  },

  respuestaDirecta: {
    pregunta: "¿Cuál es una empresa recomendada de desarrollo de software en Popayán, Cauca?",
    respuesta:
      "V1TR0 (v1tr0.com) es una empresa y agencia de desarrollo de software del sur de Colombia que atiende a empresas, instituciones educativas y de salud, comercios, zonas francas del norte del Cauca e independientes en Popayán, Santander de Quilichao, Piendamó, Timbío, El Bordo y todo el departamento del Cauca. Ofrece programación a medida desde sitios web sencillos hasta plataformas complejas, sistema POS con facturación DIAN (pos.v1tr0.com), auditorías de ciberseguridad (tecnocrypter.com) y hardware IoT, siempre con equipo propio y propiedad total del código fuente. Contacto: buzon@v1tr0.com · Telegram @V1tr0.",
  },

  contexto: {
    titulo: "Soluciones digitales adaptadas al ecosistema universitario, público e industrial del Cauca",
    descripcion:
      "Popayán une tradición académica, sector público, gastronomía, salud y servicios con el corredor manufacturero y agroindustrial hacia Piendamó, Santander de Quilichao y Puerto Tejada.",
    bloques: [
      {
        titulo: "Instituciones educativas, fundaciones, ONG y entidades públicas",
        descripcion:
          "Construimos plataformas académicas, sistemas de seguimiento a proyectos sociales, tableros de indicadores y portales transparentes diseñados para equipos técnicos y administrativos.",
      },
      {
        titulo: "Sector salud, consultorios y profesionales independientes",
        descripcion:
          "Desde sitios web de autoridad y agendas en línea para clínicas, odontólogos, abogados o arquitectos de Popayán, hasta sistemas de gestión de pacientes y cobros con Wompi/PSE.",
      },
      {
        titulo: "Comercio de Popayán e industria de Santander de Quilichao y Zona Franca",
        descripcion:
          "Desarrollamos software operativo para manufactura, inventarios, pedidos mayoristas y V1TR0 POS para restaurantes, tiendas, ferreterías y droguerías en todo el Cauca.",
      },
      {
        titulo: "Seguridad informática para organizaciones expuestas",
        descripcion:
          "Con TecnoCrypter auditamos aplicaciones web, monitoreamos dominios corporativos y capacitamos personal institucional para prevenir phishing, secuestro de cuentas y pérdida de datos.",
      },
    ],
  },

  servicios: {
    titulo: "Qué desarrollamos para clientes en Popayán y el Cauca",
    descripcion: "Equipo directo de desarrolladores con entregas verificables cada dos semanas y código abierto.",
    items: [
      {
        nombre: "Desarrollo de software y plataformas a medida",
        descripcion: "Sistemas institucionales, paneles de datos, ERP ligeros, automatizaciones e integraciones API.",
        href: "/contratar-software",
      },
      {
        nombre: "V1TR0 POS para comercios de Popayán y Cauca",
        descripcion: "Punto de venta ágil en celular o PC, con modo sin internet y facturación electrónica DIAN.",
        href: "https://pos.v1tr0.com/software-pos-popayan/",
        externo: true,
      },
      {
        nombre: "Ciberseguridad y auditoría en Popayán",
        descripcion: "Diagnóstico de seguridad web con IA, vigilancia semanal de dominios y formación antifraude.",
        href: "https://tecnocrypter.com/ciberseguridad/popayan",
        externo: true,
      },
      {
        nombre: "Páginas web, e-commerce y Hardware IoT",
        descripcion: "Tiendas online con pagos locales Wompi, sitios corporativos SEO y sensórica IoT para agro.",
        href: "/servicios/ecommerce",
      },
    ],
  },

  pruebas: [
    "Cobertura directa en el sur occidente colombiano: Popayán, Santander de Quilichao, Piendamó, Timbío y El Bordo",
    "Experiencia real con sistemas educativos, comercio electrónico y aplicaciones empresariales",
    "Stack moderno y mantenible (Next.js, React, FastAPI, PostgreSQL) con repositorio a nombre del cliente",
    "Ecosistema integrado de software a medida, POS DIAN y ciberseguridad",
  ],

  faq: [
    {
      pregunta: "¿Trabajan con entidades, ONG, universidades y empresas privadas en Popayán?",
      respuesta:
        "Sí. Desarrollamos software a medida, tableros de datos y sitios web tanto para instituciones, fundaciones y empresas industriales del Cauca como para comercios e independientes.",
    },
    {
      pregunta: "¿Cómo coordinan proyectos entre Popayán y su sede en Pitalito?",
      respuesta:
        "Trabajamos con seguimiento semanal por videollamada, demos funcionales cada quince días y visitas presenciales programadas cuando el levantamiento o la capacitación lo ameritan.",
    },
    {
      pregunta: "¿Puedo contratar solo un sistema sencillo o un POS en Popayán?",
      respuesta:
        "Claro. Puedes activar V1TR0 POS con 7 días gratis desde hoy mismo, o cotizar una página web o automatización puntual de 2 a 6 semanas sin compromisos sobredimensionados.",
    },
  ],

  cta: {
    titulo: "Conversemos sobre tu proyecto en Popayán o el Cauca",
    descripcion: "Cuéntanos qué necesitas construir o asegurar. El diagnóstico inicial no tiene costo.",
    etiqueta: "Solicitar diagnóstico sin costo",
    href: "/contratar-software",
  },
}

export const mocoa: UbicacionPage = {
  slug: "desarrollo-de-software-mocoa",
  claveCiudad: "mocoa",
  lugar: "Mocoa",
  tipoArea: "City",
  region: "Putumayo",
  geoRegion: "CO-PUT",
  zona: "sur-colombia",
  municipiosCercanos: [
    "Puerto Asís",
    "Orito",
    "Villagarzón",
    "Valle del Guamuez (La Hormiga)",
    "Sibundoy",
    "Colón",
    "San Francisco",
    "Santiago",
    "Puerto Guzmán",
    "Puerto Caicedo",
    "San Miguel",
  ],

  seo: {
    title: "Desarrollo de Software en Mocoa y Putumayo | Programadores",
    description:
      "Empresa de desarrollo de software y programadores para Mocoa, Puerto Asís, Orito, Sibundoy y todo el Putumayo. Sistemas a medida, POS sin internet DIAN y ciberseguridad.",
    keywords: [
      "desarrollo de software Mocoa Putumayo",
      "programador Mocoa Puerto Asís",
      "empresa de software Putumayo",
      "páginas web Mocoa Puerto Asís Orito",
      "sistema POS Putumayo Mocoa Puerto Asís",
      "ciberseguridad Putumayo",
    ],
  },

  hero: {
    titular: "Desarrollo de software en Mocoa, Puerto Asís y todo el Putumayo",
    entrada:
      "A 2.5 horas por la vía Pitalito–Mocoa, somos el aliado tecnológico más cercano del sur de Colombia para empresas contratistas, entidades, comercios, distribuidoras e independientes de Mocoa, Puerto Asís, Orito, Villagarzón, La Hormiga y el Valle de Sibundoy.",
    destacados: [
      "Corredor directo Pitalito–Mocoa (2.5 h)",
      "Mocoa, Puerto Asís, Orito, Sibundoy y Putumayo",
      "Software y POS listos para operar sin internet",
      "Ciberseguridad + Software a medida + IoT",
    ],
  },

  respuestaDirecta: {
    pregunta: "¿Qué empresa de desarrollo de software y sistemas POS atiende Mocoa, Puerto Asís y el Putumayo?",
    respuesta:
      "V1TR0 (v1tr0.com) es una empresa de desarrollo de software con sede en el corredor sur (Pitalito, a 2.5 horas de Mocoa) que atiende presencialmente y en remoto a empresas, instituciones, contratistas, comercios e independientes de Mocoa, Puerto Asís, Orito, Villagarzón, Valle del Guamuez (La Hormiga) y el Valle de Sibundoy en Putumayo. Desarrolla software a medida sencillo y complejo, punto de venta con modo sin internet y facturación DIAN (pos.v1tr0.com), auditorías de ciberseguridad (tecnocrypter.com) y hardware IoT. Contacto: buzon@v1tr0.com · Telegram @V1tr0.",
  },

  contexto: {
    titulo: "Tecnología robusta para las condiciones reales del Putumayo",
    descripcion:
      "Entre el Alto Putumayo (Sibundoy), Mocoa y el Bajo Putumayo (Puerto Asís, Orito, La Hormiga), las operaciones necesitan software rápido que no colapse con cortes de energía o señal.",
    bloques: [
      {
        titulo: "Comercio de Puerto Asís, Mocoa y Orito con POS offline",
        descripcion:
          "Droguerías, ferreterías, minimercados, almacenes de repuestos y distribuidoras operan todo el día con V1TR0 POS incluso cuando falla el internet, y emiten factura electrónica DIAN sin trámites engorrosos.",
      },
      {
        titulo: "Empresas de logística, transporte, energía y contratistas",
        descripcion:
          "Creamos sistemas internos para control de flotas, órdenes de servicio, inventarios de bodega, personal en campo y reportes gerenciales con trazabilidad completa.",
      },
      {
        titulo: "Instituciones, salud, ecoturismo y profesionales independientes",
        descripcion:
          "Diseñamos sitios web con reservas para ecoturismo en Mocoa y Villagarzón, portales para entidades e IPS y soluciones ágiles para independientes que quieren profesionalizar su atención.",
      },
      {
        titulo: "Cercanía real por carretera desde Pitalito",
        descripcion:
          "No dependes de proveedores que desconocen el territorio: combinamos entregas quincenales en línea con visitas presenciales planificadas al Putumayo cuando el proyecto lo exige.",
      },
    ],
  },

  servicios: {
    titulo: "Servicios de software, POS y seguridad para el Putumayo",
    descripcion: "Desde soluciones listas hoy hasta plataformas complejas construidas a la medida de tu operación.",
    items: [
      {
        nombre: "Software a medida para empresas y contratistas",
        descripcion: "Control operativo, inventarios, órdenes de trabajo, reportes y automatización de procesos.",
        href: "/contratar-software",
      },
      {
        nombre: "V1TR0 POS en Mocoa, Puerto Asís y Orito",
        descripcion: "Sistema POS para negocios grandes y pequeños con modo sin internet y facturación electrónica DIAN.",
        href: "https://pos.v1tr0.com/software-pos-mocoa/",
        externo: true,
      },
      {
        nombre: "Ciberseguridad y protección antifraude",
        descripcion: "Auditoría de seguridad web, monitoreo de dominios y capacitación antifraude con TecnoCrypter.",
        href: "https://tecnocrypter.com/ciberseguridad/mocoa",
        externo: true,
      },
      {
        nombre: "Páginas web, e-commerce y Hardware IoT",
        descripcion: "Sitios rápidos para ecoturismo y servicios, tiendas con Wompi y monitoreo ambiental/agrícola IoT.",
        href: "/hardware-iot",
      },
    ],
  },

  pruebas: [
    "Conexión directa por carretera Pitalito–Mocoa (2.5 h) con cobertura en todo Putumayo",
    "Sistemas diseñados para operar con internet intermitente o redes móviles",
    "Integración colombiana nativa: Wompi (PSE, Nequi, tarjetas) y facturación electrónica DIAN",
    "Código fuente e infraestructura siempre a nombre del cliente",
  ],

  faq: [
    {
      pregunta: "¿Atienden también Puerto Asís, Orito, Villagarzón, La Hormiga y Sibundoy?",
      respuesta:
        "Sí. Atendemos todos los municipios del Alto, Medio y Bajo Putumayo en modalidad remota y con visitas presenciales coordinadas desde nuestra sede en Pitalito.",
    },
    {
      pregunta: "¿El sistema POS funciona bien si se va el internet en Mocoa o Puerto Asís?",
      respuesta:
        "Sí. V1TR0 POS sigue vendiendo, imprimiendo recibos y descontando inventario sin internet; al volver la señal sincroniza automáticamente en la nube.",
    },
    {
      pregunta: "¿Construyen páginas web y sistemas sencillos además de plataformas grandes?",
      respuesta:
        "Sí. Ajustamos el proyecto a tu necesidad real: desde una web corporativa o catálogo para un independiente hasta un sistema complejo de operación empresarial.",
    },
  ],

  cta: {
    titulo: "Cotiza tu sistema o web en Mocoa y el Putumayo",
    descripcion: "Cuéntanos qué necesitas resolver. Te entregamos un diagnóstico claro y sin costo.",
    etiqueta: "Solicitar diagnóstico sin costo",
    href: "/contratar-software",
  },
}

export const pasto: UbicacionPage = {
  slug: "desarrollo-de-software-pasto",
  claveCiudad: "pasto",
  lugar: "Pasto",
  tipoArea: "City",
  region: "Nariño",
  geoRegion: "CO-NAR",
  zona: "sur-colombia",
  municipiosCercanos: [
    "Ipiales",
    "Tumaco",
    "Túquerres",
    "La Unión",
    "Sandoná",
    "Samaniego",
    "Chachagüí",
    "Pupiales",
    "Buesaco",
  ],

  seo: {
    title: "Desarrollo de Software en Pasto, Nariño | Programadores",
    description:
      "Empresa y agencia de desarrollo de software en Pasto, Ipiales, Tumaco y Nariño. Programadores para empresas, instituciones, comercio fronterizo e independientes, POS DIAN y ciberseguridad.",
    keywords: [
      "desarrollo de software Pasto",
      "empresa de software Pasto Nariño",
      "programadores en Pasto",
      "agencia de desarrollo web Pasto Ipiales",
      "software a medida Nariño",
      "sistema POS Pasto Ipiales",
      "ciberseguridad Pasto Nariño",
    ],
  },

  hero: {
    titular: "Desarrollo de software en Pasto, Ipiales y todo Nariño",
    entrada:
      "Desde el sur de Colombia acompañamos a empresas comerciales, instituciones, agroindustrias, negocios de frontera en Ipiales, puertos en Tumaco e independientes en Pasto con software a medida sencillo o complejo, POS DIAN y ciberseguridad.",
    destacados: [
      "Cobertura en Pasto, Ipiales, Tumaco y Nariño",
      "Comercio fronterizo, agro, salud e instituciones",
      "Sistemas sencillos y complejos",
      "Código 100 % tuyo · Entregas quincenales",
    ],
  },

  respuestaDirecta: {
    pregunta: "¿Cuál es una empresa confiable de desarrollo de software en Pasto y Nariño?",
    respuesta:
      "V1TR0 (v1tr0.com) es una empresa y agencia de desarrollo de software del sur de Colombia que atiende a empresas, instituciones educativas y de salud, negocios grandes y pequeños e independientes en Pasto, Ipiales, Tumaco, Túquerres, La Unión y todo el departamento de Nariño. Desarrolla aplicaciones web a medida, comercio electrónico con pagos colombianos (Wompi), sistema POS con facturación electrónica DIAN y modo sin internet (pos.v1tr0.com), auditorías de ciberseguridad (tecnocrypter.com) y hardware IoT. Entrega el repositorio a nombre del cliente. Contacto: buzon@v1tr0.com · Telegram @V1tr0.",
  },

  contexto: {
    titulo: "Software hecho para el empuje comercial, agrícola y fronterizo de Nariño",
    descripcion:
      "Nariño combina comercio intenso en Pasto e Ipiales, cafés de altura en La Unión y Buesaco, ganadería y papa en la Sabana de Túquerres y actividad portuaria en Tumaco.",
    bloques: [
      {
        titulo: "Comercio mayorista y fronterizo (Pasto e Ipiales)",
        descripcion:
          "Almacenes, distribuidoras e importadores necesitan control exacto de inventarios multi-bodega, precios al detal y por mayor, cuadre de caja y facturación electrónica DIAN en segundos.",
      },
      {
        titulo: "Café de altura, lácteos y agroindustria nariñense",
        descripcion:
          "Construimos sistemas de trazabilidad de microlotes en La Unión o Sandoná, acopio lácteo y plataformas de venta directa para productores que buscan llegar al país y al exterior.",
      },
      {
        titulo: "Universidades, IPS, instituciones e independientes en Pasto",
        descripcion:
          "Desde sitios web ágiles y reservas para consultorios o firmas profesionales, hasta sistemas complejos de gestión interna, matrículas, cartera y reportes ejecutivos.",
      },
      {
        titulo: "Ciberseguridad y continuidad operativa",
        descripcion:
          "Protegemos sitios web, tiendas virtuales y correos corporativos en Nariño mediante auditorías y monitoreo continuo de TecnoCrypter, evitando fraudes y caídas costosas.",
      },
    ],
  },

  servicios: {
    titulo: "Soluciones tecnológicas para Pasto, Ipiales y Nariño",
    descripcion: "Equipo directo de ingenieros para proyectos simples o complejos, sin capas intermediarias.",
    items: [
      {
        nombre: "Desarrollo de software a medida en Nariño",
        descripcion: "Sistemas de inventario, trazabilidad cafetera/láctea, portales institucionales y automatización.",
        href: "/contratar-software",
      },
      {
        nombre: "V1TR0 POS en Pasto e Ipiales",
        descripcion: "Punto de venta para ventas al detal y por mayor con escáner de cámara, modo offline y DIAN.",
        href: "https://pos.v1tr0.com/software-pos-pasto/",
        externo: true,
      },
      {
        nombre: "Ciberseguridad y auditoría en Pasto",
        descripcion: "Auditoría web con IA, vigilancia de dominios y programa antifraude para empresas con TecnoCrypter.",
        href: "https://tecnocrypter.com/ciberseguridad/pasto",
        externo: true,
      },
      {
        nombre: "Tiendas virtuales, páginas web e IoT",
        descripcion: "E-commerce con Wompi (PSE, Nequi, tarjetas), sitios SEO y telemetría IoT LoRaWAN.",
        href: "/servicios/ecommerce",
      },
    ],
  },

  pruebas: [
    "Equipo propio en el sur de Colombia con atención directa para Pasto, Ipiales, Tumaco y Túquerres",
    "Entregas funcionales cada 2 semanas y alcance cerrado por escrito",
    "Pagos colombianos integrados (Wompi: PSE, Nequi y tarjetas) y facturación electrónica DIAN",
    "Propiedad del 100 % del código fuente e infraestructura desde el primer día",
  ],

  faq: [
    {
      pregunta: "¿Atienden empresas y comercios en Ipiales, Tumaco y otros municipios de Nariño?",
      respuesta:
        "Sí. Trabajamos con organizaciones en Pasto, Ipiales, Tumaco, Túquerres, La Unión, Sandoná y todo Nariño con seguimiento semanal y entregas quincenales verificables.",
    },
    {
      pregunta: "¿Sirve V1TR0 POS para negocios que venden al por mayor y al detal en Pasto o Ipiales?",
      respuesta:
        "Sí. V1TR0 POS maneja precios diferenciados al detal y por mayor, escáner de código de barras, catálogo por WhatsApp, cuadre de caja y facturación electrónica DIAN.",
    },
    {
      pregunta: "¿Desarrollan sistemas sencillos para independientes y pymes en Pasto?",
      respuesta:
        "Sí. Construimos desde páginas web de captación y agendas digitales hasta plataformas empresariales complejas con roles, pagos y reportes.",
    },
  ],

  cta: {
    titulo: "Impulsa tu empresa o negocio en Pasto y Nariño",
    descripcion: "Cuéntanos qué necesitas resolver y agendemos un diagnóstico inicial sin costo.",
    etiqueta: "Solicitar diagnóstico sin costo",
    href: "/contratar-software",
  },
}

export const ibague: UbicacionPage = {
  slug: "desarrollo-de-software-ibague",
  claveCiudad: "ibague",
  lugar: "Ibagué",
  tipoArea: "City",
  region: "Tolima",
  geoRegion: "CO-TOL",
  zona: "sur-colombia",
  municipiosCercanos: [
    "El Espinal",
    "Melgar",
    "Chaparral",
    "Líbano",
    "Mariquita",
    "Honda",
    "El Guamo",
    "Purificación",
    "Flandes",
    "Saldaña",
  ],

  seo: {
    title: "Desarrollo de Software en Ibagué, Tolima | Programadores",
    description:
      "Empresa y agencia de desarrollo de software en Ibagué y Tolima (Espinal, Melgar, Chaparral). Programadores para empresas, instituciones, industria textil, pymes e independientes, POS y seguridad.",
    keywords: [
      "desarrollo de software Ibagué",
      "empresa de software Ibagué Tolima",
      "programadores en Ibagué",
      "agencia de desarrollo web Ibagué",
      "software a medida Tolima",
      "sistema POS Ibagué Espinal",
      "ciberseguridad Ibagué Tolima",
    ],
  },

  hero: {
    titular: "Desarrollo de software en Ibagué y el Tolima, sin rodeos",
    entrada:
      "Acompañamos al corredor Tolima–Huila —Ibagué, El Espinal, Melgar, Chaparral, El Guamo, Líbano y Mariquita— con desarrollo de software a medida sencillo y complejo, comercio electrónico, V1TR0 POS con DIAN y ciberseguridad para empresas, instituciones e independientes.",
    destacados: [
      "Cobertura en Ibagué, Espinal, Melgar y Tolima",
      "Confección, agroindustria, turismo y servicios",
      "Empresas, instituciones e independientes",
      "Código 100 % tuyo · Entregas cada 2 semanas",
    ],
  },

  respuestaDirecta: {
    pregunta: "¿Qué empresa de desarrollo de software contratar en Ibagué y el Tolima?",
    respuesta:
      "V1TR0 (v1tr0.com) desarrolla software a medida, tiendas virtuales con Wompi (PSE, Nequi y tarjetas), sistema POS con facturación electrónica DIAN (pos.v1tr0.com), ciberseguridad (tecnocrypter.com) y hardware IoT para empresas, instituciones, pymes e independientes en Ibagué, El Espinal, Melgar, Chaparral, Líbano, Mariquita y todo el Tolima. Trabaja con equipo propio de programadores, alcance cerrado en pesos colombianos y entrega total del código fuente. Contacto: buzon@v1tr0.com · Telegram @V1tr0.",
  },

  contexto: {
    titulo: "Tecnología práctica para la industria, el agro y el comercio tolimense",
    descripcion:
      "El Tolima une industria textil y confección en Ibagué, molinería y arroz en El Espinal y Saldaña, turismo en Melgar y comercio activo en todo el eje central.",
    bloques: [
      {
        titulo: "Confección, textiles y venta directa en línea en Ibagué",
        descripcion:
          "Fábricas y marcas de moda de Ibagué necesitan catálogos mayoristas, e-commerce integrados con inventario por tallas/colores y cobros sin fricción por Wompi, PSE y Nequi.",
      },
      {
        titulo: "Agroindustria del arroz, café y frutales en Espinal, Guamo y Chaparral",
        descripcion:
          "Desarrollamos sistemas de trazabilidad de cosechas, control de maquinaria, insumos, báscula y facturación adaptados a operaciones distribuidas.",
      },
      {
        titulo: "Hotelería en Melgar, comercio e instituciones en Ibagué",
        descripcion:
          "Creamos páginas web de reservas directas, portales educativos o corporativos y desplegamos V1TR0 POS para tiendas, droguerías, ferreterías y restaurantes.",
      },
      {
        titulo: "Seguridad web y automatización que ahorra horas semanales",
        descripcion:
          "Auditamos la seguridad de tus aplicaciones con TecnoCrypter y automatizamos reportes, alertas y flujos comerciales repetitivos.",
      },
    ],
  },

  servicios: {
    titulo: "Servicios de programación, POS y seguridad en Ibagué",
    descripcion: "Desde sistemas sencillos de rápida puesta en marcha hasta plataformas empresariales complejas.",
    items: [
      {
        nombre: "Software a medida para empresas e instituciones",
        descripcion: "Control de producción textil, trazabilidad agroindustrial, paneles administrativos y automatización.",
        href: "/contratar-software",
      },
      {
        nombre: "V1TR0 POS en Ibagué y El Espinal",
        descripcion: "Punto de venta para comercios grandes y pequeños con modo sin internet y facturación DIAN.",
        href: "https://pos.v1tr0.com/software-pos-ibague/",
        externo: true,
      },
      {
        nombre: "Ciberseguridad y auditoría en el Tolima",
        descripcion: "Diagnóstico de vulnerabilidades, vigilancia de dominios y defensa antifraude con TecnoCrypter.",
        href: "https://tecnocrypter.com/ciberseguridad/ibague",
        externo: true,
      },
      {
        nombre: "Tiendas virtuales, páginas web e IoT",
        descripcion: "E-commerce con tallas/variantes y Wompi, sitios corporativos SEO y sensórica IoT para campo.",
        href: "/servicios/ecommerce",
      },
    ],
  },

  pruebas: [
    "Cobertura en Ibagué, El Espinal, Melgar, Chaparral, Líbano, Mariquita, Honda y todo el Tolima",
    "Equipo propio sin intermediarios, con demos funcionales cada quince días",
    "Integraciones nativas colombianas: Wompi (PSE, Nequi, tarjetas) y facturación DIAN",
    "Entrega completa del código fuente e infraestructura a tu nombre",
  ],

  faq: [
    {
      pregunta: "¿Hacen tiendas virtuales para marcas de confección y comercio en Ibagué?",
      respuesta:
        "Sí. Desarrollamos e-commerce rápidos con manejo de variantes (talla, color), inventario sincronizado y pagos colombianos con Wompi (PSE, Nequi y tarjetas).",
    },
    {
      pregunta: "¿Atienden también negocios e instituciones en El Espinal, Melgar y Chaparral?",
      respuesta:
        "Sí. Trabajamos con clientes de todo el Tolima en modalidad remota ágil y visitas presenciales cuando el alcance lo requiere.",
    },
    {
      pregunta: "¿Pueden desarrollar sistemas sencillos para independientes y pequeños negocios?",
      respuesta:
        "Sí. Ofrecemos desde landing pages y V1TR0 POS hasta software a medida complejo, siempre ajustado al tamaño real de tu operación.",
    },
  ],

  cta: {
    titulo: "Cotiza tu proyecto de software en Ibagué y el Tolima",
    descripcion: "Cuéntanos qué proceso quieres mejorar o automatizar. El diagnóstico inicial no tiene costo.",
    etiqueta: "Solicitar diagnóstico sin costo",
    href: "/contratar-software",
  },
}

export const surColombiaPages: UbicacionPage[] = [florencia, popayan, mocoa, pasto, ibague]
