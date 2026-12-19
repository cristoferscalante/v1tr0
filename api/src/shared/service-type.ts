/** Los 7 tipos de servicio de un proyecto (versión sin íconos para el servidor; el front tiene la suya con íconos). */
export const SERVICE_TYPES = [
  "landing_page",
  "ecommerce",
  "web_app",
  "mobile_app",
  "branding",
  "maintenance",
  "other",
] as const

export type ServiceType = (typeof SERVICE_TYPES)[number]

export const SERVICE_TYPE_META: Record<ServiceType, { label: string; color: string }> = {
  landing_page: { label: "Landing Page", color: "#60A5FA" },
  ecommerce: { label: "E-commerce", color: "#FB923C" },
  web_app: { label: "Web App", color: "#26FFDF" },
  mobile_app: { label: "App Móvil", color: "#B794F6" },
  branding: { label: "Branding", color: "#FF6B9D" },
  maintenance: { label: "Mantenimiento", color: "#F2C94C" },
  other: { label: "Otro", color: "#4ADE80" },
}
