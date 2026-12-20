import type { Legal } from '../../tipos'

/**
 * Reglas legales de las plantillas en este idioma (ver src/lib/marcos.ts):
 * - reglasUk: cambios para una entidad del Reino Unido (UK GDPR, Data Protection Act 2018, ICO).
 *   Deben encajar con el texto exacto de plantillas.ts: si cambias una plantilla, revisa estas reglas.
 * - sinLeyNacional: quita la ley nacional que citen las plantillas cuando la entidad es de otro país.
 * - frases: frases que se añaden antes de la despedida (`cierre`).
 * Nota: en húngaro las reglas incluyen el artículo («az»/«Az») y el sufijo (-nál, -nak), que cambian con el ICO.
 */
const legal: Legal = {
  reglasUk: [
    [/Az \(EU\) 2016\/679 rendelet \(GDPR\)/g, 'A UK GDPR (az Egyesült Királyság általános adatvédelmi rendelete)'],
    [/az \(EU\) 2016\/679 rendelet \(GDPR\)/g, 'a UK GDPR (az Egyesült Királyság általános adatvédelmi rendelete)'],
    [/(?<!UK )\bGDPR\b/g, 'UK GDPR'],
    [/a felügyeleti hatóságnál/g, 'az ICO-nál (Information Commissioner’s Office)'],
    [/a felügyeleti hatóságnak/g, 'az ICO-nak (Information Commissioner’s Office)'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\nTisztelettel:/,
    ukDesdeEee: (pais, ue) =>
      `${ue ? 'Az Európai Unióban' : 'Az Európai Gazdasági Térségben'} (${pais}) élek. Ha ott árukat vagy szolgáltatásokat kínálnak nekem, Önökre is alkalmazandó az (EU) 2016/679 rendelet (3. cikk (2) bekezdés), és ha kijelöltek képviselőt az Unióban (27. cikk), kérem, továbbítsák neki ezt a kérelmet.`,
    fueraDeEuropa:
      'Bár Önök nem rendelkeznek tevékenységi hellyel az Európai Unióban, az (EU) 2016/679 rendelet Önökre is alkalmazandó, ha az Unióban élő személyeknek árukat vagy szolgáltatásokat kínálnak (3. cikk (2) bekezdés). Ha kijelöltek képviselőt az Unióban (27. cikk), kérem, továbbítsák neki ezt a kérelmet.',
  },
}

export default legal
