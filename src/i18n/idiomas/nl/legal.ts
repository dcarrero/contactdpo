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
    [/Verordening \(EU\) 2016\/679 \(AVG\)/g, 'de UK GDPR (de Britse algemene verordening gegevensbescherming)'],
    [/\bAVG\b/g, 'UK GDPR'],
    [/\bde toezichthoudende autoriteit\b/g, 'de ICO (Information Commissioner’s Office)'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\nHoogachtend,/,
    ukDesdeEee: (pais, ue) =>
      `Ik woon in ${ue ? 'de Europese Unie' : 'de Europese Economische Ruimte'} (${pais}). Als u mij daar goederen of diensten aanbiedt, is Verordening (EU) 2016/679 ook op u van toepassing (artikel 3, lid 2), en als u een vertegenwoordiger in de Unie heeft aangewezen (artikel 27), verzoek ik u dit verzoek aan die vertegenwoordiger door te sturen.`,
    fueraDeEuropa:
      'Hoewel u niet in de Europese Unie bent gevestigd, is Verordening (EU) 2016/679 op u van toepassing als u goederen of diensten aanbiedt aan personen die daar wonen (artikel 3, lid 2). Als u een vertegenwoordiger in de Unie heeft aangewezen (artikel 27), verzoek ik u dit verzoek aan die vertegenwoordiger door te sturen.',
  },
}

export default legal
