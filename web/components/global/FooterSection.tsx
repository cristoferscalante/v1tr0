"use client"

import { forwardRef, useRef } from "react"
import { motion } from "framer-motion"
import { GitHubIcon } from "@/lib/icons"
import Image from "next/image"
import Link from "next/link"
import useSnapAnimations from '@/hooks/use-snap-animations'
import { usePathname } from "next/navigation"
import { siteConfig } from "@/config/site"
import { footerUbicacionSlugs, ubicacionPages } from "@/lib/data/ubicaciones"

import {
  LinkedInIcon,
  EmailIcon,
  TikTokIcon,
} from "@/lib/icons"

/**
 * Pie de página del sitio.
 *
 * Es un mapa del sitio, no un espacio publicitario. Antes vivían aquí tres
 * tarjetas decorativas ("Desarrollo", "Diseño", "Innovación") que ocupaban un
 * tercio del alto y no enlazaban a ninguna parte: en un pie, cada bloque que
 * no es un enlace es autoridad interna que se deja de repartir a las páginas
 * que sí interesa posicionar.
 *
 * Todos los datos salen de `config/site.ts`. Eso no es preferencia de estilo:
 * la ficha de contacto de aquí abajo y el `LocalBusiness` de los datos
 * estructurados tienen que decir exactamente lo mismo, porque Google contrasta
 * uno contra otro. Con una sola fuente, no pueden discrepar.
 */

const socialLinks = [
  { icon: <GitHubIcon className="w-5 h-5" />, href: siteConfig.social.github, label: "GitHub V1TR0" },
  { icon: <LinkedInIcon className="w-5 h-5" />, href: siteConfig.social.linkedin, label: "LinkedIn V1TR0" },
  { icon: <TikTokIcon className="w-5 h-5" />, href: siteConfig.social.tiktok, label: "TikTok V1TR0" },
  { icon: <EmailIcon className="w-5 h-5" />, href: `mailto:${siteConfig.company.email}`, label: "Enviar correo a V1TR0" },
]

/** Columna de servicios: las rutas por las que entra un cliente que ya decidió. */
const serviciosLinks = [
  { href: "/contratar-software", label: "Software a medida" },
  { href: "/hardware-iot", label: "Hardware e IoT" },
  { href: "/servicios/ecommerce", label: "Comercio electrónico" },
  { href: "/servicios/landing-pages", label: "Landing pages y webs" },
  { href: "/tienda", label: "Tienda" },
  { href: "https://pos.v1tr0.com/cobertura/", label: "Sistema POS (DIAN)", external: true },
  { href: "https://tecnocrypter.com/ciberseguridad", label: "Ciberseguridad", external: true },
]

const footerUbicaciones = footerUbicacionSlugs
  .map((slug) => ubicacionPages.find((p) => p.slug === slug))
  .filter((p): p is NonNullable<typeof p> => Boolean(p))

/** Columna de empresa: lo que se consulta antes de decidir. */
const empresaLinks = [
  { href: "/about", label: "Nosotros" },
  { href: "/portfolio", label: "Portafolio" },
  { href: "/laboratorio", label: "Laboratorio" },
  { href: "/blog", label: "Blog" },
  { href: "/servicios", label: "Todos los servicios" },
]

const legalLinks = [
  { href: "/terminos", label: "Términos" },
  { href: "/privacidad", label: "Privacidad" },
  { href: "/cookies", label: "Cookies" },
]

interface FooterSectionProps {
  className?: string;
}

const FooterSection = forwardRef<HTMLDivElement, FooterSectionProps>(() => {
  // La tienda usa su propio sistema de superficies (ver .shop-* en globals.css)
  const pathname = usePathname()
  const isShop = pathname?.startsWith("/tienda") ?? false
  const sectionRef = useRef<HTMLDivElement>(null)

  useSnapAnimations({
    sections: ['.footer-section'],
    duration: 0.8,
    enableCircularNavigation: false,
    singleAnimation: true,
    onSnapComplete: () => {
      // Footer animation completed
    }
  })

  const tituloColumna = `text-[11px] font-semibold uppercase tracking-[0.18em] mb-4 text-accentText`

  // En escritorio las columnas de enlaces bajan su título hasta quedar alineadas
  // debajo del logo de la columna de marca (logo h-20 + mb-5 ≈ 6.25rem).
  const navColumna = "lg:pt-[6.25rem]"

  const enlaceColumna =
    "text-sm text-[#04423c] dark:text-white/60 transition-colors duration-200 hover:text-accentText dark:hover:text-mint"

  return (
    <footer
      ref={sectionRef}
      role="contentinfo"
      /*
        Altura natural, no `min-h-screen`.
        Con alto de pantalla forzado y contenido centrado verticalmente, todo
        lo que excede el viewport se recorta por arriba y por abajo a la vez
        —los legales desaparecían en pantallas cortas—. Un pie debe medir lo
        que mide su contenido.
      */
      className={`footer-section w-full ${
        isShop
          ? ("bg-[#1e2123]")
          : ("bg-white/[0.015] backdrop-blur-sm border-t border-white/[0.07]")
      } pt-16 sm:pt-20 pb-24 sm:pb-14 px-4 sm:px-6 font-sans relative`}
      aria-label="Pie de página V1TR0"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/*
          Cuatro columnas en escritorio, dos en tableta, una en celular.
          La de marca va primera porque es la que carga la ficha NAP: si el
          espacio obliga a apilar, el dato de contacto queda arriba.
        */}
        <div className="footer-grid animate-element relative z-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <address className="not-italic col-span-2 lg:col-span-1">
            {/*
              El isotipo tiene dos versiones: la de modo claro lleva el trazo
              en verde oscuro para que contraste sobre fondo blanco. Va marcado
              como decorativo porque la razón social lo acompaña justo debajo.
            */}
            <Image
              src={"/imagenes/logos/v1tr0-logo.svg"}
              alt=""
              aria-hidden="true"
              width={56}
              height={48}
              className="mb-5 h-20 w-auto"
              priority={false}
            />
            <p className="text-lg font-bold text-[#04423c] dark:text-white">{siteConfig.company.legalName}</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#04423c]/80 dark:text-white/60">
              Software a medida, hardware e IoT desde {siteConfig.company.address.city}, {siteConfig.company.address.region}.
            </p>
            <div className="mt-5 space-y-1.5 text-sm text-[#04423c] dark:text-white/60">
              <p>{siteConfig.company.address.street}</p>
              <p>
                {siteConfig.company.address.city}, {siteConfig.company.address.region}, {siteConfig.company.address.country}
              </p>
              <p>
                <a
                  href={`tel:${siteConfig.company.phoneE164}`}
                  className="font-semibold text-[#085c54] transition-colors hover:text-accentText dark:text-mint dark:hover:text-[#b2fff6]"
                >
                  {siteConfig.company.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${siteConfig.company.email}`} className={enlaceColumna}>
                  {siteConfig.company.email}
                </a>
              </p>
              <p className="text-[#04423c]/60 dark:text-white/60">Lunes a viernes, 8:00 a 18:00</p>
            </div>
          </address>

          <nav aria-label="Servicios" className={navColumna}>
            <h3 className={tituloColumna}>Servicios</h3>
            <ul className="space-y-2.5">
              {serviciosLinks.map((link) => (
                <li key={link.href}>
                  {"external" in link && link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={enlaceColumna}
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link href={link.href} prefetch={false} className={enlaceColumna}>
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Cobertura" className={navColumna}>
            <h3 className={tituloColumna}>Cobertura</h3>
            {/*
              Conecta las plazas prioritarias desde el pie y apunta al directorio
              `/cobertura` para que las 19 plazas queden a 2 clics del inicio.
            */}
            <ul className="space-y-2">
              {footerUbicaciones.map((page) => (
                <li key={page.slug}>
                  <Link href={`/${page.slug}`} prefetch={false} className={enlaceColumna}>
                    Software en {page.lugar}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/cobertura"
                  prefetch={false}
                  className="text-sm font-semibold text-accentText transition-colors hover:underline dark:text-mint"
                >
                  Ver toda la cobertura →
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Empresa" className={navColumna}>
            <h3 className={tituloColumna}>Empresa</h3>
            <ul className="space-y-2.5">
              {empresaLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} prefetch={false} className={enlaceColumna}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div
          /*
            El sangrado izquierdo en escritorio y el respiro inferior en móvil
            dejan libre la esquina donde vive el botón flotante de WhatsApp,
            que es `fixed` y por tanto se monta sobre lo que quede al final del
            scroll: sin esto, tapaba el aviso de copyright.
          */
          className={`footer-bottom animate-element relative z-10 mt-12 flex flex-col items-center gap-6 border-t pt-8 sm:mt-14 md:flex-row md:justify-between md:pl-20 border-[#08A696]/20 dark:border-white/10`}
        >
          <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-5 sm:text-left">
            <p className="text-sm font-medium text-[#04423c] dark:text-white/60">
              &copy; {new Date().getFullYear()} {siteConfig.name}
            </p>
            <nav className="flex gap-4" aria-label="Navegación legal">
              {legalLinks.map((link) => (
                <Link key={link.href} href={link.href} prefetch={false} className={enlaceColumna}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex gap-3" aria-label="Redes sociales">
            {socialLinks.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                aria-label={link.label}
                className="flex items-center justify-center rounded-xl border border-[#08A696]/60 bg-white/70 p-2.5 text-[#085c54] transition-colors duration-300 hover:border-[#08A696] hover:bg-[#08A696]/10 dark:border-white/10 dark:bg-white/[0.02] dark:text-white/70 dark:hover:border-mint/50 dark:hover:bg-white/[0.04] dark:hover:text-mint"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
              >
                {link.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
})

FooterSection.displayName = "FooterSection"

export default FooterSection
