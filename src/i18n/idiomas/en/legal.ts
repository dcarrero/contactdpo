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
    [/Regulation \(EU\) 2016\/679 \(GDPR\)/g, 'the UK General Data Protection Regulation (UK GDPR)'],
    [/(?<!UK )\bGDPR\b(?!\))/g, 'UK GDPR'],
    [/\bthe supervisory authority\b/g, 'the Information Commissioner’s Office (ICO)'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\nYours faithfully,/,
    ukDesdeEee: (pais, ue) =>
      `I live in ${ue ? 'the European Union' : 'the European Economic Area'} (${pais}). If you offer goods or services to me there, Regulation (EU) 2016/679 also applies to you (Article 3(2)), and if you have designated a representative in the Union (Article 27), please forward this request to them.`,
    fueraDeEuropa:
      'Although you are not established in the European Union, Regulation (EU) 2016/679 applies to you if you offer goods or services to people who live there (Article 3(2)). If you have designated a representative in the Union (Article 27), please forward this request to them.',
  },
}

export default legal
