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
    [
      /Uredbe \(EU\) 2016\/679 \(Splošna uredba o varstvu podatkov – GDPR\)/g,
      'UK GDPR (splošne uredbe o varstvu podatkov Združenega kraljestva)',
    ],
    [/(?<!UK )\bGDPR\b/g, 'UK GDPR'],
    [/\bnadzorn(?:i|ega|emu|em) organu?\b/g, 'ICO (Information Commissioner’s Office)'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\nS spoštovanjem,/,
    ukDesdeEee: (pais, ue) =>
      `Prebivam v ${ue ? 'Evropski uniji' : 'Evropskem gospodarskem prostoru'} (${pais}). Če mi tam ponujate blago ali storitve, za vas velja tudi Uredba (EU) 2016/679 (člen 3(2)), in če ste v Uniji imenovali predstavnika (člen 27), vas prosim, da mu to zahtevo posredujete.`,
    fueraDeEuropa:
      'Čeprav nimate sedeža v Evropski uniji, za vas velja Uredba (EU) 2016/679, če ponujate blago ali storitve posameznikom, ki prebivajo v njej (člen 3(2)). Če ste v Uniji imenovali predstavnika (člen 27), vas prosim, da mu to zahtevo posredujete.',
  },
}

export default legal
