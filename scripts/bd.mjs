// Acceso a la base privada. El resto de scripts solo usa lo que exporta este módulo, así que cambiar de
// motor se hace aquí. Orden: la base central (Cloudflare D1) si hay credenciales; si no, el SQLite
// local; si no, sin base. Con BD=local se usa siempre la local.
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = (r) => fileURLToPath(new URL(`../${r}`, import.meta.url))
export const LOCAL = raiz('.datos/contactdpo.sqlite')
const MIGRACIONES = raiz('bd/migraciones')
/** Última copia de la base central, fuera de la versión desplegada: si no responde, se compila con ella. */
const COPIA = process.env.BD_COPIA ?? join(homedir(), '.contactdpo', 'ultima-copia.json')
export const TABLAS = { brechas: ['id'], correcciones: ['brecha_id', 'campo'], ico: ['id'], dpd: ['id'], dpd_postal: ['id'], autoridades: ['id'], tipos_mensaje: ['tipo'] }

// Las credenciales nunca van en la carpeta del proyecto, ni siquiera en un .env ignorado por git.
const CREDENCIALES = join(homedir(), '.contactdpo', 'env')
if (existsSync(CREDENCIALES)) process.loadEnvFile(CREDENCIALES)

async function sqlite(ruta) {
  const { DatabaseSync } = await import('node:sqlite')
  if (ruta !== ':memory:') mkdirSync(dirname(ruta), { recursive: true })
  const db = new DatabaseSync(ruta)
  return { tipo: 'local', consultar: async (sql, ...p) => db.prepare(sql).all(...p), ejecutar: async (sql) => db.exec(sql) }
}

/** Base central, a través del Worker de bd/worker. */
function central({ BD_URL, BD_CLAVE }) {
  const pedir = async (cuerpo) => {
    const r = await fetch(BD_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${BD_CLAVE}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(cuerpo),
      signal: AbortSignal.timeout(60_000),
      redirect: 'error',
    })
    const j = await r.json().catch(() => null)
    if (!r.ok || !j?.filas) throw new Error(`La base central respondió ${r.status}: ${j?.error ?? (r.status === 404 ? 'clave o dirección no válidas' : 'sin detalle')}`)
    return j.filas
  }
  return {
    tipo: 'central',
    consultar: (sql, ...params) => pedir({ sql, params }),
    // D1 prepara las sentencias de una en una. En las migraciones, cada una acaba en «;» y fin de línea.
    ejecutar: (sql) => pedir({ lote: sql.replace(/^\s*--.*$/gm, '').split(/;[ \t]*(?:\n|$)/).map((x) => x.trim()).filter(Boolean) }),
  }
}

/** Devuelve la base, ya migrada, o null si no hay ninguna configurada. */
export async function abrir({ crear = false } = {}) {
  const { BD, BD_URL, BD_CLAVE } = process.env
  if (BD !== 'local' && (BD_URL || BD_CLAVE)) {
    if (!BD_URL?.startsWith('https://') || !BD_CLAVE) throw new Error('Hacen falta BD_URL (https) y BD_CLAVE.')
    const bd = central(process.env)
    await migrar(bd)
    return bd
  }
  if (!crear && !existsSync(LOCAL)) return null
  const bd = await sqlite(LOCAL)
  await migrar(bd)
  return bd
}

/** Como abrir(), pero si la central falla trabaja en memoria con la última copia. Solo para compilar. */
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

/** Lee una consulta larga por páginas, para no pedir al Worker megas de una vez: una ficha en todos los idiomas ocupa unos 60 KB. */
export async function leer(bd, sql, orden, ...params) {
  const filas = []
  for (let n = 0; ; n += 100) {
    const pagina = await bd.consultar(`${sql} ORDER BY ${orden} LIMIT 100 OFFSET ${n}`, ...params)
    filas.push(...pagina)
    if (pagina.length < 100) return filas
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
    if (peso + n > 200_000) await enviar()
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
  const actuales = new Map((await leer(bd, `SELECT * FROM ${tabla}${filtro}`, 'id', ...(fuente ? [fuente] : []))).map((f) => [f.id, f]))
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
  for (const t of Object.keys(TABLAS)) todo[t] = await leer(bd, `SELECT * FROM ${t}`, TABLAS[t].join(', '))
  return todo
}
export async function cargar(bd, todo) {
  for (const t of Object.keys(TABLAS)) await guardar(bd, t, todo[t] ?? [])
}
/** Guarda la copia de la base central que se usará si un día no responde. */
export async function guardarCopia(bd) {
  if (bd.tipo !== 'central') return
  mkdirSync(dirname(COPIA), { recursive: true, mode: 0o700 })
  writeFileSync(`${COPIA}.nueva`, JSON.stringify(await volcar(bd)), { mode: 0o600 })
  renameSync(`${COPIA}.nueva`, COPIA)
}
