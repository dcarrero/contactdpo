/**
 * Autoridades de control (art. 51 RGPD) por país. Solo se añade una cuando se ha comprobado su web
 * de reclamaciones. Pendientes: el resto de la UE y del EEE.
 */
export interface Autoridad {
  pais: string
  nombre: string
  siglas: string
  web: string
  /** Donde se presenta la reclamación del art. 77 RGPD. */
  reclamar: string
  idiomas: string[]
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
]

export const autoridadDe = (pais: string) => (pais ? autoridades.find((a) => a.pais === pais) : undefined)
