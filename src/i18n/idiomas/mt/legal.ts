import type { Legal } from '../../tipos'

/**
 * Reglas legales de las plantillas en este idioma (ver src/lib/marcos.ts):
 * - reglasUk: cambios para una entidad del Reino Unido (UK GDPR, Data Protection Act 2018, ICO).
 *   Deben encajar con el texto exacto de plantillas.ts: si cambias una plantilla, revisa estas reglas.
 * - sinLeyNacional: quita la ley nacional que citen las plantillas cuando la entidad es de otro país.
 * - frases: frases que se añaden antes de la despedida (`cierre`).
 * Nota: el artículo maltés va pegado al nombre («ir-Regolament», «tar-Regolament», «lill-awtorità»), por eso
 * las reglas no tocan el artículo de «Regolament» y tratan «lill-» antes que «l-».
 */
const legal: Legal = {
  reglasUk: [
    [/Regolament \(UE\) 2016\/679 \(GDPR\)/g, 'Regolament Ġenerali dwar il-Protezzjoni tad-Data tar-Renju Unit (UK GDPR)'],
    [/(?<!UK )\bGDPR\b/g, 'UK GDPR'],
    [/lill-awtorità superviżorja/g, 'lill-ICO (Information Commissioner’s Office)'],
    [/l-awtorità superviżorja/g, 'l-ICO (Information Commissioner’s Office)'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\nDejjem tagħkom,/,
    ukDesdeEee: (pais, ue) =>
      `Jien noqgħod ${ue ? 'fl-Unjoni Ewropea' : 'fiż-Żona Ekonomika Ewropea'} (${pais}). Jekk toffruli oġġetti jew servizzi hemmhekk, ir-Regolament (UE) 2016/679 japplika għalikom ukoll (l-Artikolu 3(2)), u jekk ħatartu rappreżentant fl-Unjoni (l-Artikolu 27), nitolbkom tgħaddulu din it-talba.`,
    fueraDeEuropa:
      'Għalkemm m’intomx stabbiliti fl-Unjoni Ewropea, ir-Regolament (UE) 2016/679 japplika għalikom jekk toffru oġġetti jew servizzi lil persuni li jgħixu fiha (l-Artikolu 3(2)). Jekk ħatartu rappreżentant fl-Unjoni (l-Artikolu 27), nitolbkom tgħaddulu din it-talba.',
  },
}

export default legal
