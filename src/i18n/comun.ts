/** Utilidades sin dependencias, que pueden usar tanto las páginas como los scripts del navegador. */
/** Admite «AAAA-MM» cuando solo consta el mes. */
const aFecha = (iso: string) => {
  const [a, m, d = 1] = iso.split('-').map(Number)
  return a && m && d ? new Date(Date.UTC(a, m - 1, d)) : null
}

export const formatoFecha = (locale: string, iso: string, estilo: 'larga' | 'corta' = 'larga') => {
  const f = aFecha(iso)
  if (!f) return ''
  return new Intl.DateTimeFormat(locale, {
    day: iso.length > 7 ? 'numeric' : undefined,
    month: estilo === 'larga' ? 'long' : 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
    .format(f)
}

/** Nombre de un idioma en otro idioma («francés», «French»…), sin traducciones a mano. */
export const nombreIdioma = (enIdioma: string, codigo: string) => {
  try {
    return new Intl.DisplayNames([enIdioma], { type: 'language' }).of(codigo) ?? codigo
  } catch {
    return codigo
  }
}
