// Descarga las brechas de las fuentes abiertas y las une en src/data/brechas.json.
// Solo se ejecuta al compilar: quien visita la web no hace ninguna petición a estas fuentes.
import { readFileSync, writeFileSync } from 'node:fs'

const AGENTE = 'reclamaciones-dpd (importador de brechas públicas)'
const SALIDA = new URL('../src/data/brechas.json', import.meta.url)
const DIRECTORIO = new URL('../src/data/dpd.json', import.meta.url)

const riesgosBrechasEs = ['muy-alto', 'alto', 'medio', 'bajo']

async function leerJson(url) {
  const respuesta = await fetch(url, { headers: { 'User-Agent': AGENTE } })
  if (!respuesta.ok) throw new Error(`${url} respondió ${respuesta.status}`)
  return respuesta.json()
}

// brechas.es publica un índice compacto: { e: [id, nombre, ibex35, gran_empresa, publica,
// participacion_publica, sector], b: [índice de empresa, fecha, riesgo, resumen, texto, revisar, datos] }.
// No incluye el correo del DPD: ese dato sale de nuestro directorio.
async function brechasEs() {
  const { e, b } = await leerJson('https://brechas.es/datos/registro.json')
  return b.map(([indice, fecha, riesgo, resumen, , revisar]) => {
    const [empresa, nombre, , , , , sector] = e[indice]
    return {
      id: `es-${empresa}-${fecha}`,
      fuente: 'brechas.es',
      clave: empresa,
      entidad: nombre,
      sector,
      pais: 'ES',
      fecha,
      resumen,
      idioma: 'es',
      riesgo: riesgosBrechasEs[riesgo] ?? null,
      pendiente: revisar === 1,
      datos: [],
      afectados: null,
      url: `https://brechas.es/brecha/${empresa}-${fecha}/`,
    }
  })
}

const quitarHtml = (texto) =>
  texto
    .replace(/<[^>]+>/g, '')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()

// Have I Been Pwned: los datos de su API tienen licencia CC BY 4.0 y hay que citarlo.
// Se omiten las listas de spam, las brechas inventadas o retiradas y las marcadas como sensibles.
async function hibp() {
  const lista = await leerJson('https://haveibeenpwned.com/api/v3/breaches')
  return lista
    .filter((x) => !x.IsSpamList && !x.IsFabricated && !x.IsRetired && !x.IsSensitive)
    .map((x) => ({
      id: `hibp-${x.Name.toLowerCase()}`,
      fuente: 'hibp',
      clave: x.Name,
      entidad: x.Title,
      dominio: x.Domain || null,
      sector: null,
      pais: null,
      fecha: x.AddedDate.slice(0, 10),
      fechaIncidente: x.BreachDate,
      resumen: quitarHtml(x.Description),
      idioma: 'en',
      riesgo: null,
      pendiente: !x.IsVerified,
      datos: x.DataClasses,
      afectados: x.PwnCount,
      url: `https://haveibeenpwned.com/Breach/${encodeURIComponent(x.Name)}`,
    }))
}

const directorio = JSON.parse(readFileSync(DIRECTORIO, 'utf8')).entidades

function correoDpd(brecha) {
  const entrada = directorio.find(
    (d) =>
      (brecha.fuente === 'brechas.es' && d.brechas_es === brecha.clave) ||
      (brecha.fuente === 'hibp' && d.hibp === brecha.clave) ||
      (brecha.dominio && d.dominio === brecha.dominio),
  )
  return entrada ? { correo: entrada.correo, comprobado: entrada.fuente, revisado: entrada.revisado } : null
}

const fuentes = await Promise.allSettled([brechasEs(), hibp()])
const fallos = fuentes.filter((f) => f.status === 'rejected')
for (const f of fallos) console.error('✗', f.reason.message)
if (fallos.length === fuentes.length) process.exit(1)

const brechas = fuentes
  .flatMap((f) => (f.status === 'fulfilled' ? f.value : []))
  .map((b) => ({ ...b, dpd: correoDpd(b) }))
  .sort((a, b) => b.fecha.localeCompare(a.fecha))

writeFileSync(SALIDA, JSON.stringify({ generado: new Date().toISOString(), brechas }))
const porFuente = Object.groupBy(brechas, (b) => b.fuente)
for (const [fuente, lista] of Object.entries(porFuente)) console.log(`✓ ${fuente}: ${lista.length}`)
console.log(`✓ con correo de DPD: ${brechas.filter((b) => b.dpd).length}`)
