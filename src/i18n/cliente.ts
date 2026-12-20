/**
 * Carga de idiomas en el navegador: cada idioma es un trozo aparte que solo se descarga si hace falta
 * (el de la web y, si se elige otro, el de la carta).
 */
import type { DefinicionIdioma } from './tipos'

const cargadores = import.meta.glob<{ default: DefinicionIdioma }>('./idiomas/*/index.ts')
const ruta = (c: string) => `./idiomas/${c}/index.ts`
const cache = new Map<string, DefinicionIdioma>()

export const existeIdioma = (c: string) => ruta(c) in cargadores

export async function cargarIdioma(c: string): Promise<DefinicionIdioma> {
  const codigo = existeIdioma(c) ? c : 'es'
  if (!cache.has(codigo)) cache.set(codigo, (await cargadores[ruta(codigo)]()).default)
  return cache.get(codigo)!
}

/** El idioma si ya está cargado; si no, undefined. */
export const idiomaCargado = (c: string) => cache.get(c)
