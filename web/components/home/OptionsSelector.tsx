"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

interface OptionData {
  id: number
  title: string
  subtitle: string
  description: string
  features: string[]
  icon: React.ReactElement
  color: string
  gradient: string
  image: string
  category: string
}

interface OptionsSelectorProps {
  setIsUnifiedModalOpen?: (isOpen: boolean) => void
  onCategorySelect?: (category: string) => void
}

const optionsData: OptionData[] = [
  {
    id: 1,
    title: "Desarrollo de Software",
    subtitle: "Soluciones digitales a medida",
    description: "Creamos soluciones de software innovadoras y escalables para impulsar tu negocio hacia el futuro digital.",
    features: [
      "E-Commerce personalizados",
      "Landing Pages optimizadas",
      "Aplicaciones Web escalables",
      "Portafolios profesionales"
    ],
    icon: <div className="w-6 h-6" />,
    color: "#08a696",
    gradient: "from-custom-3/30 via-custom-2/20 to-custom-4/30",
    image: "/imagenes/home/negocios/landing.webp",
    category: "Desarrollo de Software"
  },
  {
    id: 2,
    title: "Sistemas de Información",
    subtitle: "Datos que impulsan decisiones",
    description: "Los datos son un activo estratégico. Comprenderlos, gestionarlos y convertirlos en decisiones estratégicas es lo que marca la diferencia.",
    features: [
      "Dashboards & Analytics",
      "Sistemas de gestión empresarial",
      "Análisis avanzado de datos",
      "Reportes interactivos"
    ],
    icon: <div className="w-6 h-6" />,
    color: "#26ffdf",
    gradient: "from-custom-4/30 via-custom-3/20 to-custom-2/30",
    image: "/imagenes/home/negocios/portafolio.webp",
    category: "Sistemas de Información"
  },
  {
    id: 3,
    title: "Automatización de Tareas",
    subtitle: "Optimiza y libera tu tiempo",
    description: "Optimizamos tus procesos empresariales mediante la automatización inteligente, liberando tiempo valioso y reduciendo errores humanos.",
    features: [
      "Bots & Agentes IA",
      "Workflows automatizados",
      "Integraciones de sistemas",
      "Herramientas de productividad"
    ],
    icon: <div className="w-6 h-6" />,
    color: "#1e7d7d",
    gradient: "from-custom-2/30 via-custom-4/20 to-custom-3/30",
    image: "/imagenes/home/negocios/personalizada.webp",
    category: "Automatización de Tareas"
  }
]

export default function OptionsSelector({ setIsUnifiedModalOpen, onCategorySelect }: OptionsSelectorProps = {}) {
  const [activeOption, setActiveOptionState] = useState<number>(0)

  const handleOptionClick = (option: OptionData) => {
    // Si ya está activa, navegar a proyectos
    if (activeOption === option.id) {
      scrollToProjects(option.category)
    } else {
      // Mostrar detalles
      setActiveOptionState(option.id)
    }
  }

  const scrollToProjects = (category?: string) => {
    const projectsSection = document.querySelector('.project-bank-section')
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' })
      
      // Notificar la categoría seleccionada si hay callback
      if (onCategorySelect && category) {
        setTimeout(() => {
          onCategorySelect(category)
        }, 800)
      }
    }
  }

  return (
    <section className="w-full py-8 bg-transparent">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-textPrimary mb-4">
            Desarrollamos vida digital
          </h2>
          <p className="text-lg text-textMuted max-w-2xl mx-auto">
            Elige la solución perfecta para llevar tu proyecto al siguiente nivel
          </p>
        </motion.div>

        {/* Desktop Layout - Horizontal Accordion */}
        <div className="hidden lg:block">
          <div className="flex h-[280px] gap-4 rounded-2xl overflow-visible">
            {optionsData.map((option) => (
              <motion.div
                key={option.id}
                className={`relative cursor-pointer transition-all duration-700 ease-out rounded-xl overflow-hidden group ${
                  activeOption === option.id ? 'flex-[3]' : 'flex-1'
                }`}
                onClick={() => handleOptionClick(option)}
                animate={{
                  y: activeOption === option.id ? 0 : [0, -8, 0],
                  transition: activeOption === option.id ? 
                    { duration: 0.3 } : 
                    { 
                      duration: 3, 
                      repeat: Infinity, 
                      ease: "easeInOut",
                      delay: option.id * 0.5
                    }
                }}
                whileHover={{ 
                  y: activeOption === option.id ? 0 : -12
                }}
                style={{
                  border: 'none',
                  backgroundColor: activeOption === option.id ? `${option.color}10` : 'transparent',
                  boxShadow: 'none'
                }}
              >
                {/* Full Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-300 ease-out group-hover:scale-110"
                  style={{
                    backgroundImage: `url(${option.image})`,
                  }}
                />

                {/* Blur Overlay - Solo cuando está expandida */}
                {activeOption === option.id && (
                  <div className="absolute inset-0 backdrop-blur-sm bg-black/40 transition-all duration-700" />
                )}

                {/* Content */}
                <div className="relative z-10 p-8 h-full flex flex-col">
                  {/* Icon - Siempre visible, tamaño adaptativo */}
                  <motion.div 
                    className={`${activeOption !== option.id ? 'flex-1 flex items-center justify-center' : 'flex items-center gap-4 mb-6'}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ 
                      opacity: 1, 
                      scale: 1,
                      transition: { duration: 0.4, ease: "easeOut" }
                    }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  >
                    {option.icon}
                    {/* Title - Solo visible cuando está activa */}
                    {activeOption === option.id && (
                      <div>
                        <h3 className="text-xl font-bold text-white drop-shadow-lg">
                          {option.title}
                        </h3>
                      </div>
                    )}
                  </motion.div>

                  {/* Expanded Content */}
                  <AnimatePresence>
                    {activeOption === option.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                        className="flex-1 flex flex-col justify-between"
                      >
                        <div className="px-2">
                          <p className="text-white mb-4 leading-relaxed text-sm drop-shadow-lg">
                            {option.description}
                          </p>
                          
                          <div className="space-y-2 mb-6">
                            {option.features.map((feature, index) => (
                              <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-center gap-3"
                              >
                                <div
                                  className="w-1.5 h-1.5 rounded-full"
                                  style={{ backgroundColor: option.color }}
                                />
                                <span className="text-xs text-white drop-shadow-lg">
                                  {feature}
                                </span>
                              </motion.div>
                            ))}
                          </div>
                          
                          {/* Botón Ver Proyectos */}
                          <motion.button
                            onClick={(e) => {
                              e.stopPropagation()
                              scrollToProjects(option.category)
                            }}
                            className="w-full bg-white/90 hover:bg-white text-custom-3 font-semibold py-2 px-4 transition-all duration-300 flex items-center justify-center gap-2"
                            style={{ borderRadius: 0 }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <span>Ver Proyectos</span>
                            <ArrowRight className="w-4 h-4" />
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile/Tablet Layout - Vertical Accordion */}
        <div className="lg:hidden space-y-4">
          {optionsData.map((option) => (
            <motion.div
              key={option.id}
              className="rounded-xl overflow-hidden border relative"
              style={{
                backgroundColor: `${option.color}10`,
                borderColor: `${option.color}60`,
                minHeight: activeOption === option.id ? 'auto' : '180px'
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              {/* Full Background Image for Mobile */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-all duration-700"
                style={{
                  backgroundImage: `url(${option.image})`,
                  filter: activeOption === option.id ? 'none' : 'brightness(0.8)'
                }}
              />

              {/* Blur Overlay - Solo cuando está expandida */}
              {activeOption === option.id && (
                <div className="absolute inset-0 backdrop-blur-sm bg-black/40 transition-all duration-700" />
              )}
              
              {/* Semi-transparent overlay para las colapsadas */}
              {activeOption !== option.id && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              )}
              
              {/* Header - Always Visible */}
              <div
                className={`cursor-pointer relative z-10 flex items-center ${
                  activeOption === option.id ? 'p-5' : 'min-h-[180px] p-5'
                }`}
                onClick={() => handleOptionClick(option)}
              >
                <div className="flex items-center justify-between w-full">
                  {/* Solo mostrar título e icono cuando está expandida en móvil */}
                  {activeOption === option.id && (
                    <motion.div 
                      className="flex items-center gap-4"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      {option.icon}
                      <div>
                        <h3 className="text-lg font-bold text-white drop-shadow-lg">
                          {option.title}
                        </h3>
                      </div>
                    </motion.div>
                  )}
                  
                  {/* Mostrar título e icono cuando está colapsada - centrado verticalmente */}
                  {activeOption !== option.id && (
                    <motion.div 
                      className="flex flex-col items-center justify-center flex-1 gap-3"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {option.icon}
                      <h3 className="text-xl font-bold text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                        {option.title}
                      </h3>
                      <p className="text-sm text-white/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                        {option.subtitle}
                      </p>
                    </motion.div>
                  )}
                  
                  <motion.div
                    className="absolute right-5"
                    animate={{ rotate: activeOption === option.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ArrowRight
                      className="w-5 h-5 text-white drop-shadow-lg transform rotate-90"
                    />
                  </motion.div>
                </div>
              </div>

              {/* Expanded Content */}
              <AnimatePresence>
                {activeOption === option.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 pt-0 border-t border-custom-2/20 relative z-10">
                      <p className="text-white mb-4 leading-relaxed text-sm drop-shadow-lg">
                        {option.description}
                      </p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                        {option.features.map((feature, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center gap-3"
                          >
                            <div
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ backgroundColor: option.color }}
                            />
                            <span className="text-xs text-white drop-shadow-lg">
                              {feature}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                      
                      {/* Botón Ver Proyectos Mobile */}
                      <motion.button
                        onClick={(e) => {
                          e.stopPropagation()
                          scrollToProjects(option.category)
                        }}
                        className="w-full bg-white/90 hover:bg-white text-custom-3 font-semibold py-2 px-4 transition-all duration-300 flex items-center justify-center gap-2"
                        style={{ borderRadius: 0 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span>Ver Proyectos</span>
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
        
        {/* Botones independientes fuera del acordeón */}
        <motion.div
          className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <motion.button
            onClick={() => {
              // Lógica para abrir modal de consulta
              if (setIsUnifiedModalOpen) {
                setIsUnifiedModalOpen(true)
              }
            }}
            className="w-full sm:flex-1 bg-white/90 dark:bg-[#02505931] backdrop-blur-sm border border-[#08A696]/60 dark:border-[#08A696]/30 rounded-2xl px-6 py-3 font-semibold transition-all duration-300 hover:bg-[#08A696]/10 dark:hover:bg-background/20 hover:border-[#08A696] text-accentText flex items-center justify-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Solicitar consulta</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
          
          <motion.button
            onClick={() => {
              // Lógica para abrir modal de agendar reunión
              window.open('/agendar-reunion', '_blank')
            }}
            className="w-full sm:flex-1 bg-white/90 dark:bg-[#02505931] backdrop-blur-sm border border-[#08A696]/60 dark:border-[#08A696]/30 rounded-2xl px-6 py-3 font-semibold transition-all duration-300 hover:bg-[#08A696]/10 dark:hover:bg-background/20 hover:border-[#08A696] text-accentText flex items-center justify-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Agendar Reunión</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}