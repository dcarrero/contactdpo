/** Listado de brechas recientes y su filtro por país. Son páginas estáticas: funciona sin JavaScript. */
import { definiciones, IDIOMA_RAIZ, ruta, type Idioma } from '../i18n'
import { brechas, nombresFuente, POR_PAGINA, type Brecha } from './datos'
import { FUERA, PAISES_EEE, PAISES_UE } from './marcos'

/** Con menos brechas que estas, la portada de un idioma enseña las de todos los países. */
const MINIMO_PORTADA = 5
const DOMINIOS: Record<string, string> = Object.fromEntries([...PAISES_UE, ...PAISES_EEE].map((p) => [p.toLowerCase(), p]))
DOMINIOS.uk = 'GB'

/** Solo sirve para filtrar: el país que decide la ley aplicable es siempre `pais`, que no se deduce. */
export function paisDe(b: Brecha) {
  // Una entidad de fuera de Europa sale en el listado general, pero no como país del filtro.
  if (b.pais === FUERA) return ''
  if (b.pais) return b.pais
  // Bonjour la fuite recoge brechas que afectan a personas en Francia.
  if (b.fuente === 'bonjourlafuite') return 'FR'
  return DOMINIOS[b.dominio?.split('.').pop()?.toLowerCase() ?? ''] ?? ''
}

const porPais = new Map<string, Brecha[]>()
for (const b of brechas) {
  const p = paisDe(b)
  if (p) porPais.set(p, [...(porPais.get(p) ?? []), b])
}

/** Países con alguna brecha, de más a menos. */
export const paises = [...porPais].map(([codigo, l]) => ({ codigo, n: l.length })).sort((a, b) => b.n - a.n || a.codigo.localeCompare(b.codigo))

/** Una entidad puede tener varias filtraciones: en la pestaña de empresas se agrupan por su nombre. */
export const claveEntidad = (nombre: string) => nombre.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
export const cuentaEntidades = (pais: string) => new Set(lista(pais).map((b) => claveEntidad(b.entidad))).size
export const cuenta = (pais: string) => lista(pais).length
export const anios = [...new Set(brechas.map((b) => b.fecha.slice(0, 4)))].sort().reverse()

/** Etiqueta de la fuente en el listado: las fichas propias dicen si el caso está en los avisos de INCIBE. */
export const conIncibe = (b: Brecha) => b.fuente === 'contactdpo' && !!b.fuentes?.some((f) => f.url?.startsWith('https://www.incibe.es/'))
export const fuenteDe = (b: Brecha) => nombresFuente[b.fuente].nombre + (conIncibe(b) ? ' · INCIBE' : '')

export const resumenDe = (b: Brecha) => (b.fuente === 'hibp' ? b.datos.slice(0, 3).join(', ') : b.resumen)

const lista = (pais: string) => (pais ? (porPais.get(pais) ?? []) : brechas)
export const paginasDe = (pais: string) => Math.max(1, Math.ceil(lista(pais).length / POR_PAGINA))
export const paginaDe = (pais: string, n: number) => lista(pais).slice((n - 1) * POR_PAGINA, n * POR_PAGINA)

/** País con el que se abre la portada: el del idioma, salvo en inglés, que enseña todos. */
export function paisInicial(lang: Idioma) {
  const p = definiciones[lang].residencia
  return lang !== IDIOMA_RAIZ && lista(p).length >= MINIMO_PORTADA ? p : ''
}

export const vista = (pais: string, n: number) => (pais ? `${pais.toLowerCase()}-${n}` : String(n))
export const rutaListado = (lang: Idioma, pais: string, n: number) =>
  n === 1 && pais === paisInicial(lang) ? `${ruta(lang, 'inicio')}#recientes` : ruta(lang, 'recientes', vista(pais, n))
