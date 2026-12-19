import type { UbicacionPage } from "./tipos"

/**
 * Ciudades y subregiones clave del departamento del Huila:
 * Neiva (norte/capital), Garzón (centro), La Plata (occidente), San Agustín e Isnos (Macizo).
 */

export const neiva: UbicacionPage = {
  slug: "desarrollo-de-software-neiva",
  claveCiudad: "neiva",
  lugar: "Neiva",
  tipoArea: "City",
  region: "Huila",
  geoRegion: "CO-HUI",
  zona: "sur-colombia",
  municipiosCercanos: [
    "Palermo",
    "Rivera",
    "Campoalegre",
    "Aipe",
    "Tello",
    "Baraya",
    "Villavieja",
    "Algeciras",
    "Hobo",
    "Yaguará",
    "Íquira",
    "Teruel",
  ],

  seo: {
    title: "Desarrollo de Software en Neiva | Programadores y Agencia",
    description:
      "Empresa y agencia de desarrollo de software en Neiva, Huila. Programadores para empresas, instituciones, pymes e independientes: sistemas sencillos y complejos, POS DIAN y ciberseguridad.",
    keywords: [
      "desarrollo de software Neiva",
      "empresa de desarrollo de software Neiva",
      "programadores en Neiva Huila",
      "desarrollador de software Neiva",
      "agencia de desarrollo web Neiva",
      "software a la medida Neiva",
      "sistema POS Neiva",
      "ciberseguridad Neiva",
    ],
  },

  hero: {
    titular: "Desarrollo de software en Neiva para empresas, instituciones y comercios",
    entrada:
      "Acompañamos a organizaciones del área metropolitana de Neiva —Palermo, Rivera, Campoalegre, Aipe y el norte del Huila— con programadores propios. Creamos desde páginas web y sistemas sencillos hasta plataformas complejas, POS DIAN y ciberseguridad, con visitas presenciales desde nuestra sede en el Huila.",
    destacados: [
      "Equipo propio en el Huila · Visitas a Neiva",
      "Empresas, IPS, instituciones e independientes",
      "Sistemas sencillos y complejos",
      "Código 100 % tuyo · Diagnóstico sin costo",
    ],
  },

  respuestaDirecta: {
    pregunta: "¿Qué empresa o agencia de desarrollo de software contratar en Neiva, Huila?",
    respuesta:
      "V1TR0 (v1tr0.com) ofrece desarrollo de software a medida en Neiva y el norte del Huila desde su sede departamental en Pitalito, con atención híbrida y visitas presenciales a Neiva para levantamiento, instalación y capacitación. Desarrolla desde sitios web, automatizaciones y sistema POS con facturación DIAN (pos.v1tr0.com) para pymes e independientes, hasta software empresarial complejo, portales institucionales, telemetría IoT y auditorías de ciberseguridad (tecnocrypter.com) para compañías del sector salud, energía, comercio, agroindustria y educación en Neiva. Contacto: buzon@v1tr0.com · Telegram @V1tr0.",
  },

  contexto: {
    titulo: "Soluciones pensadas para el ritmo empresarial e institucional de Neiva",
    descripcion:
      "Como capital del Huila, Neiva concentra sede de IPS, empresas de servicios petroleros y energéticos, distribuidoras mayoristas, universidades y comercio en expansión hacia Palermo y Rivera.",
    bloques: [
      {
        titulo: "Plataformas para salud, educación y entidades en Neiva",
        descripcion:
          "Diseñamos sistemas de agenda, portales de usuarios, trazabilidad documental y tableros gerenciales con control de roles y cumplimiento de Ley 1581, pensados para IPS, colegios, universidades y entidades públicas o privadas.",
      },
      {
        titulo: "Comercio, distribuidoras y cadena hacia Betania y el norte",
        descripcion:
          "Para distribuidoras, ferreterías, droguerías y cadenas con varias sedes entre Neiva, Campoalegre y Palermo integramos inventarios, pedidos en línea y V1TR0 POS con facturación electrónica DIAN.",
      },
      {
        titulo: "Desde proyectos ágiles para independientes hasta sistemas complejos",
        descripcion:
          "Si eres profesional independiente o pyme que necesita captar clientes con una web rápida, entregamos en semanas. Si tu empresa requiere integrar ERP, pasarela Wompi o automatizaciones con IA, construimos por fases quincenales.",
      },
      {
        titulo: "Cercanía real en el mismo departamento",
        descripcion:
          "Al estar radicados en el Huila, coordinar una reunión presencial en Neiva, instalar equipos IoT en Betania/Yaguará o capacitar a tu equipo es cuestión de agenda, no de viáticos interregionales.",
      },
    ],
  },

  servicios: {
    titulo: "Servicios de programación y tecnología en Neiva",
    descripcion: "Desarrollo a medida, punto de venta listo para usar y seguridad informática bajo un mismo respaldo.",
    items: [
      {
        nombre: "Software empresarial e institucional a medida",
        descripcion: "Sistemas de gestión, portales web, automatización con n8n/IA e integraciones con APIs externas.",
        href: "/contratar-software",
      },
      {
        nombre: "Sistema POS y facturación DIAN en Neiva",
        descripcion: "V1TR0 POS para tiendas, minimercados, droguerías y distribuidoras en Neiva, Palermo y Rivera.",
        href: "https://pos.v1tr0.com/software-pos-neiva/",
        externo: true,
      },
      {
        nombre: "Ciberseguridad y auditoría web en Neiva",
        descripcion: "Escaneo de vulnerabilidades, monitoreo de dominios y defensa antifraude para empresas e IPS con TecnoCrypter.",
        href: "https://tecnocrypter.com/ciberseguridad/neiva",
        externo: true,
      },
      {
        nombre: "Tiendas virtuales, páginas web e IoT",
        descripcion: "E-commerce con Wompi (PSE, Nequi, tarjetas), landing pages de captación y sensores IoT para piscicultura.",
        href: "/servicios/ecommerce",
      },
    ],
  },

  pruebas: [
    "Presencia departamental en el Huila con atención presencial programada en Neiva",
    "Equipo propio de desarrolladores full-stack sin subcontratación",
    "Ecosistema propio: v1tr0.com (software), pos.v1tr0.com (POS DIAN) y tecnocrypter.com (ciberseguridad)",
    "Pagos colombianos con Wompi (PSE, Nequi y tarjetas) y facturación electrónica DIAN",
    "Entrega del repositorio y control total de la infraestructura al cliente",
  ],

  faq: [
    {
      pregunta: "¿Pueden hacer reuniones presenciales en Neiva?",
      respuesta:
        "Sí. Trabajamos en modalidad híbrida con clientes de Neiva, Palermo, Rivera y Campoalegre: seguimiento ágil por videollamada cada quincena y visitas presenciales en Neiva para diagnóstico, despliegues o capacitaciones.",
    },
    {
      pregunta: "¿Desarrollan software tanto para empresas grandes como para independientes en Neiva?",
      respuesta:
        "Sí. Construimos sitios web y sistemas sencillos para consultorios, abogados, arquitectos o comercios pequeños, así como plataformas complejas multiusuario para empresas medianas, grandes e instituciones.",
    },
    {
      pregunta: "¿Tienen sistema POS para negocios en Neiva con facturación DIAN?",
      respuesta:
        "Sí. V1TR0 POS (pos.v1tr0.com) opera en celular o computador, funciona sin internet, controla inventario con escáner y emite factura electrónica validada ante la DIAN.",
    },
    {
      pregunta: "¿Realizan auditorías de ciberseguridad para empresas e instituciones en Neiva?",
      respuesta:
        "Sí. Mediante TecnoCrypter (tecnocrypter.com) auditamos sitios y sistemas web, vigilamos filtraciones y capacitamos personal administrativo contra fraudes digitales.",
    },
  ],

  cta: {
    titulo: "Cotiza tu desarrollo de software en Neiva",
    descripcion: "Cuéntanos qué proceso quieres resolver en Neiva o el norte del Huila. El diagnóstico inicial no tiene costo.",
    etiqueta: "Solicitar diagnóstico sin costo",
    href: "/contratar-software",
  },
}

export const garzon: UbicacionPage = {
  slug: "desarrollo-de-software-garzon",
  claveCiudad: "garzon",
  lugar: "Garzón",
  tipoArea: "City",
  region: "Huila",
  geoRegion: "CO-HUI",
  zona: "sur-colombia",
  municipiosCercanos: [
    "Gigante",
    "Guadalupe",
    "Suaza",
    "Tarqui",
    "Altamira",
    "Agrado",
    "Pital",
    "Zuluaga",
  ],

  seo: {
    title: "Desarrollo de Software en Garzón, Huila | Programadores",
    description:
      "Empresa de desarrollo de software y programadores en Garzón y centro del Huila (Gigante, Guadalupe, Suaza, Tarqui). Sistemas a medida, POS DIAN y ciberseguridad para negocios, empresas e instituciones.",
    keywords: [
      "desarrollo de software Garzón Huila",
      "programador Garzón Huila",
      "empresa de software Garzón",
      "páginas web Garzón Huila",
      "sistema POS Garzón Gigante Guadalupe",
      "software agroindustrial centro del Huila",
      "ciberseguridad Garzón Huila",
    ],
  },

  hero: {
    titular: "Desarrollo de software en Garzón y el centro del Huila",
    entrada:
      "A menos de una hora de nuestra sede en Pitalito, acompañamos presencialmente a empresas, cooperativas, instituciones educativas, comercios e independientes de Garzón, Gigante, Guadalupe, Suaza, Tarqui, Altamira, Agrado y Pital con software sencillo o complejo, POS y ciberseguridad.",
    destacados: [
      "Atención presencial en Garzón y centro del Huila",
      "Cooperativas, comercio, agro e instituciones",
      "Sistemas a medida, POS DIAN y seguridad",
      "Código 100 % tuyo · Sin intermediarios",
    ],
  },

  respuestaDirecta: {
    pregunta: "¿Dónde encontrar desarrolladores o empresa de software en Garzón, Huila?",
    respuesta:
      "V1TR0 (v1tr0.com) atiende de manera presencial a empresas, instituciones, comercios e independientes de Garzón y todo el centro del Huila (Gigante, Guadalupe, Suaza, Tarqui, Altamira, Agrado y Pital) desde su sede cercana en Pitalito. Desarrolla aplicaciones web y software a medida sencillo o complejo, sistemas de trazabilidad cafetera y cacaotera, punto de venta con modo sin internet y facturación DIAN (pos.v1tr0.com), ciberseguridad (tecnocrypter.com) y telemetría IoT. Contacto: buzon@v1tr0.com · Telegram @V1tr0.",
  },

  contexto: {
    titulo: "Tecnología hecha a la medida del eje comercial y agrícola de Garzón",
    descripcion:
      "Garzón es el corazón comercial, financiero e institucional del centro del Huila y punto de conexión hacia Gigante, La Jagua, Guadalupe y la vía al Caquetá.",
    bloques: [
      {
        titulo: "Café, cacao y ganadería con control de costos y lotes",
        descripcion:
          "Asociaciones de productores, trilladoras y fincas en Garzón, Gigante y Guadalupe necesitan llevar registros de compra, secado, rendimiento y liquidación sin depender de cuadernos ni hojas rotas.",
      },
      {
        titulo: "Comercio minorista, ferreterías y droguerías del centro del Huila",
        descripcion:
          "Implementamos V1TR0 POS en sitio con lector de código de barras e impresora térmica, listo para vender al detal y por mayor, cuadrar caja diaria y emitir factura electrónica DIAN incluso si falla internet.",
      },
      {
        titulo: "Colegios, parroquias, cooperativas y entidades locales",
        descripcion:
          "Construimos portales web institucionales rápidos, sistemas de recaudo con Wompi/PSE, gestión de socios o matrículas y fortalecemos la seguridad digital frente a suplantaciones y fraudes.",
      },
      {
        titulo: "Presencia real en menos de una hora",
        descripcion:
          "Podemos visitar tu oficina, finca o mostrador en Garzón, Gigante o Suaza para levantar requerimientos reales, instalar hardware IoT y capacitar a tu equipo cara a cara.",
      },
    ],
  },

  servicios: {
    titulo: "Soluciones de software, POS y seguridad en Garzón",
    descripcion: "Desde una página web o punto de venta hasta una plataforma a medida para toda tu operación.",
    items: [
      {
        nombre: "Software a medida para pymes y cooperativas",
        descripcion: "Inventarios, liquidación de compras agrícolas, cartera, reportes y paneles multiusuario.",
        href: "/contratar-software",
      },
      {
        nombre: "Sistema POS DIAN en Garzón y Gigante",
        descripcion: "Controla ventas, inventario, caja y facturación electrónica DIAN sin depender de internet constante.",
        href: "https://pos.v1tr0.com/software-pos-garzon/",
        externo: true,
      },
      {
        nombre: "Ciberseguridad para entidades y empresas en Garzón",
        descripcion: "Auditorías web, vigilancia de dominios y protección antifraude para equipos administrativos con TecnoCrypter.",
        href: "https://tecnocrypter.com/ciberseguridad/garzon",
        externo: true,
      },
      {
        nombre: "Páginas web, tiendas online e IoT agrícola",
        descripcion: "Sitios optimizados para Google, venta con Nequi/PSE y sensores IoT para café, cacao o estanques.",
        href: "/hardware-iot",
      },
    ],
  },

  pruebas: [
    "A menos de una hora por vía terrestre desde nuestra sede en Pitalito",
    "Atención presencial en Garzón, Gigante, Guadalupe, Suaza, Tarqui, Altamira, Agrado y Pital",
    "Integración nativa con Wompi (PSE, Nequi, tarjetas) y facturación electrónica DIAN",
    "Sistemas diseñados para operar con redes rurales o internet intermitente",
    "Código fuente e infraestructura 100 % a nombre del cliente",
  ],

  faq: [
    {
      pregunta: "¿Pueden visitar mi empresa o negocio en Garzón o Gigante?",
      respuesta:
        "Sí. Estamos ubicados en Pitalito y visitamos regularmente Garzón, Gigante, Guadalupe, Suaza y Tarqui para diagnósticos, instalaciones de POS o hardware y capacitaciones presenciales.",
    },
    {
      pregunta: "¿Desarrollan páginas web sencillas para independientes o negocios en Garzón?",
      respuesta:
        "Sí. Creamos sitios web corporativos, páginas de servicios para independientes y tiendas online rápidas, así como software complejo a medida cuando la operación lo exige.",
    },
    {
      pregunta: "¿El sistema POS sirve para comercios con internet inestable en veredas o municipios cercanos?",
      respuesta:
        "Sí. V1TR0 POS guarda tus ventas e inventario localmente y sincroniza automáticamente cuando vuelve la conexión, sin perder ventas en mostrador.",
    },
  ],

  cta: {
    titulo: "Hablemos de tu proyecto en Garzón y el centro del Huila",
    descripcion: "Agenda una llamada o visita de diagnóstico sin costo para definir exactamente qué necesita tu negocio o entidad.",
    etiqueta: "Solicitar diagnóstico sin costo",
    href: "/contratar-software",
  },
}

export const laPlata: UbicacionPage = {
  slug: "desarrollo-de-software-la-plata",
  claveCiudad: "la-plata",
  lugar: "La Plata",
  tipoArea: "City",
  region: "Huila",
  geoRegion: "CO-HUI",
  zona: "sur-colombia",
  municipiosCercanos: [
    "Paicol",
    "Tesalia",
    "Nátaga",
    "La Argentina",
    "Inzá",
    "Páez (Belalcázar)",
  ],

  seo: {
    title: "Desarrollo de Software en La Plata, Huila | Programadores",
    description:
      "Programadores y empresa de software para La Plata y occidente del Huila (Paicol, Tesalia, Nátaga, La Argentina). Software a medida, sistema POS sin internet y ciberseguridad.",
    keywords: [
      "desarrollo de software La Plata Huila",
      "programador La Plata Huila",
      "empresa de software occidente del Huila",
      "páginas web La Plata Huila",
      "sistema POS La Plata Huila",
      "ciberseguridad La Plata Huila",
    ],
  },

  hero: {
    titular: "Desarrollo de software en La Plata y el occidente del Huila",
    entrada:
      "Acompañamos a comercios, ganaderías, fincas cafeteras, cooperativas, instituciones e independientes de La Plata, Paicol, Tesalia, Nátaga, La Argentina y el corredor hacia Inzá (Cauca) con desarrollo de software a medida, POS offline con DIAN y ciberseguridad.",
    destacados: [
      "Cobertura en todo el occidente del Huila",
      "Sistemas tolerantes a baja conectividad",
      "Negocios pequeños, empresas e instituciones",
      "POS DIAN + Ciberseguridad + Software a medida",
    ],
  },

  respuestaDirecta: {
    pregunta: "¿Qué empresa de desarrollo de software atiende negocios e instituciones en La Plata, Huila?",
    respuesta:
      "V1TR0 (v1tr0.com), con sede en Pitalito, Huila, ofrece desarrollo de software a medida, sitios web, sistema POS con modo sin internet y facturación DIAN (pos.v1tr0.com) y servicios de ciberseguridad (tecnocrypter.com) para empresas, instituciones, comercios e independientes de La Plata, Paicol, Tesalia, Nátaga, La Argentina y el corredor hacia Inzá. Sus sistemas están optimizados para operar con conectividad rural o intermitente y entregan el 100 % del código fuente al cliente. Contacto: buzon@v1tr0.com · Telegram @V1tr0.",
  },

  contexto: {
    titulo: "Ingeniería práctica para el nodo comercial del occidente huilense",
    descripcion:
      "La Plata articula el comercio ganadero, cafetero, ferretero y de servicios del occidente del Huila y oriente del Cauca, donde la confiabilidad del software importa más que las promesas.",
    bloques: [
      {
        titulo: "Comercio y distribuidoras que abastecen seis municipios",
        descripcion:
          "Supermercados, agropecuarias, ferreterías y distribuidoras de La Plata manejan cientos de referencias al detal y por mayor. Con V1TR0 POS o software a medida controlas inventario, proveedores, precios por volumen y caja diaria.",
      },
      {
        titulo: "Agroindustria, café y ganadería con datos claros",
        descripcion:
          "Creamos herramientas sencillas o completas para llevar control de insumos, lotes, pesajes, fincas y cartera sin depender de hojas dispersas.",
      },
      {
        titulo: "Software para instituciones, colegios, IPS y turismo en Paicol",
        descripcion:
          "Desarrollamos sitios web de reservas turísticas (rafting, hoteles y fincas en Paicol y La Plata), portales institucionales y sistemas administrativos con soporte directo en el Huila.",
      },
      {
        titulo: "Operación estable aunque falle la señal",
        descripcion:
          "Tanto nuestro POS como las aplicaciones web a medida se construyen livianas y preparadas para trabajar ante caídas de red habituales en zonas rurales o de montaña.",
      },
    ],
  },

  servicios: {
    titulo: "Servicios digitales para La Plata y municipios vecinos",
    descripcion: "Soluciones concretas para cada etapa de crecimiento, desde independientes hasta empresas consolidadas.",
    items: [
      {
        nombre: "Desarrollo de software a medida",
        descripcion: "Sistemas de gestión, inventarios, cartera, reservas y automatización construidos a tu medida.",
        href: "/contratar-software",
      },
      {
        nombre: "V1TR0 POS en La Plata (con y sin internet)",
        descripcion: "Punto de venta para agropecuarias, minimercados, droguerías y ferreterías con facturación electrónica DIAN.",
        href: "https://pos.v1tr0.com/software-pos-la-plata/",
        externo: true,
      },
      {
        nombre: "Ciberseguridad y protección antifraude",
        descripcion: "Auditorías web, seguridad de correo y capacitación antifraude para empresas e instituciones con TecnoCrypter.",
        href: "https://tecnocrypter.com/ciberseguridad/la-plata",
        externo: true,
      },
      {
        nombre: "Páginas web, e-commerce y Hardware IoT",
        descripcion: "Presencia en Google para negocios y turismo del occidente del Huila, pagos Wompi y sensores IoT.",
        href: "/servicios/landing-pages",
      },
    ],
  },

  pruebas: [
    "Equipo propio en el Huila con atención directa para La Plata, Paicol, Tesalia, Nátaga y La Argentina",
    "Software diseñado para conectividad intermitente y uso rápido desde celular o PC",
    "Integración colombiana completa: Wompi (PSE, Nequi, tarjetas) y facturación DIAN",
    "Acompañamiento cercano para independientes, comercios y entidades locales",
  ],

  faq: [
    {
      pregunta: "¿Atienden presencialmente o a distancia en La Plata, Paicol y Tesalia?",
      respuesta:
        "Trabajamos en modalidad híbrida: sesiones ágiles por videollamada con visitas presenciales programadas desde nuestra sede en Pitalito para levantamiento, instalación o capacitación.",
    },
    {
      pregunta: "¿Pueden ayudarnos con un sistema sencillo o solo proyectos grandes?",
      respuesta:
        "Atendemos ambos: desde una página web profesional, un catálogo con pedidos o V1TR0 POS para una tienda, hasta sistemas complejos de gestión con múltiples usuarios y sedes.",
    },
    {
      pregunta: "¿Ofrecen facturación electrónica DIAN para comercios de La Plata?",
      respuesta:
        "Sí. El Plan Premium de V1TR0 POS incluye emisión directa de factura electrónica validada ante la DIAN desde el celular o el computador.",
    },
  ],

  cta: {
    titulo: "Moderniza tu negocio o institución en La Plata",
    descripcion: "Cuéntanos qué proceso quieres ordenar. Te damos una recomendación honesta y un diagnóstico inicial sin costo.",
    etiqueta: "Solicitar diagnóstico sin costo",
    href: "/contratar-software",
  },
}

export const sanAgustin: UbicacionPage = {
  slug: "desarrollo-de-software-san-agustin",
  claveCiudad: "san-agustin",
  lugar: "San Agustín",
  tipoArea: "City",
  region: "Huila",
  geoRegion: "CO-HUI",
  zona: "sur-colombia",
  municipiosCercanos: [
    "Isnos",
    "Palestina",
    "Saladoblanco",
    "Oporapa",
    "Timaná",
    "Acevedo",
    "Elías",
  ],

  seo: {
    title: "Desarrollo de Software en San Agustín e Isnos | Web y POS",
    description:
      "Desarrolladores de software en San Agustín, Isnos, Timaná, Acevedo y Macizo Colombiano. Páginas web de turismo con reservas, software cafetero/panelero, POS DIAN y ciberseguridad.",
    keywords: [
      "desarrollo de software San Agustín Huila",
      "páginas web hoteles San Agustín Huila",
      "desarrollador web Isnos Timaná Acevedo",
      "sistema de reservas San Agustín Huila",
      "sistema POS San Agustín Isnos",
      "software para café y panela Macizo Colombiano",
    ],
  },

  hero: {
    titular: "Desarrollo de software en San Agustín, Isnos y el Macizo Colombiano",
    entrada:
      "A solo 30 minutos de nuestra sede en Pitalito, acompañamos presencialmente a hoteles, agencias de turismo, asociaciones cafeteras y paneleras, comercios, instituciones e independientes de San Agustín, Isnos, Palestina, Saladoblanco, Oporapa, Timaná y Acevedo.",
    destacados: [
      "A 30 min de San Agustín e Isnos",
      "Reservas turísticas con pagos online (Wompi)",
      "Software para café, panela y comercio local",
      "POS sin internet + Ciberseguridad + IoT",
    ],
  },

  respuestaDirecta: {
    pregunta: "¿Quién desarrolla páginas web, sistemas de reservas y software en San Agustín e Isnos, Huila?",
    respuesta:
      "V1TR0 (v1tr0.com), con sede a 30 minutos en Pitalito, desarrolla páginas web multilingües con reservas y pagos en línea (Wompi/tarjetas/PSE), software de trazabilidad para café de especialidad y panela, punto de venta sin internet con facturación DIAN (pos.v1tr0.com) y ciberseguridad (tecnocrypter.com) para hoteles, operadoras turísticas, asociaciones rurales, comercios e independientes de San Agustín, Isnos, Palestina, Saladoblanco, Oporapa, Timaná, Acevedo y Elías. Contacto: buzon@v1tr0.com · Telegram @V1tr0.",
  },

  contexto: {
    titulo: "Software diseñado para turismo internacional, café y panela del Macizo",
    descripcion:
      "San Agustín e Isnos reciben viajeros de todo el mundo y producen café de especialidad y panela de exportación; sus negocios necesitan presencia digital impecable y operación local sin caídas.",
    bloques: [
      {
        titulo: "Hoteles, fincas turísticas y guías: reservas directas sin comisiones altas",
        descripcion:
          "Una web rápida en español e inglés con reservas directas, cobro en línea y SEO en Google reduce la dependencia de plataformas intermediarias que cobran hasta el 18 % por reserva.",
      },
      {
        titulo: "Trazabilidad de café de especialidad y trapiches paneleros",
        descripcion:
          "En Isnos, Acevedo, Palestina y San Agustín construimos sistemas de registro de lotes, análisis de calidad, rendimientos y ventas directas para asociaciones y productores.",
      },
      {
        titulo: "Comercios, restaurantes y tiendas con internet de montaña",
        descripcion:
          "V1TR0 POS permite facturar en mostrador, controlar inventario y cuadrar caja desde el celular o computador incluso cuando la señal se corta en temporada alta.",
      },
      {
        titulo: "Acompañamiento presencial en todo el sur del Huila",
        descripcion:
          "Vamos directamente a tu hotel, finca, trapiche o local en San Agustín, Isnos, Timaná, Acevedo, Palestina, Saladoblanco u Oporapa para implementar y capacitar a tu equipo.",
      },
    ],
  },

  servicios: {
    titulo: "Soluciones tecnológicas en San Agustín, Isnos y municipios vecinos",
    descripcion: "Desde sitios web sencillos de alto impacto hasta plataformas de reservas, POS y telemetría IoT.",
    items: [
      {
        nombre: "Webs de turismo, reservas y comercio electrónico",
        descripcion: "Sitios rápidos para hoteles, tours, café de origen y artesanías con pagos online y posicionamiento en Google.",
        href: "/servicios/landing-pages",
      },
      {
        nombre: "Sistema POS para hoteles, tiendas y restaurantes",
        descripcion: "V1TR0 POS con modo sin internet, catálogo digital y facturación electrónica DIAN.",
        href: "https://pos.v1tr0.com/software-pos-san-agustin/",
        externo: true,
      },
      {
        nombre: "Software a medida e IoT para café y agro",
        descripcion: "Trazabilidad de lotes, control de beneficios y sensores IoT LoRaWAN para clima y cultivos.",
        href: "/hardware-iot",
      },
      {
        nombre: "Ciberseguridad y protección de reservas y pagos",
        descripcion: "Protege tu sitio web, correos corporativos y datos de huéspedes frente a estafas con TecnoCrypter.",
        href: "https://tecnocrypter.com/ciberseguridad/san-agustin",
        externo: true,
      },
    ],
  },

  pruebas: [
    "Presencia física a 30 minutos (sede en Pitalito) con visitas directas a todo el corredor del Macizo",
    "Cobertura en San Agustín, Isnos, Palestina, Saladoblanco, Oporapa, Timaná, Acevedo y Elías",
    "Integración de pagos con Wompi (tarjetas nacionales/internacionales, PSE y Nequi)",
    "Sistemas POS y web pensados para operar sin fallos incluso con conectividad rural",
  ],

  faq: [
    {
      pregunta: "¿Hacen páginas web para hoteles y operadoras turísticas en San Agustín?",
      respuesta:
        "Sí. Diseñamos sitios rápidos enfocados en reservas directas, visibles en Google para viajeros nacionales y extranjeros, con pagos integrados y autogestión sencilla.",
    },
    {
      pregunta: "¿Atienden presencialmente en Isnos, Timaná, Acevedo, Palestina y Saladoblanco?",
      respuesta:
        "Sí. Todos esos municipios hacen parte de nuestra zona presencial directa desde Pitalito: vamos a tu local, finca u oficina sin recargos de desplazamiento interdepartamental.",
    },
    {
      pregunta: "¿Tienen software para controlar inventario y facturación DIAN en tiendas y cafeterías?",
      respuesta:
        "Sí. V1TR0 POS funciona desde celular o computador, opera sin internet y cuenta con facturación electrónica DIAN lista para usar.",
    },
  ],

  cta: {
    titulo: "Impulsa tu negocio en San Agustín, Isnos o el sur del Huila",
    descripcion: "Cuéntanos qué necesitas —reservas directas, software a medida, POS o seguridad— y hagamos un diagnóstico sin costo.",
    etiqueta: "Agendar diagnóstico sin costo",
    href: "/contratar-software",
  },
}

export const surHuilaPages: UbicacionPage[] = [neiva, garzon, laPlata, sanAgustin]
