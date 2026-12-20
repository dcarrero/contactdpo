import type { Legal } from '../../tipos'

/**
 * Reglas legales de las plantillas en este idioma (ver src/lib/marcos.ts):
 * - reglasUk: cambios para una entidad del Reino Unido (UK GDPR, Data Protection Act 2018, ICO).
 *   Deben encajar con el texto exacto de plantillas.ts: si cambias una plantilla, revisa estas reglas.
 * - sinLeyNacional: quita la ley nacional que citen las plantillas cuando la entidad es de otro país.
 * - frases: frases que se añaden antes de la despedida (`cierre`).
 *
 * En las plantillas «nariadenia (EÚ) 2016/679» va siempre en genitivo y «dozornému orgánu» en dativo.
 * «ICO» no se declina.
 */
const legal: Legal = {
  reglasUk: [
    [/nariadenia \(EÚ\) 2016\/679 \(GDPR\)/g, 'britského všeobecného nariadenia o ochrane údajov (UK GDPR)'],
    [/(?<!UK )\bGDPR\b(?!\))/g, 'UK GDPR'],
    [/\bdozornému orgánu/g, 'ICO (Information Commissioner’s Office)'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\nS pozdravom/,
    ukDesdeEee: (pais, ue) =>
      `Bývam ${ue ? 'v Európskej únii' : 'v Európskom hospodárskom priestore'} (${pais}). Ak mi tam ponúkate tovar alebo služby, vzťahuje sa na vás aj nariadenie (EÚ) 2016/679 (čl. 3 ods. 2), a ak ste určili zástupcu v Únii (článok 27), postúpte mu, prosím, túto žiadosť.`,
    fueraDeEuropa:
      'Hoci nie ste usadení v Európskej únii, vzťahuje sa na vás nariadenie (EÚ) 2016/679, ak ponúkate tovar alebo služby osobám, ktoré sa nachádzajú v Únii (čl. 3 ods. 2). Ak ste určili zástupcu v Únii (článok 27), postúpte mu, prosím, túto žiadosť.',
  },
}

export default legal
