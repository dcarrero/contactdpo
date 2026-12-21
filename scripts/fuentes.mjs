// Qué fuentes de brechas se usan. Have I Been Pwned, el ICO y Bonjour la fuite (MIT) tienen licencia abierta y van siempre.
// brechas.es no publica una licencia para sus datos: solo se toman hechos y enlaces, se cita siempre y el texto es nuestro
// (scripts/redactar.mjs). Se activa con FUENTES_EXTRA=brechas.es en ~/.contactdpo/env; quien copie este proyecto debe decidirlo.

// NUNCA se usan Ransomware.live ni otras listas de víctimas anunciadas por grupos criminales: son acusaciones sin
// verificar. El control está en scripts/fichas.mjs.
export const VETADAS = /(^|\.)(ransomware\.live|ransomlook\.io|ransomwatch\.\w+|ransom-db\.com|breachforums\.\w+|[\w-]+\.onion)$/i

const SIEMPRE = ['contactdpo', 'hibp', 'bonjourlafuite']
const OPCIONALES = ['brechas.es']

/** Fuentes en uso. Se lee al llamarla: antes hay que haber importado bd.mjs, que carga ~/.contactdpo/env. */
export function fuentesActivas() {
  const extra = (process.env.FUENTES_EXTRA ?? '').split(',').map((f) => f.trim()).filter(Boolean)
  const mal = extra.filter((f) => ![...SIEMPRE, ...OPCIONALES].includes(f))
  if (mal.length) throw new Error(`FUENTES_EXTRA: no conozco «${mal.join(', ')}». Valen: ${OPCIONALES.join(', ')}.`)
  return [...new Set([...SIEMPRE, ...extra])]
}
