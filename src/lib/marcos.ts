import type { Idioma } from '../i18n/comun'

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
 * Al añadir un idioma hay que darle sus reglas y frases: el tipo lo exige.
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

/** La LOPDGDD es española: solo se cita si la entidad está en España. */
const sinLeyNacional: Record<Idioma, [RegExp, string][]> = {
  es: [[/ y de la Ley Orgánica 3\/2018 \(LOPDGDD\)/g, '']],
  en: [],
  fr: [],
  de: [],
}

/** Frases que se añaden antes de la despedida de la carta. `pais` va en el idioma de la carta. */
const frases: Record<Idioma, { cierre: RegExp; ukDesdeEee: (pais: string, ue: boolean) => string; fueraDeEuropa: string }> = {
  es: {
    cierre: /\n\nAtentamente,/,
    ukDesdeEee: (pais, ue) =>
      `Resido en ${ue ? 'la Unión Europea' : 'el Espacio Económico Europeo'} (${pais}). Si me ofrecen allí sus bienes o servicios, también les es aplicable el Reglamento (UE) 2016/679 (artículo 3.2), y si han designado un representante en la Unión (artículo 27), les ruego que le den traslado de esta solicitud.`,
    fueraDeEuropa:
      'Aunque no estén establecidos en la Unión Europea, el Reglamento (UE) 2016/679 les es aplicable si ofrecen bienes o servicios a personas que residen en ella (artículo 3.2). Si han designado un representante en la Unión (artículo 27), les ruego que le den traslado de esta solicitud.',
  },
  en: {
    cierre: /\n\nYours faithfully,/,
    ukDesdeEee: (pais, ue) =>
      `I live in ${ue ? 'the European Union' : 'the European Economic Area'} (${pais}). If you offer goods or services to me there, Regulation (EU) 2016/679 also applies to you (Article 3(2)), and if you have designated a representative in the Union (Article 27), please forward this request to them.`,
    fueraDeEuropa:
      'Although you are not established in the European Union, Regulation (EU) 2016/679 applies to you if you offer goods or services to people who live there (Article 3(2)). If you have designated a representative in the Union (Article 27), please forward this request to them.',
  },
  fr: {
    cierre: /\n\nVeuillez agréer/,
    ukDesdeEee: (pais, ue) =>
      `Je réside dans ${ue ? 'l’Union européenne' : 'l’Espace économique européen'} (${pais}). Si vous m’y proposez vos biens ou services, le règlement (UE) 2016/679 vous est également applicable (article 3, paragraphe 2), et si vous avez désigné un représentant dans l’Union (article 27), je vous remercie de lui transmettre cette demande.`,
    fueraDeEuropa:
      'Bien que vous ne soyez pas établis dans l’Union européenne, le règlement (UE) 2016/679 vous est applicable si vous proposez des biens ou des services à des personnes qui y résident (article 3, paragraphe 2). Si vous avez désigné un représentant dans l’Union (article 27), je vous remercie de lui transmettre cette demande.',
  },
  de: {
    cierre: /\n\nMit freundlichen Grüßen/,
    ukDesdeEee: (pais, ue) =>
      `Ich wohne ${ue ? 'in der Europäischen Union' : 'im Europäischen Wirtschaftsraum'} (${pais}). Wenn Sie mir dort Waren oder Dienstleistungen anbieten, gilt für Sie auch die Verordnung (EU) 2016/679 (Art. 3 Abs. 2). Falls Sie einen Vertreter in der Union benannt haben (Art. 27), leiten Sie diese Anfrage bitte an ihn weiter.`,
    fueraDeEuropa:
      'Auch wenn Sie nicht in der Europäischen Union niedergelassen sind, gilt für Sie die Verordnung (EU) 2016/679, wenn Sie Personen in der Union Waren oder Dienstleistungen anbieten (Art. 3 Abs. 2). Falls Sie einen Vertreter in der Union benannt haben (Art. 27), leiten Sie diese Anfrage bitte an ihn weiter.',
  },
}

const aplicar = (texto: string, reglas: [RegExp, string][]) => reglas.reduce((t, [patron, cambio]) => t.replace(patron, cambio), texto)

const antesDelCierre = (lang: Idioma, texto: string, frase: string) => {
  const m = frases[lang].cierre.exec(texto)
  return m ? texto.slice(0, m.index) + '\n\n' + frase + texto.slice(m.index) : texto
}

const nombrePais = (lang: Idioma, pais: string) => {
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
export function adaptar(lang: Idioma, ctx: Contexto, texto: string, opciones: { paraAutoridad?: boolean; cuerpo?: boolean } = {}) {
  if (opciones.paraAutoridad) return ctx.residencia === 'GB' ? aplicar(texto, reglasUk[lang]) : aplicar(texto, sinLeyNacional[lang])
  if (ctx.entidad === 'GB') {
    let t = aplicar(texto, reglasUk[lang])
    if (opciones.cuerpo && esEee(ctx.residencia)) t = antesDelCierre(lang, t, frases[lang].ukDesdeEee(nombrePais(lang, ctx.residencia), esUe(ctx.residencia)))
    return t
  }
  let t = ctx.entidad === 'ES' ? texto : aplicar(texto, sinLeyNacional[lang])
  if (opciones.cuerpo && ctx.entidad === FUERA) t = antesDelCierre(lang, t, frases[lang].fueraDeEuropa)
  return t
}
