import { migrate } from "drizzle-orm/node-postgres/migrator"
import { sql } from "drizzle-orm"
import { db } from "@/lib/db"

/**
 * Aplica las migraciones pendientes al arrancar (RUN_MIGRATIONS=true).
 *
 * Si la base ya trae las tablas (p. ej. se restauró un volcado de Neon) pero nunca pasó por
 * el migrador, se omite: crear otra vez las tablas del baseline fallaría.
 */
export async function runMigrations() {
  const exists = await db.execute(sql`select
      to_regclass('public.profiles') is not null as has_schema,
      to_regclass('drizzle.__drizzle_migrations') is not null as has_journal`)
  const row = exists.rows[0] as { has_schema: boolean; has_journal: boolean }
  if (row.has_schema && !row.has_journal) {
    console.log("[api] la base ya tiene el esquema (restaurada): se omiten las migraciones")
    // Cambios posteriores al baseline que una base restaurada no recibiría del migrador:
    await db.execute(sql`alter table users add column if not exists password_hash text`)
    await db.execute(sql`alter table orders alter column profile_id drop not null`)
    return
  }
  await migrate(db, { migrationsFolder: process.env.MIGRATIONS_DIR ?? "./drizzle/migrations" })
  console.log("[api] migraciones al día")
}
