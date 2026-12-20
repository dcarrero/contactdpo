import type { DefinicionIdioma } from '../i18n/tipos'

/**
 * Qué ley cita cada escrito. Hay dos preguntas distintas y no deben mezclarse:
 *
 * - Dónde está la entidad decide la ley de la carta al DPD. Las plantillas se escriben para el RGPD.
 *   Para una entidad del Reino Unido se adaptan al UK GDPR y la Data Protection Act 2018. La LOPDGDD
 *   solo se cita si la entidad está en España. Si está fuera de Europa, el RGPD le aplica por el art. 3.2.
 * - Dónde vives decide la autoridad ante la que reclamas (art. 77: la de tu residencia habitual),
 *   y por tanto la ley que cita el texto de la reclamación.
 *
 * Los artículos citados (12, 15, 17, 19, 32-34, 77 y 82) conservan su número en el UK GDPR.
 * Las reglas y frases de cada idioma están en src/i18n/idiomas/<código>/legal.ts.
 */

export const PAISES_UE = ['AT', 'BE', 'BG', 'CY', 'CZ', 'DE', 'DK', 'EE', 'ES', 'FI', 'FR', 'GR', 'HR', 'HU', 'IE', 'IT', 'LT', 'LU', 'LV', 'MT', 'NL', 'PL', 'PT', 'RO', 'SE', 'SI', 'SK'] as const
export const PAISES_EEE = ['IS', 'LI', 'NO'] as const
/** Valor del selector para una entidad o una persona fuera de la UE, el EEE y el Reino Unido. */
export const FUERA = 'XX'

const esUe = (p: string) => (PAISES_UE as readonly string[]).includes(p)
const esEee = (p: string) => esUe(p) || (PAISES_EEE as readonly string[]).includes(p)

export interface Contexto {
  /** País de la entidad: código ISO, «XX» fuera de Europa o vacío si no se sabe. */
  entidad: string
  /** País donde vive la persona, con los mismos valores. */
  residencia: string
}

const aplicar = (texto: string, reglas: [RegExp, string][]) => reglas.reduce((t, [patron, cambio]) => t.replace(patron, cambio), texto)

const antesDelCierre = (idioma: DefinicionIdioma, texto: string, frase: string) => {
  const m = idioma.legal.frases.cierre.exec(texto)
  return m ? texto.slice(0, m.index) + '\n\n' + frase + texto.slice(m.index) : texto
}

const nombrePais = (lang: string, pais: string) => {
  try {
    return new Intl.DisplayNames([lang], { type: 'region' }).of(pais) ?? pais
  } catch {
    return pais
  }
}

/**
 * Adapta el asunto o el cuerpo de una plantilla.
 * `paraAutoridad`: el texto va a la autoridad del país de residencia, no al DPD de la entidad.
 */
export function adaptar(idioma: DefinicionIdioma, ctx: Contexto, texto: string, opciones: { paraAutoridad?: boolean; cuerpo?: boolean } = {}) {
  const { reglasUk, sinLeyNacional, frases } = idioma.legal
  if (opciones.paraAutoridad) return ctx.residencia === 'GB' ? aplicar(texto, reglasUk) : aplicar(texto, sinLeyNacional)
  if (ctx.entidad === 'GB') {
    let t = aplicar(texto, reglasUk)
    if (opciones.cuerpo && esEee(ctx.residencia)) t = antesDelCierre(idioma, t, frases.ukDesdeEee(nombrePais(idioma.codigo, ctx.residencia), esUe(ctx.residencia)))
    return t
  }
  let t = ctx.entidad === 'ES' ? texto : aplicar(texto, sinLeyNacional)
  if (opciones.cuerpo && ctx.entidad === FUERA) t = antesDelCierre(idioma, t, frases.fueraDeEuropa)
  return t
}
