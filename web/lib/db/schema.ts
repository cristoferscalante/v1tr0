/**
 * Constantes y tipos del esquema que también necesita el navegador.
 * La definición completa de tablas (Drizzle) vive solo en la API (api/src/lib/db/schema.ts);
 * si cambia alguna de estas listas, hay que actualizarla en los dos sitios.
 */
export const PROJECT_TRACKS = ["planning", "development", "quality", "maintenance"] as const
export type ProjectTrack = (typeof PROJECT_TRACKS)[number]

export const TASK_STATUSES = ["todo", "in_progress", "blocked", "done"] as const
export type TaskStatus = (typeof TASK_STATUSES)[number]

export const TASK_PRIORITIES = ["low", "medium", "high", "urgent"] as const
export type TaskPriority = (typeof TASK_PRIORITIES)[number]

export const PROJECT_MEMBER_ROLES = ["lead", "developer", "designer", "qa", "observer"] as const
export type ProjectMemberRole = (typeof PROJECT_MEMBER_ROLES)[number]
