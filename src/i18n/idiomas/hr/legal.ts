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
    [
      /Uredbe \(EU\) 2016\/679 \(Opća uredba o zaštiti podataka – GDPR\)/g,
      'UK GDPR-a (Opće uredbe o zaštiti podataka Ujedinjene Kraljevine)',
    ],
    [/(?<!UK )\bGDPR\b/g, 'UK GDPR'],
    [/\bnadzornom tijelu\b/g, 'ICO-u (Information Commissioner’s Office)'],
    [/\bnadzorno tijelo\b/g, 'ICO (Information Commissioner’s Office)'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\nS poštovanjem,/,
    ukDesdeEee: (pais, ue) =>
      `Boravište mi je u ${ue ? 'Europskoj uniji' : 'Europskom gospodarskom prostoru'} (${pais}). Ako mi ondje nudite robu ili usluge, na vas se primjenjuje i Uredba (EU) 2016/679 (članak 3. stavak 2.), a ako ste imenovali predstavnika u Uniji (članak 27.), molim vas da mu proslijedite ovaj zahtjev.`,
    fueraDeEuropa:
      'Iako nemate poslovni nastan u Europskoj uniji, Uredba (EU) 2016/679 primjenjuje se na vas ako nudite robu ili usluge osobama koje u njoj borave (članak 3. stavak 2.). Ako ste imenovali predstavnika u Uniji (članak 27.), molim vas da mu proslijedite ovaj zahtjev.',
  },
}

export default legal
