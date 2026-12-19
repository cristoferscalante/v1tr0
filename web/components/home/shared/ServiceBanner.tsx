"use client"

import type React from "react"

import type { StaticImageData } from "next/image"
import type { ReactNode } from "react"
import Image from "next/image"
import { ArrowRightIcon } from "@/lib/icons"

import { useState, useContext, createContext, useRef } from "react"
import { X, Send } from "lucide-react"
import { gsap } from "gsap"
import { useGSAP } from "@gsap/react"
import { useRouter } from "next/navigation"
import { enviarContacto } from "@/lib/enviarContacto"

// Registrar el plugin useGSAP
gsap.registerPlugin(useGSAP)

// Contexto para detectar si estamos dentro de PinnedScrollSection
const PinnedScrollContext = createContext(false)

// Exportar el contexto para uso en PinnedScrollSection
export { PinnedScrollContext }

interface Feature {
  icon: ReactNode
  text: string
}

interface ServiceBannerProps {
  title: string
  description: string
  features?: Feature[]
  imageSrc: StaticImageData | string
  imageAlt: string
  ctaLink?: string
  ctaText?: string
  imageSize?: 'xs' | 'sm' | 'md' | 'lg' | 'custom'
  titleLink?: string

}

export default function ServiceBanner({
  title,
  description,
  features = [],
  imageSrc,
  imageAlt,
  ctaText,
  imageSize = 'md',
  titleLink,

}: ServiceBannerProps) {

  const router = useRouter()

  
  const [isPopupOpen, setIsPopupOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    serviceArea: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)



  // Detectar si estamos dentro de PinnedScrollSection
  const isInsidePinnedScroll = useContext(PinnedScrollContext)
  
  // Referencias para animaciones GSAP
  const titleRef = useRef<HTMLHeadingElement>(null)
  const descriptionRef = useRef<HTMLParagraphElement>(null)
  const featuresRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const modalRef = useRef<HTMLDivElement>(null)
  
  // Animaciones de entrada con GSAP (solo si NO está en PinnedScrollSection)
  useGSAP(() => {
    if (isInsidePinnedScroll) {
      // Animaciones específicas para PinnedScrollSection (segundo snap)
      
      // Configurar estado inicial para animaciones específicas
      if (titleRef.current) {
        gsap.set(titleRef.current, { opacity: 0, y: -50 }) // Desde arriba
      }
      if (descriptionRef.current) {
        gsap.set(descriptionRef.current, { opacity: 0, y: -30 }) // Desde arriba
      }
      if (featuresRef.current) {
        gsap.set(featuresRef.current, { opacity: 0, y: -40 }) // Desde arriba
      }
      if (imageRef.current) {
        gsap.set(imageRef.current, { opacity: 0, x: 100 }) // Desde la derecha
      }
      if (ctaRef.current) {
        gsap.set(ctaRef.current, { opacity: 0, y: 50 }) // Desde abajo
      }
      
      // Timeline para animaciones secuenciales
      const tl = gsap.timeline({ delay: 0.3 })
      
      // Contenido izquierdo desde arriba (título, descripción, features)
      tl.to([titleRef.current, descriptionRef.current, featuresRef.current].filter(Boolean), {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.2
      })
      // Imagen desde la derecha
      .to(imageRef.current, {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: "power2.out"
      }, "-=0.4") // Overlap con la animación anterior
      // Botones desde abajo
      .to(ctaRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out"
      }, "-=0.2") // Overlap con la animación anterior
      
      // Agregar animaciones sutiles continuas para la imagen
      if (imageRef.current) {
        // Verificar si el usuario prefiere movimiento reducido
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        
        if (!prefersReducedMotion) {
          // Animación de flotación sutil
          gsap.to(imageRef.current, {
            y: -8,
            duration: 3,
            ease: "power1.inOut",
            yoyo: true,
            repeat: -1
          })
          
          // Animación de respiración (escala sutil)
          gsap.to(imageRef.current, {
            scale: 1.03,
            duration: 4,
            ease: "power1.inOut",
            yoyo: true,
            repeat: -1,
            delay: 1.5
          })
          
          // Rotación muy sutil
          gsap.to(imageRef.current, {
            rotation: 0,
            duration: 6,
            ease: "power1.inOut",
            yoyo: true,
            repeat: -1,
            delay: 0.5
          })
        }
      }
      
      return
    }
    
    const elements = [
      titleRef.current,
      descriptionRef.current,
      featuresRef.current,
      ctaRef.current,
      imageRef.current
    ].filter(Boolean)
    
    // Configurar estado inicial
    gsap.set(elements, { opacity: 0, y: 20 })
    
    // Animación de entrada escalonada
    gsap.to(elements, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: "power2.out",
      stagger: 0.2
    })
  }, { dependencies: [isInsidePinnedScroll] })
  
  // Animación del modal
  useGSAP(() => {
    if (!isPopupOpen || !modalRef.current || isInsidePinnedScroll) {
      return
    }
    
    gsap.fromTo(modalRef.current, 
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out" }
    )
  }, { dependencies: [isPopupOpen, isInsidePinnedScroll] })

  // Hook para animaciones de interacción con contextSafe
  const { contextSafe } = useGSAP(() => {}, { dependencies: [] })


  
  // Animaciones de hover para el botón CTA
  const handleCtaHover = contextSafe((isHovering: boolean) => {
    if (!ctaRef.current || isInsidePinnedScroll) {
      return // Deshabilitar en PinnedScrollSection
    }
    
    gsap.to(ctaRef.current, {
      scale: isHovering ? 1.02 : 1,
      duration: 0.2,
      ease: "power2.out"
    })
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Envío real a buzon@v1tr0.com (respaldo: Telegram con el mensaje escrito)
    await enviarContacto(formData)

    setSubmitSuccess(true)
    setIsSubmitting(false)

    setTimeout(() => {
      setIsPopupOpen(false)
      setSubmitSuccess(false)
      setFormData({ name: "", email: "", message: "", serviceArea: "" })
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const placeholderImage = `/imagenes/icons/svg/placeholder.svg?height=400&width=500&query=${encodeURIComponent(imageAlt)}`

  return (
    <section className="min-h-[100dvh] lg:min-h-[100dvh] w-full px-3 sm:px-4 py-6 sm:py-8 lg:py-16 flex items-center bg-transparent">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center">
        <div className="lg:w-1/2 lg:pr-12">
          <h1
            ref={titleRef}
            onClick={() => titleLink && router.push(titleLink)}
            className={`text-2xl sm:text-3xl md:text-5xl font-bold text-textPrimary mb-4 sm:mb-6 leading-tight transition-all duration-300 [@media(hover:hover)]:hover:text-highlight [@media(hover:hover)]:hover:scale-105 [@media(hover:hover)]:hover:drop-shadow-[0_0_15px_rgba(38,255,223,0.5)] transform-gpu ${
              titleLink ? 'cursor-pointer' : 'cursor-default'
            }`}
          >
            {title}
          </h1>

          <p 
            ref={descriptionRef}
            className="text-textMuted text-sm sm:text-base mb-6 sm:mb-8 leading-relaxed"
          >
            {description}
          </p>

          <div
            ref={featuresRef}
            className="space-y-3 sm:space-y-4"
          >
            {features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-2 sm:space-x-3">
                <div className="p-1.5 sm:p-2 rounded-full bg-custom-2 text-highlight flex-shrink-0 mt-0.5">{feature.icon}</div>
                <p className="text-textPrimary text-xs sm:text-sm leading-relaxed">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:w-1/2 mt-8 sm:mt-10 lg:mt-0 flex flex-col items-center">
          <div 
            ref={imageRef}
            className="flex items-center justify-center mb-6 sm:mb-8"
            style={{ willChange: 'transform' }}
          >
            <Image
              src={imageSrc || placeholderImage}
              alt={imageAlt}
              width={imageSize === 'xs' ? 258 : imageSize === 'sm' ? 500 : imageSize === 'custom' ? 350 : imageSize === 'lg' ? 600 : 400}
          height={imageSize === 'xs' ? 258 : imageSize === 'sm' ? 500 : imageSize === 'custom' ? 350 : imageSize === 'lg' ? 600 : 400}
              className={`w-full h-auto ${
                imageSize === 'xs' ? 'max-w-[200px] sm:max-w-xs' : 
                imageSize === 'sm' ? 'max-w-[280px] sm:max-w-md' : 
                imageSize === 'custom' ? 'max-w-[240px] sm:max-w-sm' : 
                imageSize === 'lg' ? 'max-w-[320px] sm:max-w-xl' : 'max-w-[260px] sm:max-w-lg'
              } object-cover transition-all duration-700 ease-in-out`}
            />
          </div>
          
          {ctaText && (
            <div ref={ctaRef}>
              <button
                onClick={() => setIsPopupOpen(true)}
                onMouseEnter={() => handleCtaHover(true)}
                onMouseLeave={() => handleCtaHover(false)}
                className="bg-[#02505931] backdrop-blur-sm rounded-2xl border border-[#08A696]/20 transition-all duration-300 hover:border-[#08A696] hover:bg-[#02505950] inline-flex items-center px-8 py-4 text-lg font-semibold"
              >
                <span className="text-mint transition-colors duration-300">{ctaText}</span>
                <ArrowRightIcon className="ml-3 w-5 h-5 transition-transform duration-300 hover:translate-x-1 text-mint" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Modal del formulario */}
      {isPopupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div
            ref={modalRef}
            className="bg-backgroundSecondary rounded-xl p-6 w-full max-w-md border border-custom-2/30"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-textPrimary">Solicitar Consulta</h3>
              <button
                onClick={() => setIsPopupOpen(false)}
                className="p-1 rounded-full hover:bg-custom-1/50 transition-colors"
              >
                <X className="w-5 h-5 text-textMuted" />
              </button>
            </div>

            {submitSuccess ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-green-500" />
                </div>
                <h4 className="text-lg font-semibold text-textPrimary mb-2">¡Mensaje enviado!</h4>
                <p className="text-textMuted">Nos pondremos en contacto contigo lo antes posible.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-textMuted mb-1">
                    Nombre
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-custom-1/30 border border-custom-2/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-highlight text-textPrimary"
                    placeholder="Tu nombre"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-textMuted mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-custom-1/30 border border-custom-2/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-highlight text-textPrimary"
                    placeholder="tu@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="serviceArea" className="block text-sm font-medium text-textMuted mb-1">
                    Área de Servicio
                  </label>
                  <select
                    id="serviceArea"
                    name="serviceArea"
                    value={formData.serviceArea}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-custom-1/30 border border-custom-2/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-highlight text-textPrimary"
                  >
                    <option value="" disabled>
                      Selecciona un área
                    </option>
                    <option value="desarrollo">Desarrollo de Software</option>
                    <option value="gestion">Gestión de Proyectos</option>
                    <option value="datos">Ciencia de Datos y Análisis Avanzado</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-textMuted mb-1">
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-2 bg-custom-1/30 border border-custom-2/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-highlight resize-none text-textPrimary"
                    placeholder="¿En qué podemos ayudarte?"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-gradient-to-r from-custom-3 to-custom-4 text-white rounded-lg font-medium hover:from-highlight hover:to-custom-3 transition-all duration-300 flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                      Enviando...
                    </>
                  ) : (
                    "Enviar mensaje"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </section>
  )
}
