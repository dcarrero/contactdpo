import type { Legal } from '../../tipos'

/**
 * Reglas legales de las plantillas en este idioma (ver src/lib/marcos.ts):
 * - reglasUk: cambios para una entidad del Reino Unido (UK GDPR, Data Protection Act 2018, ICO).
 *   Deben encajar con el texto exacto de plantillas.ts: si cambias una plantilla, revisa estas reglas.
 * - sinLeyNacional: quita la ley nacional que citen las plantillas cuando la entidad es de otro país.
 * - frases: frases que se añaden antes de la despedida (`cierre`).
 *
 * «ICO» no se declina, así que sustituye a «organowi nadzorczemu» (celownik) y a «organu nadzorczego» (dopełniacz).
 */
const legal: Legal = {
  reglasUk: [
    [/rozporządzenia \(UE\) 2016\/679 \(RODO\)/g, 'brytyjskiego ogólnego rozporządzenia o ochronie danych (UK GDPR)'],
    [/\bRODO\b/g, 'UK GDPR'],
    [/\borgan(?:owi|u) nadzorcz(?:emu|ego)\b/g, 'ICO (Information Commissioner’s Office)'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\nZ poważaniem/,
    ukDesdeEee: (pais, ue) =>
      `Mieszkam ${ue ? 'w Unii Europejskiej' : 'w Europejskim Obszarze Gospodarczym'} (${pais}). Jeżeli oferują mi tam Państwo towary lub usługi, ma do Państwa zastosowanie również rozporządzenie (UE) 2016/679 (art. 3 ust. 2), a jeżeli wyznaczyli Państwo przedstawiciela w Unii (art. 27), proszę o przekazanie mu niniejszego wniosku.`,
    fueraDeEuropa:
      'Mimo że nie mają Państwo jednostki organizacyjnej w Unii Europejskiej, rozporządzenie (UE) 2016/679 ma do Państwa zastosowanie, jeżeli oferują Państwo towary lub usługi osobom przebywającym w Unii (art. 3 ust. 2). Jeżeli wyznaczyli Państwo przedstawiciela w Unii (art. 27), proszę o przekazanie mu niniejszego wniosku.',
  },
}

export default legal
