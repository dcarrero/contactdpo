/**
 * Idiomas y rutas. Para añadir un idioma: crea src/i18n/<código>.ts con el mismo tipo que es.ts,
 * añádelo a `idiomas` y a `diccionarios` (index.ts) y da sus rutas aquí.
 */
export const idiomas = ['es', 'en', 'fr', 'de'] as const
export type Idioma = (typeof idiomas)[number]
export const esIdioma = (x: string): x is Idioma => (idiomas as readonly string[]).includes(x)

export type Pagina = 'inicio' | 'escribir' | 'como' | 'privacidad' | 'brecha'

/** Cada idioma tiene sus propias rutas, en su idioma. */
export const rutas: Record<Idioma, Record<Exclude<Pagina, 'inicio'>, string>> = {
  es: { escribir: 'escribir', como: 'como-funciona', privacidad: 'privacidad', brecha: 'brecha' },
  en: { escribir: 'write', como: 'how-it-works', privacidad: 'privacy', brecha: 'breach' },
  fr: { escribir: 'ecrire', como: 'comment-ca-marche', privacidad: 'confidentialite', brecha: 'fuite' },
  de: { escribir: 'schreiben', como: 'so-funktioniert-es', privacidad: 'datenschutz', brecha: 'datenpanne' },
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
