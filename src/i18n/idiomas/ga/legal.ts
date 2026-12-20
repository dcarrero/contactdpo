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
    // En las plantillas el reglamento siempre va tras «de» («Airteagal 15 de Rialachán…»).
    [/Rialachán \(AE\) 2016\/679 \(RGCS\)/g, 'Rialachán Ginearálta na Ríochta Aontaithe maidir le Cosaint Sonraí (UK GDPR)'],
    [/\bRGCS\b/g, 'UK GDPR'],
    // «an údarás maoirseachta» solo aparece tras «chuig an» / «leis an».
    [/\ban údarás maoirseachta\b/g, 'an ICO (Information Commissioner’s Office)'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\nIs mise, le meas,/,
    ukDesdeEee: (pais, ue) =>
      `Tá cónaí orm ${ue ? 'san Aontas Eorpach' : 'sa Limistéar Eorpach Eacnamaíoch'} (${pais}). Má thairgeann sibh earraí nó seirbhísí dom ansin, tá feidhm ag Rialachán (AE) 2016/679 maidir libh freisin (Airteagal 3(2)), agus má tá ionadaí ainmnithe agaibh san Aontas (Airteagal 27), iarraim oraibh an t-iarratas seo a chur ar aghaidh chuige.`,
    fueraDeEuropa:
      'Cé nach bhfuil sibh bunaithe san Aontas Eorpach, tá feidhm ag Rialachán (AE) 2016/679 maidir libh má thairgeann sibh earraí nó seirbhísí do dhaoine a bhfuil cónaí orthu ann (Airteagal 3(2)). Má tá ionadaí ainmnithe agaibh san Aontas (Airteagal 27), iarraim oraibh an t-iarratas seo a chur ar aghaidh chuige.',
  },
}

export default legal
