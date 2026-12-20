/** Utilidades sin dependencias, que pueden usar tanto las páginas como los scripts del navegador. */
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

/** Nombre de un idioma en otro idioma («francés», «French»…), sin traducciones a mano. */
export const nombreIdioma = (enIdioma: string, codigo: string) => {
  try {
    return new Intl.DisplayNames([enIdioma], { type: 'language' }).of(codigo) ?? codigo
  } catch {
    return codigo
  }
}
