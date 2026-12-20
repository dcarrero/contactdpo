/**
 * Autoridades de control (art. 51 RGPD) por país, más el ICO británico. Solo se añade una cuando se ha
 * comprobado su página de reclamaciones. Se reclama ante la del país donde vive la persona (art. 77).
 */
export interface Autoridad {
  pais: string
  nombre: string
  siglas: string
  web: string
  /** Donde se presenta la reclamación. */
  reclamar: string
  idiomas: string[]
  nota?: string
}

export const autoridades: Autoridad[] = [
  {
    pais: 'ES',
    nombre: 'Agencia Española de Protección de Datos',
    siglas: 'AEPD',
    web: 'https://www.aepd.es/',
    reclamar: 'https://sedeaepd.gob.es/',
    idiomas: ['es'],
  },
  {
    pais: 'GB',
    nombre: 'Information Commissioner’s Office',
    siglas: 'ICO',
    web: 'https://ico.org.uk/',
    reclamar: 'https://ico.org.uk/make-a-complaint/',
    idiomas: ['en', 'cy'],
  },
]

export const autoridadDe = (pais: string) => (pais ? autoridades.find((a) => a.pais === pais) : undefined)

/** País de residencia que se propone según el idioma de la web; la persona lo puede cambiar. */
export const residenciaPorIdioma: Record<string, string> = { es: 'ES', fr: 'FR', de: 'DE', en: '' }
