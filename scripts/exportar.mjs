// Escribe los JSON de src/data con los que compila Astro, a partir de la base o de las fuentes si no hay base.
import { createHash } from 'node:crypto'
import { writeFileSync } from 'node:fs'
import { leer } from './bd.mjs'
import { fuentesActivas } from './fuentes.mjs'

const escribir = (f, datos, sangria) =>
  writeFileSync(new URL(`../src/data/${f}`, import.meta.url), JSON.stringify(datos, null, sangria) + (sangria ? '\n' : ''))
const sinNulos = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== null))

// Si la ficha de brechas.es cita un correo de protección de datos, se usa mientras el directorio propio no tenga uno
// comprobado. Se marca su origen para decirlo en la página.
const dpdDeBrechasEs = (b) =>
  b.correoIndicado ? { correo: b.correoIndicado, tipo: 'dpd', comprobado: b.url, revisado: null, origen: 'brechas.es' } : null
const nombre = (s) => (s ?? '').trim().toLocaleLowerCase('es')
function correoDpd(brecha, directorio) {
  const porClave = directorio.find(
    (d) =>
      (brecha.fuente === 'brechas.es' && d.brechas_es === brecha.clave) ||
      (brecha.fuente === 'hibp' && d.hibp === brecha.clave) ||
      (brecha.dominio && d.dominio === brecha.dominio),
  )
  // brechas.es no da el dominio: se cruza por nombre y país idénticos, y solo si no hay dos correos entre los que dudar.
  const iguales =
    porClave || brecha.fuente !== 'brechas.es'
      ? []
      : directorio.filter((d) => d.pais === brecha.pais && nombre(d.entidad) === nombre(brecha.entidad))
  const d = porClave ?? (iguales.length === 1 ? iguales[0] : undefined)
  if (d) return { correo: d.correo, tipo: d.tipo, comprobado: d.fuente, revisado: d.revisado, origen: 'directorio' }
  return dpdDeBrechasEs(brecha)
}

export function escribirBrechas(lista, directorio = [], postales = []) {
  const brechas = lista
    .map((b) => {
      const dpd = correoDpd(b, directorio) ?? (b.sustituida ? dpdDeBrechasEs(b.sustituida) : null)
      const p = !dpd && b.dominio && postales.find((p) => p.dominio === b.dominio)
      const { sustituida, ...resto } = b
      return { ...resto, dpd, postal: p ? { direccion: p.direccion, comprobado: p.fuente } : null }
    })
    .sort((a, b) => b.fecha.localeCompare(a.fecha) || a.id.localeCompare(b.id))
  // El identificador es la ruta de la ficha: ni caracteres raros ni repetidos.
  const ids = new Set()
  for (const b of brechas) {
    if (!/^[a-z0-9][a-z0-9._-]*$/i.test(b.id) || ids.has(b.id)) throw new Error(`Identificador no válido o repetido: «${b.id}» (${b.fuente})`)
    ids.add(b.id)
  }
  escribir('brechas.json', { generado: new Date().toISOString(), brechas })
  for (const [fuente, l] of Object.entries(Object.groupBy(brechas, (b) => b.fuente))) console.log(`✓ ${fuente}: ${l.length}`)
  const de = (o) => brechas.filter((b) => b.dpd?.origen === o).length
  console.log(`✓ con correo de DPD: ${de('directorio')} del directorio y ${de('brechas.es')} de brechas.es`)
}

export function escribirIco(entidades) {
  escribir('ico.json', {
    generado: new Date().toISOString(),
    entidades: entidades.toSorted((a, b) => b.fecha.localeCompare(a.fecha) || a.id.localeCompare(b.id)),
  })
  console.log(`✓ ico: ${entidades.length} entidades`)
}

const DIAS_MISMO_CASO = 5
const palabras = (s) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\(.*?\)/g, ' ').replace(/\.(com|es|fr|net|org)\b/g, ' ')
    .split(/[^a-z0-9]+/).filter((p) => p && !/^(a|de|del|la|el|los|las|y|the|of)$/.test(p))

/**
 * Una fuente puede recoger un caso después de publicada nuestra ficha: se enlazan solas para que no salga dos veces.
 * Solo con fechas cercanas y el mismo nombre (o la misma noticia citada y un nombre contenido en el otro), y si la ficha
 * propia no sustituye ya a otra de esa fuente. Con varias candidatas no se elige: se avisa.
 */
export function enlazar(lista) {
  const ocupadas = new Set(lista.flatMap((b) => b.repite ?? []))
  const fuenteDe = new Map(lista.map((b) => [b.id, b.fuente]))
  const automaticas = lista.filter((b) => b.fuente !== 'contactdpo' && !ocupadas.has(b.id))
  return lista.map((b) => {
    if (b.fuente !== 'contactdpo') return b
    const nombrePropio = palabras(b.entidad)
    const enlaces = new Set((b.fuentes ?? []).map((f) => f.url))
    const yaDe = new Set((b.repite ?? []).map((id) => fuenteDe.get(id)))
    const iguales = automaticas.filter((a) => {
      if (yaDe.has(a.fuente) || Math.abs(new Date(a.fecha) - new Date(b.fecha)) > DIAS_MISMO_CASO * 864e5) return false
      const otro = palabras(a.entidad)
      if (!otro.length) return false
      return otro.join(' ') === nombrePropio.join(' ') ||
        (otro.every((p) => nombrePropio.includes(p)) && (a.fuentes ?? []).some((f) => enlaces.has(f.url)))
    })
    const nuevas = []
    for (const [fuente, l] of Object.entries(Object.groupBy(iguales, (a) => a.fuente))) {
      if (l.length === 1 && !ocupadas.has(l[0].id)) {
        nuevas.push(l[0].id)
        ocupadas.add(l[0].id)
        console.log(`  Mismo caso: ${l[0].id} → ${b.id}`)
      } else console.log(`  Posible duplicado sin enlazar: ${b.id} y ${l.map((a) => a.id).join(', ')} (${fuente})`)
    }
    return nuevas.length ? { ...b, repite: [...(b.repite ?? []), ...nuevas] } : b
  })
}

/** Una ficha propia con «ruta» ocupa la dirección de la automática a la que sustituye. */
export function conRuta(lista) {
  const ocupadas = new Set()
  const propias = lista.map((b) => {
    if (b.fuente !== 'contactdpo' || !b.ruta || ocupadas.has(b.ruta)) return b
    ocupadas.add(b.ruta)
    const { ruta, ...resto } = b
    return { ...resto, id: ruta, repite: (b.repite ?? []).filter((id) => id !== ruta) }
  })
  return propias.filter((b) => b.fuente === 'contactdpo' || !ocupadas.has(b.id))
}

/** Lo que se traduce de una ficha propia para los listados. Si cambia el original, la traducción guardada deja de usarse. */
export const huellaBreve = (b) => createHash('sha256').update(JSON.stringify([b.entidad, b.sector, b.titulo, b.resumen])).digest('hex').slice(0, 16)

export async function exportarBrechas(bd) {
  const fuentes = fuentesActivas()
  const filas = await leer(
    bd,
    `SELECT id, datos FROM brechas WHERE retirada IS NULL AND fuente IN (${fuentes.map(() => '?').join(', ')})`,
    'id',
    ...fuentes,
  )
  const cambios = Object.groupBy(await bd.consultar('SELECT brecha_id, campo, valor FROM correcciones'), (c) => c.brecha_id)
  const lista = filas
    .map((f) => {
      const b = JSON.parse(f.datos)
      for (const c of cambios[f.id] ?? []) b[c.campo] = JSON.parse(c.valor)
      // «medios»: noticias que hemos localizado nosotros. Se suman a las de la fuente, sin sustituirlas.
      const { medios = [], breves, ...resto } = b
      if (breves?.huella === huellaBreve(b)) resto.breves = breves.textos
      if (!medios.length) return resto
      const ya = new Set((b.fuentes ?? []).map((x) => x.url))
      return { ...resto, fuentes: [...(b.fuentes ?? []), ...medios.filter((m) => !ya.has(m.url))] }
    })
    .filter((b) => b.oculta !== true)
  // Sin correo propio, una ficha nuestra usa el que cite brechas.es en la que sustituye.
  const conCorreo = new Map(lista.filter((b) => b.correoIndicado).map((b) => [b.id, b]))
  const enlazadas = enlazar(lista).map((b) => {
    const sustituida = b.fuente === 'contactdpo' && b.repite?.map((id) => conCorreo.get(id)).find(Boolean)
    return sustituida ? { ...b, sustituida } : b
  })
  escribirBrechas(
    conRuta(enlazadas),
    await bd.consultar("SELECT * FROM dpd WHERE estado = 'comprobado' ORDER BY id"),
    await bd.consultar('SELECT * FROM dpd_postal ORDER BY id'),
  )
}

export async function exportarIco(bd) {
  escribirIco((await leer(bd, 'SELECT datos FROM ico WHERE retirada IS NULL', 'id')).map((f) => JSON.parse(f.datos)))
}

/** Autoridades y tipos de mensaje: son públicos y van en el repositorio, para compilar sin la base. */
export async function exportarFijos(bd) {
  const filas = await bd.consultar('SELECT * FROM autoridades ORDER BY id')
  if (filas.length)
    escribir('autoridades.json', {
      paises: filas.filter((a) => a.ambito === 'pais').map((a) => sinNulos({
        pais: a.pais, nombre: a.nombre, siglas: a.siglas, web: a.web, reclamar: a.reclamar, reclamarEn: a.reclamar_en,
        idiomas: JSON.parse(a.idiomas), aviso: a.aviso, listaLander: a.lista_lander,
      })),
      autonomicas: filas.filter((a) => a.ambito === 'region').map((a) => ({ nombre: a.nombre, reclamar: a.reclamar })),
    }, 2)
  const tipos = (await bd.consultar('SELECT tipo FROM tipos_mensaje WHERE activo = 1 ORDER BY orden')).map((t) => t.tipo)
  // El formulario propone uno de estos dos al abrirse.
  for (const t of ['brecha', 'acceso']) if (!tipos.includes(t)) throw new Error(`El tipo de mensaje «${t}» no se puede desactivar.`)
  escribir('tipos.json', tipos, 2)
}
