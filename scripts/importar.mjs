// Descarga las brechas de las fuentes abiertas, las guarda en la base privada (si la hay) y escribe src/data/brechas.json.
// Solo se ejecuta al compilar: quien visita la web no hace ninguna petición a estas fuentes.
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { parse as leerYaml } from 'yaml'
import { abrirParaCompilar, leer, sincronizar } from './bd.mjs'
import { fuentesActivas, VETADAS } from './fuentes.mjs'
import { letrasNuevas, limpiarDatos, limpiarVolumen, redactar, riesgoDeTipos, tiposBrechasEs, tiposFrances } from './redactar.mjs'
import { escribirBrechas, exportarBrechas, exportarFijos } from './exportar.mjs'

const AGENTE = 'ContactDPO (importador de brechas públicas)'

const CACHE_DETALLE = new URL('../src/data/brechas-es-detalle.json', import.meta.url)
/** Solo enlaces web, y nunca a las listas vetadas: las direcciones vienen de terceros y acaban en un href. */
const sitioDe = (u) => new URL(u).hostname.replace(/^www\./, '')
/** Fuentes que añadimos nosotros a cada ficha: cuentan al decir si hay más fuentes enlazadas. */
const ANADIDAS = JSON.parse(readFileSync(new URL('../src/data/medios.json', import.meta.url), 'utf8'))
/** Las que están en la base («medios», en la tabla correcciones), por id de ficha. */
const enBase = {}
const cuantas = (id, enlaces) => enlaces.length + (ANADIDAS[id]?.length ?? 0) + (enBase[id] ?? 0)
const esWeb = (u) => URL.canParse(u ?? '') && /^https?:$/.test(new URL(u).protocol) && !VETADAS.test(sitioDe(u))
const espera = (ms) => new Promise((r) => setTimeout(r, ms))

// Los enlaces a las noticias y el correo de protección de datos salen del MCP público de brechas.es, con una consulta por
// cada caso nuevo y una pausa entre ellas. Sus textos no se guardan.
const CORREO = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g
const PISTA_DPD = /dpd|dpo|lopd|rgpd|gdpr|privac|proteccion|protecciondatos|datos|delegado|privacy|data.?protection|proteccio|dades|^dsb$/i
const correoEn = (texto) =>
  (texto?.match(CORREO) ?? []).map((c) => c.replace(/\.$/, '')).find((c) => PISTA_DPD.test(c.split('@')[0])) ?? null
// brechas.es lo da en los consejos o en la respuesta de la entidad. Un buzón general solo vale si la frase dice que es
// el de protección de datos.
const FRASE_DPD = /protección de datos|privacidad|delegad[oa]/i
const correoDeFicha = (n) =>
  correoEn(n.advice) ?? correoEn(n.response) ??
  [n.response, n.advice].flatMap((t) => (t ?? '').split(/(?<=\.)\s+/)).filter((f) => FRASE_DPD.test(f))
    .map((f) => f.match(CORREO)?.[0].replace(/\.$/, '')).find(Boolean) ?? null
/** De cada enlace, solo el nombre del medio. */
const enlacesDe = (l) =>
  (l ?? []).filter((f) => esWeb(f.url)).map((f) => ({ titulo: (f.title ?? '').split(' · ')[0].trim() || sitioDe(f.url), url: f.url }))

/** La fuente es un aviso que la entidad envió a los afectados y que no se puede enlazar: solo se guarda que existe. */
const citaAviso = (l) => (l ?? []).some((f) => !esWeb(f.url) && /^(correo|carta|sms|mensaje|aviso|notificación|comunicación)\b/i.test(f.title ?? ''))

/** Consultas sueltas por importación: el MCP es para buscar casos concretos, no para copiar el registro entero. */
const CONSULTAS = 10
async function consultarBrechasEs({ nombre, fecha }) {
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
      id: 1,
      method: 'tools/call',
      params: { name: 'search_breaches', arguments: { company: nombre.slice(0, 100), dateFrom: fecha, dateTo: fecha } },
    }),
    signal: AbortSignal.timeout(20_000),
  })
  if (!r.ok) throw new Error(`respondió ${r.status}`)
  const { result, error } = await r.json()
  const fichas = result?.structuredContent?.notices
  if (!Array.isArray(fichas)) throw new Error(`respuesta inesperada: ${error?.message ?? result?.content?.[0]?.text?.slice(0, 200) ?? 'sin fichas'}`)
  return fichas
}

/** Enlaces y correo de cada ficha. Los ya leídos se conservan; solo se preguntan los casos nuevos, del más reciente al más antiguo. */
async function detallesBrechasEs(casos) {
  let cache = {}
  try {
    cache = JSON.parse(readFileSync(CACHE_DETALLE, 'utf8'))
  } catch {}
  // En un servidor recién clonado no hay copia en disco: sirven los enlaces de la base.
  if (bd && !Object.keys(cache).length)
    for (const { datos } of await leer(bd, "SELECT datos FROM brechas WHERE fuente = 'brechas.es'", 'id')) {
      const { fuentes, correoIndicado, avisoEntidad, url } = JSON.parse(datos)
      if (fuentes) cache[url] = { fuentes, correoIndicado: correoIndicado ?? null, avisoEntidad }
    }
  if (process.argv.includes('--rapido')) return cache
  // También los que se leyeron sin enlaces antes de guardar si hay aviso de la entidad.
  const falta = (d) => !d || (!d.fuentes.length && d.avisoEntidad === undefined)
  const nuevos = casos.filter((c) => falta(cache[c.url])).sort((x, y) => y.fecha.localeCompare(x.fecha))
  let leidos = 0
  try {
    for (const c of nuevos.slice(0, CONSULTAS)) {
      if (leidos) await espera(2500)
      const n = (await consultarBrechasEs(c)).find((x) => x.url === c.url)
      // Sin coincidencia se guarda vacía, para no repetir la misma pregunta en cada importación.
      cache[c.url] = n
        ? { fuentes: enlacesDe(n.sources), correoIndicado: correoDeFicha(n), avisoEntidad: citaAviso(n.sources) }
        : { fuentes: [], correoIndicado: null, ...cache[c.url], avisoEntidad: false }
      leidos++
    }
  } catch (e) {
    console.error(`✗ MCP de brechas.es: ${e.message}. Se conservan los enlaces ya leídos.`)
  }
  if (leidos) writeFileSync(CACHE_DETALLE, JSON.stringify(cache))
  console.log(`  brechas.es: ${leidos} casos consultados, ${nuevos.length - leidos} por consultar`)
  return cache
}

async function leerJson(url) {
  const respuesta = await fetch(url, { headers: { 'User-Agent': AGENTE } })
  if (!respuesta.ok) throw new Error(`${url} respondió ${respuesta.status}`)
  return respuesta.json()
}

// brechas.es publica un índice compacto: { e: [id, nombre, ibex35, gran_empresa, publica,
// participacion_publica, sector], b: [índice de empresa, fecha, riesgo, resumen, texto, revisar, datos] }. El resumen, el texto y su valoración del riesgo no se usan.
// No incluye el correo del DPD: ese dato sale de nuestro directorio, en la base.
async function brechasEs() {
  const { e, b } = await leerJson('https://brechas.es/datos/registro.json')
  // Con letras desconocidas se perderían datos y riesgos sin avisar: si son muchas, valen las fichas de la base.
  const raras = b.filter((x) => letrasNuevas(x[6]).length)
  if (raras.length) {
    const aviso = `brechas.es usa letras nuevas (${[...new Set(raras.flatMap((x) => letrasNuevas(x[6])))].join(', ')}) en ${raras.length} fichas`
    if (raras.length > b.length * 0.03) throw new Error(`${aviso}: revisa LETRAS en redactar.mjs`)
    console.error(`! ${aviso}`)
  }
  const urlDe = (empresa, fecha) => `https://brechas.es/brecha/${empresa}-${fecha}/`
  const detalle = await detallesBrechasEs(b.map(([i, fecha]) => ({ nombre: e[i][1], fecha, url: urlDe(e[i][0], fecha) })))
  return b.map(([indice, fecha, , , , revisar, letras]) => {
    const [empresa, nombre, , , , , sector] = e[indice]
    const url = urlDe(empresa, fecha)
    const { fuentes = [], correoIndicado = null, avisoEntidad } = detalle[url] ?? {}
    const tipos = tiposBrechasEs(letras)
    return {
      ...redactar('es', { entidad: nombre, fecha, tipos, dudosa: revisar === 1, enlaces: cuantas(`es-${empresa}-${fecha}`, fuentes) }),
      fuentes,
      correoIndicado,
      ...(avisoEntidad ? { avisoEntidad } : {}),
      id: `es-${empresa}-${fecha}`,
      fuente: 'brechas.es',
      clave: empresa,
      entidad: nombre,
      sector,
      pais: 'ES',
      fecha,
      idioma: 'es',
      riesgo: riesgoDeTipos(tipos),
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

// Have I Been Pwned no da el país, pero su descripción suele decirlo («the Dutch telco…»). Va aparte de «pais», que
// decide la ley de la carta: esto solo sirve para filtrar. Si la primera frase nombra varios países, no se pone ninguno.
const GENTILICIOS = {
  AT: /\bAustrian?\b/, BE: /\bBelgi(an|um)\b/, BG: /\bBulgarian?\b/, CH: /\bSwiss\b|\bSwitzerland\b/, CY: /\bCypr(us|iot)\b/, CZ: /\bCzech\b/,
  DE: /\bGerman(y|)\b/, DK: /\bDanish\b|\bDenmark\b/, EE: /\bEstonian?\b/, ES: /\bSpanish\b|\bSpain\b/, FI: /\bFinnish\b|\bFinland\b/,
  FR: /\bFrench\b|\bFrance\b/, GB: /\bUK\b|\bBritish\b|\bUnited Kingdom\b/, GR: /\bGreek\b|\bGreece\b/, HR: /\bCroatian?\b/, HU: /\bHungar(y|ian)\b/,
  IE: /\bIrish\b|\bIreland\b/, IS: /\bIceland(ic)?\b/, IT: /\bItal(y|ian)\b/, LT: /\bLithuanian?\b/, LU: /\bLuxembourg\b/, LV: /\bLatvian?\b/,
  MT: /\bMalt(a|ese)\b/, NL: /\bDutch\b|\bNetherlands\b/, NO: /\bNorw(ay|egian)\b/, PL: /\bPolish\b|\bPoland\b/, PT: /\bPortug(al|uese)\b/,
  RO: /\bRomanian?\b/, SE: /\bSwed(en|ish)\b/, SI: /\bSlovenian?\b/, SK: /\bSlovak(ia|ian)?\b/,
  US: /(?<!South |Latin |North )\bAmerican\b(?! Express| Airlines)|\bUS\b(?!\$)|\bUSA\b|\bUnited States\b/, CA: /\bCanad(a|ian)\b/, AU: /\bAustralian?\b/, NZ: /\bNew Zealand\b/, JP: /\bJapan(ese)?\b/,
  KR: /\b(South )?Korean?\b/, IL: /\bIsraeli?\b/, IN: /\bIndian?\b/, BR: /\bBrazil(ian)?\b/, MX: /\bMexic(o|an)\b/, AR: /\bArgentin(a|ian|e)\b/, CL: /\bChilean?\b/, CO: /\bColombian?\b/,
  RU: /\bRussian?\b/, UA: /\bUkrain(e|ian)\b/, TR: /\bTurk(ey|ish)\b/, CN: /\bChin(a|ese)\b/, TW: /\bTaiwan(ese)?\b/, HK: /\bHong Kong\b/, SG: /\bSingapore(an)?\b/, MY: /\bMalaysian?\b/,
  ID: /\bIndonesian?\b/, PH: /\bPhilippines?\b|\bFilipino\b/, TH: /\bThai(land)?\b/, VN: /\bVietnam(ese)?\b/, ZA: /\bSouth Africa(n)?\b/, AE: /\bUAE\b|\bDubai\b/, PK: /\bPakistani?\b/,
}
const EUROPA = new Set('AT BE BG CH CY CZ DE DK EE ES FI FR GB GR HR HU IE IS IT LT LU LV MT NL NO PL PT RO SE SI SK'.split(' '))
/** Nombran un país que no es el suyo: una marca, un idioma u otra empresa. */
const SIN_PAIS = new Set(['BTSec', 'GermanDonerKebab', 'GiveSendGo', 'LegendasTV', 'RussianAmerica', 'ThisHabboForum'])
const paisCitado = (nombre, texto) => {
  if (SIN_PAIS.has(nombre)) return null
  const frase = texto.split(/(?<=\.)\s/)[0]
  const citados = Object.keys(GENTILICIOS).filter((p) => GENTILICIOS[p].test(frase))
  // Si se cita uno de Europa y otro de fuera, el segundo suele ser el del atacante o el del proveedor.
  const europeos = citados.filter((p) => EUROPA.has(p))
  return (europeos.length ? europeos : citados).length === 1 ? (europeos[0] ?? citados[0]) : null
}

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
      paisCitado: paisCitado(x.Name, quitarHtml(x.Description)),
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
// El repositorio tiene licencia MIT: su aviso está en public/licencias.txt. No se usan las fichas «untrusted», sus
// imágenes ni sus notas.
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
        const datos = limpiarDatos((x.data ?? []).map(String))
        const enlaces = (x.links ?? [])
          .map((l) => (typeof l === 'string' ? l : l?.href))
          .filter(esWeb)
          .map((url) => ({ titulo: sitioDe(url), url }))
        const encargado = x.subcontractor ? String(x.subcontractor) : undefined
        const dudosa = x.status === 'claimed'
        const id = `fr-${f.replace(/\.yml$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
        return {
          ...redactar('fr', { entidad: String(x.processor), fecha, tipos: tiposFrances(datos), datos, dudosa, enlaces: cuantas(id, enlaces), encargado, nota: !!x.note }),
          id,
          fuente: 'bonjourlafuite',
          clave: f,
          entidad: String(x.processor),
          dominio: null,
          sector: null,
          // Recoge brechas que afectan a gente en Francia, no solo de entidades francesas (Rolex, Patagonia…):
          // el país de la entidad no se sabe.
          pais: null,
          fecha,
          idioma: 'fr',
          riesgo: null,
          pendiente: dudosa,
          verificada: !dudosa,
          datos,
          afectados: null,
          volumen: limpiarVolumen(x.volume),
          subcontratista: encargado,
          sensible: x.sensitive === true,
          fuentes: enlaces,
          url: `https://bonjourlafuite.eu.org/#${encodeURIComponent(`${x.processor}-${fecha}`)}`,
        }
      })
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

const bd = await abrirParaCompilar()
if (bd)
  for (const { brecha_id, valor } of await bd.consultar("SELECT brecha_id, valor FROM correcciones WHERE campo = 'medios'"))
    enBase[brecha_id] = JSON.parse(valor).length
const activas = fuentesActivas().filter((f) => f !== 'contactdpo') // las propias ya están en la base
const importadores = { 'brechas.es': brechasEs, hibp, bonjourlafuite: bonjourLaFuite }
const resultados = await Promise.allSettled(activas.map((f) => importadores[f]()))
const traidas = {}
for (const [i, r] of resultados.entries()) {
  if (r.status === 'fulfilled') traidas[activas[i]] = r.value
  else console.error(`✗ ${activas[i]}: ${r.reason.message}`)
}

if (bd) {
  // Si una fuente falla, siguen valiendo sus fichas de la base.
  for (const [fuente, lista] of Object.entries(traidas)) {
    const filas = lista.map((b) => ({
      id: b.id, fuente: b.fuente, clave: b.clave, entidad: b.entidad, dominio: b.dominio ?? null, pais: b.pais, fecha: b.fecha, datos: JSON.stringify(b),
    }))
    await sincronizar(bd, 'brechas', filas, fuente)
  }
  await exportarBrechas(bd)
  await exportarFijos(bd)
} else {
  if (!Object.keys(traidas).length) process.exit(1)
  console.log('  Sin base de datos: se compila con las fuentes públicas y sin el directorio de DPD.')
  escribirBrechas(Object.values(traidas).flat())
}
