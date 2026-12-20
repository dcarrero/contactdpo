import de from './de'
import en from './en'
import fr from './fr'
import es, { type Diccionario } from './es'
import type { Idioma } from './comun'

export * from './comun'
export type { Diccionario }

export const diccionarios: Record<Idioma, Diccionario> = { es, en, fr, de }
export const t = (lang: Idioma) => diccionarios[lang]
