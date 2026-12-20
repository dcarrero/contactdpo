import type { Legal } from '../../tipos'

/**
 * Reglas legales de las plantillas en este idioma (ver src/lib/marcos.ts):
 * - reglasUk: cambios para una entidad del Reino Unido (UK GDPR, Data Protection Act 2018, ICO).
 *   Deben encajar con el texto exacto de plantillas.ts: si cambias una plantilla, revisa estas reglas.
 * - sinLeyNacional: quita la ley nacional que citen las plantillas cuando la entidad es de otro país.
 * - frases: frases que se añaden antes de la despedida (`cierre`).
 *
 * En las plantillas «nařízení (EU) 2016/679» va siempre en genitivo. «ICO» no se declina, así que sustituye
 * a «dozorovému úřadu» (3. pád) y a «dozorového úřadu» (2. pád).
 */
const legal: Legal = {
  reglasUk: [
    [/nařízení \(EU\) 2016\/679 \(GDPR\)/g, 'britského obecného nařízení o ochraně osobních údajů (UK GDPR)'],
    [/(?<!UK )\bGDPR\b(?!\))/g, 'UK GDPR'],
    [/\bdozorov(?:ému|ého) úřadu/g, 'ICO (Information Commissioner’s Office)'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\nS pozdravem/,
    ukDesdeEee: (pais, ue) =>
      `Bydlím ${ue ? 'v Evropské unii' : 'v Evropském hospodářském prostoru'} (${pais}). Pokud mi tam nabízíte zboží nebo služby, vztahuje se na vás rovněž nařízení (EU) 2016/679 (čl. 3 odst. 2), a pokud jste jmenovali zástupce v Unii (článek 27), předejte mu prosím tuto žádost.`,
    fueraDeEuropa:
      'I když nejste usazeni v Evropské unii, vztahuje se na vás nařízení (EU) 2016/679, pokud nabízíte zboží nebo služby osobám, které se v Unii nacházejí (čl. 3 odst. 2). Pokud jste jmenovali zástupce v Unii (článek 27), předejte mu prosím tuto žádost.',
  },
}

export default legal
