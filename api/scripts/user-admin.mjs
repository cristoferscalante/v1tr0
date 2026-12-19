// Administración de usuarios sin servicios externos. Se ejecuta dentro del contenedor:
//   docker compose exec -T api node --input-type=module - make-admin correo@dominio.com   < api/scripts/user-admin.mjs
//   docker compose exec -e NEW_PASSWORD='Nueva#Clave1' -T api node --input-type=module - set-password correo@dominio.com < api/scripts/user-admin.mjs
//   ... create-user correo   (env NEW_PASSWORD, NEW_NAME)   alta interna, no hay registro público
//   ... list                                  lista usuarios y roles
import pg from "pg"
import { randomBytes, randomUUID, scrypt } from "node:crypto"

const [cmd, emailArg] = process.argv.slice(2)
const email = emailArg?.trim().toLowerCase()
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 1 })
const q = async (t, p) => (await pool.query(t, p)).rows

const N = 32768, R = 8, P = 1
const hash = async (pw) => {
  const salt = randomBytes(16)
  const key = await new Promise((res, rej) =>
    scrypt(pw.normalize("NFKC"), salt, 64, { N, r: R, p: P, maxmem: 128 * N * R + 1024 * 1024 }, (e, k) => (e ? rej(e) : res(k))))
  return ["scrypt", N, R, P, salt.toString("base64"), key.toString("base64")].join("$")
}

try {
  if (cmd === "list") {
    console.table(await q(`select u.email, p.role, (u.password_hash is not null) as con_contrasena from users u left join profiles p on p.id = u.id order by u.email`))
  } else if (cmd === "make-admin" && email) {
    // Un solo administrador (el de la tienda): quien ya lo era pasa a cliente.
    const r = await q(`update profiles set role = 'admin' where email = $1 returning id`, [email])
    if (r.length) await q(`update profiles set role = 'client' where role <> 'client' and id <> $1`, [r[0].id])
    console.log(r.length ? `${email} es ahora el único administrador` : "No existe ese usuario")
  } else if (cmd === "create-user" && email) {
    // Alta interna (no hay registro público). NEW_PASSWORD y NEW_NAME por entorno; ROLE=admin opcional.
    const pw = process.env.NEW_PASSWORD, name = (process.env.NEW_NAME || email.split("@")[0]).slice(0, 120)
    if (!pw || pw.length < 8 || !/[A-Z]/.test(pw) || !/\d/.test(pw) || !/[^A-Za-z0-9]/.test(pw))
      throw new Error("NEW_PASSWORD: mínimo 8, con mayúscula, número y símbolo")
    const id = randomUUID()
    await q(`insert into users (id, name, email, password_hash) values ($1,$2,$3,$4)`, [id, name, email, await hash(pw)])
    await q(`insert into profiles (id, email, name, role) values ($1,$2,$3,'client')`, [id, email, name])
    console.log(`Usuario ${email} creado${process.env.ROLE === "admin" ? "; ejecuta make-admin para darle el rol" : ""}`)
  } else if (cmd === "set-password" && email) {
    const pw = process.env.NEW_PASSWORD
    if (!pw || pw.length < 8) throw new Error("Define NEW_PASSWORD (mínimo 8 caracteres)")
    const r = await q(`update users set password_hash = $2 where email = $1 returning id`, [email, await hash(pw)])
    if (r.length) await q(`delete from sessions where user_id = $1`, [r[0].id])
    console.log(r.length ? `Contraseña de ${email} actualizada; sesiones cerradas` : "No existe ese usuario")
  } else {
    console.log("Uso: list | make-admin <correo> | create-user <correo> | set-password <correo> (con NEW_PASSWORD)")
  }
} finally {
  await pool.end()
}
