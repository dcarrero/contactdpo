import type { Legal } from '../../tipos'

/**
 * Reglas legales de las plantillas en este idioma (ver src/lib/marcos.ts):
 * - reglasUk: cambios para una entidad del Reino Unido (UK GDPR, Data Protection Act 2018, ICO).
 *   Deben encajar con el texto exacto de plantillas.ts: si cambias una plantilla, revisa estas reglas.
 * - sinLeyNacional: quita la ley nacional que citen las plantillas cuando la entidad es de otro país.
 * - frases: frases que se añaden antes de la despedida (`cierre`).
 */
const legal: Legal = {
  reglasUk: [
    [/règlement \(UE\) 2016\/679 \(RGPD\)/g, 'RGPD britannique (UK GDPR)'],
    [/\bRGPD\b(?! britannique)/g, 'UK GDPR'],
    [/\bl'autorité de contrôle\b/g, 'l’ICO (Information Commissioner’s Office)'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\nVeuillez agréer/,
    ukDesdeEee: (pais, ue) =>
      `Je réside dans ${ue ? 'l’Union européenne' : 'l’Espace économique européen'} (${pais}). Si vous m’y proposez vos biens ou services, le règlement (UE) 2016/679 vous est également applicable (article 3, paragraphe 2), et si vous avez désigné un représentant dans l’Union (article 27), je vous remercie de lui transmettre cette demande.`,
    fueraDeEuropa:
      'Bien que vous ne soyez pas établis dans l’Union européenne, le règlement (UE) 2016/679 vous est applicable si vous proposez des biens ou des services à des personnes qui y résident (article 3, paragraphe 2). Si vous avez désigné un représentant dans l’Union (article 27), je vous remercie de lui transmettre cette demande.',
  },
}

export default legal
