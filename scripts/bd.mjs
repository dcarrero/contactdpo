// Acceso a la base privada. El resto de scripts solo usa lo que exporta este módulo, así que cambiar de
// motor se hace aquí. Orden: Cloudflare D1 si hay credenciales; si no, el SQLite local; si no, sin base.
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = (r) => fileURLToPath(new URL(`../${r}`, import.meta.url))
export const LOCAL = raiz('.datos/contactdpo.sqlite')
const MIGRACIONES = raiz('bd/migraciones')
/** Última copia de D1, fuera de la versión desplegada: si D1 no responde, se compila con ella. */
const COPIA = process.env.BD_COPIA ?? join(homedir(), '.contactdpo', 'ultima-copia.json')
export const TABLAS = { brechas: ['id'], correcciones: ['brecha_id', 'campo'], ico: ['id'], dpd: ['id'], autoridades: ['id'], tipos_mensaje: ['tipo'] }

// Las credenciales nunca van en la carpeta del proyecto, ni siquiera en un .env ignorado por git.
const CREDENCIALES = join(homedir(), '.contactdpo', 'env')
if (existsSync(CREDENCIALES)) process.loadEnvFile(CREDENCIALES)

async function sqlite(ruta) {
  const { DatabaseSync } = await import('node:sqlite')
  if (ruta !== ':memory:') mkdirSync(dirname(ruta), { recursive: true })
  const db = new DatabaseSync(ruta)
  return { tipo: 'local', consultar: async (sql, ...p) => db.prepare(sql).all(...p), ejecutar: async (sql) => db.exec(sql) }
}

function d1({ D1_CUENTA, D1_BASE, D1_TOKEN }) {
  const url = `https://api.cloudflare.com/client/v4/accounts/${D1_CUENTA}/d1/database/${D1_BASE}/query`
  const pedir = async (cuerpo) => {
    const r = await fetch(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${D1_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(cuerpo),
      signal: AbortSignal.timeout(60_000),
    })
    const j = await r.json().catch(() => null)
    if (!r.ok || !j?.success) throw new Error(`D1 respondió ${r.status}: ${j?.errors?.map((e) => e.message).join('; ') ?? 'sin detalle'}`)
    return j.result
  }
  return {
    tipo: 'D1',
    consultar: async (sql, ...params) => (await pedir({ sql, params })).at(-1).results,
    ejecutar: async (sql) => void (await pedir({ sql })),
  }
}

/** Devuelve la base, ya migrada, o null si no hay ninguna configurada. */
export async function abrir({ crear = false } = {}) {
  const { D1_CUENTA, D1_BASE, D1_TOKEN } = process.env
  if (D1_TOKEN || D1_BASE || D1_CUENTA) {
    if (!(D1_TOKEN && D1_BASE && D1_CUENTA)) throw new Error('Faltan variables de D1: hacen falta D1_CUENTA, D1_BASE y D1_TOKEN.')
    const bd = d1(process.env)
    await migrar(bd)
    return bd
  }
  if (!crear && !existsSync(LOCAL)) return null
  const bd = await sqlite(LOCAL)
  await migrar(bd)
  return bd
}

/** Como abrir(), pero si D1 falla trabaja en memoria con la última copia. Solo para compilar. */
export async function abrirParaCompilar() {
  try {
    return await abrir()
  } catch (e) {
    if (!existsSync(COPIA)) throw e
    console.error(`✗ ${e.message}\n  Se usa la última copia: ${COPIA}`)
    const bd = await sqlite(':memory:')
    await migrar(bd)
    await cargar(bd, JSON.parse(readFileSync(COPIA, 'utf8')))
    return { ...bd, tipo: 'copia' }
  }
}

async function migrar(bd) {
  await bd.ejecutar('CREATE TABLE IF NOT EXISTS migraciones (nombre TEXT PRIMARY KEY, fecha TEXT NOT NULL)')
  const hechas = new Set((await bd.consultar('SELECT nombre FROM migraciones')).map((m) => m.nombre))
  for (const nombre of readdirSync(MIGRACIONES).filter((f) => f.endsWith('.sql')).sort()) {
    if (hechas.has(nombre)) continue
    await bd.ejecutar(readFileSync(join(MIGRACIONES, nombre), 'utf8'))
    await bd.consultar("INSERT INTO migraciones VALUES (?, datetime('now'))", nombre)
    console.log(`✓ migración ${nombre} (${bd.tipo})`)
  }
}

/**
 * Inserta o actualiza filas. Van en bloques como un único parámetro JSON, porque D1 admite
 * 100 parámetros por consulta y cobra cada petición en tiempo.
 */
export async function guardar(bd, tabla, filas) {
  if (!filas.length) return
  const claves = TABLAS[tabla]
  const columnas = Object.keys(filas[0])
  const sql = `INSERT INTO ${tabla} (${columnas.join(', ')})
    SELECT ${columnas.map((_, i) => `json_extract(value, '$[${i}]')`).join(', ')} FROM json_each(?) WHERE true
    ON CONFLICT (${claves.join(', ')}) DO UPDATE SET ${columnas.filter((c) => !claves.includes(c)).map((c) => `${c} = excluded.${c}`).join(', ')}`
  let bloque = [], peso = 0
  const enviar = async () => {
    if (bloque.length) await bd.consultar(sql, `[${bloque.join(',')}]`)
    bloque = []; peso = 0
  }
  for (const f of filas) {
    const t = JSON.stringify(columnas.map((c) => f[c] ?? null))
    const n = Buffer.byteLength(t)
    if (peso + n > 500_000) await enviar()
    bloque.push(t); peso += n
  }
  await enviar()
}

/**
 * Deja la tabla como la fuente y solo escribe lo que cambia. Lo que ya no está se marca como retirado, salvo
 * que falte más del 10 %: eso parece una importación a medias.
 */
export async function sincronizar(bd, tabla, nuevas, fuente) {
  const ahora = new Date().toISOString()
  const filtro = fuente ? ' WHERE fuente = ?' : ''
  const actuales = new Map((await bd.consultar(`SELECT * FROM ${tabla}${filtro}`, ...(fuente ? [fuente] : []))).map((f) => [f.id, f]))
  const ids = new Set(nuevas.map((f) => f.id))
  const cambios = nuevas
    .filter((f) => actuales.get(f.id)?.datos !== f.datos || actuales.get(f.id).retirada)
    .map((f) => ({ ...f, alta: actuales.get(f.id)?.alta ?? ahora, actualizada: ahora, retirada: null }))
  const vigentes = [...actuales.values()].filter((f) => !f.retirada)
  let faltan = vigentes.filter((f) => !ids.has(f.id))
  if (faltan.length > vigentes.length * 0.1) {
    console.error(`✗ ${fuente ?? tabla}: faltan ${faltan.length} de ${vigentes.length} fichas. Se conservan las que había.`)
    faltan = []
  }
  await guardar(bd, tabla, [...cambios, ...faltan.map((f) => ({ ...f, retirada: ahora }))])
  console.log(`  ${fuente ?? tabla} en la base (${bd.tipo}): ${cambios.length} nuevas o cambiadas, ${faltan.length} retiradas`)
}

export async function volcar(bd) {
  const todo = {}
  for (const t of Object.keys(TABLAS)) todo[t] = await bd.consultar(`SELECT * FROM ${t}`)
  return todo
}
export async function cargar(bd, todo) {
  for (const t of Object.keys(TABLAS)) await guardar(bd, t, todo[t] ?? [])
}
/** Guarda la copia de D1 que se usará si un día no responde. */
export async function guardarCopia(bd) {
  if (bd.tipo !== 'D1') return
  mkdirSync(dirname(COPIA), { recursive: true, mode: 0o700 })
  writeFileSync(`${COPIA}.nueva`, JSON.stringify(await volcar(bd)), { mode: 0o600 })
  renameSync(`${COPIA}.nueva`, COPIA)
}
