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
    [/Regulamentul \(UE\) 2016\/679 \(RGPD\)/g, 'UK GDPR (Regulamentul general privind protecția datelor al Regatului Unit)'],
    [/\bRGPD\b/g, 'UK GDPR'],
    [/autoritatea de supraveghere/g, 'ICO (Information Commissioner’s Office)'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\nCu stimă,/,
    ukDesdeEee: (pais, ue) =>
      `Locuiesc în ${ue ? 'Uniunea Europeană' : 'Spațiul Economic European'} (${pais}). Dacă îmi oferiți acolo bunuri sau servicii, Regulamentul (UE) 2016/679 vi se aplică și dumneavoastră (articolul 3 alineatul (2)), iar dacă ați desemnat un reprezentant în Uniune (articolul 27), vă rog să îi transmiteți această cerere.`,
    fueraDeEuropa:
      'Deși nu sunteți stabiliți în Uniunea Europeană, Regulamentul (UE) 2016/679 vi se aplică dacă oferiți bunuri sau servicii persoanelor care locuiesc în Uniune (articolul 3 alineatul (2)). Dacă ați desemnat un reprezentant în Uniune (articolul 27), vă rog să îi transmiteți această cerere.',
  },
}

export default legal
