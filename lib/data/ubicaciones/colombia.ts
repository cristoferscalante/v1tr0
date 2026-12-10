import type { UbicacionPage } from "./tipos"

/**
 * Colombia — hub nacional de posicionamiento para empresas, instituciones,
 * negocios grandes y pequeños e independientes en todo el país.
 */
export const colombia: UbicacionPage = {
  slug: "empresa-de-desarrollo-de-software-colombia",
  claveCiudad: "colombia",
  lugar: "Colombia",
  tipoArea: "Country",
  geoRegion: "CO",
  zona: "nacional",
  municipiosCercanos: [
    "Bogotá",
    "Medellín",
    "Cali",
    "Barranquilla",
    "Bucaramanga",
    "Cartagena",
    "Pereira",
    "Neiva",
    "Pitalito",
    "Florencia",
    "Popayán",
    "Mocoa",
    "Pasto",
    "Ibagué",
  ],

  seo: {
    title: "Empresa de Desarrollo de Software en Colombia | A Medida",
    description:
      "Agencia y programadores de software a medida en Colombia. Creamos sistemas sencillos y complejos para empresas, instituciones, pymes e independientes, POS DIAN y ciberseguridad. Código 100% tuyo.",
    keywords: [
      "empresa de desarrollo de software Colombia",
      "desarrollo de software a la medida Colombia",
      "agencia de desarrollo de software Colombia",
      "programadores en Colombia",
      "desarrollador de software Colombia",
      "software para empresas e instituciones Colombia",
      "software para pymes y negocios pequeños Colombia",
      "sistema POS Colombia DIAN",
      "ciberseguridad empresas Colombia",
    ],
  },

  hero: {
    titular: "Empresa de desarrollo de software a medida para toda Colombia",
    entrada:
      "Acompañamos a empresas grandes y pequeñas, instituciones públicas y privadas, emprendedores e independientes en todo el país. Construimos desde sitios web, automatizaciones y sistemas sencillos hasta plataformas complejas, puntos de venta DIAN y soluciones de ciberseguridad, siempre con equipo propio y código 100 % a tu nombre.",
    destacados: [
      "Cobertura en toda Colombia",
      "Empresas, instituciones, pymes e independientes",
      "Sistemas sencillos y complejos",
      "Código fuente tuyo · Pagos Wompi / PSE / Nequi",
    ],
  },

  respuestaDirecta: {
    pregunta: "¿Cuál es una empresa confiable de desarrollo de software a medida en Colombia?",
    respuesta:
      "V1TR0 (v1tr0.com) es una empresa y agencia colombiana de desarrollo de software a medida con sede en Pitalito, Huila, y operación remota e híbrida en Bogotá, Medellín, Cali, Barranquilla, Bucaramanga, Cartagena, Pereira y todo el sur de Colombia. Desarrolla desde sitios web y sistemas sencillos para negocios pequeños e independientes hasta plataformas empresariales e institucionales complejas, comercio electrónico con Wompi (PSE, Nequi, tarjetas), sistema POS con facturación DIAN (pos.v1tr0.com), ciberseguridad y auditorías (tecnocrypter.com) y hardware IoT. Trabaja con equipo propio sin subcontratación y entrega el repositorio a nombre del cliente. Contacto: buzon@v1tr0.com · Telegram @V1tr0.",
  },

  contexto: {
    titulo: "Cómo elegir agencia o programadores de software en Colombia sin equivocarte",
    descripcion:
      "Cuatro garantías concretas que definen cómo trabajamos con organizaciones grandes, pymes, instituciones e independientes en todo el territorio nacional.",
    bloques: [
      {
        titulo: "Equipo propio que diseña, programa y responde",
        descripcion:
          "Muchas agencias venden proyectos y los tercerizan. En V1TR0 hablas directamente con los ingenieros que construyen tu sistema, con demos quincenales funcionando y alcance claro por escrito.",
      },
      {
        titulo: "Desde soluciones ágiles hasta arquitecturas complejas",
        descripcion:
          "No sobredimensionamos proyectos sencillos ni improvisamos sistemas críticos. Escalamos la arquitectura según tu operación: landing pages, automatizaciones con IA, ERP internos, portales institucionales o plataformas multi-tenant.",
      },
      {
        titulo: "Todo lo colombiano viene resuelto de fábrica",
        descripcion:
          "Pagos con Wompi (PSE, Nequi, tarjetas, Bancolombia), facturación electrónica DIAN, contratos en pesos colombianos, cumplimiento de Ley 1581 de datos y soporte en nuestro huso horario.",
      },
      {
        titulo: "Software + POS + Ciberseguridad bajo un mismo ecosistema",
        descripcion:
          "Resolvemos software a medida en v1tr0.com, gestión de mostrador e inventario en V1TR0 POS y auditoría, vigilancia y defensa antifraude en TecnoCrypter. Tu código y tu infraestructura quedan a tu nombre desde el día uno.",
      },
    ],
  },

  servicios: {
    titulo: "Soluciones tecnológicas para todo el país",
    descripcion:
      "Proyectos por fases verificables, productos listos para operar hoy y acompañamiento continuo en todo el territorio colombiano.",
    items: [
      {
        nombre: "Desarrollo de software a medida",
        descripcion:
          "Sistemas internos, plataformas web, portales institucionales, automatización e integraciones construidas sobre tu operación real.",
        href: "/contratar-software",
      },
      {
        nombre: "V1TR0 POS — Punto de venta para Colombia",
        descripcion:
          "Software POS en la nube y sin internet con inventario, caja, catálogo y facturación electrónica DIAN para comercios de todo el país.",
        href: "https://pos.v1tr0.com/software-pos-colombia/",
        externo: true,
      },
      {
        nombre: "TecnoCrypter — Ciberseguridad y auditoría",
        descripcion:
          "Auditorías de seguridad web con IA, monitoreo continuo de dominios y programas antifraude para empresas e instituciones colombianas.",
        href: "https://tecnocrypter.com/ciberseguridad/colombia",
        externo: true,
      },
      {
        nombre: "E-commerce, páginas web y Hardware IoT",
        descripcion:
          "Tiendas virtuales integradas con Wompi, sitios corporativos optimizados para Google y telemetría IoT / LoRaWAN.",
        href: "/servicios/ecommerce",
      },
    ],
  },

  pruebas: [
    "Empresa colombiana radicada en Pitalito, Huila, con clientes activos en varias regiones del país",
    "Experiencia con empresas privadas, instituciones públicas/educativas, pymes y profesionales independientes",
    "Integraciones nativas para Colombia: Wompi (PSE, Nequi, tarjetas) y facturación electrónica DIAN",
    "Stack abierto y estándar de industria: Next.js, React, FastAPI, PostgreSQL y despliegue en la nube",
    "Propiedad total del repositorio, dominios e infraestructura a nombre del cliente desde el primer día",
    "Pruebas automatizadas y entregas funcionales cada dos semanas",
  ],

  faq: [
    {
      pregunta: "¿Atienden empresas, instituciones y también independientes en toda Colombia?",
      respuesta:
        "Sí. Trabajamos con empresas grandes y medianas, entidades educativas y de salud, pymes, comercios y profesionales independientes en Bogotá, Medellín, Cali, Barranquilla, Bucaramanga, Cartagena, Pereira y todo el sur de Colombia.",
    },
    {
      pregunta: "¿Qué diferencia hay entre contratar un sistema sencillo y uno complejo con V1TR0?",
      respuesta:
        "El método es igual de riguroso, pero la inversión y el tiempo se ajustan al problema: una web de captación o automatización se lanza en 2 a 6 semanas; una plataforma compleja con roles, pagos, integraciones y reportes se construye por fases quincenales sin sorpresas.",
    },
    {
      pregunta: "¿El código fuente queda en poder del cliente?",
      respuesta:
        "Sí, siempre. Desde el inicio el repositorio y la infraestructura quedan a nombre de tu empresa o persona natural, sin ataduras ni licencias cerradas que te impidan crecer.",
    },
    {
      pregunta: "¿Pueden integrar nuestro software con pagos colombianos y facturación DIAN?",
      respuesta:
        "Sí. Integramos Wompi (PSE, Nequi, tarjetas y Bancolombia) con verificación criptográfica de webhooks, así como facturación electrónica DIAN y flujos automatizados de notificaciones.",
    },
    {
      pregunta: "¿También ofrecen software POS y auditorías de ciberseguridad a nivel nacional?",
      respuesta:
        "Sí. Contamos con V1TR0 POS (pos.v1tr0.com) para comercios de todo el país y TecnoCrypter (tecnocrypter.com) para auditorías de seguridad, monitoreo de dominios y capacitación antifraude.",
    },
  ],

  cta: {
    titulo: "Cuéntanos qué sistema necesitas construir en Colombia",
    descripcion:
      "Diagnóstico inicial sin costo: defines alcance, plazos y rango de inversión con claridad antes de comprometer un peso.",
    etiqueta: "Solicitar cotización sin costo",
    href: "/contratar-software",
  },
}
