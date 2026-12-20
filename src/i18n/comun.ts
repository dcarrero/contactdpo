/**
 * Idiomas y rutas. Para añadir un idioma: crea src/i18n/<código>.ts con el mismo tipo que es.ts,
 * añádelo a `idiomas` y a `diccionarios` (index.ts) y da sus rutas aquí.
 */
export const idiomas = ['es', 'en', 'fr', 'de'] as const
export type Idioma = (typeof idiomas)[number]
export const esIdioma = (x: string): x is Idioma => (idiomas as readonly string[]).includes(x)

export type Pagina = 'inicio' | 'escribir' | 'como' | 'privacidad' | 'brecha' | 'manifiesto' | 'criterios' | 'colaborar' | 'recientes'

/** Cada idioma tiene sus propias rutas, en su idioma. */
export const rutas: Record<Idioma, Record<Exclude<Pagina, 'inicio'>, string>> = {
  es: { escribir: 'escribir', como: 'como-funciona', privacidad: 'privacidad', brecha: 'brecha', manifiesto: 'manifiesto', criterios: 'criterios', colaborar: 'colaborar', recientes: 'recientes' },
  en: { escribir: 'write', como: 'how-it-works', privacidad: 'privacy', brecha: 'breach', manifiesto: 'manifesto', criterios: 'criteria', colaborar: 'contribute', recientes: 'latest' },
  fr: { escribir: 'ecrire', como: 'comment-ca-marche', privacidad: 'confidentialite', brecha: 'fuite', manifiesto: 'manifeste', criterios: 'criteres', colaborar: 'contribuer', recientes: 'recentes' },
  de: { escribir: 'schreiben', como: 'so-funktioniert-es', privacidad: 'datenschutz', brecha: 'datenpanne', manifiesto: 'manifest', criterios: 'kriterien', colaborar: 'mitmachen', recientes: 'neueste' },
}

export function ruta(lang: Idioma, pagina: Pagina, id?: string) {
  if (pagina === 'inicio') return `/${lang}/`
  return `/${lang}/${rutas[lang][pagina]}/${id ? id + '/' : ''}`
}

const aFecha = (iso: string) => {
  const [a, m, d] = iso.split('-').map(Number)
  return a && m && d ? new Date(Date.UTC(a, m - 1, d)) : null
}

export const formatoFecha = (locale: string, iso: string, estilo: 'larga' | 'corta' = 'larga') => {
  const f = aFecha(iso)
  if (!f) return ''
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: estilo === 'larga' ? 'long' : 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
    .format(f)
    .replace('.', '')
}
