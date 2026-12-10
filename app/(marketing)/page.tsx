"use client"

// Corrigiendo las rutas de importación
import BackgroundAnimation from "@/components/home/animations/BackgroundAnimation"
import HomeHero from "@/components/home/sections/banner/HomeHero"
import HomeBanner from "@/components/home/sections/banner/HomeBanner"
import HomeTaglineSection from "@/components/home/sections/banner/HomeTaglineSection"
import TechnologiesSection from "@/components/home/technologies/TechnologiesSection"
import ProyectosEnProduccion from "@/components/home/sections/ProyectosEnProduccion"
import ContactoAsistenteSection from "@/components/home/sections/contact/ContactoAsistenteSection"
import BlogsInvestigacionSection from "@/components/home/sections/newsletter/BlogsInvestigacionSection"

import HomeScrollSnap from "@/components/home/layout/HomeScrollSnap"
import SmoothScroll from "@/components/home/layout/SmoothScroll"
import { ScrollProvider } from "@/components/home/shared/ScrollContext"
import UnifiedContactModal from "@/components/home/sections/contact/UnifiedContactModal"
import FooterSection from "@/components/global/FooterSection"
import { useEffect, useState } from "react"
import MobileHome from "@/components/home/mobile/MobileHome"

export default function Home() {
  const [isUnifiedModalOpen, setIsUnifiedModalOpen] = useState(false)
  // Móvil y escritorio son dos recorridos distintos: se decide al montar
  // (mismo corte que el resto del sitio, lg = 1024 px) para no montar los dos.
  const [modo, setModo] = useState<"movil" | "escritorio" | null>(null)
  useEffect(() => {
    // Se re-evalúa al cruzar el corte (girar la tablet, redimensionar,
    // abrir/cerrar DevTools): cada ancho ve su versión sin recargar.
    const consulta = window.matchMedia("(max-width: 1023px)")
    const sincronizar = () => setModo(consulta.matches ? "movil" : "escritorio")
    sincronizar()
    consulta.addEventListener("change", sincronizar)
    return () => consulta.removeEventListener("change", sincronizar)
  }, [])

  if (modo === null) {
    return (
      <div className="min-h-[100svh]">
        <main className="sr-only">
          <h1>V1TR0 — Empresa y agencia de desarrollo de software en Pitalito, Huila, Sur de Colombia y todo el país</h1>
          <p>
            Equipo propio de programadores y desarrolladores con sede en Pitalito (Huila), Colombia. Construimos desde
            sitios web y sistemas sencillos hasta plataformas complejas a medida para empresas grandes y pequeñas,
            instituciones públicas y privadas e independientes en toda Colombia. Además operamos V1TR0 POS (punto de
            venta con facturación electrónica DIAN y modo sin internet), TecnoCrypter (ciberseguridad y auditorías web)
            y telemetría IoT / LoRaWAN con entrega del 100 % del código fuente.
          </p>
          <nav aria-label="Secciones principales de V1TR0">
            <ul>
              <li><a href="/contratar-software">Contratar desarrollo de software a medida en Colombia</a></li>
              <li><a href="/servicios">Servicios de ingeniería y desarrollo de software</a></li>
              <li><a href="/servicios/ecommerce">Desarrollo de tiendas virtuales y e-commerce en Colombia</a></li>
              <li><a href="/servicios/landing-pages">Diseño y desarrollo de páginas web y landing pages</a></li>
              <li><a href="/hardware-iot">Soluciones de Hardware, Sensórica, IoT y LoRaWAN</a></li>
              <li><a href="/tienda">Tienda de paquetes de software, POS y hardware IoT</a></li>
              <li><a href="/portfolio">Portafolio de proyectos de software en producción</a></li>
              <li><a href="/blog">Blog de tecnología, software, e-commerce e IoT en Colombia</a></li>
              <li><a href="/desarrollo-de-software-pitalito">Desarrollo de software y programadores en Pitalito, Huila</a></li>
              <li><a href="/desarrollo-de-software-huila">Desarrollo de software para empresas e instituciones del Huila</a></li>
              <li><a href="/desarrollo-de-software-neiva">Desarrollo de software en Neiva, Huila</a></li>
              <li><a href="/desarrollo-de-software-florencia">Desarrollo de software en Florencia, Caquetá</a></li>
              <li><a href="/desarrollo-de-software-popayan">Desarrollo de software en Popayán, Cauca</a></li>
              <li><a href="/desarrollo-de-software-mocoa">Desarrollo de software en Mocoa y Putumayo</a></li>
              <li><a href="/desarrollo-de-software-pasto">Desarrollo de software en Pasto, Nariño</a></li>
              <li><a href="/desarrollo-de-software-bogota">Desarrollo de software en Bogotá</a></li>
              <li><a href="/desarrollo-de-software-medellin">Desarrollo de software en Medellín</a></li>
              <li><a href="/desarrollo-de-software-cali">Desarrollo de software en Cali</a></li>
              <li><a href="/empresa-de-desarrollo-de-software-colombia">Empresa de desarrollo de software en Colombia</a></li>
              <li><a href="/cobertura">Cobertura completa de V1TR0 en el sur de Colombia y capitales</a></li>
              <li><a href="https://pos.v1tr0.com/cobertura/">V1TR0 POS — Sistema punto de venta y facturación DIAN en Colombia</a></li>
              <li><a href="https://tecnocrypter.com/ciberseguridad">TecnoCrypter — Ciberseguridad y auditoría web en Colombia</a></li>
              <li><a href="/about">Acerca de V1TR0 SAS</a></li>
            </ul>
          </nav>
        </main>
      </div>
    )
  }

  if (modo === "movil") {
    return (
      <ScrollProvider>
        {/* Scroll suave (Lenis) sincronizado con GSAP */}
        <SmoothScroll />
        <BackgroundAnimation />
        <MobileHome />
        <TechnologiesSection />
        {/* La casa V1TR0 también en teléfono; el panel del header conserva el chat. */}
        <ContactoAsistenteSection />
        <BlogsInvestigacionSection />
        <FooterSection />
      </ScrollProvider>
    )
  }

  return (
    <ScrollProvider>
      <BackgroundAnimation />

      <HomeScrollSnap>
        {/* Sección 1: Hero de aterrizaje con el h1 */}
        <HomeHero />

        {/* Sección 3: Proyectos de clientes publicados (carrusel curvo) */}
        <ProyectosEnProduccion />

        {/* Sección 4: Tecnologías, justo después del carrusel. HomeScrollSnap la
            reconoce por su tipo, no por su posición. */}
        <TechnologiesSection />

        {/* Tarjetas de navegación, después de Tecnologías */}
        <HomeBanner />

        {/* Sección 5: Texto dinámico */}
        <HomeTaglineSection />

        {/* Sección 6: el asistente. Ocupa el lugar de la vieja bifurcación
            software / hardware; las dos rutas siguen a mano como enlaces. */}
        <ContactoAsistenteSection />

        {/* Sección 7: Newsletter de Blogs & Investigación, justo antes del footer. */}
        <BlogsInvestigacionSection />

        {/* Sección 8: Footer */}
        <FooterSection />
      </HomeScrollSnap>
      
      {/* Modal Unificado */}
      <UnifiedContactModal 
        isOpen={isUnifiedModalOpen} 
        onClose={() => setIsUnifiedModalOpen(false)} 
      />
    </ScrollProvider>
  )
}
