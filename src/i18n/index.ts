import en from './en'
import es, { type Diccionario } from './es'
import type { Idioma } from './comun'

export * from './comun'
export type { Diccionario }

export const diccionarios: Record<Idioma, Diccionario> = { es, en }
export const t = (lang: Idioma) => diccionarios[lang]
