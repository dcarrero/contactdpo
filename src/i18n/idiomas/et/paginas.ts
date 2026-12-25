import type { Paginas } from '../es/paginas'

const paginas: Paginas = {
  piePagina: {
    lema: 'Nõua selgitust sellelt, kes sinu isikuandmed lekitas, mis tahes Euroopa Liidu riigis.',
    navegacion: 'Jalus',
    proyecto: 'Projekt',
    fuentes: 'Allikad',
    participa: 'Osale',
    idioma: 'Keel',
    autoridades: 'ELi asutused',
    codigo: 'Lähtekood',
    codigoPronto: 'Lähtekood (peagi)',
    proponerDpd: 'Soovita andmekaitseametniku e-posti',
    creado: 'Autorid:',
    y: 'ja',
    alojamiento: 'Koostöö privaatpilve majutuses Stackscale’iga.',
    cookies: 'See veebisait ei kasuta küpsiseid, välja arvatud hädavajalikud tehnilised küpsised,',
    cookiesEnlace: 'mida majutusteenuse pakkuja võib seada',
    cookiesTitulo: 'Küpsised',
    cookiesTexto:
      'See veebisait ei sea oma ega kolmandate osapoolte küpsiseid, ei reklaami- ega analüütikaküpsiseid. Ainult saiti levitav ja kaitsev võrk (Cloudflare) võib aeg-ajalt kasutada hädavajalikku tehnilist küpsist, et kaitsta saiti automatiseeritud rünnakute eest. Seda ei kasutata sinu tuvastamiseks ega jälgimiseks, mistõttu me ei küsi sinu nõusolekut.',
  },

  manifiesto: {
    titulo: 'Manifest',
    descripcion: 'Miks see veebisait on olemas: oma andmete kohta küsimine on õigus ega peaks nõudma juristi.',
    h1: 'Sinu andmed, sinu vastused',
    entradilla:
      'Kui ettevõte kaotab sinu andmed, saad tavaliselt üldsõnalise e-kirja, kui sedagi. Sul on õigus rohkemale: teada, milliseid andmeid, mis juhtus ja mida kavatsetakse teha. See veebisait on olemas selleks, et selle õiguse kasutamine võtaks sul viis minutit.',
    principios: [
      ['Küsimine on õigus', 'Isikuandmete kaitse üldmäärus nõuab vastust ühe kuu jooksul ja tasuta. See ei ole teene ega kaebus: see on seadus.'],
      ['Ilma juristide ja lõputute vormideta', 'Selged mallid koos viidetega artiklitele, mida saad enne saatmist lugeda ja muuta.'],
      ['Sinu andmed ei ole meie äri', 'Registreerimata, ilma reklaami ja profiilideta: loendame külastusi, mitte inimesi. See, mida kirjutad, ei lahku sinu brauserist.'],
      ['Avatud ja viidatud allikad', 'Iga rikkumise juures on link algallikale ja see kuvatakse keeles, milles see avaldati.'],
      ['Kogu Euroopa', 'Sama määrus kõigis ELi riikides. Veebisait räägib mitut keelt ja tahab rääkida veel rohkemaid.'],
      ['Avatud lähtekood', 'Igaüks saab kontrollida, kuidas see toimib, seda kopeerida või parandada.'],
    ],
    cierre: 'Mida rohkem inimesi küsib, seda kallimaks läheb organisatsioonidele andmete kaitsmata jätmine.',
  },

  criterios: {
    titulo: 'Põhimõtted',
    descripcion: 'Kust pärinevad rikkumised ja andmekaitseametnike e-posti aadressid, kuidas neid kuvatakse ja kes on selle veebisaidi taga.',
    h1: 'Põhimõtted',
    entradilla: 'Mida me avaldame, kust see pärineb ja millised on selle piirid.',
    secciones: [
      {
        id: 'fuentes',
        h2: 'Kust rikkumised pärinevad',
        parrafos: [
          'ContactDPO: meie enda kirjeldused juhtumitest, peamiselt Hispaaniast ja Prantsusmaalt, mis on kirjutatud ametlike teadete ja ajakirjanduse põhjal, lingiga igale allikale. Me ei kasuta kunagi kurjategijate avaldatud ohvrite loendeid. Kui need on olemas, on esikohal artiklid väljaannetest opensecurity.es, revistacloud.com ja cloudnews.tech, mille eest vastutab sama isik kui selle veebisaidi eest.',
          'brechas.es: toimetatud register rikkumistest, mis puudutavad Hispaanias elavaid inimesi. Kasutame sellest ainult fakte (asutus, kuupäev, andmeliigid ja andmekaitse e-post) ja linke; tekst on meie oma ja viitame alati algsele teatele.',
          'Bonjour la fuite: ühiselt täiendatav register rikkumistest, mis puudutavad Prantsusmaal elavaid inimesi, MIT-litsentsiga. Kasutame selle andmeid ja linke; tekst on meie oma ja viitame alati algsele teatele.',
          'Have I Been Pwned: avalik loetelu andmeleketest kogu maailmas, litsentsiga CC BY 4.0. Jätame välja need, mille see märgib tundlikuks, rämpspostiloendid ning väljamõeldud ja tagasivõetud lekked.',
          'Allikaid uuendatakse iga kord, kui veebisaidist avaldatakse uus versioon.',
          'Need projektid ega ContactDPO ei ole ametlik kanal rikkumistest teatamiseks: seda tehakse andmekaitseasutuse juures.',
        ],
      },
      {
        id: 'idioma',
        h2: 'Tekstide keel',
        parrafos: [
          'Have I Been Pwnedi tekstid kuvatakse nii, nagu need on avaldatud. Ülejäänud on kirjutanud ContactDPO või need on koostatud automaatselt iga juhtumi faktide põhjal. Neid ei tõlgita ja nende keel on märgitud. Lehed ja mallid on tõlgitud.',
        ],
      },
      {
        id: 'dpd',
        h2: 'Andmekaitseametnike e-posti aadressid',
        parrafos: [
          'E-posti aadress on „kontrollitud“, kui oleme seda näinud organisatsiooni enda veebisaidil, tavaliselt selle privaatsuspoliitikas. Säilitame lingi ja kuupäeva.',
          'Kui me pole seda kontrollinud, kuid brechas.es-i teade selle esitab, kuvame selle ja märgime seda. Kui aadressi ei ole, jääb väli tühjaks, et saaksid selle ise täita.',
          'E-posti aadressid muutuvad: kontrolli enne saatmist organisatsiooni privaatsuspoliitikat.',
        ],
      },
      {
        id: 'plantillas',
        h2: 'Mallid',
        parrafos: [
          'Need põhinevad määrusel (EL) 2016/679. Need on üksnes juhendava iseloomuga ega asenda õigusnõustamist.',
          'Saad teksti enne saatmist muuta. Vastutad ise selle eest, mida saadad.',
        ],
      },
      {
        id: 'errores',
        h2: 'Vead',
        parrafos: ['Kui märkad valesid andmeid, e-posti aadressi, mis enam ei tööta, või malli, mida saaks paremaks muuta, anna sellest teada lehe Osale kaudu.'],
      },
      {
        id: 'responsable',
        h2: 'Kes on selle taga',
        parrafos: [
          'See on tasuta isiklik projekt, ilma sponsorite ja reklaamita. Sellel ei ole mingit seost loetletud organisatsioonide ega andmekaitseasutustega.',
        ],
      },
    ],
  },

  colaborar: {
    titulo: 'Osale',
    descripcion: 'Kuidas aidata: andmekaitseametnike e-posti aadressid, tõlked, rikkumiste allikad, parandused ja kood.',
    h1: 'Osale',
    entradilla: 'Veebisait muutub paremaks iga kontrollitud e-posti aadressi, iga üle vaadatud tõlke ja iga parandatud veaga.',
    secciones: [
      {
        id: 'dpd',
        h2: 'Soovita andmekaitseametniku e-posti',
        parrafos: [
          'Märgi organisatsioon, e-posti aadress ja organisatsiooni enda lehe aadress, kus see on avaldatud, tavaliselt privaatsuspoliitika. Ilma selle leheta ei saa me seda kontrollituks märkida.',
        ],
      },
      {
        id: 'traducir',
        h2: 'Tõlgi või vaata keel üle',
        parrafos: [
          'Peale hispaania keele on sait tõlgitud tehisintellekti abil. Eelkõige vajavad kirjad ülevaatamist emakeelekõnelejatelt, kellel on andmekaitsealased teadmised: inimesed saadavad neid organisatsioonidele ja asutustele. Iga keel on koodis eraldi kaustas ning juhend TRANSLATING.md selgitab, kuidas keelt üle vaadata või uus lisada.',
        ],
      },
      {
        id: 'fuentes',
        h2: 'Soovita rikkumiste allikat',
        parrafos: ['Otsime avalikke organisatsioonipõhiseid rikkumiste registreid, mille litsents lubab taaskasutust ja mille vorming on masinloetav.'],
      },
      {
        id: 'errores',
        h2: 'Paranda viga',
        parrafos: ['Tagasi põrkav e-kiri, vale kuupäev, segane lause: kõik loeb. Lisa allikas, mis seda tõendab.'],
      },
      {
        id: 'codigo',
        h2: 'Lähtekood',
        parrafos: ['Veebisait on avatud lähtekoodiga MIT-litsentsi alusel.'],
      },
    ],
    acceso: 'Hoidla on esialgu privaatne. Anname ligipääsu pädevatele inimestele, kes soovivad aidata tõlgete, õigustekstide või koodiga, kui oleme kontrollinud, et kontakt on ehtne. Kirjuta meile, kes sa oled, milles soovid aidata ja mis on sinu GitHubi kasutajanimi.',
    contacto: 'Võta autoriga ühendust',
    repositorio: 'Vaata hoidlat',
  },

  avisoCompleto: {
    h2: 'Kas teile saadetud teade on täielik?',
    intro: 'Kui rikkumine kujutab teile tõenäoliselt suurt ohtu, peab organisatsioon teid põhjendamatu viivituseta ja selges keeles teavitama (IKÜM artikkel 34). Võrrelge sõnumit selle loendiga.',
    debe: 'IKÜM nõuab, et öeldaks',
    obligatorio: [
      'Mis juhtus: rikkumise laad.',
      'Kelle poole pöörduda: andmekaitseametniku või muu kontaktpunkti kontaktandmed.',
      'Millised on tõenäolised tagajärjed.',
      'Milliseid meetmeid on võetud või kavatsetakse võtta rikkumise lahendamiseks ja kahju vähendamiseks.',
    ],
    ademas: 'Hispaania asutus nõuab lisaks',
    recomendado: [
      'Millal see juhtus.',
      'Milliseid isikuandmeid see puudutab.',
      'Mida saate ise enda kaitsmiseks teha.',
    ],
    cierre: 'Kui midagi on puudu, küsige: selle veebilehe rikkumiskiri küsib peaaegu kõigi nende punktide kohta. Hispaania asutuse sõnul võib puudulikku teadet pidada esitamata jäetuks, seega hoidke see alles juhuks, kui peate kaebuse esitama. Kui suurt ohtu ei ole, ei pruugi neil olla kohustust teid teavitada, kuid küsida võite ikkagi.',
    enlace: 'Kas teid teavitati? Kontrollige, kas sõnum on täielik',
  },

  filtro: {
    nav: 'Filtreeri riigi järgi',
    todos: 'Kõik riigid',
    buscar: 'Otsi riiki',
    ninguno: 'Ühtegi riiki ei leitud',
    brechas: 'Rikkumised',
    empresas: 'Organisatsioonid',
    anios: 'Kõik aastad',
    riesgos: 'Kõik riskitasemed',
    notaRiesgo: 'Risk on ligikaudne ja sõltub juhtumi kõige tundlikumatest andmetest: väga suur terviseandmete või muude eriliselt kaitstud andmete või täielike kaardiandmete korral; suur isikut tõendavate numbrite, pangakontode või paroolide korral; keskmine kontaktandmete korral; väike, kui tegu on ainult e-posti aadressiga. Kui allikas annab oma riskitaseme, näitame seda. See ei ütle, kui palju inimesi on mõjutatud.',
    mas: 'Näita rohkem',
    filtros: 'Filtrid',
    limpiar: 'Tühjenda filtrid',
    nada: 'Nende filtritega tulemusi ei ole.',
    nota: 'Riik pärineb kirjest või organisatsiooni veebiaadressist. Selge riigita lekked on jaotises „Kõik riigid“.',
  },

  paginacion: {
    anterior: 'Eelmine',
    siguiente: 'Järgmine',
    pagina: (n: number, total: number) => `Lehekülg ${n}/${total}`,
    titulo: (n: number) => `Viimased rikkumised, lehekülg ${n}`,
    nav: 'Lehekülgede navigeerimine',
  },

  ico: {
    nombre: 'ICO (Ühendkuningriik)',
    titulo: 'Teated ICO-le',
    texto: (n: number) =>
      `See organisatsioon teatas ICO-le, Ühendkuningriigi andmekaitseasutusele, ${n === 1 ? 'ühest isikuandmeid puudutavast küberturbeintsidendist' : `${n} isikuandmeid puudutavast küberturbeintsidendist`}.`,
    aviso: 'ICO avaldab ainult organisatsiooni, sektori ja kuupäevad: see ei ütle, milliseid andmeid rikkumine puudutas ega kui paljusid inimesi. Teatamine ei tähenda, et rikkumine oli tõsine; küsi andmekaitseametnikult, kas see puudutab sind.',
    uk: 'Ühendkuningriigis kehtib UK GDPR, mis annab samad õigused kui ELi isikuandmete kaitse üldmäärus. Kui nad ei vasta, esita kaebus ICO-le.',
    recibida: 'Teatatud',
    cerrada: 'ICO poolt lõpetatud',
    decision: 'Otsus',
    ref: 'Menetlus',
    sector: 'Sektor',
    licencia: 'Sisaldab avaliku sektori teavet, mis on litsentsitud Open Government Licence v3.0 alusel.',
    noEncontrada: 'Me ei leidnud seda organisatsiooni ICO andmetest.',
    criterio: 'ICO (Ühendkuningriik): rikkumisjuhtumid, millest organisatsioonid teatavad Ühendkuningriigi asutusele ja mis avaldatakse kord kvartalis Open Government Licence v3.0 alusel. Kasutame ainult küberturbeintsidendiks märgitud juhtumeid ja rühmitame need organisatsiooni järgi. Need ei sisalda kirjeldust ega andmeliike.',
  },

  marco: {
    avisoSuspendida: 'Märkus: kontrollimise ajal oli see asutus kaebuste vastuvõtmise ajutiselt peatanud. Vaata selle lehte.',
    avisoLander: (enlace: string) => `Saksamaal teeb eraettevõtete üle järelevalvet iga liidumaa asutus: ${enlace}.`,
    listaLander: 'liidumaade (Länder) asutuste loetelu',
    idioma: 'Kirja keel',
    idiomaAyuda: 'Vaikimisi veebisaidi keel. Muuda seda, kui organisatsioon asub teises riigis.',
    entidad: 'Kus organisatsioon asub?',
    entidadAyuda: 'Sellest sõltub, millisele õigusaktile kiri viitab. Kui sa ei tea, viidatakse ainult isikuandmete kaitse üldmäärusele, mis kehtib kogu ELis.',
    residencia: 'Kus sa elad?',
    residenciaAyuda: 'Sellest sõltub, millisele asutusele saad kaebuse esitada, kui nad ei vasta: saad seda alati teha oma riigis, isegi kui organisatsioon asub mujal.',
    noSe: 'Ma ei tea',
    elige: 'Vali oma riik',
    ue: 'Euroopa Liit',
    eee: 'Euroopa Majanduspiirkond',
    otros: 'Muud',
    fuera: 'Väljaspool Euroopat',
    autoridadDe: (enlace: string) => `Kopeeri see oma kaebusse, mille esitad oma andmekaitseasutusele: ${enlace}. Lisa oma taotlus ja tõend selle saatmise kohta.`,
    tambienIco: (enlace: string) => `Kuna organisatsioon asub Ühendkuningriigis, võid esitada kaebuse ka sellele asutusele: ${enlace}.`,
    autonomicas: (lista: string) => `Kaebus Andaluusia, Kataloonia või Baskimaa piirkondliku või kohaliku avaliku asutuse peale esitatakse selle piirkonna asutusele, mitte AEPD-le: ${lista}.`,
    fueraAyuda: 'Kui elad väljaspool Euroopat, võid esitada kaebuse selle riigi asutusele, kus organisatsioon asub või kus rikkumine toimus.',
  },

  blf: {
    volumen: 'Mõjutatud',
    subcontratista: 'Vahendaja kaudu',
    reivindicada: 'Rikkumist väidavad need, kelle sõnul on andmed nende käes; organisatsioon ei ole seda kinnitanud.',
    sensibles: 'Sisaldab isikuandmete eriliike (IKÜM art 9): tervis, arvamused, päritolu…',
  },

  requisitos: {
    h2: 'Mõne asutuse nõuded',
    intro:
      'Igal asutusel on oma menetlus. Kontrollisime neid erinevusi 20. detsembril 2026; enne kaebuse esitamist vaata alati oma asutuse lehte.',
    lista: [
      ['Ungari, Poola ja Bulgaaria', 'veebis kaebuse esitamiseks nõutakse nende riigi e-identimist või digiallkirja. Ilma selleta tuleb kasutada muud võimalust, näiteks posti: vaata nende lehte.'],
      ['Läti, Sloveenia, Rumeenia ja Saksamaa', 'veebivormi ei ole. Kaebus esitatakse allalaaditava dokumendiga, e-posti või tavaposti teel või PDF-failina.'],
      ['Saksamaa', 'eraettevõtete üle teeb järelevalvet iga liidumaa (Land) asutus, mitte föderaalne asutus.'],
      ['Rootsi', 'nõuab, et oleksid enne organisatsioonilt küsinud ja kuu aega oodanud, nagu see veebisait teeb.'],
      ['Belgia', 'kontrollimise ajal oli kaebuste vastuvõtmine ajutiselt peatatud.'],
    ] as [string, string][],
  },

  traduccion: {
    aviso: 'See tõlge on tehtud tehisintellekti abil ja ootab emakeelekõneleja ülevaatust.',
    revisar: 'Aita üle vaadata',
    todos: 'Kõik keeled',
  },
}

export default paginas
