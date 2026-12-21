// Descarga las brechas de las fuentes abiertas y las une en src/data/brechas.json.
// Solo se ejecuta al compilar: quien visita la web no hace ninguna petición a estas fuentes.
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { parse as leerYaml } from 'yaml'

const AGENTE = 'ContactDPO (importador de brechas públicas)'
const SALIDA = new URL('../src/data/brechas.json', import.meta.url)
const DIRECTORIO = new URL('../src/data/dpd.json', import.meta.url)

const riesgosBrechasEs = ['muy-alto', 'alto', 'medio', 'bajo']
const CACHE_DETALLE = new URL('../src/data/brechas-es-detalle.json', import.meta.url)
/** Solo enlaces web: las direcciones vienen de terceros y acaban en un href. */
const esWeb = (u) => /^https?:\/\//i.test(u ?? '')
const espera = (ms) => new Promise((r) => setTimeout(r, ms))

// La ficha completa (qué pasó, datos, respuesta, consejo y fuentes) sale del MCP público de brechas.es,
// que admite 30 búsquedas por minuto: 20 fichas por llamada y una pausa entre llamadas.
async function detallesBrechasEs() {
  let cache = {}
  try {
    cache = JSON.parse(readFileSync(CACHE_DETALLE, 'utf8'))
  } catch {}
  if (process.argv.includes('--rapido')) return cache
  const detalle = {}
  let offset = 0
  try {
    while (offset !== null) {
      const r = await fetch('https://brechas.es/mcp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json, text/event-stream',
          'MCP-Protocol-Version': '2025-06-18',
          'User-Agent': AGENTE,
        },
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: offset,
          method: 'tools/call',
          params: { name: 'search_breaches', arguments: { limit: 20, offset } },
        }),
      })
      if (!r.ok) throw new Error(`MCP de brechas.es respondió ${r.status}`)
      const { result } = await r.json()
      for (const n of result.structuredContent.notices)
        detalle[n.url] = {
          titulo: n.title,
          quePaso: n.whatHappened,
          datosTexto: n.affectedData,
          respuesta: n.response,
          consejo: n.advice,
          fuentes: n.sources.filter((f) => esWeb(f.url)).map((f) => ({ titulo: f.title, url: f.url })),
        }
      offset = result.structuredContent.nextOffset
      process.stdout.write(`\r  fichas de brechas.es: ${Object.keys(detalle).length}`)
      if (offset !== null) await espera(2500)
    }
    process.stdout.write('\n')
    writeFileSync(CACHE_DETALLE, JSON.stringify(detalle))
    return detalle
  } catch (e) {
    console.error(`\n✗ ${e.message}: se usa la copia anterior (${Object.keys(cache).length} fichas)`)
    return cache
  }
}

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
  const detalle = await detallesBrechasEs()
  return b.map(([indice, fecha, riesgo, resumen, , revisar]) => {
    const [empresa, nombre, , , , , sector] = e[indice]
    const url = `https://brechas.es/brecha/${empresa}-${fecha}/`
    return {
      ...detalle[url],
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
      url,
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
      verificada: x.IsVerified,
      fuentes: esWeb(x.DisclosureUrl) ? [{ titulo: 'Disclosure', url: x.DisclosureUrl }] : [],
      url: `https://haveibeenpwned.com/Breach/${encodeURIComponent(x.Name)}`,
    }))
}

// Bonjour la fuite (Francia): fichas en leaks/*.yml de su repositorio público de Framagit.
// SUS DATOS NO TIENEN LICENCIA: se ha pedido permiso a su autor (20-12-2026). Solo se importan con
// `pnpm importar -- --con-bonjourlafuite`, para verlas en local; no publicar con ellos hasta que lo autorice.
// No se usan las fichas «untrusted» ni sus imágenes.
const CON_BLF = process.argv.includes('--con-bonjourlafuite')
async function bonjourLaFuite() {
  // Framagit responde 406 al fetch de Node (por las cabeceras que añade), pero no a curl.
  const dir = mkdtempSync(join(tmpdir(), 'blf-'))
  try {
    execFileSync('curl', ['-sfL', '-A', AGENTE, '-o', join(dir, 'leaks.tgz'),
      'https://framagit.org/api/v4/projects/aeris%2Fbonjour-la-fuite/repository/archive.tar.gz?path=leaks'])
    execFileSync('tar', ['xzf', 'leaks.tgz'], { cwd: dir })
    const raiz = readdirSync(dir).find((x) => x !== 'leaks.tgz')
    const carpeta = join(dir, raiz, 'leaks')
    return readdirSync(carpeta)
      .filter((f) => f.endsWith('.yml'))
      .map((f) => ({ f, x: leerYaml(readFileSync(join(carpeta, f), 'utf8')) }))
      .filter(({ x }) => x?.processor && x?.date && x.status !== 'untrusted')
      .map(({ f, x }) => {
        const fecha = String(x.date).slice(0, 10)
        const datos = (x.data ?? []).map(String)
        const enlaces = (x.links ?? [])
          .map((l) => (typeof l === 'string' ? { text: null, href: l } : l))
          .filter((l) => /^https?:\/\//.test(l.href ?? ''))
          .map((l) => ({ titulo: l.text || new URL(l.href).hostname.replace(/^www\./, ''), url: l.href }))
        return {
          id: `fr-${f.replace(/\.yml$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
          fuente: 'bonjourlafuite',
          clave: f,
          entidad: String(x.processor),
          dominio: null,
          sector: null,
          // Recoge brechas que afectan a gente en Francia, no solo de entidades francesas (Rolex, Patagonia…):
          // el país de la entidad no se sabe.
          pais: null,
          fecha,
          resumen: datos.slice(0, 3).join(', '),
          quePaso: x.note ? String(x.note) : undefined,
          idioma: 'fr',
          riesgo: null,
          pendiente: x.status === 'claimed',
          verificada: x.status !== 'claimed',
          datos,
          afectados: null,
          volumen: x.volume ? String(x.volume) : undefined,
          subcontratista: x.subcontractor ? String(x.subcontractor) : undefined,
          sensible: x.sensitive === true,
          fuentes: enlaces,
          url: `https://bonjourlafuite.eu.org/#${encodeURIComponent(`${x.processor}-${fecha}`)}`,
        }
      })
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

const directorio = JSON.parse(readFileSync(DIRECTORIO, 'utf8')).entidades

// Si la ficha de brechas.es da un correo de protección de datos en sus consejos, se usa mientras el
// directorio propio no tenga uno comprobado. Se marca su origen para decirlo en la página.
const CORREO = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g
const PISTA_DPD = /dpd|dpo|lopd|rgpd|gdpr|privac|proteccion|protecciondatos|datos|delegado|privacy/i
function dpdDeBrechasEs(brecha) {
  if (brecha.fuente !== 'brechas.es' || !brecha.consejo) return null
  const correo = (brecha.consejo.match(CORREO) ?? []).map((c) => c.replace(/\.$/, '')).find((c) => PISTA_DPD.test(c.split('@')[0]))
  return correo ? { correo, comprobado: brecha.url, revisado: null, origen: 'brechas.es' } : null
}

function correoDpd(brecha) {
  const entrada = directorio.find(
    (d) =>
      (brecha.fuente === 'brechas.es' && d.brechas_es === brecha.clave) ||
      (brecha.fuente === 'hibp' && d.hibp === brecha.clave) ||
      (brecha.dominio && d.dominio === brecha.dominio),
  )
  if (entrada) return { correo: entrada.correo, comprobado: entrada.fuente, revisado: entrada.revisado, origen: 'directorio' }
  return dpdDeBrechasEs(brecha)
}

const fuentes = await Promise.allSettled([brechasEs(), hibp(), ...(CON_BLF ? [bonjourLaFuite()] : [])])
const fallos = fuentes.filter((f) => f.status === 'rejected')
for (const f of fallos) console.error('✗', f.reason.message)
if (fallos.length === fuentes.length) process.exit(1)

const brechas = fuentes
  .flatMap((f) => (f.status === 'fulfilled' ? f.value : []))
  .map((b) => ({ ...b, dpd: correoDpd(b) }))
  .sort((a, b) => b.fecha.localeCompare(a.fecha))

// El identificador es la ruta de la ficha: ni caracteres raros ni repetidos.
const ids = new Set()
for (const b of brechas) {
  if (!/^[a-z0-9][a-z0-9._-]*$/i.test(b.id) || ids.has(b.id)) {
    console.error(`✗ Identificador no válido o repetido: «${b.id}» (${b.fuente})`)
    process.exit(1)
  }
  ids.add(b.id)
}

writeFileSync(SALIDA, JSON.stringify({ generado: new Date().toISOString(), brechas }))
const porFuente = Object.groupBy(brechas, (b) => b.fuente)
for (const [fuente, lista] of Object.entries(porFuente)) console.log(`✓ ${fuente}: ${lista.length}`)
console.log(`✓ con correo de DPD: ${brechas.filter((b) => b.dpd).length}`)
