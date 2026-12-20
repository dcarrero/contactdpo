import type { Legal } from '../../tipos'

/**
 * Reglas legales de las plantillas en este idioma (ver src/lib/marcos.ts):
 * - reglasUk: cambios para una entidad del Reino Unido (UK GDPR, Data Protection Act 2018, ICO).
 *   Deben encajar con el texto exacto de plantillas.ts: si cambias una plantilla, revisa estas reglas.
 * - sinLeyNacional: quita la ley nacional que citen las plantillas cuando la entidad es de otro país.
 * - frases: frases que se añaden antes de la despedida (`cierre`).
 * Ojo: \b no funciona con el cirílico (sin la bandera u), por eso estas reglas no lo usan.
 */
const legal: Legal = {
  reglasUk: [
    [
      /Регламент \(ЕС\) 2016\/679 \(Общ регламент относно защитата на данните, ОРЗД\)/g,
      'UK GDPR (Общия регламент относно защитата на данните на Обединеното кралство)',
    ],
    [/ОРЗД/g, 'UK GDPR'],
    [/надзорни(?:я|ят) орган/g, 'ICO (Information Commissioner’s Office)'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\nС уважение,/,
    ukDesdeEee: (pais, ue) =>
      `Пребивавам в ${ue ? 'Европейския съюз' : 'Европейското икономическо пространство'} (${pais}). Ако ми предлагате стоки или услуги там, по отношение на вас се прилага и Регламент (ЕС) 2016/679 (член 3, параграф 2), а ако сте определили представител в Съюза (член 27), моля да му препратите настоящото искане.`,
    fueraDeEuropa:
      'Въпреки че не сте установени в Европейския съюз, Регламент (ЕС) 2016/679 се прилага по отношение на вас, ако предлагате стоки или услуги на лица, които пребивават в него (член 3, параграф 2). Ако сте определили представител в Съюза (член 27), моля да му препратите настоящото искане.',
  },
}

export default legal
