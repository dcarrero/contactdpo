import type { Brecha } from './datos'

/** Tipos de dato con consejo propio (d.queHacer.datos), del que pide actuar antes al que menos. */
export const TIPOS_DATO = ['clave', 'tarjeta', 'banco', 'documento', 'salud', 'contacto'] as const
export type TipoDato = (typeof TIPOS_DATO)[number]

/** Los textos de las fichas están en español o en francés; las listas de datos, en francés o en inglés. */
const PATRONES: Record<TipoDato, RegExp> = {
  clave: /contraseñ|mots? de passe|\bpasswords?\b/i,
  tarjeta: /tarjetas? (bancari|de (crédito|débito|pago))|datos de (las? )?tarjetas?|pago y de tarjetas|titular de la tarjeta|\bcvc\b|cartes? bancaires?|numéros? de cb\b|^credit cards$|bank card numbers|\bcvv\b|números? completos? de (la |las )?tarjetas?|números de tarjetas?(?! (de (puntos|fideli|socio|cliente|regalo|transporte)|sanitari|prepago|regalo))/i,
  banco: /\biban\b|\brib\b|cuentas? bancari|(datos|información) bancari|coordonnées bancaires|comptes? bancaires?|bank account/i,
  documento: /\bmy number\b|documentos? (nacional(es)? )?de identidad|\b(dni|nif|nie|cnp|pesel)\b|pasaporte|(permisos?|carn[eé]s?) de conducir|seguridad social|registro nacional|(cartes?|pièces?|documents?|titres?) (nationales? )?d['’]identité|passeport|permis de conduire|sécurité sociale|government issued|passport numbers|social security|driver's licen/i,
  salud: /datos? (de salud|médicos?|sanitarios?)|histori(al|as?) (clínic|médic)|diagnóstic|informes? médic|información (médica|sanitaria|de salud)|données? (de santé|médicale)|dossiers? (médica|patient)|health/i,
  contacto: /correo|teléfono|móvil|dirección(?! ip)|datos de contacto|e-?mail|\bmail\b|téléphone|mobile|adresses?(?! ip)|coordonnées(?! bancaires)|phone|physical address/i,
}
/** «No se filtraron contraseñas» no es una contraseña filtrada: esas frases no cuentan. */
const NIEGA = /(^|[^\p{L}])(no|tampoco|nunca|nada|ning[uú]n\p{L}*|descart\p{L}*|exclu[iy]\p{L}*|nieg\p{L}*|neg(ó|aron)|a salvo|investiga(n|ba)? \p{L}* ?si|ne|pas|écarte|exclut|aucune?)(?!\p{L})|(^|[^\p{L}])n['’]/iu
/** Lo que va detrás de «sin» o «salvo» tampoco. */
const EXCLUYE = /(^|[^\p{L}])(sin|ni|salvo|excepto|sans|sauf|hormis)(?!\p{L}).*$/isu
/** Cuatro cifras de una tarjeta no permiten cobrar con ella. */
const PARCIAL = /últim[ao]s? (cuatro|4)|(cuatro|4) últim|parcial|recortad|quatre derniers|4 derniers|partial/i

export function tiposDe(b: Brecha): TipoDato[] {
  const partes = b.datos.length
    ? b.datos
    : (b.datosTexto ?? '').replace(/\([^)]*\)/g, '').split(/(?<=[.;])\s+/).filter((x) => !NIEGA.test(x)).map((x) => x.replace(EXCLUYE, ''))
  return TIPOS_DATO.filter((t) => partes.some((x) => PATRONES[t].test(x) && !(t === 'tarjeta' && PARCIAL.test(x))))
}
