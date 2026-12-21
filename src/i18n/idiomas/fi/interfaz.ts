/** Textos de la interfaz: menús, portada, ficha, formulario… */
import type { Interfaz } from '../es/interfaz'
import plantillas, { fecha, locale } from './plantillas'

const fi: Interfaz = {
  codigo: 'fi',
  nombre: 'Suomi',
  locale,
  fecha,
  fechaCorta: fecha,
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  /** Qué hace la web, en este idioma; la marca (ContactDPO) es la misma en todos. */
  descriptor: 'Kysy tietosuojavastaavalta',
  saltar: 'Siirry sisältöön',
  inicio: 'etusivu',
  idioma: 'Kieli',
  nav: { escribir: 'Kirjoita tietosuojavastaavalle', como: 'Näin se toimii', privacidad: 'Tietosuoja' },
  pie: {
    lema: 'Maksuton, ei rekisteröitymistä, eikä kirjoittamaasi tallenneta.',
    fuentes: 'Tietoturvaloukkausten lähteet',
    aviso: 'Nämä mallipohjat ovat suuntaa antavia eivätkä korvaa oikeudellista neuvontaa.',
  },

  portada: {
    titulo: 'ContactDPO: selvitä, mitä vuotaneille tiedoillesi tapahtui',
    antetitulo: 'Maksuton · Ei rekisteröitymistä · Tietosi pysyvät sinulla',
    lema: 'Kysy tietosi vuotaneelta organisaatiolta, mitä niille tapahtui.',
    entradilla:
      'Etsi organisaatio, täytä tietosi, niin laadimme kirjeen sen tietosuojavastaavalle lainkohtineen. Lähetät sen itse omasta sähköpostistasi.',
    buscar: 'Yritys tai organisaatio',
    buscarAyuda: (total: string, conBrechasEs: boolean, conBonjour: boolean) =>
      `Haku kattaa ${total} tietoturvaloukkausta omista lähteistämme, yrityksiltä ja mediasta sekä lähteistä ${conBrechasEs ? 'brechas.es, ' : ''}${conBonjour ? 'Bonjour la fuite, ' : ''}Have I Been Pwned ja ICO. Kirjoittamasi teksti ei poistu selaimestasi.`,
    sinResultados: 'Emme löytäneet organisaatiota. Voit silti kirjoittaa sen tietosuojavastaavalle yleisellä mallipohjalla.',
    escribirSinBrecha: 'Kirjoita mille tahansa organisaatiolle',
    resultados: (n: number) => (n ? `${n} ${n === 1 ? 'tulos' : 'tulosta'}` : 'Ei tuloksia'),
    conDpd: 'Tietosuojavastaavan sähköposti saatavilla',
    recientes: 'Viimeisimmät tietoturvaloukkaukset',
    noEsta: 'Eikö organisaatiota löydy? Kirjoita mille tahansa organisaatiolle →',
  },

  pasos: {
    titulo: 'Näin se toimii',
    lista: [
      { t: 'Etsi organisaatio', d: 'Yritys tai julkinen toimija, jossa tietoturvaloukkaus tapahtui tai jolla on tietojasi.' },
      { t: 'Valitse ja täytä', d: 'Selvityspyyntö, tietojen saanti, poistaminen tai muistutus. Näet kirjeen kirjoittaessasi.' },
      { t: 'Lähetä itse', d: 'Kirje avautuu sähköpostiisi valmiiksi tietosuojavastaavalle osoitettuna. Vastausaikaa on kuukausi.' },
    ],
  },

  ficha: {
    titulo: (entidad: string) => `Tietoturvaloukkaus: ${entidad} – kysy tietosuojavastaavalta`,
    descripcion: (entidad: string, f: string) =>
      `Mitä tiedetään tietoturvaloukkauksesta (${entidad}, ${fecha(f)}) ja miten kysyt organisaation tietosuojavastaavalta, koskeeko se sinua.`,
    volver: 'Hae toista organisaatiota',
    antetitulo: 'Tietoturvaloukkaus',
    aviso: 'Ilmoitus',
    publicada: 'Julkaistu',
    incidente: 'Tietoturvaloukkauksen päivämäärä',
    cuentas: 'Koskee tilejä',
    riesgo: 'Riski',
    riesgos: { 'muy-alto': 'Erittäin suuri', alto: 'Suuri', medio: 'Kohtalainen', bajo: 'Pieni' },
    dpd: 'Tietosuojavastaava',
    dpdOk: 'Sähköposti tarkistettu',
    dpdFuente: 'Sähköposti brechas.es-palvelusta',
    dpdNo: 'Sähköpostia ei ole vielä löydetty',
    pendiente: 'Laajuus selvittämättä: organisaatio ei ole vielä kertonut, mitä tietoja loukkaus koski.',
    noVerificada: 'Have I Been Pwned ei ole pystynyt vahvistamaan tätä tietoturvaloukkausta.',
    quePaso: 'Mitä tapahtui',
    datos: 'Vaarantuneet tiedot',
    respuesta: 'Mitä organisaatio teki',
    consejo: 'Mitä voit tehdä',
    fuentes: 'Lähteet',
    fichaDe: 'Ilmoituksen lähde',
    textoEn: (idioma: string) => `Teksti on kielellä: ${idioma}, sellaisena kuin lähde sen julkaisi.`,
    /** Fichas escritas por nosotros. */
    textoPropio: (idioma: string, revisado: string) => `Teksti on kielellä: ${idioma}. ContactDPO on kirjoittanut sen mainittujen lähteiden perusteella. Viimeksi tarkistettu: ${revisado}.`,
  },

  escribir: {
    titulo: 'Kirjoita minkä tahansa organisaation tietosuojavastaavalle',
    descripcion:
      'Mallipohjat tietosuojaoikeuksiesi käyttämiseen minkä tahansa yrityksen tai julkisen toimijan kanssa, vaikka se ei olisi tietoturvaloukkausrekisterissämme.',
    antetitulo: 'Oikeutesi',
    entradilla:
      'Sinulla on oikeus tietää ilman tietoturvaloukkaustakin, mitä tietoja yritys tai julkinen toimija sinusta käsittelee ja mihin se niitä käyttää, sekä pyytää niiden poistamista.',
  },

  generador: {
    titulo: 'Laadi kirjeesi',
    privacidad: 'Kirjoittamasi teksti ei poistu selaimestasi: viesti avautuu omaan sähköpostisovellukseesi.',
    paso1: 'Mitä haluat pyytää?',
    grupos: { inicial: 'Ensimmäinen pyyntö', seguimiento: 'Jos vastausta ei ole tullut' },
    paso2: 'Kenelle kirje on osoitettu?',
    paso2Autoridad: 'Ketä valitus koskee?',
    paso3: 'Tietosi',
    paso3Ayuda: 'Niiden avulla organisaatio voi tunnistaa sinut. Niitä ei tallenneta minnekään.',
    paso4: 'Tarkista ja lähetä',
    obligatorio: 'pakollinen',
    paraEnviar: 'sähköpostilla lähettämistä varten',
    campos: {
      nombre: 'Etu- ja sukunimi',
      correo: 'Sähköpostiosoitteesi',
      documento: 'Henkilöllisyystodistuksen numero',
      telefono: 'Puhelin',
      entidad: 'Organisaatio',
      fechaAviso: 'Ilmoituksen päivämäärä',
      fechaSolicitud: 'Milloin lähetit pyyntösi',
    },
    ejemplos: { nombre: 'Etunimi Sukunimi', correo: 'nimi@esimerkki.fi', dpd: 'tietosuoja@yritys.fi', documento: '', telefono: '' },
    cambiarEntidad: 'Vaihda organisaatio',
    correoDpd: 'Tietosuojavastaavan sähköposti',
    dpdComprobado: (enlace: string) => `Tarkistettu lähteestä: ${enlace}. Varmista, että se on yhä ajan tasalla.`,
    dpdPolitica: 'organisaation tietosuojaseloste',
    dpdDeBrechas: 'Ilmoitettu brechas.es-palvelun ilmoituksessa. Tarkista se organisaation tietosuojaselosteesta.',
    dpdAyuda: 'Löydät sen organisaation verkkosivujen tietosuojaselosteesta. Se alkaa usein sanalla ”tietosuoja”, ”privacy” tai ”dpo”.',
    buscarDpd: 'Hae organisaation tietosuojaselostetta',
    buscarDpdConsulta: (entidad: string) => `${entidad} tietosuojaseloste tietosuojavastaava`,
    otraPestana: '(avautuu uuteen välilehteen)',
    errorCorreo: 'Tämä ei näytä kelvolliselta sähköpostiosoitteelta. Tarkista, että siinä on @-merkki ja verkkotunnus.',
    errorDocumento: 'Kirjain ei vastaa numeroa. Tarkista se.',
    ayudaCorreo: 'Käytä osoitetta, jonka organisaatio tuntee, jotta sinut voidaan löytää ilman henkilöllisyystodistusta.',
    ayudaDocumento: 'Vain jos organisaatio ei voi tunnistaa sinua muuten. Älä lähetä kopiota henkilöllisyystodistuksestasi, ellei sitä pyydetä perustellusti.',
    opcionales: 'Lisää henkilöllisyystodistuksen numero tai puhelin',
    opcional: '(valinnainen)',
    para: 'Vastaanottaja',
    asunto: 'Aihe',
    mensaje: 'Viesti',
    sinDpd: '[tietosuojavastaavan sähköposti]',
    abrirCorreo: 'Avaa sähköpostissani',
    copiar: 'Kopioi',
    copiarDpd: 'Kopioi tietosuojavastaavan sähköposti',
    copiarAsunto: 'Kopioi aihe',
    copiarMensaje: 'Kopioi viesti',
    copiado: 'Kopioitu',
    largo: 'Viesti on liian pitkä sähköpostisovelluksellesi. Kopioimme tekstin, kun avaat sovelluksen: liitä se viestiin.',
    sinCorreo: 'Eikö sähköposti avaudu tai katkeaako teksti? Kopioi vastaanottaja, aihe ja viesti ja liitä ne uuteen sähköpostiin.',
    sinJs: 'Haku ja lomake vaativat JavaScriptin, koska kirje laaditaan selaimessasi.',
    falta: (cosas: string[]) => `Vielä puuttuu: ${cosas.join(', ').replace(/, ([^,]*)$/, ' ja $1')}.`,
    faltas: {
      entidad: 'organisaation nimi',
      dpd: 'tietosuojavastaavan sähköposti',
      nombre: 'nimesi',
      correo: 'sähköpostiosoitteesi',
      fechaSolicitud: 'pyyntösi päivämäärä',
    },
    plazoVigente: (hasta: string) => `Pyynnöstäsi ei ole vielä kulunut kuukautta. Odota määräajan päättymistä, ellet ole jo saanut riittämätöntä vastausta. Määräaika päättyy: ${hasta}.`,
    listoEnviar: 'Valmis lähetettäväksi.',
    listoCopiar: 'Valmis kopioitavaksi.',
    autoridad: (enlace: string) => `Kopioi se valitukseesi, jonka teet tälle viranomaiselle: ${enlace}. Liitä mukaan pyyntösi ja todiste sen lähettämisestä.`,
    autoridadGenerica: 'Kopioi se ja toimita oman maasi tietosuojaviranomaiselle.',
    autoridadesUe: 'Luettelo EU:n tietosuojaviranomaisista',
    plazo: 'Vastausaikaa on kuukausi.',
    plazoTexto: 'Säilytä kopio lähettämästäsi sähköpostista: tarvitset sitä, jos joudut tekemään valituksen viranomaiselle.',
    imprimir: 'Tulosta tai tallenna PDF-tiedostona',
    recordar: 'Muistuta minua kuukauden kuluttua',
    recordarAyuda: 'Lataa tapahtuman kalenteriisi. Se sisältää vain organisaation nimen ja linkin tälle sivulle.',
    recordarTitulo: (entidad: string) => `Tarkista, onko ${entidad || 'organisaatio'} vastannut pyyntööni`,
    recordarTexto: 'Jos vastausta ei ole tullut, lähetä muistutus tai tee valitus valvontaviranomaiselle:',
    recordarArchivo: 'muistutus-tietosuojavastaava.ics',
    impresoFecha: 'Päivämäärä',
    textoEscrito: 'Kirjeen teksti',
  },

  privacidad: {
    titulo: 'Tietosuoja',
    descripcion: 'Mitä tietoja tämä sivusto käsittelee: ei mitään siitä, mitä kirjoitat.',
    h1: 'Emme tallenna kirjoittamaasi',
    entradilla:
      'Tämä sivusto koostuu staattisista sivuista. Mallipohjat täytetään selaimessasi, eikä niitä koskaan lähetetä millekään palvelimellemme.',
    h2a: 'Mitä tiedoillesi tapahtuu',
    puntos: [
      'Painike ”Avaa sähköpostissani” siirtää tekstin omaan sähköpostisovellukseesi. Sinä päätät, lähetätkö sen.',
      'Ei käyttäjätilejä, lähetettäviä lomakkeita eikä tietokantaa.',
      'Emme käytä evästeitä emmekä tallenna mitään selaimeesi.',
      'Ei analytiikkaa eikä kolmansien osapuolten skriptejä. Fontit tarjoillaan tältä sivustolta.',
      'Haku lataa tietoturvaloukkausten hakemiston ja suodattaa sen laitteellasi: kirjoittamasi teksti ei poistu sieltä.',
      'Kalenterimuistutus luodaan selaimessasi, ja se sisältää vain organisaation nimen ja linkin sivulle.',
    ],
    h2b: 'Mitä kirjataan',
    parrafos: [
      'Jotta sivut voidaan toimittaa sinulle ja suojata hyökkäyksiltä, IP-osoitteesi ja muut pyynnön tekniset tiedot kulkevat sivustoa jakelevan Cloudflaren ja oman palvelimemme kautta. Palvelimemme sijaitsee Stackscale-yhtiön pilvessä. Palvelimellamme emme pidä kävijälokia. Cloudflare voi säilyttää näitä tietoja rajoitetun ajan tietosuojakäytäntönsä mukaisesti.',
      'Selaimesi voi tarjoutua täyttämään nimesi tai sähköpostiosoitteesi automaattisesti: se on selaimen ominaisuus, ja tiedot pysyvät laitteellasi.',
    ],
    h2c: 'Rekisterinpitäjä ja oikeutesi',
    responsable: 'Tämän sivuston rekisterinpitäjä:',
    derechos: [
      'Käsittelyn oikeusperuste on oikeutettu etu tarjota sivusto ja pitää se turvallisena (tietosuoja-asetuksen 6 artiklan 1 kohdan f alakohta). Cloudflare on yhdysvaltalainen yritys, joten tietoja voidaan käsitellä Euroopan talousalueen ulkopuolella tietosuoja-asetuksen edellyttämin suojatoimin.',
      'Voit käyttää oikeuttasi saada pääsy tietoihin, poistaa ne tai vastustaa käsittelyä sekä muita tietosuoja-asetuksen mukaisia oikeuksiasi kirjoittamalla rekisterinpitäjälle. Voit myös tehdä valituksen tietosuojaviranomaiselle. Koska emme tallenna kirjoittamaasi, meillä ei yleensä ole tietoja, joista sinut voisi tunnistaa.',
      'Tietovuotosivut sisältävät julkista tietoa organisaatioista. Jos jollakin sivulla on sinun henkilötietojasi, kirjoita meille, niin tarkistamme asian.',
      'Jos kirjoitat meille, käytämme sähköpostiosoitettasi ja kertomiasi tietoja vain vastataksemme sinulle ja käsitelläksemme pyyntösi.',
    ],
  },

  como: {
    titulo: 'Miten kysyä tietosuojavastaavalta tietoturvaloukkauksesta',
    descripcion:
      'Mikä tietosuojavastaava on, mitä voit kysyä tietoturvaloukkauksen jälkeen, kuinka pitkä vastausaika on ja mitä tehdä, jos vastausta ei tule.',
    h1: 'Miten kysyä tietosuojavastaavalta tietoturvaloukkauksen jälkeen',
    entradilla:
      'Jos organisaatio on menettänyt tietojesi hallinnan, sinulla on oikeus tietää, mitä niille tapahtui. Yleistä tietosuoja-asetusta sovelletaan samalla tavalla koko Euroopan unionissa.',
    quien: 'Kuka on tietosuojavastaava?',
    quienTexto:
      'Tietosuojavastaava valvoo, miten organisaatio käsittelee henkilötietoja, ja hoitaa oikeuksiaan käyttävien ihmisten pyynnöt. Viranomaisten ja monien yritysten on nimettävä tietosuojavastaava ja julkaistava tämän yhteystiedot (tietosuoja-asetuksen 37–39 artikla). Ne löytyvät yleensä tietosuojaselosteesta.',
    que: 'Mitä voit pyytää',
    queLista: [
      ['Pääsy tietoihin', ' (15 artikla): jäljennös tiedoistasi, mihin niitä käytetään ja kenen kanssa niitä jaetaan.'],
      ['Tietoa tietoturvaloukkauksesta', ': koskeeko se sinua, mitä tietoja ja mihin toimiin on ryhdytty. Jos loukkaus aiheuttaa suuren riskin, sinulle on ilmoitettava siitä (34 artikla).'],
      ['Tietojen poistaminen', ' (17 artikla): tietojesi poistaminen, jos organisaatiolla ei ole enää perustetta säilyttää niitä.'],
    ],
    plazos: 'Määräajat',
    plazosTexto:
      'Organisaation on vastattava kuukauden kuluessa. Se voi jatkaa määräaikaa kahdella kuukaudella, jos se perustelee jatkon ja ilmoittaa siitä sinulle ensimmäisen kuukauden aikana (12 artiklan 3 kohta). Vastaaminen on maksutonta.',
    noContesta: 'Jos vastausta ei tule',
    noContestaTexto:
      'Lähetä muistutus ja, jos vastausta ei vieläkään tule, tee valitus oman maasi valvontaviranomaiselle (77 artikla). Liitä mukaan pyyntösi ja todiste sen lähettämisestä.',
    autoridadPais: 'Espanjassa se on',
    boton: 'Hae organisaatiota',
  },

  noEncontrada: { titulo: 'Sivua ei löytynyt', h1: 'Tätä sivua ei ole', volver: 'Takaisin hakuun' },
}

export default fi
