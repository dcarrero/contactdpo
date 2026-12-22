import { formatoFecha } from '../../comun'
import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'

export const locale = 'fi-FI'
/** Suomessa kirjeissä käytetään numeerista päivämäärää (1.12.2026): se ei vaadi taivutusta lauseessa. */
export const fecha = (iso: string) => {
  // Solo consta el mes (AAAA-MM).
  if (iso.length === 7) return formatoFecha(locale, iso)
  const [a, m, d] = iso.split('-').map(Number)
  return a && m && d ? `${d}.${m}.${a}` : ''
}
const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

/** Bloque de identificación al pie. El documento y el teléfono solo aparecen si se rellenan. */
const firma = (d: Datos) =>
  [
    o(d.nombre, 'etu- ja sukunimi'),
    d.documento.trim() && `Henkilöllisyystodistuksen numero: ${d.documento.trim()}`,
    o(d.correo, 'sähköpostiosoitteesi'),
    d.telefono.trim() && `Puhelin: ${d.telefono.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

/** Aposición («organisaation X tietosuojavastaava») para no tener que declinar el nombre de la entidad. */
const destinatario = (d: Datos) => `Vastaanottaja: organisaation ${o(d.entidad, 'organisaatio')} tietosuojavastaava`

const contexto = (d: Datos) =>
  d.fechaAviso
    ? `${fecha(d.fechaAviso)} ilmoitettu henkilötietojen tietoturvaloukkaus`
    : 'organisaatiotanne koskeva henkilötietojen tietoturvaloukkaus'

/**
 * Plantillas en finés para cualquier país de la UE: citan solo el RGPD, sin leyes nacionales.
 * Pendientes de revisión por una persona nativa con conocimientos de protección de datos.
 */
const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: 'Selvityspyyntö tietoturvaloukkauksesta',
    descripcion: 'Mitkä tietosi ovat vaarantuneet ja mitä organisaatio on tehnyt asian hyväksi.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `Selvityspyyntö henkilötietojen tietoturvaloukkauksesta - ${o(d.nombre, 'nimi')}`,
    cuerpo: (d) => `${destinatario(d)}

Otan teihin yhteyttä rekisteröitynä, jota ${contexto(d)} saattaa koskea.

Pyydän asetuksen (EU) 2016/679 (yleinen tietosuoja-asetus) 15, 33 ja 34 artiklan nojalla, että ilmoitatte minulle kirjallisesti kuukauden kuluessa:

1. Milloin tietoturvaloukkaus tapahtui, mitä siinä tapahtui ja milloin se tuli tietoonne.
2. Onko tietoturvaloukkaus koskenut henkilötietojani ja, jos on, mitkä tiedot tarkalleen ovat vaarantuneet.
3. Onko niiden joukossa kirjautumistietoja ja, jos on, miten salasanat oli suojattu.
4. Päivämäärän, jona ilmoititte tietoturvaloukkauksesta valvontaviranomaiselle, sekä ilmoituksen viitetunnuksen, jos sellainen on.
5. Todennäköiset seuraukset minulle ja mitä suosittelette minun tekevän suojautuakseni.
6. Toimenpiteet, jotka olette toteuttaneet tietoturvaloukkauksen rajoittamiseksi sekä identiteettivarkauden, petosten ja tietojenkalastelun riskin vähentämiseksi.
7. Onko vaarantuneet tunnukset tai tunnisteet estetty tai uusittu.
8. Jäljennöksen minua koskevista henkilötiedoista, joita käsittelette, tietosuoja-asetuksen 15 artiklan 3 kohdan mukaisesti.

Pidätän oikeuden tehdä valituksen valvontaviranomaiselle ja vaatia korvausta, johon minulla voi olla oikeus tietosuoja-asetuksen 82 artiklan nojalla.

Voitte tunnistaa minut tämän sähköpostiosoitteen perusteella, sillä käytän sitä asioidessani kanssanne. Jos tarvitsette lisätietoja tietojeni löytämiseksi, pyydän kertomaan, mitä tietoja tarvitsette.

Ystävällisin terveisin,
${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: 'Oikeus saada pääsy tietoihin',
    descripcion: 'Jäljennös tiedoistasi, mihin niitä käytetään ja kenen kanssa niitä jaetaan.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Tietojen saantipyyntö (tietosuoja-asetuksen 15 artikla) - ${o(d.nombre, 'nimi')}`,
    cuerpo: (d) => `${destinatario(d)}

Pyydän asetuksen (EU) 2016/679 (yleinen tietosuoja-asetus) 15 artiklan nojalla, että toimitatte minulle maksutta ja kuukauden kuluessa:

1. Vahvistuksen siitä, käsitelläänkö minua koskevia henkilötietoja.
2. Jäljennöksen näistä tiedoista.
3. Käsittelyn tarkoitukset ja käsiteltävät henkilötietoryhmät.
4. Vastaanottajat, joille tietoja on luovutettu tai luovutetaan, erityisesti Euroopan unionin ulkopuolella.
5. Suunnitellun säilytysajan tai, jos se ei ole mahdollista, kriteerit sen määrittämiseksi.
6. Tietojen lähteen, jos tietoja ei ole kerätty minulta.
7. Tiedon siitä, tehdäänkö automaattisia päätöksiä, mukaan lukien profilointi, sekä tiedot käsittelyyn liittyvästä logiikasta.

Voitte tunnistaa minut tämän sähköpostiosoitteen perusteella. Jos tarvitsette lisätietoja, pyydän kertomaan, mitä tietoja tarvitsette.

Ystävällisin terveisin,
${firma(d)}`,
  },
  {
    tipo: 'supresion',
    grupo: 'inicial',
    titulo: 'Oikeus tietojen poistamiseen',
    descripcion: 'Pyydä poistamaan tietosi, jos organisaatiolla ei ole enää perustetta säilyttää niitä.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Pyyntö tietojen poistamisesta (tietosuoja-asetuksen 17 artikla) - ${o(d.nombre, 'nimi')}`,
    cuerpo: (d) => `${destinatario(d)}

Pyydän asetuksen (EU) 2016/679 (yleinen tietosuoja-asetus) 17 artiklan nojalla, että poistatte minua koskevat henkilötiedot, joita käsittelette, lukuun ottamatta tietoja, jotka teidän on säilytettävä lain nojalla. Siinä tapauksessa pyydän kertomaan, mitä tietoja säilytätte, mikä säännös sitä edellyttää ja kuinka kauan.

Pyydän myös, että ilmoitatte poistamisesta niille vastaanottajille, joille olette luovuttaneet tietojani, tietosuoja-asetuksen 19 artiklan mukaisesti, ja vahvistatte minulle kirjallisesti kuukauden kuluessa, että tiedot on poistettu.

Ystävällisin terveisin,
${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    grupo: 'seguimiento',
    titulo: 'Muistutus',
    descripcion: 'Pyynnöstäsi on kulunut kuukausi, etkä ole saanut vastausta.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `Pyyntöön ei ole vastattu määräajassa - ${o(d.nombre, 'nimi')}`,
    cuerpo: (d) => `${destinatario(d)}

Lähetin teille ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[pyyntösi päivämäärä]'} henkilötietojani koskevan pyynnön, johon en ole saanut vastausta.

Teidän on asetuksen (EU) 2016/679 (yleinen tietosuoja-asetus) 12 artiklan 3 kohdan mukaan vastattava kuukauden kuluessa. Määräaikaa voidaan jatkaa kahdella kuukaudella vain, jos perustelette sen ja ilmoitatte siitä minulle ensimmäisen kuukauden aikana.

Pyydän teitä vastaamaan mahdollisimman pian. Muussa tapauksessa teen valituksen valvontaviranomaiselle.

Ystävällisin terveisin,
${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    grupo: 'seguimiento',
    titulo: 'Valitus valvontaviranomaiselle',
    descripcion: 'Teksti valvontaviranomaiselle, jos vastausta ei vieläkään tule tai se ei riitä.',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => 'Valitus: tietosuojaa koskevaan pyyntöön ei ole vastattu',
    cuerpo: (d) => `Teen asetuksen (EU) 2016/679 (yleinen tietosuoja-asetus) 77 artiklan nojalla valituksen, joka koskee organisaatiota ${o(d.entidad, 'organisaatio')}.

Tosiseikat:

${numerar([
  d.brecha && `${d.fechaAviso ? `Organisaatio ilmoitti ${fecha(d.fechaAviso)} tietoturvaloukkauksesta` : 'Organisaatiossa on tapahtunut tietoturvaloukkaus'}, joka saattaa koskea henkilötietojani.`,
  `Lähetin ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[pyyntösi päivämäärä]'} organisaation tietosuojavastaavalle pyynnön, joka koskee oikeuksieni käyttämistä tietosuoja-asetuksen 15–22 artiklan nojalla.`,
  !d.plazoVigente && `Kuukauden määräaika, josta säädetään tietosuoja-asetuksen 12 artiklan 3 kohdassa, on kulunut ilman täydellistä vastausta.`,
])}

${d.brecha ? `Pyydän, että organisaatio velvoitetaan vastaamaan pyyntööni ja että selvitetään, onko se noudattanut tietoturvaa ja ilmoittamista koskevia velvollisuuksiaan (tietosuoja-asetuksen 32, 33 ja 34 artikla).` : `Pyydän, että organisaatio velvoitetaan vastaamaan pyyntööni.`}

Liitän oheen jäljennöksen pyynnöstäni ja tarvittaessa saamastani vastauksesta.

${o(d.nombre, 'etu- ja sukunimi')}`,
  },
]

export default plantillas
