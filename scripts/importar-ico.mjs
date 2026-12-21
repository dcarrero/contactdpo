// Importa los casos de brechas notificadas al ICO (autoridad de protección de datos del Reino Unido).
// Conjunto de datos «Self-reported personal data breach cases», con licencia Open Government Licence v3.0.
// ico.org.uk rechaza a los clientes automáticos; su versión galesa oficial (cy.ico.org.uk) sirve los mismos ficheros.
//
// Solo se guardan los casos marcados como incidente de ciberseguridad, agrupados por entidad. Los demás
// (un correo enviado a quien no era, papeles perdidos…) son decenas de miles de casos menores.
import { abrirParaCompilar, guardarCopia, sincronizar } from './bd.mjs'
import { escribirIco, exportarIco } from './exportar.mjs'

const bd = await abrirParaCompilar()

const AGENTE = 'Mozilla/5.0 (compatible; ContactDPO importer)'
const BASE = 'https://cy.ico.org.uk'
const PAGINA = `${BASE}/action-weve-taken/complaints-and-concerns-data-sets/self-reported-personal-data-breach-cases/`

const leer = async (url) => {
  const r = await fetch(url, { headers: { 'User-Agent': AGENTE } })
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`)
  return r.text()
}

/** CSV según RFC 4180: comillas dobles, comas y saltos de línea dentro de los campos. */
function csv(texto) {
  const filas = []
  let fila = [], campo = '', comillas = false
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i]
    if (comillas) {
      if (c === '"' && texto[i + 1] === '"') { campo += '"'; i++ }
      else if (c === '"') comillas = false
      else campo += c
    } else if (c === '"') comillas = true
    else if (c === ',') { fila.push(campo); campo = '' }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && texto[i + 1] === '\n') i++
      fila.push(campo); filas.push(fila); fila = []; campo = ''
    } else campo += c
  }
  if (campo || fila.length) { fila.push(campo); filas.push(fila) }
  // Las cabeceras cambian de un trimestre a otro («CaseStatus» / «Case Status», «Received Date» / «Received Datetime»).
  const clave = (k) => k.replace(/^\uFEFF/, '').toLowerCase().replace(/[^a-z0-9]/g, '').replace(/datetime$/, 'date')
  const [cabecera, ...resto] = filas
  const claves = cabecera.map(clave)
  return resto.filter((f) => f.length > 1).map((f) => Object.fromEntries(claves.map((k, i) => [k, (f[i] ?? '').trim()])))
}

/** «30/03/2026» o «30/03/2026 10:00» → «2026-03-30». */
const fechaIso = (t) => {
  const m = t.match(/^(\d{2})\/(\d{2})\/(\d{4})/)
  return m ? `${m[3]}-${m[2]}-${m[1]}` : null
}

const slug = (t) =>
  t.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80)

const html = await leer(PAGINA)
const enlaces = [...new Set([...html.matchAll(/href="([^"]+\.csv)"/g)].map((m) => new URL(m[1], BASE).href))]
if (!enlaces.length) throw new Error('No hay ficheros CSV en la página del ICO')

const casos = new Map()
for (const url of enlaces) {
  for (const f of csv(await leer(url))) {
    if (f.iscyberincident !== 'Yes' || f.decisiondetail1 === 'Not PDB') continue
    const entidad = f.submittedaboutaccount
    if (!entidad || /^anon/i.test(entidad)) continue
    const recibida = fechaIso(f.receiveddate)
    if (!recibida) continue
    casos.set(f.icocaseref, {
      ref: f.icocaseref,
      entidad,
      sector: f.sector || null,
      subsector: f.subsector || null,
      recibida,
      cerrada: fechaIso(f.completeddate),
      decision: [f.decision, f.decisiondetail1].filter((x) => x && x !== 'Unassigned').join(' · '),
    })
  }
}

// Una entrada por entidad, con sus notificaciones de la más reciente a la más antigua.
const porEntidad = new Map()
for (const c of casos.values()) {
  const k = c.entidad.toLowerCase()
  const e = porEntidad.get(k) ?? { entidad: c.entidad, sector: c.sector, subsector: c.subsector, casos: [] }
  e.casos.push([c.ref, c.recibida, c.cerrada, c.decision])
  porEntidad.set(k, e)
}
const usados = new Set()
const entidades = [...porEntidad.values()]
  .map((e) => {
    e.casos.sort((a, b) => b[1].localeCompare(a[1]))
    let id = `ico-${slug(e.entidad)}`
    for (let n = 2; usados.has(id); n++) id = `ico-${slug(e.entidad)}-${n}`
    usados.add(id)
    return { id, ...e, fecha: e.casos[0][1] }
  })
  .sort((a, b) => b.fecha.localeCompare(a.fecha))

console.log(`  ico: ${casos.size} incidentes de ciberseguridad en ${enlaces.length} ficheros`)
if (bd) {
  await sincronizar(bd, 'ico', entidades.map((e) => ({ id: e.id, entidad: e.entidad, fecha: e.fecha, datos: JSON.stringify(e) })))
  await exportarIco(bd)
  await guardarCopia(bd)
} else escribirIco(entidades)
