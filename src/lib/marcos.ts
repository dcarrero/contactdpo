import type { Idioma } from '../i18n/comun'

/**
 * Marco legal de la carta. Las plantillas se escriben para el RGPD de la UE; para una entidad del
 * Reino Unido se adaptan las referencias al UK GDPR, la Data Protection Act 2018 y el ICO.
 * Los artículos que citan (12, 15, 17, 19, 32-34, 77 y 82) conservan su número en el UK GDPR.
 * Al añadir un idioma hay que darle sus reglas: el tipo lo exige.
 */
export type Marco = 'ue' | 'uk'

const reglasUk: Record<Idioma, [RegExp, string][]> = {
  es: [
    [/ y de la Ley Orgánica 3\/2018 \(LOPDGDD\)/g, ' y de la Data Protection Act 2018'],
    [/Reglamento \(UE\) 2016\/679 \(RGPD\)/g, 'UK GDPR (Reglamento General de Protección de Datos del Reino Unido)'],
    [/\bRGPD\b/g, 'UK GDPR'],
    [/\ba la autoridad de control\b/g, 'al ICO (Information Commissioner’s Office)'],
    [/\bla autoridad de control\b/g, 'el ICO (Information Commissioner’s Office)'],
  ],
  en: [
    [/Regulation \(EU\) 2016\/679 \(GDPR\)/g, 'the UK General Data Protection Regulation (UK GDPR)'],
    [/(?<!UK )\bGDPR\b(?!\))/g, 'UK GDPR'],
    [/\bthe supervisory authority\b/g, 'the Information Commissioner’s Office (ICO)'],
  ],
  fr: [
    [/règlement \(UE\) 2016\/679 \(RGPD\)/g, 'RGPD britannique (UK GDPR)'],
    [/\bRGPD\b(?! britannique)/g, 'UK GDPR'],
    [/\bl'autorité de contrôle\b/g, 'l’ICO (Information Commissioner’s Office)'],
  ],
  de: [
    [/Verordnung \(EU\) 2016\/679 \(DSGVO\)/g, 'britischen Datenschutz-Grundverordnung (UK GDPR)'],
    [/\bDSGVO\b/g, 'UK GDPR'],
    [/\bbei der Aufsichtsbehörde\b/g, 'beim ICO (Information Commissioner’s Office)'],
    [/\bder Aufsichtsbehörde\b/g, 'dem ICO (Information Commissioner’s Office)'],
  ],
}

export function adaptar(lang: Idioma, marco: Marco, texto: string) {
  if (marco !== 'uk') return texto
  return reglasUk[lang].reduce((t, [patron, cambio]) => t.replace(patron, cambio), texto)
}

/** Dónde se reclama en el Reino Unido. */
export const ico = { nombre: 'Information Commissioner’s Office', siglas: 'ICO', reclamar: 'https://ico.org.uk/make-a-complaint/' }
