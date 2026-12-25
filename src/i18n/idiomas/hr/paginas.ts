import type { Paginas } from '../es/paginas'

const paginas: Paginas = {
  piePagina: {
    lema: 'Zatražite objašnjenje od onih od kojih su procurjeli vaši osobni podaci, u bilo kojoj državi Europske unije.',
    navegacion: 'Podnožje stranice',
    proyecto: 'Projekt',
    fuentes: 'Izvori',
    participa: 'Sudjelujte',
    idioma: 'Jezik',
    autoridades: 'Nadzorna tijela u EU-u',
    codigo: 'Izvorni kod',
    codigoPronto: 'Izvorni kod (uskoro)',
    proponerDpd: 'Predložite adresu DPO-a',
    creado: 'Autori:',
    y: 'i',
    alojamiento: 'Suradnja na privatnom hostingu u oblaku sa Stackscaleom.',
    cookies: 'Ova stranica ne koristi kolačiće, osim nužnih tehničkih kolačića',
    cookiesEnlace: 'koje može postaviti pružatelj usluge smještaja',
    cookiesTitulo: 'Kolačići',
    cookiesTexto:
      'Ova stranica ne postavlja vlastite kolačiće ni kolačiće trećih strana, ni oglašivačke ni analitičke. Samo mreža koja distribuira i štiti stranicu (Cloudflare) može u pojedinim slučajevima upotrijebiti nužan tehnički kolačić kako bi zaštitio stranicu od automatiziranih napada. On ne služi za vašu identifikaciju ni praćenje i zato ne tražimo vašu privolu.',
  },

  manifiesto: {
    titulo: 'Manifest',
    descripcion: 'Zašto ova stranica postoji: pitati o svojim podacima pravo je i za to ne bi trebao biti potreban odvjetnik.',
    h1: 'Vaši podaci, vaši odgovori',
    entradilla:
      'Kada tvrtka izgubi vaše podatke, obično stigne općenita poruka e-pošte, ili ni to. Imate pravo na više: znati o kojim je podacima riječ, što se dogodilo i što će poduzeti. Ova stranica postoji kako bi vam ostvarivanje tog prava oduzelo pet minuta.',
    principios: [
      ['Pitati je pravo', 'Opća uredba o zaštiti podataka nalaže odgovor u roku od mjesec dana i besplatno. To nije usluga ni žalba: to je zakon.'],
      ['Bez odvjetnika i beskrajnih obrazaca', 'Jasni predlošci s navedenim člancima koje možete pročitati i izmijeniti prije slanja.'],
      ['Vaši podaci nisu naš posao', 'Bez registracije, bez oglasa i bez profila: brojimo posjete, a ne ljude. Ono što upišete ne napušta vaš preglednik.'],
      ['Otvoreni i navedeni izvori', 'Svaka povreda povezana je s izvornim izvorom i prikazana na jeziku na kojem je objavljena.'],
      ['Cijela Europa', 'Ista uredba u svim državama Unije. Stranica govori nekoliko jezika i želi govoriti još više.'],
      ['Otvoreni kod', 'Svatko može provjeriti kako funkcionira, kopirati je ili poboljšati.'],
    ],
    cierre: 'Što više ljudi bude pitalo, to će organizacije skuplje plaćati nezaštićivanje podataka.',
  },

  criterios: {
    titulo: 'Kriteriji',
    descripcion: 'Odakle dolaze povrede i adrese DPO-a, kako se prikazuju i tko stoji iza ove stranice.',
    h1: 'Kriteriji',
    entradilla: 'Što objavljujemo, odakle dolazi i uz koja ograničenja.',
    secciones: [
      {
        id: 'fuentes',
        h2: 'Odakle dolaze povrede',
        parrafos: [
          'ContactDPO: vlastiti zapisi o slučajevima, uglavnom iz Španjolske i Francuske, koje pišemo na temelju službenih priopćenja i medija, s poveznicom na svaki izvor. Nikad ne koristimo popise žrtava koje objavljuju kriminalci. Kad postoje, na prvom su mjestu članci s portala opensecurity.es, revistacloud.com i cloudnews.tech, medija istog vlasnika kao i ova stranica.',
          'brechas.es: urednički registar povreda koje pogađaju osobe u Španjolskoj. Preuzimamo samo činjenice (organizacija, datum, vrste podataka i e-adresa za zaštitu podataka) i poveznice; tekst je naš i uvijek navodimo izvorni zapis.',
          'Bonjour la fuite: zajednički registar povreda koje pogađaju osobe u Francuskoj, s licencijom MIT. Preuzimamo njegove podatke i poveznice; tekst je naš i uvijek navodimo izvorni zapis.',
          'Have I Been Pwned: javni popis curenja podataka iz cijelog svijeta, s licencijom CC BY 4.0. Isključujemo one koje označava kao osjetljive, popise za neželjenu poštu, izmišljene i povučene.',
          'Izvori se ažuriraju pri svakoj objavi nove verzije stranice.',
          'Ni ovi projekti ni ContactDPO nisu službeni kanal za prijavu povreda: one se prijavljuju tijelu za zaštitu podataka.',
        ],
      },
      {
        id: 'idioma',
        h2: 'Jezik tekstova',
        parrafos: [
          'Tekstovi s Have I Been Pwned prikazuju se onako kako su objavljeni. Ostale piše ContactDPO ili se automatski izrađuju iz činjenica svakog slučaja. Ne prevode se, a njihov je jezik naveden. Stranice i predlošci jesu prevedeni.',
        ],
      },
      {
        id: 'dpd',
        h2: 'Adrese DPO-a',
        parrafos: [
          'Adresa je „provjerena” kada smo je vidjeli na mrežnim stranicama same organizacije, obično u njezinoj politici privatnosti. Spremamo poveznicu i datum.',
          'Ako je nismo provjerili, ali je navodi zapis brechas.es, prikazujemo je uz tu napomenu. Ako je nema, polje ostaje prazno da ga ispunite sami.',
          'Adrese se mijenjaju: prije slanja provjerite politiku privatnosti organizacije.',
        ],
      },
      {
        id: 'plantillas',
        h2: 'Predlošci',
        parrafos: [
          'Temelje se na Uredbi (EU) 2016/679. Služe samo kao smjernica i ne zamjenjuju pravni savjet.',
          'Tekst možete urediti prije slanja. Za ono što pošaljete odgovorni ste sami.',
        ],
      },
      {
        id: 'errores',
        h2: 'Pogreške',
        parrafos: [
          'Ako uočite netočan podatak, adresu koja više ne radi ili predložak koji bi se mogao poboljšati, javite nam putem stranice Sudjelujte.',
        ],
      },
      {
        id: 'responsable',
        h2: 'Tko stoji iza projekta',
        parrafos: [
          'Riječ je o osobnom i besplatnom projektu, bez sponzora i oglasa. Nije povezan s navedenim organizacijama ni s tijelima za zaštitu podataka.',
        ],
      },
    ],
  },

  colaborar: {
    titulo: 'Sudjelujte',
    descripcion: 'Kako pomoći: adrese DPO-a, prijevodi, izvori o povredama, ispravci i kod.',
    h1: 'Sudjelujte',
    entradilla: 'Stranica postaje bolja sa svakom provjerenom adresom, svakim pregledanim prijevodom i svakom ispravljenom pogreškom.',
    secciones: [
      {
        id: 'dpd',
        h2: 'Predložite adresu DPO-a',
        parrafos: [
          'Navedite organizaciju, adresu e-pošte i adresu stranice same organizacije na kojoj se ona nalazi, obično njezine politike privatnosti. Bez te stranice ne možemo je označiti kao provjerenu.',
        ],
      },
      {
        id: 'traducir',
        h2: 'Prevedite ili pregledajte jezik',
        parrafos: [
          'Osim španjolskog, stranica je prevedena umjetnom inteligencijom. Dopisima je prije svega potreban pregled izvornih govornika sa znanjem o zaštiti podataka: to su tekstovi koje ljudi šalju tvrtkama i tijelima. Svaki je jezik u svojoj mapi u kodu, a vodič TRANSLATING.md objašnjava kako ga pregledati ili dodati novi.',
        ],
      },
      {
        id: 'fuentes',
        h2: 'Predložite izvor o povredama',
        parrafos: [
          'Tražimo javne registre povreda po organizacijama, s licencijom koja dopušta ponovnu uporabu i u obliku koji se može automatski čitati.',
        ],
      },
      {
        id: 'errores',
        h2: 'Ispravite pogrešku',
        parrafos: [
          'Adresa na koju se poruke vraćaju, pogrešan datum, nejasna rečenica: sve se računa. Priložite izvor koji to dokazuje.',
        ],
      },
      {
        id: 'codigo',
        h2: 'Izvorni kod',
        parrafos: ['Stranica je otvorenog koda s licencijom MIT.'],
      },
    ],
    acceso: 'Repozitorij je zasad privatan. Pristup dajemo kvalificiranim osobama koje žele pomoći s prijevodima, pravnim tekstovima ili kodom, nakon što provjerimo da je kontakt stvaran. Pišite nam tko ste, u čemu želite pomoći i koje je vaše korisničko ime na GitHubu.',
    contacto: 'Pišite autoru',
    repositorio: 'Pogledajte repozitorij',
  },

  avisoCompleto: {
    h2: 'Je li obavijest koju ste primili potpuna?',
    intro: 'Ako povreda vjerojatno predstavlja visok rizik za vas, organizacija vas mora obavijestiti bez nepotrebnog odgađanja i jasnim jezikom (članak 34. GDPR-a). Usporedite poruku s ovim popisom.',
    debe: 'GDPR zahtijeva da se navede',
    obligatorio: [
      'Što se dogodilo: priroda povrede.',
      'Kome se obratiti: kontakt DPO-a ili druge kontaktne točke.',
      'Koje su vjerojatne posljedice.',
      'Koje su mjere poduzete ili planirane za rješavanje povrede i smanjenje štete.',
    ],
    ademas: 'Španjolsko tijelo traži i',
    recomendado: [
      'Kada se dogodilo.',
      'Koji su osobni podaci zahvaćeni.',
      'Što sami možete učiniti da se zaštitite.',
    ],
    cierre: 'Ako nešto nedostaje, zatražite to: pismo o povredi na ovoj stranici pita za gotovo sve te točke. Prema španjolskom tijelu nepotpuna obavijest može se smatrati kao da nije dana, pa je sačuvajte za slučaj pritužbe. Ako nema visokog rizika, možda vas nisu dužni obavijestiti, ali svejedno možete pitati.',
    enlace: 'Jesu li vas obavijestili? Provjerite je li poruka potpuna',
  },

  filtro: {
    nav: 'Filtriraj po državi',
    todos: 'Sve države',
    buscar: 'Traži zemlju',
    ninguno: 'Nema odgovarajuće zemlje',
    brechas: 'Povrede',
    empresas: 'Organizacije',
    anios: 'Sve godine',
    riesgos: 'Sve razine rizika',
    notaRiesgo: 'Rizik je okviran i ovisi o najosjetljivijem podatku u svakom slučaju: vrlo visok kod zdravstvenih ili drugih posebno zaštićenih podataka ili potpunih podataka o kartici; visok kod brojeva dokumenata, bankovnih računa ili lozinki; srednji kod podataka za kontakt; nizak ako je riječ samo o e-pošti. Ako izvor navodi svoj rizik, prikazujemo njegov. Ne govori koliko je ljudi pogođeno.',
    mas: 'Prikaži više',
    filtros: 'Filtri',
    limpiar: 'Očisti filtre',
    nada: 'Ništa ne odgovara ovim filtrima.',
    nota: 'Država je preuzeta iz zapisa ili iz web-adrese organizacije. Povrede bez jasne države nalaze se pod „Sve države”.',
  },

  paginacion: {
    anterior: 'Prethodna',
    siguiente: 'Sljedeća',
    pagina: (n: number, total: number) => `Stranica ${n} od ${total}`,
    titulo: (n: number) => `Nedavne povrede, stranica ${n}`,
    nav: 'Numeriranje stranica',
  },

  ico: {
    nombre: 'ICO (Ujedinjena Kraljevina)',
    titulo: 'Prijave ICO-u',
    texto: (n: number) =>
      n === 1
        ? 'Ova je organizacija ICO-u, tijelu za zaštitu podataka Ujedinjene Kraljevine, prijavila kibernetički incident koji je uključivao osobne podatke.'
        : `Ova je organizacija ICO-u, tijelu za zaštitu podataka Ujedinjene Kraljevine, prijavila kibernetičke incidente (${n}) koji su uključivali osobne podatke.`,
    aviso: 'ICO objavljuje samo organizaciju, sektor i datume: ne navodi koji su podaci zahvaćeni ni koliko je osoba pogođeno. To što je incident prijavljen ne znači da je bio ozbiljan; pitajte DPO-a odnosi li se na vas.',
    uk: 'U Ujedinjenoj Kraljevini primjenjuje se UK GDPR, s istim pravima kao GDPR. Ako ne odgovore, pritužba se podnosi ICO-u.',
    recibida: 'Prijavljeno',
    cerrada: 'ICO je zatvorio predmet',
    decision: 'Odluka',
    ref: 'Predmet',
    sector: 'Sektor',
    licencia: 'Sadrži informacije javnog sektora s licencijom Open Government Licence v3.0.',
    noEncontrada: 'Ovu organizaciju nismo pronašli u podacima ICO-a.',
    criterio: 'ICO (Ujedinjena Kraljevina): slučajevi povreda koje organizacije prijavljuju britanskom tijelu, objavljeni svako tromjesečje s licencijom Open Government Licence v3.0. Koristimo samo one označene kao kibernetički incident i grupiramo ih po organizacijama. Ne sadrže opis ni vrste podataka.',
  },

  marco: {
    avisoSuspendida: 'Upozorenje: kada smo provjeravali, ovo je tijelo privremeno obustavilo zaprimanje pritužbi. Provjerite njegovu stranicu.',
    avisoLander: (enlace: string) => `U Njemačkoj su za privatne tvrtke nadležna tijela pojedinih saveznih zemalja: ${enlace}.`,
    listaLander: 'popis tijela saveznih zemalja',
    idioma: 'Jezik dopisa',
    idiomaAyuda: 'Zadano je jezik stranice. Promijenite ga ako je organizacija u drugoj državi.',
    entidad: 'Gdje se nalazi organizacija?',
    entidadAyuda: 'O tome ovisi koji propis dopis navodi. Ako ne znate, navodi se samo GDPR, koji vrijedi u cijelom EU-u.',
    residencia: 'Gdje boravite?',
    residenciaAyuda: 'O tome ovisi kojem tijelu možete podnijeti pritužbu ako ne odgovore: to uvijek možete učiniti u svojoj državi, čak i ako je organizacija u drugoj.',
    noSe: 'Ne znam',
    elige: 'Odaberite svoju državu',
    ue: 'Europska unija',
    eee: 'Europski gospodarski prostor',
    otros: 'Ostalo',
    fuera: 'Izvan Europe',
    autoridadDe: (enlace: string) => `Kopirajte ga u pritužbu svojem tijelu za zaštitu podataka: ${enlace}. Priložite svoj zahtjev i dokaz da ste ga poslali.`,
    tambienIco: (enlace: string) => `Budući da je organizacija u Ujedinjenoj Kraljevini, pritužbu možete podnijeti i tijelu ${enlace}.`,
    autonomicas: (lista: string) => `Pritužba protiv regionalnog ili lokalnog javnog tijela u Andaluziji, Kataloniji ili Baskiji podnosi se tijelu te regije, a ne AEPD-u: ${lista}.`,
    fueraAyuda: 'Ako boravite izvan Europe, pritužbu možete podnijeti tijelu države u kojoj se nalazi organizacija ili države u kojoj je došlo do kršenja.',
  },

  blf: {
    volumen: 'Pogođeni',
    subcontratista: 'Putem',
    reivindicada: 'Za nju tvrde oni koji kažu da imaju podatke; organizacija to nije potvrdila.',
    sensibles: 'Uključuje posebne kategorije podataka (čl. 9. GDPR-a): zdravlje, mišljenja, podrijetlo…',
  },

  requisitos: {
    h2: 'Zahtjevi nekih nadzornih tijela',
    intro:
      'Svako tijelo ima vlastiti postupak. Ove smo razlike provjerili 20. prosinca 2026.; prije podnošenja pritužbe uvijek provjerite stranicu svojeg tijela.',
    lista: [
      ['Mađarska, Poljska i Bugarska', 'za pritužbu putem interneta traže nacionalnu elektroničku identifikaciju ili potpis. Bez toga treba koristiti drugi put, primjerice poštu: provjerite njihovu stranicu.'],
      ['Latvija, Slovenija, Rumunjska i Njemačka', 'nemaju mrežni obrazac. Pritužba se podnosi obrascem za preuzimanje, e-poštom ili poštom, ili u obliku PDF-a.'],
      ['Njemačka', 'za privatne tvrtke nadležno je tijelo pojedine savezne zemlje (Land), a ne savezno tijelo.'],
      ['Švedska', 'zahtijeva da ste se najprije obratili organizaciji i čekali mjesec dana, kao što predviđa ova stranica.'],
      ['Belgija', 'kada smo provjeravali, privremeno je obustavila zaprimanje pritužbi.'],
    ],
  },

  traduccion: {
    aviso: 'Ovaj je prijevod izrađen umjetnom inteligencijom i čeka pregled izvornog govornika.',
    revisar: 'Pomozite ga pregledati',
    todos: 'Svi jezici',
  },
}

export default paginas
