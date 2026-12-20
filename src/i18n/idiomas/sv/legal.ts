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
    [/förordning \(EU\) 2016\/679 \(dataskyddsförordningen\)/g, 'Storbritanniens dataskyddsförordning (UK GDPR)'],
    [/\bdataskyddsförordningen\b/g, 'UK GDPR'],
    [/\btillsynsmyndigheten\b/g, 'ICO (Information Commissioner’s Office)'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\nMed vänlig hälsning/,
    ukDesdeEee: (pais, ue) =>
      `Jag bor i ${ue ? 'Europeiska unionen' : 'Europeiska ekonomiska samarbetsområdet'} (${pais}). Om ni erbjuder mig varor eller tjänster där är förordning (EU) 2016/679 tillämplig även på er (artikel 3.2), och om ni har utsett en företrädare i unionen (artikel 27) ber jag er att vidarebefordra denna begäran till företrädaren.`,
    fueraDeEuropa:
      'Även om ni inte är etablerade i Europeiska unionen är förordning (EU) 2016/679 tillämplig på er om ni erbjuder varor eller tjänster till personer som bor där (artikel 3.2). Om ni har utsett en företrädare i unionen (artikel 27) ber jag er att vidarebefordra denna begäran till företrädaren.',
  },
}

export default legal
