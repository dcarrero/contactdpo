/** Listado de brechas recientes y su filtro por país. Son páginas estáticas: funciona sin JavaScript. */
import { definiciones, IDIOMA_RAIZ, ruta, t, type Idioma } from '../i18n'
import { brechas, enIdioma, nombresFuente, organismoDe, POR_PAGINA, type Brecha } from './datos'
import { FUERA, PAISES_EEE, PAISES_UE } from './marcos'
import { tiposDe } from './tiposDato'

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
  return b.paisCitado || (DOMINIOS[b.dominio?.split('.').pop()?.toLowerCase() ?? ''] ?? '')
}

/** Todos los países en los que cuenta una ficha: el suyo y los demás afectados. Vacío si no se conoce ninguno. */
export const paisesDeFicha = (b: Brecha) => [...new Set([paisDe(b), ...(b.paises ?? [])])].filter(Boolean)

const porPais = new Map<string, Brecha[]>()
for (const b of brechas) {
  for (const p of paisesDeFicha(b)) porPais.set(p, [...(porPais.get(p) ?? []), b])
}

/** Países con alguna brecha, de más a menos. */
export const paises = [...porPais].map(([codigo, l]) => ({ codigo, n: l.length })).sort((a, b) => b.n - a.n || a.codigo.localeCompare(b.codigo))

/** Una entidad puede tener varias filtraciones: en la pestaña de empresas se agrupan por su nombre. */
export const claveEntidad = (nombre: string) => nombre.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
export const cuentaEntidades = (pais: string) => new Set(lista(pais).map((b) => claveEntidad(b.entidad))).size
export const cuenta = (pais: string) => lista(pais).length
export const anios = [...new Set(brechas.map((b) => b.fecha.slice(0, 4)))].sort().reverse()

/** Fuente que se enseña en el listado y el buscador: las de brechas.es se presentan como nuestras y la citan en su página. */
export const fuenteVisible = (b: Brecha) => (b.fuente === 'brechas.es' ? 'contactdpo' : b.fuente)
/** Etiqueta de la fuente en el listado, con el organismo oficial que recoge el caso. */
export const fuenteDe = (b: Brecha) => [nombresFuente[fuenteVisible(b)].nombre, organismoDe(b)].filter(Boolean).join(' · ')

/**
 * Resumen de una línea en `lang`, con el idioma en que queda. El de las fichas de otras fuentes es una lista de tipos de
 * dato, así que se escribe con los nombres de cada idioma; el de las nuestras depende de que esté traducido.
 */
export function resumenDe(o: Brecha, lang: Idioma): { texto: string; idioma: string } {
  if (o.fuente === 'contactdpo') {
    const b = enIdioma(o, lang)
    return { texto: b.resumen, idioma: b.idiomaBreve ?? b.idioma }
  }
  const original = o.fuente === 'hibp' ? o.datos.slice(0, 3).join(', ') : o.resumen
  if (o.idioma === lang) return { texto: original, idioma: lang }
  const d = t(lang)
  const partes: string[] = tiposDe(o).map((x) => d.queHacer.datos[x].nombre)
  if ([original, ...o.datos].some((x) => /nacimiento|naissance|dates? of birth/i.test(x))) partes.push(d.consulta.nacimiento)
  const texto = partes.slice(0, 3).join(' · ') || (/por precisar|à préciser/i.test(original) ? d.consulta.porPrecisar : d.consulta.otros)
  return { texto, idioma: lang }
}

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
