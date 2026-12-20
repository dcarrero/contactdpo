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
    // En las plantillas el reglamento siempre va en genitivo («pagal Reglamento… 15 straipsnį»).
    [/Reglamento \(ES\) 2016\/679 \(BDAR\)/g, 'Jungtinės Karalystės bendrojo duomenų apsaugos reglamento (UK GDPR)'],
    [/\bBDAR\b/g, 'UK GDPR'],
    // «priežiūros institucija» solo aparece en dativo («pranešėte / pateikti skundą priežiūros institucijai»).
    [/priežiūros institucijai/g, 'Informacijos komisaro biurui (ICO, Information Commissioner’s Office)'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\nPagarbiai,/,
    ukDesdeEee: (pais, ue) =>
      `Gyvenu ${ue ? 'Europos Sąjungoje' : 'Europos ekonominėje erdvėje'} (${pais}). Jei man ten siūlote prekes ar paslaugas, jums taip pat taikomas Reglamentas (ES) 2016/679 (3 straipsnio 2 dalis), o jei esate paskyrę atstovą Sąjungoje (27 straipsnis), prašau persiųsti jam šį prašymą.`,
    fueraDeEuropa:
      'Nors nesate įsisteigę Europos Sąjungoje, jums taikomas Reglamentas (ES) 2016/679, jei siūlote prekes ar paslaugas joje gyvenantiems asmenims (3 straipsnio 2 dalis). Jei esate paskyrę atstovą Sąjungoje (27 straipsnis), prašau persiųsti jam šį prašymą.',
  },
}

export default legal
