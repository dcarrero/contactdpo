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
    [/regolamento \(UE\) 2016\/679 \(RGPD\)/g, 'UK GDPR (regolamento generale sulla protezione dei dati del Regno Unito)'],
    [/\bRGPD\b/g, 'UK GDPR'],
    [/all’autorità di controllo/g, 'all’ICO (Information Commissioner’s Office)'],
    [/l’autorità di controllo/g, 'l’ICO (Information Commissioner’s Office)'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\nDistinti saluti,/,
    ukDesdeEee: (pais, ue) =>
      `Risiedo ${ue ? 'nell’Unione europea' : 'nello Spazio economico europeo'} (${pais}). Se mi offrite lì i vostri beni o servizi, il regolamento (UE) 2016/679 si applica anche a voi (articolo 3, paragrafo 2) e, se avete designato un rappresentante nell’Unione (articolo 27), vi prego di trasmettergli la presente richiesta.`,
    fueraDeEuropa:
      'Benché non siate stabiliti nell’Unione europea, il regolamento (UE) 2016/679 si applica a voi se offrite beni o servizi a persone che risiedono nell’Unione (articolo 3, paragrafo 2). Se avete designato un rappresentante nell’Unione (articolo 27), vi prego di trasmettergli la presente richiesta.',
  },
}

export default legal
