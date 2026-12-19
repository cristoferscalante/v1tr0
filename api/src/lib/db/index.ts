import { drizzle } from "drizzle-orm/node-postgres"
import pg from "pg"
import * as schema from "./schema"

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL ?? "postgres://v1tr0:v1tr0@localhost:5432/v1tr0",
  max: Number(process.env.DB_POOL_MAX ?? 10),
  // Neon exige SSL; el Postgres local del contenedor no.
  ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: false } : undefined,
})

export const db = drizzle(pool, { schema })
