import fuente from '../data/brechas.json'

export interface Brecha {
  id: string
  fuente: 'brechas.es' | 'hibp'
  clave: string
  entidad: string
  dominio?: string | null
  sector: string | null
  pais: string | null
  fecha: string
  fechaIncidente?: string
  resumen: string
  idioma: string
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
  dpd: { correo: string; comprobado: string; revisado: string | null; origen: 'directorio' | 'brechas.es' } | null
}

export const brechas = fuente.brechas as Brecha[]
export const generado = fuente.generado

export const nombresFuente: Record<Brecha['fuente'], { nombre: string; web: string; licencia?: string }> = {
  'brechas.es': { nombre: 'brechas.es', web: 'https://brechas.es/' },
  hibp: {
    nombre: 'Have I Been Pwned',
    web: 'https://haveibeenpwned.com/',
    licencia: 'CC BY 4.0',
  },
}

/** Brechas por página en la portada y en las páginas de recientes. */
export const POR_PAGINA = 20
