import fuente from '../data/brechas.json'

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
  riesgo: string | null
  pendiente: boolean
  datos: string[]
  afectados: number | null
  url: string
  verificada?: boolean
  titulo?: string
  quePaso?: string
  datosTexto?: string
  respuesta?: string
  consejo?: string
  fuentes?: { titulo: string; url: string | null }[]
  /** Bonjour la fuite: volumen en texto libre, subcontratista y si hay datos sensibles (art. 9). */
  volumen?: string
  subcontratista?: string
  sensible?: boolean
  dpd: { correo: string; comprobado: string; revisado: string | null; origen: 'directorio' | 'brechas.es' } | null
}

export const brechas = fuente.brechas as Brecha[]
export const generado = fuente.generado
/** brechas.es se importa solo con permiso (scripts/fuentes.mjs): si no está, los textos no la nombran. */
export const conBrechasEs = brechas.some((b) => b.fuente === 'brechas.es')

export const conPropias = brechas.some((b) => b.fuente === 'contactdpo')

export const nombresFuente: Record<Brecha['fuente'], { nombre: string; web: string; licencia?: string }> = {
  // Fichas escritas por nosotros (pnpm bd fichas).
  contactdpo: { nombre: 'ContactDPO', web: 'https://contactdpo.com/' },
  'brechas.es': { nombre: 'brechas.es', web: 'https://brechas.es/' },
  hibp: {
    nombre: 'Have I Been Pwned',
    web: 'https://haveibeenpwned.com/',
    licencia: 'CC BY 4.0',
  },
  // Sin licencia publicada: pendiente del permiso de su autor. Solo en local.
  bonjourlafuite: { nombre: 'Bonjour la fuite', web: 'https://bonjourlafuite.eu.org/' },
}

/** Brechas por página en la portada y en las páginas de recientes. */
export const POR_PAGINA = 20
