import type { Legal } from '../../tipos'

/**
 * Reglas legales de las plantillas en este idioma (ver src/lib/marcos.ts):
 * - reglasUk: cambios para una entidad del Reino Unido (UK GDPR, Data Protection Act 2018, ICO).
 *   Deben encajar con el texto exacto de plantillas.ts: si cambias una plantilla, revisa estas reglas.
 * - sinLeyNacional: quita la ley nacional que citen las plantillas cuando la entidad es de otro país.
 * - frases: frases que se añaden antes de la despedida (`cierre`).
 * Nota: \b no funciona con letras griegas en las RegExp de JavaScript, por eso no se usa.
 */
const legal: Legal = {
  reglasUk: [
    [/Κανονισμού \(ΕΕ\) 2016\/679 \(ΓΚΠΔ\)/g, 'Γενικού Κανονισμού για την Προστασία Δεδομένων του Ηνωμένου Βασιλείου (UK GDPR)'],
    [/ΓΚΠΔ/g, 'UK GDPR'],
    [/στην εποπτική αρχή/g, 'στο Information Commissioner’s Office (ICO)'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\nΜε εκτίμηση,/,
    ukDesdeEee: (pais, ue) =>
      `Κατοικώ ${ue ? 'στην Ευρωπαϊκή Ένωση' : 'στον Ευρωπαϊκό Οικονομικό Χώρο'} (${pais}). Αν μου προσφέρετε εκεί αγαθά ή υπηρεσίες, ο Κανονισμός (ΕΕ) 2016/679 εφαρμόζεται και σε εσάς (άρθρο 3 παράγραφος 2) και, αν έχετε ορίσει εκπρόσωπο στην Ένωση (άρθρο 27), σας παρακαλώ να του διαβιβάσετε το παρόν αίτημα.`,
    fueraDeEuropa:
      'Παρότι δεν είστε εγκατεστημένοι στην Ευρωπαϊκή Ένωση, ο Κανονισμός (ΕΕ) 2016/679 εφαρμόζεται σε εσάς εφόσον προσφέρετε αγαθά ή υπηρεσίες σε πρόσωπα που διαμένουν σε αυτήν (άρθρο 3 παράγραφος 2). Αν έχετε ορίσει εκπρόσωπο στην Ένωση (άρθρο 27), σας παρακαλώ να του διαβιβάσετε το παρόν αίτημα.',
  },
}

export default legal
