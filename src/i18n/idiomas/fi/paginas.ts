import type { Paginas } from '../es/paginas'

const paginas: Paginas = {
  piePagina: {
    lema: 'Pyydä selitystä organisaatiolta, joka on vuotanut henkilötietojasi, missä tahansa Euroopan unionin maassa.',
    navegacion: 'Alatunniste',
    proyecto: 'Hanke',
    fuentes: 'Lähteet',
    participa: 'Osallistu',
    idioma: 'Kieli',
    autoridades: 'EU:n viranomaiset',
    codigo: 'Lähdekoodi',
    codigoPronto: 'Lähdekoodi (tulossa pian)',
    proponerDpd: 'Ehdota tietosuojavastaavan sähköpostia',
    creado: 'Tekijät:',
    y: 'ja',
    alojamiento: 'Yhteistyö yksityisessä pilvipalvelinpalvelussa Stackscalen kanssa.',
    cookies: 'Tämä sivusto ei käytä evästeitä lukuun ottamatta välttämättömiä teknisiä evästeitä,',
    cookiesEnlace: 'joita palveluntarjoaja voi asettaa',
    cookiesTitulo: 'Evästeet',
    cookiesTexto:
      'Tämä sivusto ei aseta omia eikä kolmansien osapuolten evästeitä, ei mainonta- eikä analytiikkaevästeitä. Ainoastaan sivustoa jakeleva ja suojaava verkko (Cloudflare) voi satunnaisesti käyttää välttämätöntä teknistä evästettä suojatakseen sivustoa automatisoiduilta hyökkäyksiltä. Sitä ei käytetä sinun tunnistamiseesi eikä seuraamiseesi, minkä vuoksi emme pyydä suostumustasi.',
  },

  manifiesto: {
    titulo: 'Manifesti',
    descripcion: 'Miksi tämä sivusto on olemassa: tietojesi kysyminen on oikeus, eikä siihen pitäisi tarvita juristia.',
    h1: 'Sinun tietosi, sinun vastauksesi',
    entradilla:
      'Kun yritys menettää tietosi, saat yleensä yleisluontoisen sähköpostin, jos sitäkään. Sinulla on oikeus parempaan: tietää, mitkä tiedot, mitä tapahtui ja mitä aiotaan tehdä. Tämä sivusto on olemassa, jotta oikeuden käyttäminen vie sinulta viisi minuuttia.',
    principios: [
      ['Kysyminen on oikeus', 'Yleinen tietosuoja-asetus edellyttää vastausta kuukauden kuluessa ja maksutta. Se ei ole palvelus eikä valitus: se on laki.'],
      ['Ei juristeja eikä loputtomia lomakkeita', 'Selkeät mallipohjat lainkohtineen, jotka voit lukea ja muuttaa ennen lähettämistä.'],
      ['Tietosi eivät ole liiketoimintaamme', 'Ei rekisteröitymistä, ei mainoksia eikä profiileja: laskemme käyntejä, emme ihmisiä. Kirjoittamasi teksti ei poistu selaimestasi.'],
      ['Avoimet ja mainitut lähteet', 'Jokaisesta tietoturvaloukkauksesta on linkki alkuperäiseen lähteeseen, ja se näytetään kielellä, jolla se julkaistiin.'],
      ['Koko Eurooppa', 'Sama asetus kaikissa EU-maissa. Sivusto puhuu useita kieliä ja haluaa puhua useampia.'],
      ['Avoin lähdekoodi', 'Kuka tahansa voi tarkistaa, miten se toimii, kopioida sen tai parantaa sitä.'],
    ],
    cierre: 'Mitä useampi kysyy, sitä kalliimmaksi organisaatioille tulee jättää tiedot suojaamatta.',
  },

  criterios: {
    titulo: 'Periaatteet',
    descripcion: 'Mistä tietoturvaloukkaukset ja tietosuojavastaavien sähköpostit ovat peräisin, miten ne näytetään ja kuka sivuston takana on.',
    h1: 'Periaatteet',
    entradilla: 'Mitä julkaisemme, mistä se on peräisin ja mitkä sen rajat ovat.',
    secciones: [
      {
        id: 'fuentes',
        h2: 'Mistä tietoturvaloukkaukset ovat peräisin',
        parrafos: [
          'ContactDPO: omat kuvauksemme tapauksista, lähinnä Espanjasta ja Ranskasta, kirjoitettu virallisten tiedotteiden ja lehdistön perusteella ja linkitetty jokaiseen lähteeseen. Emme koskaan käytä rikollisten julkaisemia uhrilistoja. Jos saatavilla on artikkeleita julkaisuista opensecurity.es, revistacloud.com ja cloudnews.tech, ne näytetään ensin; niistä vastaa sama henkilö kuin tästä sivustosta.',
          'brechas.es: toimitettu rekisteri Espanjassa asuviin ihmisiin vaikuttavista tietoturvaloukkauksista. Käytämme siitä vain tosiasioita (organisaatio, päivämäärä, tietotyypit ja tietosuojan sähköposti) ja linkkejä; teksti on omaamme, ja viittaamme aina alkuperäiseen ilmoitukseen.',
          'Bonjour la fuite: yhteisöllinen rekisteri Ranskassa asuviin ihmisiin vaikuttavista tietoturvaloukkauksista, MIT-lisenssillä. Käytämme sen tietoja ja linkkejä; teksti on omaamme, ja viittaamme aina alkuperäiseen ilmoitukseen.',
          'Have I Been Pwned: julkinen luettelo tietovuodoista eri puolilta maailmaa, lisenssillä CC BY 4.0. Jätämme pois ne, jotka se merkitsee arkaluonteisiksi, roskapostilistat sekä keksityt ja poistetut tietovuodot.',
          'Lähteet päivitetään aina, kun sivustosta julkaistaan uusi versio.',
          'Nämä hankkeet ja ContactDPO eivät ole virallisia kanavia tietoturvaloukkauksista ilmoittamiseen: ilmoitus tehdään tietosuojaviranomaiselle.',
        ],
      },
      {
        id: 'idioma',
        h2: 'Tekstien kieli',
        parrafos: [
          'Have I Been Pwned -palvelun tekstit näytetään sellaisina kuin ne on julkaistu. Muut tekstit on kirjoittanut ContactDPO, tai ne on luotu automaattisesti kunkin tapauksen tietojen perusteella. Niitä ei käännetä, ja niiden kieli ilmoitetaan. Sivut ja mallipohjat on käännetty.',
        ],
      },
      {
        id: 'dpd',
        h2: 'Tietosuojavastaavien sähköpostit',
        parrafos: [
          'Sähköposti on ”tarkistettu”, kun olemme nähneet sen organisaation omilla verkkosivuilla, yleensä sen tietosuojaselosteessa. Tallennamme linkin ja päivämäärän.',
          'Jos emme ole tarkistaneet sitä mutta brechas.es-palvelun ilmoitus mainitsee sen, näytämme sen ja kerromme asiasta. Jos sähköpostia ei ole, kenttä jää tyhjäksi, jotta voit täyttää sen itse.',
          'Sähköpostit muuttuvat: tarkista organisaation tietosuojaseloste ennen lähettämistä.',
        ],
      },
      {
        id: 'plantillas',
        h2: 'Mallipohjat',
        parrafos: [
          'Ne perustuvat asetukseen (EU) 2016/679. Ne ovat suuntaa antavia eivätkä korvaa oikeudellista neuvontaa.',
          'Voit muokata tekstiä ennen sen lähettämistä. Olet itse vastuussa siitä, mitä lähetät.',
        ],
      },
      {
        id: 'errores',
        h2: 'Virheet',
        parrafos: ['Jos huomaat virheellisen tiedon, sähköpostin, joka ei enää toimi, tai mallipohjan, jota voisi parantaa, kerro siitä Osallistu-sivun kautta.'],
      },
      {
        id: 'responsable',
        h2: 'Kuka sivuston takana on',
        parrafos: [
          'Se on maksuton henkilökohtainen hanke ilman sponsoreita tai mainoksia. Sillä ei ole yhteyttä luettelossa mainittuihin organisaatioihin eikä tietosuojaviranomaisiin.',
        ],
      },
    ],
  },

  colaborar: {
    titulo: 'Osallistu',
    descripcion: 'Miten voit auttaa: tietosuojavastaavien sähköpostit, käännökset, tietoturvaloukkausten lähteet, korjaukset ja koodi.',
    h1: 'Osallistu',
    entradilla: 'Sivusto paranee jokaisen tarkistetun sähköpostin, jokaisen tarkistetun käännöksen ja jokaisen korjatun virheen myötä.',
    secciones: [
      {
        id: 'dpd',
        h2: 'Ehdota tietosuojavastaavan sähköpostia',
        parrafos: [
          'Kerro organisaatio, sähköposti ja sen organisaation oman sivun osoite, jolla sähköposti näkyy, yleensä tietosuojaseloste. Ilman tätä sivua emme voi merkitä sitä tarkistetuksi.',
        ],
      },
      {
        id: 'traducir',
        h2: 'Käännä tai tarkista kieli',
        parrafos: [
          'Espanjaa lukuun ottamatta sivusto on käännetty tekoälyllä. Ennen kaikkea kirjeet kaipaavat tarkistusta äidinkielisiltä puhujilta, joilla on tietosuojaosaamista: ihmiset lähettävät niitä organisaatioille ja viranomaisille. Jokainen kieli on oma kansionsa koodissa, ja TRANSLATING.md-ohje kertoo, miten kielen voi tarkistaa tai lisätä.',
        ],
      },
      {
        id: 'fuentes',
        h2: 'Ehdota tietoturvaloukkausten lähdettä',
        parrafos: ['Etsimme julkisia, organisaatiokohtaisia tietoturvaloukkausrekistereitä, joiden lisenssi sallii uudelleenkäytön ja joiden muoto on koneluettava.'],
      },
      {
        id: 'errores',
        h2: 'Korjaa virhe',
        parrafos: ['Palautuva sähköposti, väärä päivämäärä, epäselvä lause: kaikella on merkitystä. Liitä mukaan lähde, joka osoittaa asian.'],
      },
      {
        id: 'codigo',
        h2: 'Lähdekoodi',
        parrafos: ['Sivusto on avointa lähdekoodia MIT-lisenssillä.'],
      },
    ],
    acceso: 'Tietovarasto on toistaiseksi yksityinen. Annamme pääsyn päteville henkilöille, jotka haluavat auttaa käännöksissä, oikeudellisissa teksteissä tai koodissa, kun olemme varmistaneet, että yhteydenotto on aito. Kirjoita meille, kuka olet, missä haluat auttaa ja mikä on GitHub-käyttäjänimesi.',
    contacto: 'Ota yhteyttä tekijään',
    repositorio: 'Näytä tietovarasto',
  },

  avisoCompleto: {
    h2: 'Onko saamasi ilmoitus täydellinen?',
    intro: 'Jos loukkaus todennäköisesti aiheuttaa sinulle suuren riskin, organisaation on ilmoitettava siitä sinulle ilman aiheetonta viivytystä ja selkeällä kielellä (tietosuoja-asetuksen 34 artikla). Vertaa viestiä tähän luetteloon.',
    debe: 'Tietosuoja-asetuksen mukaan on kerrottava',
    obligatorio: [
      'Mitä on tapahtunut: loukkauksen luonne.',
      'Keneltä voi kysyä: tietosuojavastaavan tai muun yhteyspisteen yhteystiedot.',
      'Mitkä ovat todennäköiset seuraukset.',
      'Mihin toimenpiteisiin on ryhdytty tai aiotaan ryhtyä loukkauksen korjaamiseksi ja haittojen vähentämiseksi.',
    ],
    ademas: 'Espanjan viranomainen edellyttää lisäksi',
    recomendado: [
      'Milloin se tapahtui.',
      'Mitä henkilötietoja asia koskee.',
      'Mitä voit itse tehdä suojautuaksesi.',
    ],
    cierre: 'Jos jotain puuttuu, pyydä sitä: tämän sivuston tietoturvaloukkausta koskevassa kirjeessä kysytään lähes kaikkia näitä kohtia. Espanjan viranomaisen mukaan puutteellinen ilmoitus voidaan katsoa tekemättä jätetyksi, joten säilytä se mahdollista valitusta varten. Jos suurta riskiä ei ole, ilmoitusvelvollisuutta ei ehkä ole, mutta voit silti kysyä.',
    enlace: 'Saitko ilmoituksen? Tarkista, onko viesti täydellinen',
  },

  filtro: {
    nav: 'Suodata maan mukaan',
    todos: 'Kaikki maat',
    buscar: 'Hae maata',
    ninguno: 'Maata ei löytynyt',
    brechas: 'Loukkaukset',
    empresas: 'Organisaatiot',
    anios: 'Kaikki vuodet',
    riesgos: 'Kaikki riskitasot',
    notaRiesgo: 'Riski on suuntaa antava ja riippuu tapauksen arkaluonteisimmasta tiedosta: erittäin suuri, jos mukana on terveystietoja tai muita erityisesti suojattuja tietoja tai täydellisiä korttitietoja; suuri, jos mukana on henkilötunnuksia, pankkitilejä tai salasanoja; kohtalainen yhteystiedoissa; pieni, jos kyse on vain sähköpostiosoitteesta. Jos lähde ilmoittaa oman riskinsä, näytämme sen. Se ei kerro, kuinka monta ihmistä asia koskee.',
    mas: 'Näytä lisää',
    filtros: 'Suodattimet',
    limpiar: 'Tyhjennä suodattimet',
    nada: 'Mikään ei vastaa näitä suodattimia.',
    nota: 'Maa perustuu ilmoitukseen tai organisaation verkko-osoitteeseen. Tietoturvaloukkaukset, joiden maa ei ole selvä, ovat kohdassa ”Kaikki maat”.',
  },

  paginacion: {
    anterior: 'Edellinen',
    siguiente: 'Seuraava',
    pagina: (n: number, total: number) => `Sivu ${n}/${total}`,
    titulo: (n: number) => `Viimeisimmät tietoturvaloukkaukset, sivu ${n}`,
    nav: 'Sivunumerointi',
  },

  ico: {
    nombre: 'ICO (Yhdistynyt kuningaskunta)',
    titulo: 'Ilmoitukset ICO:lle',
    texto: (n: number) =>
      `Tämä organisaatio ilmoitti ICO:lle, Yhdistyneen kuningaskunnan tietosuojaviranomaiselle, ${n === 1 ? 'kyberturvallisuuspoikkeamasta, joka koski' : `${n} kyberturvallisuuspoikkeamasta, jotka koskivat`} henkilötietoja.`,
    aviso: 'ICO julkaisee vain organisaation, toimialan ja päivämäärät: se ei kerro, mitä tietoja loukkaus koski tai kuinka monta ihmistä. Ilmoitus ei tarkoita, että loukkaus olisi ollut vakava; kysy tietosuojavastaavalta, koskeeko se sinua.',
    uk: 'Yhdistyneessä kuningaskunnassa sovelletaan UK GDPR:ää, joka antaa samat oikeudet kuin EU:n yleinen tietosuoja-asetus. Jos vastausta ei tule, tee valitus ICO:lle.',
    recibida: 'Ilmoitettu',
    cerrada: 'ICO:n sulkema',
    decision: 'Ratkaisu',
    ref: 'Asia',
    sector: 'Toimiala',
    licencia: 'Sisältää julkisen sektorin tietoja Open Government Licence v3.0 -lisenssillä.',
    noEncontrada: 'Emme löytäneet tätä organisaatiota ICO:n tiedoista.',
    criterio: 'ICO (Yhdistynyt kuningaskunta): tietoturvaloukkaustapaukset, jotka organisaatiot ilmoittavat Yhdistyneen kuningaskunnan viranomaiselle ja jotka julkaistaan neljännesvuosittain Open Government Licence v3.0 -lisenssillä. Käytämme vain kyberturvallisuuspoikkeamiksi merkittyjä tapauksia ja ryhmittelemme ne organisaatioittain. Ne eivät sisällä kuvausta eivätkä tietotyyppejä.',
  },

  marco: {
    avisoSuspendida: 'Huomio: tarkistushetkellä tämä viranomainen oli tilapäisesti keskeyttänyt valitusten vastaanottamisen. Tarkista sen sivu.',
    avisoLander: (enlace: string) => `Saksassa yksityisiä yrityksiä valvoo kunkin osavaltion viranomainen: ${enlace}.`,
    listaLander: 'osavaltioiden (Länder) viranomaisten luettelo',
    idioma: 'Kirjeen kieli',
    idiomaAyuda: 'Oletuksena sivuston kieli. Vaihda se, jos organisaatio on toisessa maassa.',
    entidad: 'Missä organisaatio sijaitsee?',
    entidadAyuda: 'Tämä ratkaisee, mihin lakiin kirjeessä viitataan. Jos et tiedä, viitataan vain yleiseen tietosuoja-asetukseen, jota sovelletaan koko EU:ssa.',
    residencia: 'Missä asut?',
    residenciaAyuda: 'Tämä ratkaisee, mille viranomaiselle voit tehdä valituksen, jos vastausta ei tule: voit aina tehdä sen omassa maassasi, vaikka organisaatio olisi muualla.',
    noSe: 'En tiedä',
    elige: 'Valitse maasi',
    ue: 'Euroopan unioni',
    eee: 'Euroopan talousalue',
    otros: 'Muut',
    fuera: 'Euroopan ulkopuolella',
    autoridadDe: (enlace: string) => `Kopioi se valitukseesi, jonka teet tietosuojaviranomaisellesi: ${enlace}. Liitä mukaan pyyntösi ja todiste sen lähettämisestä.`,
    tambienIco: (enlace: string) => `Koska organisaatio sijaitsee Yhdistyneessä kuningaskunnassa, voit tehdä valituksen myös tälle viranomaiselle: ${enlace}.`,
    autonomicas: (lista: string) => `Andalusian, Katalonian tai Baskimaan alueellista tai paikallista julkista elintä koskeva valitus tehdään kyseisen alueen viranomaiselle, ei AEPD:lle: ${lista}.`,
    fueraAyuda: 'Jos asut Euroopan ulkopuolella, voit tehdä valituksen sen maan viranomaiselle, jossa organisaatio sijaitsee tai jossa rikkomus tapahtui.',
  },

  blf: {
    volumen: 'Koskee',
    subcontratista: 'Kautta',
    reivindicada: 'Väitteen ovat esittäneet tahot, jotka sanovat saaneensa tiedot haltuunsa; organisaatio ei ole vahvistanut sitä.',
    sensibles: 'Sisältää erityisiä henkilötietoryhmiä (tietosuoja-asetuksen 9 artikla): terveys, mielipiteet, alkuperä…',
  },

  requisitos: {
    h2: 'Joidenkin viranomaisten vaatimukset',
    intro:
      'Jokaisella viranomaisella on oma menettelynsä. Tarkistimme nämä erot 20. joulukuuta 2026; tarkista aina oman viranomaisesi sivu ennen valituksen tekemistä.',
    lista: [
      ['Unkari, Puola ja Bulgaria', 'verkossa tehtävä valitus edellyttää kyseisen maan sähköistä tunnistautumista tai allekirjoitusta. Ilman sitä on käytettävä muuta tapaa, kuten postia: tarkista niiden sivu.'],
      ['Latvia, Slovenia, Romania ja Saksa', 'niillä ei ole verkkolomaketta. Valitus tehdään ladattavalla asiakirjalla, sähköpostitse tai postitse tai PDF-tiedostolla.'],
      ['Saksa', 'yksityisiä yrityksiä valvoo kunkin osavaltion (Land) viranomainen, ei liittovaltion viranomainen.'],
      ['Ruotsi', 'edellyttää, että olet ensin pyytänyt organisaatiolta ja odottanut kuukauden, kuten tämä sivusto tekee.'],
      ['Belgia', 'tarkistushetkellä se oli tilapäisesti keskeyttänyt valitusten vastaanottamisen.'],
    ] as [string, string][],
  },

  traduccion: {
    aviso: 'Tämä käännös on tehty tekoälyllä, ja se odottaa äidinkielisen puhujan tarkistusta.',
    revisar: 'Auta tarkistamaan',
    todos: 'Kaikki kielet',
  },
}

export default paginas
