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
    [/Regulas \(ES\) 2016\/679 \(Vispārīgā datu aizsardzības regula, VDAR\)/g, 'UK GDPR (Apvienotās Karalistes Vispārīgā datu aizsardzības regula)'],
    [/VDAR/g, 'UK GDPR'],
    [/uzraudzības iestādei/g, 'Informācijas komisāra birojam (Information Commissioner’s Office, ICO)'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\nAr cieņu,/,
    ukDesdeEee: (pais, ue) =>
      `Dzīvoju ${ue ? 'Eiropas Savienībā' : 'Eiropas Ekonomikas zonā'} (${pais}). Ja jūs tur piedāvājat man preces vai pakalpojumus, uz jums attiecas arī Regula (ES) 2016/679 (3. panta 2. punkts), un, ja esat iecēluši pārstāvi Savienībā (27. pants), lūdzu nodot šo pieprasījumu viņam.`,
    fueraDeEuropa:
      'Lai gan jūs neveicat uzņēmējdarbību Eiropas Savienībā, uz jums attiecas Regula (ES) 2016/679, ja piedāvājat preces vai pakalpojumus personām, kas dzīvo Savienībā (3. panta 2. punkts). Ja esat iecēluši pārstāvi Savienībā (27. pants), lūdzu nodot šo pieprasījumu viņam.',
  },
}

export default legal
