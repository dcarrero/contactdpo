/**
 * Riesgo orientativo de una brecha según el dato más delicado que cita su fuente. Las fichas propias (y las fuentes que
 * lo indican) traen el suyo; esto lo deduce para las que solo dan una lista de datos, en inglés o en francés.
 * Si la lista no permite saberlo (p. ej., solo «ransomware»), no se muestra ninguno.
 */
export const RIESGOS = ['muy-alto', 'alto', 'medio', 'bajo'] as const
export type Riesgo = (typeof RIESGOS)[number]

const REGLAS: [Riesgo, RegExp][] = [
  // Categorías especiales (art. 9 RGPD), antecedentes penales y tarjetas completas.
  ['muy-alto', /health|disabilit|biometric|religion|ethnicit|castes|political|sexual|hiv status|^credit cards$|bank card numbers|cvv|données? (de santé|médicale)|médica(l|ux)\b|dossiers? (médica|patient)|handicap|casiers? judiciaire|^(numéros? de )(cb|cartes? bancaires?)\b/],
  // Lo que permite suplantar a alguien, cobrarle o entrar en sus cuentas.
  ['alto', /government issued|passport|social security|driver's licen|bank account|passwords?$|password hints|security questions|auth tokens|\bpins\b|private messages|sms messages|email messages|chat logs|credit (status|scores)|taxation|mnemonic|encrypted keys|sécurité social|\biban\b|\brib\b|bancaires?$|coordonnées bancaires|comptes bancaires|mots? de passe|(cartes?|pièces?|documents?) d['’]identité|passeport|permis de conduire/],
  // Datos de contacto y otros que describen a la persona.
  ['medio', /names$|^names|phone|physical address|dates? of birth|places of birth|purchases|job|employers|financial|payment|credit card data|income|nationalit|geographic|marital|family|\bnom\b|prénom|téléphone|adresse|naissance|coordonnées|factures?|commandes?|nationalité|bancaire/],
  ['bajo', /email|e-mail|\bmail\b|usernames|login|identifiant|ip address|adresse ip|adresse électronique/],
]
const SOLO_BAJO = /^(adresses? (e-?mail|mail|ip|électronique).*|display names|usernames|user website urls)$/

export function riesgoDe(datos: string[], sensible = false): Riesgo | null {
  const textos = datos.map((x) => x.toLowerCase().trim())
  const nivel = REGLAS.find(([r, regla]) => textos.some((x) => regla.test(x) && !(r === 'medio' && SOLO_BAJO.test(x))))?.[0] ?? null
  // Bonjour la fuite marca aparte los casos con datos delicados aunque no los nombre en la lista.
  return sensible && nivel !== 'muy-alto' ? 'alto' : nivel
}
