import type { Casos } from './idiomas/es/casos'
import type { Cifras } from './idiomas/es/cifras'
import type { Guias } from './idiomas/es/guias'
import type { Interfaz } from './idiomas/es/interfaz'
import type { Paginas } from './idiomas/es/paginas'
import type { Plantilla } from '../lib/plantillas'

/** Todos los textos de un idioma. El castellano es la referencia: los demás deben tener las mismas claves. */
export type Textos = Interfaz & Paginas & Casos & Cifras & Guias

export type Seccion = 'escribir' | 'como' | 'privacidad' | 'brecha' | 'manifiesto' | 'criterios' | 'colaborar' | 'recientes' | 'proveedores' | 'queHacer' | 'avisar' | 'estadisticas' | 'empresas' | 'guias'
export type Pagina = 'inicio' | Seccion

export interface Legal {
  reglasUk: [RegExp, string][]
  sinLeyNacional: [RegExp, string][]
  frases: {
    /** Despedida de las cartas: las frases extra se añaden justo antes. */
    cierre: RegExp
    ukDesdeEee: (pais: string, ue: boolean) => string
    fueraDeEuropa: string
  }
  /** Cartas propias según la ley japonesa. Solo las tiene el idioma japonés; en los demás, Japón cuenta como «fuera de Europa». */
  japon?: {
    /** Los mismos tipos y en el mismo orden que las del RGPD. */
    plantillas: Plantilla[]
    cierre: RegExp
    /** Entidad de fuera de Japón que atiende a quien vive allí. */
    desdeJapon: string
    plazoVigente: (hasta: string) => string
    avisoCarta: string
    avisoAutoridad: string
    autoridad: { n: string; s: string; r: string }
  }
}

export interface DefinicionIdioma {
  codigo: string
  estado: 'original' | 'revisado' | 'ia'
  residencia: string
  rutas: Record<Seccion, string>
  textos: Textos
  legal: Legal
}
