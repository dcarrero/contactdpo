/**
 * La web se sirve con «Referrer-Policy: no-referrer», así que los medios no ven de dónde llegan estas visitas.
 * `?ref=contactdpo.com` les dice solo de qué web vienen, no de qué ficha. Se usa en las fuentes de cada ficha, nunca en
 * autoridades, formularios de reclamación ni políticas de privacidad.
 */
const REF = 'ref=contactdpo.com'
/** Organismos públicos, a los que no aporta nada, y copias archivadas, que dejarían de encontrarse. */
const SIN_REF = /(^|\.)(incibe\.es|aepd\.es|apdcat\.cat|gencat\.cat|ctpdandalucia\.es|cnil\.fr|ico\.org\.uk|europa\.eu|gob\.es|gouv\.fr|archive\.(org|ph|is|today))$/

export function conRef(url: string) {
  if (!URL.canParse(url)) return url
  const { protocol, hostname, search } = new URL(url)
  // Si ya lleva parámetros no se toca: algunos enlaces firmados fallan con uno de más.
  if (!protocol.startsWith('http') || search || SIN_REF.test(hostname)) return url
  const [base, ancla] = url.split(/#(.*)/s)
  return `${base.replace(/\?$/, '')}?${REF}${ancla === undefined ? '' : `#${ancla}`}`
}
