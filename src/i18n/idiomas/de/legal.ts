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
    [/Verordnung \(EU\) 2016\/679 \(DSGVO\)/g, 'britischen Datenschutz-Grundverordnung (UK GDPR)'],
    [/\bDSGVO\b/g, 'UK GDPR'],
    [/\bbei der Aufsichtsbehörde\b/g, 'beim ICO (Information Commissioner’s Office)'],
    [/\bder Aufsichtsbehörde\b/g, 'dem ICO (Information Commissioner’s Office)'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\nMit freundlichen Grüßen/,
    ukDesdeEee: (pais, ue) =>
      `Ich wohne ${ue ? 'in der Europäischen Union' : 'im Europäischen Wirtschaftsraum'} (${pais}). Wenn Sie mir dort Waren oder Dienstleistungen anbieten, gilt für Sie auch die Verordnung (EU) 2016/679 (Art. 3 Abs. 2). Falls Sie einen Vertreter in der Union benannt haben (Art. 27), leiten Sie diese Anfrage bitte an ihn weiter.`,
    fueraDeEuropa:
      'Auch wenn Sie nicht in der Europäischen Union niedergelassen sind, gilt für Sie die Verordnung (EU) 2016/679, wenn Sie Personen in der Union Waren oder Dienstleistungen anbieten (Art. 3 Abs. 2). Falls Sie einen Vertreter in der Union benannt haben (Art. 27), leiten Sie diese Anfrage bitte an ihn weiter.',
  },
}

export default legal
