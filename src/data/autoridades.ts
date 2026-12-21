import datos from './autoridades.json'

/**
 * Autoridades de control (art. 51 RGPD) de la UE y el EEE, más el ICO británico. Se reclama ante la del
 * país donde vive la persona (art. 77). Páginas de reclamación comprobadas el 20-12-2026, una a una.
 * Falta Lituania (VDAI): su web bloquea las comprobaciones automáticas y no se ha podido verificar la página.
 *
 * Rarezas comprobadas que conviene saber:
 * - BE: la presentación de quejas estaba suspendida temporalmente (aviso en su página).
 * - DE: para empresas privadas son competentes las autoridades de cada Land; se enlaza su lista.
 * - HU, PL, BG: la vía electrónica exige identificación o firma electrónica nacional.
 * - LV, SI, RO, DE: sin formulario web (modelo descargable, correo o PDF).
 * - SE: exige haber pedido antes a la entidad y esperar un mes.
 */
export interface Autoridad {
  pais: string
  nombre: string
  /** Vacío si no tiene siglas consolidadas. */
  siglas: string
  web: string
  /** Página donde se presenta la reclamación. */
  reclamar: string
  /** La misma página en inglés, si existe y está comprobada. */
  reclamarEn?: string
  idiomas: string[]
  aviso?: 'suspendida' | 'lander'
  listaLander?: string
  comprobacion?: string
}

/** autoridades.json lo genera `pnpm bd exportar` desde la base: los cambios se hacen allí. */
export const autoridades = datos.paises as Autoridad[]

/**
 * Autoridades autonómicas españolas (art. 57 LOPDGDD): solo para el sector público de su territorio.
 * Competencias según las preguntas frecuentes 1305, 1306 y 1307 de la AEPD, consultadas el 21-12-2026.
 */
export const autonomicas = datos.autonomicas
export const enlacesAutonomicas = autonomicas
  .map((a) => `<a href="${a.reclamar}" rel="noopener noreferrer">${a.nombre}</a>`)
  .join(' · ')

export const autoridadDe = (pais: string) => (pais ? autoridades.find((a) => a.pais === pais) : undefined)

