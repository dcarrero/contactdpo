import fuente from '../data/brechas.json'
import medios from '../data/medios.json'
import { riesgoDe } from './riesgo'

export interface Brecha {
  id: string
  fuente: 'contactdpo' | 'brechas.es' | 'hibp' | 'bonjourlafuite'
  clave: string
  entidad: string
  dominio?: string | null
  sector: string | null
  pais: string | null
  fecha: string
  fechaIncidente?: string
  resumen: string
  idioma: string
  /** Fichas propias: fecha en que comprobamos el texto con sus fuentes. */
  revisado?: string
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
  respuesta?: string
  consejo?: string
  fuentes?: { titulo: string; url: string | null; idioma?: string }[]
  /** Bonjour la fuite: volumen en texto libre, subcontratista y si hay datos sensibles (art. 9). */
  volumen?: string
  subcontratista?: string
  sensible?: boolean
  /** `tipo`: «derechos» si la entidad da ese correo para ejercer derechos, sin decir que sea el de su DPD. */
  dpd: { correo: string; tipo: 'dpd' | 'derechos'; comprobado: string; revisado: string | null; origen: 'directorio' | 'brechas.es' } | null
  /** Solo si no hay correo: dirección postal del DPD y página donde se vio. */
  postal: { direccion: string; comprobado: string } | null
}

/** Artículos de nuestros medios sobre cada brecha, por id de ficha. Van delante y sobreviven a cada importación. */
const deMedios = medios as Record<string, { titulo: string; url: string; idioma?: string }[]>
const todas = (fuente.brechas as Brecha[]).map((b) => {
  const nuestros = (deMedios[b.id] ?? []).filter((m) => !b.fuentes?.some((x) => x.url === m.url))
  const riesgo = b.riesgo ?? riesgoDe(b.datos, b.sensible)
  return { ...b, riesgo, ...(nuestros.length && { fuentes: [...nuestros, ...(b.fuentes ?? [])] }) }
})
/** Un caso con ficha nuestra no se repite con la de otra fuente: cada ficha propia dice a cuáles sustituye. */
const sustituidas = new Set(todas.flatMap((b) => b.repite ?? []))
export const brechas = todas.filter((b) => !sustituidas.has(b.id))
export const generado = fuente.generado
/** Fuentes que pueden faltar (scripts/fuentes.mjs): si no están, los textos no las nombran. */
export const conBrechasEs = brechas.some((b) => b.fuente === 'brechas.es')
export const conBonjour = brechas.some((b) => b.fuente === 'bonjourlafuite')

export const conPropias = brechas.some((b) => b.fuente === 'contactdpo')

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
