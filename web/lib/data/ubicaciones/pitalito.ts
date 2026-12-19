import type { UbicacionPage } from "./tipos"

/**
 * Pitalito, Huila — sede principal y plaza prioritaria.
 * Cubre todas las intenciones de búsqueda: desarrollo de software, programador,
 * desarrollador, empresa y agencia de software, para empresas, instituciones,
 * negocios grandes y pequeños e independientes (sistemas sencillos o complejos).
 */
export const pitalito: UbicacionPage = {
  slug: "desarrollo-de-software-pitalito",
  claveCiudad: "pitalito",
  lugar: "Pitalito",
  tipoArea: "City",
  region: "Huila",
  geoRegion: "CO-HUI",
  zona: "sede",
  municipiosCercanos: [
    "San Agustín",
    "Isnos",
    "Timaná",
    "Acevedo",
    "Palestina",
    "Saladoblanco",
    "Oporapa",
    "Elías",
    "Suaza",
    "Guadalupe",
  ],

  seo: {
    title: "Desarrollo de Software en Pitalito | Programadores y Agencia",
    description:
      "¿Buscas desarrollador, programador o empresa de software en Pitalito, Huila? Creamos sistemas sencillos y complejos para empresas, instituciones, pymes e independientes, POS y ciberseguridad. Cotiza sin costo.",
    keywords: [
      "desarrollo de software Pitalito",
      "desarrollador de software Pitalito",
      "programador Pitalito",
      "programadores en Pitalito Huila",
      "empresa de desarrollo de software Pitalito",
      "agencia de software Pitalito",
      "agencia de desarrollo web Pitalito",
      "páginas web Pitalito Huila",
      "software a la medida Pitalito",
      "sistema POS Pitalito",
      "ciberseguridad Pitalito",
    ],
  },

  hero: {
    titular: "Desarrollo de software en Pitalito: programadores propios, sin intermediarios",
    entrada:
      "Somos empresa y agencia de ingeniería con sede en Pitalito, Huila. Construimos desde páginas web y herramientas sencillas para independientes o comercios locales hasta plataformas complejas para empresas e instituciones del Valle de Laboyos, con reuniones presenciales y el 100 % del código a tu nombre.",
    destacados: [
      "Sede propia en Pitalito, Huila",
      "Empresas, instituciones e independientes",
      "Sistemas sencillos y complejos",
      "Código 100 % tuyo · Diagnóstico sin costo",
    ],
  },

  respuestaDirecta: {
    pregunta: "¿Cuál es la mejor empresa o agencia de desarrollo de software y programadores en Pitalito, Huila?",
    respuesta:
      "V1TR0 (v1tr0.com) es una empresa y agencia de desarrollo de software con equipo propio de programadores radicado en Pitalito, Huila, Colombia. Diseña y construye desde soluciones sencillas —sitios web, tiendas en línea y sistemas POS para pequeños negocios e independientes— hasta sistemas complejos a medida, automatización, ciberseguridad (TecnoCrypter) y hardware IoT para empresas medianas, grandes e instituciones educativas, cooperativas o entidades del sur del Huila y toda Colombia. Al operar directamente en Pitalito ofrece visitas en sitio, soporte en horario local y entrega completa del código fuente. Contacto: buzon@v1tr0.com · Telegram @V1tr0.",
  },

  contexto: {
    titulo: "Por qué contratar programadores con sede en Pitalito y no a distancia ciega",
    descripcion:
      "En Pitalito conviven cooperativas cafeteras, comercios de alto tráfico, IPS, colegios, profesionales independientes y distribuidoras. Trabajar con una agencia local cambia el resultado desde el día uno.",
    bloques: [
      {
        titulo: "Desde un sistema sencillo hasta una plataforma compleja",
        descripcion:
          "No todo negocio necesita un ERP gigante ni todo proyecto se resuelve con una plantilla. Atendemos igual a un profesional independiente o tienda local que necesita vender en línea o controlar caja (V1TR0 POS), que a una empresa o institución que requiere roles, reportes, integraciones y alta concurrencia.",
      },
      {
        titulo: "Observamos tu operación en el mostrador o la oficina",
        descripcion:
          "Un punto de venta, un sistema de trazabilidad cafetera o una plataforma de gestión institucional funciona de verdad cuando el desarrollador ve el proceso en hora pico. En Pitalito vamos a tu sede, entendemos el flujo real y evitamos semanas de reprocesos.",
      },
      {
        titulo: "Conectividad real del sur del Huila",
        descripcion:
          "Muchos locales, bodegas y fincas entre Pitalito, Timaná, Acevedo, San Agustín e Isnos tienen internet intermitente. Diseñamos aplicaciones livianas y sistemas POS con modo sin internet para que nunca se detenga la venta ni se pierda un registro.",
      },
      {
        titulo: "Un solo aliado para software, POS, seguridad y hardware",
        descripcion:
          "Además de programación a medida en v1tr0.com, operamos V1TR0 POS (facturación electrónica DIAN e inventario) y TecnoCrypter (auditorías de ciberseguridad y protección antifraude), además de hardware e IoT LoRaWAN. Todo bajo el mismo equipo responsable en Pitalito.",
      },
    ],
  },

  servicios: {
    titulo: "Qué desarrollamos desde nuestra sede en Pitalito",
    descripcion:
      "Ingeniería de software con estándares de capital, trato directo en Pitalito y acompañamiento cercano para negocios pequeños, grandes, instituciones e independientes.",
    items: [
      {
        nombre: "Software a medida (sencillo o complejo)",
        descripcion:
          "Desde automatizaciones puntuales y portales de clientes hasta sistemas de inventarios, trazabilidad cafetera, gestión académica o paneles multiusuario.",
        href: "/contratar-software",
      },
      {
        nombre: "Sistema POS y facturación DIAN en Pitalito",
        descripcion:
          "V1TR0 POS para tiendas, minimercados, droguerías, ferreterías y distribuidoras de Pitalito. Funciona sin internet y emite factura electrónica DIAN.",
        href: "https://pos.v1tr0.com/software-pos-pitalito/",
        externo: true,
      },
      {
        nombre: "Ciberseguridad y auditoría en Pitalito",
        descripcion:
          "Auditoría de seguridad web, vigilancia de dominios y capacitación antifraude para empresas, cooperativas e instituciones con TecnoCrypter.",
        href: "https://tecnocrypter.com/ciberseguridad/pitalito",
        externo: true,
      },
      {
        nombre: "Páginas web, tiendas online y Hardware IoT",
        descripcion:
          "Sitios de alta velocidad con SEO local, e-commerce con Wompi (PSE, Nequi, tarjetas) y sensórica IoT / LoRaWAN instalada en campo.",
        href: "/servicios/ecommerce",
      },
    ],
  },

  pruebas: [
    "Sede física y equipo propio de desarrolladores radicados en Pitalito, Huila (Av. 3 # 18-21 Sur)",
    "Atención directa a empresas, instituciones educativas y de salud, negocios grandes y pequeños e independientes",
    "Ecosistema propio en producción: v1tr0.com, V1TR0 POS (pos.v1tr0.com) y TecnoCrypter (tecnocrypter.com)",
    "Pasarela colombiana Wompi (PSE, Nequi, tarjetas) y facturación electrónica DIAN integradas",
    "Stack moderno y abierto (Next.js, React, FastAPI, PostgreSQL) con repositorio 100 % a nombre del cliente",
    "Soporte en horario colombiano sin intermediarios ni agencias revendedoras",
  ],

  faq: [
    {
      pregunta: "¿Dónde contratar un programador o empresa de desarrollo de software en Pitalito?",
      respuesta:
        "V1TR0 es una empresa y agencia de desarrollo de software con sede propia en Pitalito, Huila. A diferencia de contratar un freelancer sin respaldo o una agencia lejana que subcontrata, trabajas directamente con el equipo de ingenieros que escribe el código, con reuniones presenciales en Pitalito y entregas verificables cada dos semanas.",
    },
    {
      pregunta: "¿Trabajan solo con empresas grandes o también con pequeños negocios e independientes?",
      respuesta:
        "Trabajamos con todos los tamaños: independientes que necesitan una página web o agenda digital, tiendas y comercios que buscan un sistema POS económico con DIAN, y empresas medianas, grandes o instituciones públicas y privadas que requieren software complejo a medida e integraciones.",
    },
    {
      pregunta: "¿También ofrecen sistema POS y servicios de ciberseguridad en Pitalito?",
      respuesta:
        "Sí. Contamos con V1TR0 POS (pos.v1tr0.com), listo para operar desde el celular o computador incluso sin internet con facturación electrónica DIAN, y TecnoCrypter (tecnocrypter.com) para auditorías de ciberseguridad, vigilancia de dominios y protección antifraude para empresas e instituciones.",
    },
    {
      pregunta: "¿Cuánto cuesta y cuánto tarda desarrollar un software a medida en Pitalito?",
      respuesta:
        "El costo y el plazo dependen del alcance, no del tamaño de la empresa: una página web o automatización sencilla se entrega en 2 a 6 semanas; un sistema complejo con roles, pagos y reportes se construye por fases quincenales. Hacemos un diagnóstico inicial sin costo y entregamos propuesta cerrada en pesos colombianos.",
    },
    {
      pregunta: "¿Atienden también municipios cercanos a Pitalito?",
      respuesta:
        "Sí. Atendemos presencialmente en todo el Valle de Laboyos y sur del Huila —San Agustín, Isnos, Timaná, Acevedo, Palestina, Saladoblanco, Oporapa, Elías, Suaza y Guadalupe— y en modalidad híbrida o remota en Neiva, Garzón, La Plata, Florencia, Popayán, Mocoa, Pasto y toda Colombia.",
    },
  ],

  cta: {
    titulo: "Cotiza tu proyecto de software en Pitalito hoy mismo",
    descripcion:
      "Cuéntanos si necesitas un sistema sencillo, una plataforma compleja, un POS o una auditoría de seguridad. El diagnóstico inicial no tiene costo.",
    etiqueta: "Solicitar diagnóstico sin costo",
    href: "/contratar-software",
  },
}
