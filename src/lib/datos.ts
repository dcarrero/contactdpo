import fuente from '../data/brechas.json'
import medios from '../data/medios.json'
import { riesgoDe } from './riesgo'

/** Textos de una ficha propia en otro idioma. La cronología y las fuentes van en el mismo orden que en el original. */
export interface TraduccionFicha {
  entidad: string
  sector: string
  titulo: string
  resumen: string
  quePaso: string
  datosTexto: string
  respuesta: string
  consejo: string
  cronologia?: string[]
  fuentes: string[]
}

/** Lo que se lee en los listados y en la cabecera de una ficha propia cuyo detalle no está traducido. */
export type TraduccionBreve = Pick<TraduccionFicha, 'entidad' | 'sector' | 'titulo' | 'resumen'>

export interface Brecha {
  id: string
  fuente: 'contactdpo' | 'brechas.es' | 'hibp' | 'bonjourlafuite'
  clave: string
  entidad: string
  dominio?: string | null
  sector: string | null
  /** País de la entidad responsable: decide la ley y la autoridad. */
  pais: string | null
  /** Fichas propias: otros países con personas afectadas. La ficha sale también en sus listas y cifras. */
  paises?: string[]
  /** Fichas propias: servicio que se usa en muchos países y no ha dicho cuáles están afectados. Sale al filtrar por cualquiera, pero no suma en las cifras de cada uno. */
  internacional?: boolean
  /** Have I Been Pwned: país que nombra su descripción. Solo para filtrar, no para decidir la ley. */
  paisCitado?: string | null
  fecha: string
  fechaIncidente?: string
  resumen: string
  idioma: string
  /** Fichas propias: fecha en que comprobamos el texto con sus fuentes. */
  revisado?: string
  /** Fichas propias: textos en otros idiomas de la web, por código. */
  traducciones?: Record<string, TraduccionFicha>
  /** Fichas propias: solo nombre, sector, titular y resumen, por idioma. */
  breves?: Record<string, TraduccionBreve>
  /** Idioma de esos cuatro textos si no es el del resto de la ficha. Lo pone `enIdioma`. */
  idiomaBreve?: string
  /** Fichas propias: ids de las fichas de otras fuentes sobre el mismo caso, que dejan de mostrarse. */
  repite?: string[]
  riesgo: string | null
  pendiente: boolean
  datos: string[]
  afectados: number | null
  url: string
  verificada?: boolean
  /** Texto generado por nosotros con hechos de la fuente (scripts/redactar.mjs). */
  generado?: boolean
  titulo?: string
  quePaso?: string
  datosTexto?: string
  /** Fichas propias: hechos con fecha (AAAA-MM-DD, o AAAA-MM si solo consta el mes), del más antiguo al más reciente. */
  cronologia?: { fecha: string; texto: string }[]
  respuesta?: string
  consejo?: string
  fuentes?: { titulo: string; url: string | null; idioma?: string }[]
  /** brechas.es cita un aviso de la entidad a los afectados que no tiene enlace público. */
  avisoEntidad?: boolean
  /** Bonjour la fuite: volumen en texto libre, subcontratista y si hay datos sensibles (art. 9). */
  volumen?: string
  subcontratista?: string
  sensible?: boolean
  /** `tipo`: «derechos» si la entidad da ese correo para ejercer derechos, sin decir que sea el de su DPD. */
  dpd: { correo: string; tipo: 'dpd' | 'derechos'; comprobado: string; revisado: string | null; origen: 'directorio' | 'brechas.es' } | null
  /** Solo si no hay correo: dirección postal del DPD y página donde se vio. */
  postal: { direccion: string; comprobado: string } | null
}

/** Fuentes que hemos añadido nosotros a cada brecha, por id de ficha. Sobreviven a cada importación. */
const deMedios = medios as Record<string, { titulo: string; url: string; idioma?: string }[]>
/** Orden de las fuentes: nuestros medios, organismos oficiales y el resto. */
const NUESTROS = /^https?:\/\/(www\.)?(opensecurity\.es|revistacloud\.com|cloudnews\.tech)\//
const OFICIALES: [string, RegExp][] = [
  ['INCIBE', /^https?:\/\/(www\.)?incibe\.es\//],
  ['AEPD', /^https?:\/\/(www\.)?aepd\.es\//],
  ['APDCAT', /^https?:\/\/([\w-]+\.)?apdcat\.(cat|gencat\.cat)\//],
  ['CTPDA', /^https?:\/\/(www\.)?ctpdandalucia\.es\//],
  ['CNIL', /^https?:\/\/(www\.)?cnil\.fr\//],
]
const oficial = (url: string | null) => (url ? OFICIALES.find(([, r]) => r.test(url))?.[0] : undefined)
const orden = (f: { url: string | null }) => (NUESTROS.test(f.url ?? '') ? 0 : oficial(f.url) ? 1 : 2)
/** Organismo oficial que recoge el caso, si está entre sus fuentes. */
export const organismoDe = (b: Brecha) => b.fuentes?.map((f) => oficial(f.url)).find(Boolean)
const todas = (fuente.brechas as Brecha[]).map((b) => {
  const anadidas = (deMedios[b.id] ?? []).filter((m) => !b.fuentes?.some((x) => x.url === m.url))
  const fuentes = [...anadidas, ...(b.fuentes ?? [])].sort((x, y) => orden(x) - orden(y))
  const riesgo = b.riesgo ?? riesgoDe(b.datos, b.sensible)
  // Los títulos traducidos siguen a su fuente aunque cambie el orden.
  const traducciones = b.traducciones && Object.fromEntries(
    Object.entries(b.traducciones).map(([l, x]) => [l, { ...x, fuentes: fuentes.map((f) => x.fuentes[b.fuentes?.findIndex((o) => o.url === f.url) ?? -1] ?? f.titulo) }]),
  )
  return { ...b, riesgo, fuentes, traducciones }
})
/** Un caso con ficha nuestra no se repite con la de otra fuente: cada ficha propia dice a cuáles sustituye. */
const sustituidas = new Set(todas.flatMap((b) => b.repite ?? []))
export const brechas = todas.filter((b) => !sustituidas.has(b.id))
export const generado = fuente.generado

/**
 * La ficha con sus textos en `lang`, si está traducida; si solo lo está la cabecera, con ella; si no, tal cual. Solo para mostrarla: los tipos de dato, el sector
 * y los historiales se calculan siempre con la original.
 */
export function enIdioma(b: Brecha, lang: string): Brecha {
  const x = b.traducciones?.[lang]
  if (!x) return b.breves?.[lang] ? { ...b, ...b.breves[lang], idiomaBreve: lang } : b
  const { cronologia, fuentes, ...textos } = x
  return {
    ...b, ...textos, idioma: lang,
    cronologia: b.cronologia?.map((h, i) => ({ ...h, texto: cronologia?.[i] ?? h.texto })),
    fuentes: b.fuentes?.map((f, i) => ({ ...f, titulo: fuentes[i], idioma: lang })),
  }
}
/** Idiomas con algún nombre traducido: tienen su propio índice del buscador. */
export const idiomasConFichas = [...new Set(brechas.flatMap((b) => Object.keys({ ...b.traducciones, ...b.breves })))]

/**
 * brechas.es y Bonjour la fuite pueden recoger el mismo caso, cada uno desde su país. No se unen, porque la ley y la
 * autoridad son distintas, pero cada ficha enlaza a la otra. Con varias candidatas no se elige. Una ficha nuestra ocupa el
 * lugar de la automática de su país.
 */
const PAIS_DE_FUENTE: Partial<Record<Brecha['fuente'], string>> = { 'brechas.es': 'ES', bonjourlafuite: 'FR' }
const MISMO_CASO = 10 * 864e5
const nombreLlano = (s: string) => s.normalize('NFD').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')
const paisRegistro = (b: Brecha) =>
  PAIS_DE_FUENTE[b.fuente] ?? (b.fuente === 'contactdpo' && Object.values(PAIS_DE_FUENTE).includes(b.pais ?? '') ? b.pais! : undefined)
const porNombre = Map.groupBy(brechas.filter(paisRegistro), (b) => nombreLlano(b.entidad))
const candidatas = (b: Brecha) =>
  (porNombre.get(nombreLlano(b.entidad)) ?? []).filter(
    (x) => paisRegistro(x) !== paisRegistro(b) && Math.abs(Date.parse(x.fecha) - Date.parse(b.fecha)) <= MISMO_CASO,
  )
export const enOtroPais = (b: Brecha) => {
  if (!paisRegistro(b)) return
  const [ficha, otra] = candidatas(b)
  if (ficha && !otra && candidatas(ficha).length === 1) return { ficha, pais: paisRegistro(ficha)! }
}
/** Fuentes que pueden faltar (scripts/fuentes.mjs): si no están, los textos no las nombran. */
export const conBrechasEs = brechas.some((b) => b.fuente === 'brechas.es')
export const conBonjour = brechas.some((b) => b.fuente === 'bonjourlafuite')

export const conPropias = brechas.some((b) => b.fuente === 'contactdpo')

/**
 * Situación del caso. Bonjour la fuite distingue lo que anuncia el atacante de lo confirmado por la entidad, la prensa o
 * una notificación. Si solo lo recoge brechas.es, sin otra fuente que enlazar, no se afirma nada.
 */
export type Estado = 'confirmada' | 'pendiente' | 'anunciada'
export const ESTADOS: Estado[] = ['confirmada', 'pendiente', 'anunciada']
export const estadoDe = (b: Brecha): Estado | null => {
  if (b.pendiente) return b.fuente === 'bonjourlafuite' ? 'anunciada' : 'pendiente'
  return b.fuente === 'brechas.es' && !b.fuentes?.length && !b.avisoEntidad ? null : 'confirmada'
}

export const nombresFuente: Record<Brecha['fuente'], { nombre: string; web: string; licencia?: string; avisoLicencia?: string }> = {
  // Fichas escritas por nosotros (pnpm bd fichas).
  contactdpo: { nombre: 'ContactDPO', web: 'https://contactdpo.com/' },
  'brechas.es': { nombre: 'brechas.es', web: 'https://brechas.es/' },
  hibp: {
    nombre: 'Have I Been Pwned',
    web: 'https://haveibeenpwned.com/',
    licencia: 'CC BY 4.0',
  },
  bonjourlafuite: { nombre: 'Bonjour la fuite', web: 'https://bonjourlafuite.eu.org/', licencia: 'MIT', avisoLicencia: '/licencias.txt' },
}

/** Brechas por página en la portada y en las páginas de recientes. */
export const POR_PAGINA = 20
