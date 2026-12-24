/**
 * Registro de idiomas para las páginas (se ejecuta al compilar). Cada carpeta de src/i18n/idiomas/ es un
 * idioma y se registra sola: para añadir uno basta con crear su carpeta (ver TRANSLATING.md).
 * Los scripts del navegador no deben importar este archivo: usan cliente.ts, que carga solo el idioma necesario.
 */
import type { DefinicionIdioma, Pagina, Textos } from './tipos'

export * from './comun'
export type { DefinicionIdioma, Pagina, Seccion, Textos } from './tipos'
/** Código de idioma (es, en, fr…). */
export type Idioma = string
/** Compatibilidad: los textos de un idioma. */
export type Diccionario = Textos

const modulos = import.meta.glob<{ default: DefinicionIdioma }>('./idiomas/*/index.ts', { eager: true })
const todos = Object.values(modulos).map((m) => m.default)

/** Orden de los menús: castellano e inglés primero, después por el nombre del idioma. */
export const definiciones = Object.fromEntries(
  todos
    .sort((a, b) => {
      const prioridad = (c: string) => ['es', 'en'].indexOf(c) + 1 || 9
      return prioridad(a.codigo) - prioridad(b.codigo) || a.textos.nombre.localeCompare(b.textos.nombre)
    })
    .map((d) => [d.codigo, d]),
) as Record<string, DefinicionIdioma>

export const idiomas = Object.keys(definiciones)
export const esIdioma = (x: string) => x in definiciones
export const diccionarios = Object.fromEntries(idiomas.map((c) => [c, definiciones[c].textos])) as Record<string, Textos>
export const t = (lang: Idioma) => diccionarios[lang]
export const rutas = Object.fromEntries(idiomas.map((c) => [c, definiciones[c].rutas])) as Record<string, DefinicionIdioma['rutas']>

/** El inglés vive en la raíz (/, /write/…); el resto, bajo su código (/es/, /es/escribir/…). */
export const IDIOMA_RAIZ = 'en'
export const prefijo = (lang: Idioma) => (lang === IDIOMA_RAIZ ? '' : `/${lang}`)
/** Para getStaticPaths de src/pages/[...lang]: el idioma raíz no lleva segmento. */
export const paramIdioma = (lang: Idioma) => (lang === IDIOMA_RAIZ ? undefined : lang)
export const idiomaDeParam = (p: string | undefined): Idioma => p ?? IDIOMA_RAIZ

export function ruta(lang: Idioma, pagina: Pagina, id?: string) {
  if (pagina === 'inicio') return `${prefijo(lang)}/`
  // Las guías tienen dirección propia en cada idioma.
  const final = pagina === 'guias' && id ? t(lang).guias.lista[id as keyof Textos['guias']['lista']].ruta : id
  return `${prefijo(lang)}/${rutas[lang][pagina]}/${final ? final + '/' : ''}`
}
