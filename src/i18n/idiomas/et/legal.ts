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
    [/määruse \(EL\) 2016\/679 \(isikuandmete kaitse üldmäärus, IKÜM\)/g, 'Ühendkuningriigi isikuandmete kaitse üldmääruse (UK GDPR)'],
    [/IKÜM/g, 'UK GDPR'],
    [/järelevalveasutusele/g, 'ICO-le (Information Commissioner’s Office)'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\nLugupidamisega,/,
    ukDesdeEee: (pais, ue) =>
      `Elan ${ue ? 'Euroopa Liidus' : 'Euroopa Majanduspiirkonnas'} (${pais}). Kui pakute mulle seal kaupu või teenuseid, kohaldatakse teie suhtes ka määrust (EL) 2016/679 (artikli 3 lõige 2), ja kui olete määranud esindaja liidus (artikkel 27), palun edastage käesolev taotlus talle.`,
    fueraDeEuropa:
      'Kuigi teil ei ole Euroopa Liidus tegevuskohta, kohaldatakse teie suhtes määrust (EL) 2016/679, kui pakute kaupu või teenuseid liidus elavatele isikutele (artikli 3 lõige 2). Kui olete määranud esindaja liidus (artikkel 27), palun edastage käesolev taotlus talle.',
  },
}

export default legal
