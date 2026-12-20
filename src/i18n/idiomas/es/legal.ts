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
    [/ y de la Ley Orgánica 3\/2018 \(LOPDGDD\)/g, ' y de la Data Protection Act 2018'],
    [/Reglamento \(UE\) 2016\/679 \(RGPD\)/g, 'UK GDPR (Reglamento General de Protección de Datos del Reino Unido)'],
    [/\bRGPD\b/g, 'UK GDPR'],
    [/\ba la autoridad de control\b/g, 'al ICO (Information Commissioner’s Office)'],
    [/\bla autoridad de control\b/g, 'el ICO (Information Commissioner’s Office)'],
  ],
  sinLeyNacional: [[/ y de la Ley Orgánica 3\/2018 \(LOPDGDD\)/g, '']],
  frases: {
    cierre: /\n\nAtentamente,/,
    ukDesdeEee: (pais, ue) =>
      `Resido en ${ue ? 'la Unión Europea' : 'el Espacio Económico Europeo'} (${pais}). Si me ofrecen allí sus bienes o servicios, también les es aplicable el Reglamento (UE) 2016/679 (artículo 3.2), y si han designado un representante en la Unión (artículo 27), les ruego que le den traslado de esta solicitud.`,
    fueraDeEuropa:
      'Aunque no estén establecidos en la Unión Europea, el Reglamento (UE) 2016/679 les es aplicable si ofrecen bienes o servicios a personas que residen en ella (artículo 3.2). Si han designado un representante en la Unión (artículo 27), les ruego que le den traslado de esta solicitud.',
  },
}

export default legal
