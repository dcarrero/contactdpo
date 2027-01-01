// Fichas propias: comprueba el archivo y lo guarda en la base. Archivo: { fichas: [...], dpd: [...] }.
// Cada ficha se apoya en una fuente oficial (oficial: true) o en dos medios distintos, y se escribe con palabras nuestras.
// Los medios de casa van siempre delante, pero entre todos cuentan como un solo medio: hace falta contrastarlos con otro.
import { guardar } from './bd.mjs'
import { VETADAS } from './fuentes.mjs'

const NUESTROS = /(^|\.)(opensecurity\.es|revistacloud\.com|cloudnews\.tech)$/
const sitio = (url) => new URL(url).hostname.replace(/^www\./, '')
/** Primero los medios de casa, después los comunicados oficiales y al final el resto de la prensa. */
const orden = (x) => (NUESTROS.test(sitio(x.url)) ? 0 : x.oficial ? 1 : 2)
const FECHA = /^\d{4}-\d{2}-\d{2}$/
const TEXTOS = ['titulo', 'resumen', 'quePaso', 'datosTexto', 'respuesta', 'consejo']
/** Lo que se traduce: si cambia, la traducción guardada ya no vale. */
const huella = (f) => JSON.stringify([f.entidad, ...TEXTOS.map((c) => f[c]), (f.cronologia ?? []).map((x) => [x.fecha, x.texto]), (f.fuentes ?? []).map((x) => x.url).sort()])

function errores(f) {
  const e = []
  const hoy = new Date().toISOString().slice(0, 10)
  if (!/^[a-z0-9-]+$/.test(f.id ?? '')) e.push('id no válido')
  for (const c of ['entidad', 'dominio', 'pais', ...TEXTOS]) if (!f[c]?.trim()) e.push(`falta «${c}»`)
  if (!/^[A-Z]{2}$/.test(f.pais ?? '')) e.push('«pais» no es un código de dos letras')
  if (f.paises && (!Array.isArray(f.paises) || f.paises.some((p) => !/^[A-Z]{2}$/.test(p) || p === 'XX' || p === f.pais) || new Set(f.paises).size !== f.paises.length)) e.push('«paises» lleva los demás países afectados: códigos de dos letras, sin repetir el principal')
  if (f.internacional !== undefined && typeof f.internacional !== 'boolean') e.push('«internacional» es true o false')
  if (!/^([a-z0-9-]+\.)+[a-z0-9-]{2,}$/.test(f.dominio ?? '')) e.push('«dominio» no es un nombre de dominio')
  // Van a la dirección de la página y a dist/_redirects.
  if ((f.repite ?? []).some((id) => !/^[a-z0-9][a-z0-9._-]*$/i.test(id))) e.push('«repite» tiene un id no válido')
  for (const c of ['fecha', 'revisado']) if (!FECHA.test(f[c] ?? '') || f[c] > hoy) e.push(`«${c}» no es una fecha pasada`)
  if (f.fechaIncidente && (!FECHA.test(f.fechaIncidente) || f.fechaIncidente > f.fecha)) e.push('«fechaIncidente» es posterior al aviso')
  if (f.cronologia) {
    const fechas = f.cronologia.map((x) => x.fecha ?? '')
    if (fechas.length < 2) e.push('«cronologia» necesita al menos dos hechos')
    if (f.cronologia.some((x) => !x.texto?.trim()) || fechas.some((x) => !/^\d{4}-\d{2}(-\d{2})?$/.test(x) || x > hoy)) e.push('«cronologia» tiene un hecho sin texto o con una fecha no válida')
    if (fechas.some((x, i) => i && x < fechas[i - 1])) e.push('«cronologia» no está en orden')
  }
  for (const [l, x] of Object.entries(f.traducciones ?? {})) {
    if (!/^[a-z]{2}$/.test(l)) e.push(`traducción «${l}»: el código no es de dos letras`)
    for (const c of ['entidad', 'sector', ...TEXTOS]) if (!x[c]?.trim()) e.push(`traducción ${l}: falta «${c}»`)
    if ((x.cronologia ?? []).length !== (f.cronologia ?? []).length || (x.fuentes ?? []).length !== (f.fuentes ?? []).length) e.push(`traducción ${l}: la cronología o las fuentes no son las mismas`)
  }
  // Sin datos confirmados no hay riesgo que valorar: solo se deja vacío (null) con «pendiente», que muestra el aviso.
  if (!(f.riesgo === null && f.pendiente === true) && !['muy-alto', 'alto', 'medio', 'bajo'].includes(f.riesgo)) e.push('falta «riesgo»: muy-alto, alto, medio o bajo (criterio en src/lib/riesgo.ts)')
  const sitios = (f.fuentes ?? []).map((x) => (URL.canParse(x.url) && x.url.startsWith('https://') ? sitio(x.url) : null))
  if (sitios.includes(null) || (f.fuentes ?? []).some((x) => !x.titulo)) e.push('hay una fuente sin título o sin dirección https')
  if (sitios.some((s) => s && VETADAS.test(s))) e.push('usa una lista de víctimas de delincuentes: vetada')
  if (!(f.fuentes ?? []).some((x) => x.oficial) && new Set(sitios.map((s) => (s && NUESTROS.test(s) ? 'nuestro' : s))).size < 2) e.push('necesita una fuente oficial o dos medios')
  return e
}

export async function guardarFichas(bd, { fichas = [], dpd = [], postal = [] }) {
  const mal = fichas.flatMap((f) => errores(f).map((e) => `${f.id ?? f.entidad}: ${e}`))
  for (const d of dpd) if (!/^[^\s@<>"']+@([a-z0-9-]+\.)+[a-z]{2,}$/i.test(d.correo ?? '')) mal.push(`${d.entidad}: el correo no es válido`)
  if (mal.length) throw new Error(`No se guarda nada:\n  ${mal.join('\n  ')}`)
  const ahora = new Date().toISOString()
  const altas = new Map((await bd.consultar('SELECT id, fuente, alta, datos FROM brechas WHERE id IN (SELECT value FROM json_each(?))', JSON.stringify(fichas.map((f) => f.id)))).map((x) => [x.id, x]))
  const ajena = fichas.find((f) => altas.has(f.id) && altas.get(f.id).fuente !== 'contactdpo')
  if (ajena) throw new Error(`El id «${ajena.id}» ya es de otra fuente`)
  // Si la ficha es nueva y sustituye a una automática, hereda su dirección: la página ya publicada no cambia de sitio.
  // Las que ya existían conservan la que tuvieran.
  const publicadas = new Set((await bd.consultar("SELECT id FROM brechas WHERE fuente <> 'contactdpo' AND retirada IS NULL AND id IN (SELECT value FROM json_each(?))", JSON.stringify(fichas.flatMap((f) => f.repite ?? [])))).map((x) => x.id))
  const rutaDe = (f) => (altas.has(f.id) ? JSON.parse(altas.get(f.id).datos).ruta : f.repite?.find((id) => publicadas.has(id)))
  await guardar(bd, 'brechas', fichas.map((f) => {
    const ordenadas = [...f.fuentes].sort((a, b) => orden(a) - orden(b))
    const fuentes = ordenadas.map(({ titulo, url }) => ({ titulo, url }))
    // Una ficha que se vuelve a guardar sin traducciones conserva las que tenía, salvo que haya cambiado el texto.
    const antes = altas.has(f.id) ? JSON.parse(altas.get(f.id).datos) : {}
    let traducciones = f.traducciones && Object.fromEntries(Object.entries(f.traducciones).map(([l, x]) => [l, { ...x, fuentes: ordenadas.map((o) => x.fuentes[f.fuentes.indexOf(o)]) }]))
    if (!traducciones && antes.traducciones) {
      if (huella(antes) === huella({ ...f, fuentes })) traducciones = antes.traducciones
      else console.log(`  ${f.id}: ha cambiado el texto y pierde su traducción (${Object.keys(antes.traducciones).join(', ')}). Hay que volver a traducirla.`)
    }
    const datos = {
      sector: null, idioma: 'es', riesgo: null, pendiente: false, datos: [], afectados: null, ...f,
      fuente: 'contactdpo', clave: f.id, url: fuentes[0].url, fuentes, ruta: rutaDe(f), traducciones,
    }
    return { id: f.id, fuente: 'contactdpo', clave: f.id, entidad: f.entidad, dominio: f.dominio, pais: f.pais, fecha: f.fecha, datos: JSON.stringify(datos), alta: altas.get(f.id)?.alta ?? ahora, actualizada: ahora, retirada: null }
  }))
  for (const d of dpd)
    await bd.consultar(
      `INSERT INTO dpd (entidad, pais, correo, fuente, revisado, estado, dominio, notas, tipo) VALUES (?, ?, ?, ?, ?, 'comprobado', ?, ?, ?)
       ON CONFLICT (entidad, correo) DO UPDATE SET fuente = excluded.fuente, revisado = excluded.revisado, estado = excluded.estado, dominio = excluded.dominio, notas = excluded.notas, tipo = excluded.tipo`,
      d.entidad, d.pais, d.correo, d.fuente, d.revisado, d.dominio, d.notas ?? null, d.tipo ?? 'dpd',
    )
  for (const p of postal)
    await bd.consultar(
      `INSERT INTO dpd_postal (entidad, pais, direccion, dominio, fuente, revisado) VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT (entidad) DO UPDATE SET pais = excluded.pais, direccion = excluded.direccion, dominio = excluded.dominio, fuente = excluded.fuente, revisado = excluded.revisado`,
      p.entidad, p.pais, p.direccion, p.dominio, p.fuente, p.revisado,
    )
  console.log(`✓ ${fichas.length} fichas propias y ${dpd.length} correos y ${postal.length} direcciones postales de DPD (${bd.tipo}). Ahora: pnpm bd exportar o pnpm importar --rapido`)
}
