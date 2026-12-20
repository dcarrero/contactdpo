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
    [/forordning \(EU\) 2016\/679 \(databeskyttelsesforordningen\)/g, 'den britiske databeskyttelsesforordning (UK GDPR)'],
    [/\bdatabeskyttelsesforordningen\b/g, 'UK GDPR'],
    [/\btilsynsmyndigheden\b/g, 'ICO (Information Commissioner’s Office)'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\nMed venlig hilsen/,
    ukDesdeEee: (pais, ue) =>
      `Jeg bor i ${ue ? 'Den Europæiske Union' : 'Det Europæiske Økonomiske Samarbejdsområde'} (${pais}). Hvis I tilbyder mig varer eller tjenesteydelser dér, gælder forordning (EU) 2016/679 også for jer (artikel 3, stk. 2), og hvis I har udpeget en repræsentant i Unionen (artikel 27), beder jeg jer videresende denne anmodning til repræsentanten.`,
    fueraDeEuropa:
      'Selv om I ikke er etableret i Den Europæiske Union, gælder forordning (EU) 2016/679 for jer, hvis I tilbyder varer eller tjenesteydelser til personer, der bor i Unionen (artikel 3, stk. 2). Hvis I har udpeget en repræsentant i Unionen (artikel 27), beder jeg jer videresende denne anmodning til repræsentanten.',
  },
}

export default legal
