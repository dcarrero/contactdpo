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
    [/[Aa]setuksen \(EU\) 2016\/679 \(yleinen tietosuoja-asetus\)/g, 'UK GDPR:n (Yhdistyneen kuningaskunnan yleinen tietosuoja-asetus)'],
    [/tietosuoja-asetuksen/g, 'UK GDPR:n'],
    [/valvontaviranomaiselle/g, 'ICO:lle (Information Commissioner’s Office)'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\nYstävällisin terveisin,/,
    ukDesdeEee: (pais, ue) =>
      `Asun ${ue ? 'Euroopan unionissa' : 'Euroopan talousalueella'} (${pais}). Jos tarjoatte minulle siellä tavaroita tai palveluja, teihin sovelletaan myös asetusta (EU) 2016/679 (3 artiklan 2 kohta), ja jos olette nimenneet edustajan unionissa (27 artikla), pyydän teitä toimittamaan tämän pyynnön hänelle.`,
    fueraDeEuropa:
      'Vaikka ette ole sijoittautuneet Euroopan unioniin, teihin sovelletaan asetusta (EU) 2016/679, jos tarjoatte tavaroita tai palveluja unionissa asuville henkilöille (3 artiklan 2 kohta). Jos olette nimenneet edustajan unionissa (27 artikla), pyydän teitä toimittamaan tämän pyynnön hänelle.',
  },
}

export default legal
