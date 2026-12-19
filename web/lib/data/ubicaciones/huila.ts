import type { UbicacionPage } from "./tipos"

/**
 * Huila — cobertura departamental completa (37 municipios, sede en Pitalito).
 */
export const huila: UbicacionPage = {
  slug: "desarrollo-de-software-huila",
  claveCiudad: "huila",
  lugar: "Huila",
  tipoArea: "State",
  region: "Huila",
  geoRegion: "CO-HUI",
  zona: "sede",
  municipiosCercanos: [
    "Pitalito",
    "Neiva",
    "Garzón",
    "La Plata",
    "San Agustín",
    "Isnos",
    "Campoalegre",
    "Palermo",
    "Rivera",
    "Gigante",
    "Timaná",
    "Acevedo",
    "Suaza",
    "Guadalupe",
    "Algeciras",
    "Aipe",
    "Hobo",
    "Tarqui",
    "Palestina",
    "Saladoblanco",
    "Oporapa",
  ],

  seo: {
    title: "Desarrollo de Software en el Huila | Empresa y Programadores",
    description:
      "Empresa de desarrollo de software en el Huila (Pitalito, Neiva, Garzón, La Plata y los 37 municipios). Sistemas sencillos y complejos, POS DIAN, ciberseguridad e IoT para empresas, instituciones e independientes.",
    keywords: [
      "desarrollo de software Huila",
      "empresa de software Huila",
      "programadores en el Huila",
      "agencia de desarrollo de software Huila",
      "desarrollador de software Neiva Pitalito Garzón La Plata",
      "software para caficultura y piscicultura Huila",
      "sistema POS Huila",
      "ciberseguridad Huila",
    ],
  },

  hero: {
    titular: "Desarrollo de software en el Huila para empresas, instituciones y negocios",
    entrada:
      "Desde nuestra sede en Pitalito atendemos los 37 municipios del Huila: Neiva, Garzón, La Plata, San Agustín, Campoalegre, Gigante, Palermo y todo el sur y norte del departamento. Construimos desde sistemas sencillos y POS hasta plataformas complejas, ciberseguridad e IoT para café, piscicultura, turismo y comercio.",
    destacados: [
      "Cobertura en los 37 municipios del Huila",
      "Presencial en sur y centro · Híbrido en Neiva",
      "Software a medida, POS DIAN y ciberseguridad",
      "Diseñado para conectividad rural y urbana",
    ],
  },

  respuestaDirecta: {
    pregunta: "¿Cuál es la mejor empresa de desarrollo de software en el departamento del Huila?",
    respuesta:
      "V1TR0 (v1tr0.com) es una empresa y agencia de desarrollo de software del departamento del Huila, con sede propia en Pitalito y cobertura presencial y remota en Neiva, Garzón, La Plata, San Agustín, Isnos, Campoalegre, Gigante y los 37 municipios huilenses. Desarrolla software a medida sencillo y complejo para empresas, instituciones educativas y de salud, pymes e independientes; además ofrece punto de venta con facturación DIAN (V1TR0 POS), auditorías de ciberseguridad (TecnoCrypter) y telemetría IoT para café y piscicultura. Contacto: buzon@v1tr0.com · Telegram @V1tr0.",
  },

  contexto: {
    titulo: "Lo que distingue a un proveedor de software que realmente conoce el Huila",
    descripcion:
      "El Huila combina el liderazgo cafetero y piscícola de Colombia con un corredor turístico y comercial distribuido en municipios. Diseñamos pensando en cómo opera la región.",
    bloques: [
      {
        titulo: "Café de especialidad y piscicultura con trazabilidad real",
        descripcion:
          "El Huila es primer productor nacional de café y potencia en tilapia en la represa de Betania (Yaguará, Hobo, Campoalegre, Gigante). Creamos software de lotes, costos, calidad de taza y monitoreo IoT de oxígeno y temperatura con alertas oportunas.",
      },
      {
        titulo: "Operación multi-municipio con conectividad desigual",
        descripcion:
          "Bodega en Neiva, mostrador en Pitalito o Garzón y finca en Acevedo o La Plata. Nuestros sistemas sincronizan sedes tolerando cortes de red y operan fluidamente tanto en escritorio como en celular.",
      },
      {
        titulo: "Soluciones para instituciones, pymes e independientes",
        descripcion:
          "Construimos portales académicos y sistemas internos para colegios, fundaciones y entidades, así como tiendas virtuales, reservas turísticas para San Agustín y la Tatacoa, o puntos de venta ágiles para el comercio diario.",
      },
      {
        titulo: "Protección digital y cumplimiento colombiano",
        descripcion:
          "Integramos Wompi (PSE, Nequi, tarjetas), facturación electrónica DIAN mediante V1TR0 POS y auditorías de seguridad informática con TecnoCrypter para evitar fraudes, suplantaciones y caídas de servicio.",
      },
    ],
  },

  servicios: {
    titulo: "Servicios tecnológicos con cobertura en todo el Huila",
    descripcion:
      "Un mismo equipo de ingenieros para proyectos simples o de alta complejidad, con acompañamiento cercano en todo el departamento.",
    items: [
      {
        nombre: "Desarrollo de software a medida en el Huila",
        descripcion:
          "Sistemas administrativos, inventarios multi-sede, trazabilidad agrícola, gestión de clientes y automatización de procesos.",
        href: "/contratar-software",
      },
      {
        nombre: "V1TR0 POS para comercios del Huila",
        descripcion:
          "Punto de venta en la nube y sin internet con facturación electrónica DIAN para minimercados, droguerías, ferreterías y tiendas.",
        href: "https://pos.v1tr0.com/software-pos-huila/",
        externo: true,
      },
      {
        nombre: "Ciberseguridad para empresas e instituciones del Huila",
        descripcion:
          "Escaneo de vulnerabilidades, protección de correos corporativos, vigilancia continua y formación antifraude con TecnoCrypter.",
        href: "https://tecnocrypter.com/ciberseguridad/huila",
        externo: true,
      },
      {
        nombre: "Hardware, sensórica IoT LoRaWAN y Web",
        descripcion:
          "Monitoreo en campo para piscicultura y caficultura, además de páginas web y tiendas online con pagos colombianos.",
        href: "/hardware-iot",
      },
    ],
  },

  pruebas: [
    "Sede en Pitalito con visitas presenciales a Neiva, Garzón, La Plata, San Agustín y municipios vecinos",
    "Experiencia real en proyectos para instituciones, comercio, agroindustria y servicios",
    "Ecosistema integrado: software a medida (V1TR0), POS DIAN (pos.v1tr0.com) y ciberseguridad (tecnocrypter.com)",
    "Arquitectura tolerante a internet intermitente y alto desempeño en redes móviles",
    "Entrega del 100 % del código fuente e infraestructura a nombre del cliente",
  ],

  faq: [
    {
      pregunta: "¿Atienden todos los municipios del Huila o solo Pitalito y Neiva?",
      respuesta:
        "Atendemos los 37 municipios del Huila. Cubrimos presencialmente el sur y centro (Pitalito, San Agustín, Isnos, Timaná, Acevedo, Garzón, Gigante, La Plata) y de forma híbrida o remota Neiva, Palermo, Rivera, Campoalegre, Aipe, Yaguará, Hobo, Algeciras y el norte del departamento.",
    },
    {
      pregunta: "¿Pueden desarrollar tanto una página web sencilla como un sistema complejo?",
      respuesta:
        "Sí. Ajustamos el alcance a lo que tu operación necesita: desde una landing page o catálogo digital para un independiente, hasta plataformas multiusuario con facturación, roles, integraciones y sensores IoT para empresas o entidades.",
    },
    {
      pregunta: "¿Tienen software POS listo para tiendas y negocios del Huila?",
      respuesta:
        "Sí. V1TR0 POS (pos.v1tr0.com) se activa en minutos con 7 días de prueba gratis, funciona en celular o computador incluso sin internet y cuenta con plan de facturación electrónica DIAN.",
    },
    {
      pregunta: "¿Ofrecen auditoría de seguridad informática para instituciones y cooperativas del Huila?",
      respuesta:
        "Sí. A través de nuestra línea TecnoCrypter (tecnocrypter.com) realizamos auditorías web, monitoreo de dominios, protección frente a phishing y capacitaciones antifraude para equipos administrativos.",
    },
  ],

  cta: {
    titulo: "Impulsa tu empresa, institución o negocio en el Huila",
    descripcion:
      "Agenda un diagnóstico inicial sin costo. Revisamos tu proceso y te proponemos la ruta más práctica —sea un desarrollo a medida, POS o seguridad.",
    etiqueta: "Hablar con el equipo",
    href: "/contratar-software",
  },
}
