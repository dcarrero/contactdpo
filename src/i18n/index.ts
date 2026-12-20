import de from './de'
import en from './en'
import fr from './fr'
import es, { type Diccionario as Base } from './es'
import paginasDe from './paginas/de'
import paginasEn from './paginas/en'
import paginasEs, { type Paginas } from './paginas/es'
import paginasFr from './paginas/fr'
import type { Idioma } from './comun'

export * from './comun'
/** Textos de la interfaz y de las páginas largas (pie, Manifiesto, Criterios, Colaborar). */
export type Diccionario = Base & Paginas

export const diccionarios: Record<Idioma, Diccionario> = {
  es: { ...es, ...paginasEs },
  en: { ...en, ...paginasEn },
  fr: { ...fr, ...paginasFr },
  de: { ...de, ...paginasDe },
}
export const t = (lang: Idioma) => diccionarios[lang]
