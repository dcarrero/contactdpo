import type { Paginas } from '../es/paginas'

const paginas: Paginas = {
  piePagina: {
    lema: 'Zahtevajte pojasnila od tistih, pri katerih so uhajali vaši osebni podatki, v kateri koli državi Evropske unije.',
    navegacion: 'Noga strani',
    proyecto: 'Projekt',
    fuentes: 'Viri',
    participa: 'Sodelujte',
    idioma: 'Jezik',
    autoridades: 'Nadzorni organi v EU',
    codigo: 'Izvorna koda',
    codigoPronto: 'Izvorna koda (kmalu)',
    proponerDpd: 'Predlagajte e-naslov DPO',
    creado: 'Avtorja:',
    y: 'in',
    alojamiento: 'Sodelovanje pri zasebnem gostovanju v oblaku s Stackscale.',
    cookies: 'To spletno mesto ne uporablja piškotkov, razen nujno potrebnih tehničnih piškotkov,',
    cookiesEnlace: 'ki jih lahko nastavi ponudnik gostovanja',
    cookiesTitulo: 'Piškotki',
    cookiesTexto:
      'To spletno mesto ne nastavlja lastnih piškotkov ali piškotkov tretjih oseb, niti oglaševalskih niti analitičnih. Le omrežje, ki distribuira in varuje spletno mesto (Cloudflare), lahko v posameznih primerih uporabi nujno potreben tehnični piškotek za zaščito spletnega mesta pred avtomatiziranimi napadi. Ta piškotek ne služi vaši identifikaciji ali sledenju, zato vas ne prosimo za privolitev.',
  },

  manifiesto: {
    titulo: 'Manifest',
    descripcion: 'Zakaj to spletno mesto obstaja: spraševanje o vaših podatkih je pravica in za to ne bi smeli potrebovati odvetnika.',
    h1: 'Vaši podatki, vaši odgovori',
    entradilla:
      'Ko podjetje izgubi vaše podatke, običajno dobite splošno e-sporočilo ali še tega ne. Imate pravico do več: vedeti, za katere podatke gre, kaj se je zgodilo in kaj bodo storili. To spletno mesto obstaja zato, da vam uveljavljanje te pravice vzame pet minut.',
    principios: [
      ['Spraševati je pravica', 'Splošna uredba o varstvu podatkov zahteva odgovor v enem mesecu in brezplačno. To ni usluga ali pritoževanje: tako določa zakon.'],
      ['Brez odvetnikov in neskončnih obrazcev', 'Jasne predloge z navedenimi členi, ki jih lahko preberete in spremenite, preden jih pošljete.'],
      ['Vaši podatki niso naš posel', 'Brez registracije, brez oglasov, brez analitike in brez shranjevanja česar koli. Kar napišete, ne zapusti vašega brskalnika.'],
      ['Odprti in navedeni viri', 'Vsaka kršitev se povezuje na izvirni vir in je prikazana v jeziku, v katerem je bila objavljena.'],
      ['Vsa Evropa', 'Ista uredba v vseh državah Unije. Spletno mesto govori več jezikov in želi govoriti še več.'],
      ['Odprta koda', 'Vsakdo lahko preveri, kako deluje, ga kopira ali izboljša.'],
    ],
    cierre: 'Več ko bo ljudi spraševalo, dražje bo organizacije stalo, če podatkov ne bodo varovale.',
  },

  criterios: {
    titulo: 'Merila',
    descripcion: 'Od kod prihajajo kršitve in e-naslovi DPO, kako so prikazani in kdo stoji za tem spletnim mestom.',
    h1: 'Merila',
    entradilla: 'Kaj objavljamo, od kod to prihaja in s kakšnimi omejitvami.',
    secciones: [
      {
        id: 'fuentes',
        h2: 'Od kod prihajajo kršitve',
        parrafos: [
          'ContactDPO: lastni zapisi o primerih, predvsem iz Španije in Francije, ki jih pišemo na podlagi uradnih izjav in medijev, s povezavo do vsakega vira. Seznamov žrtev, ki jih objavljajo kriminalci, nikoli ne uporabljamo. Če obstajajo, so na prvem mestu članki z opensecurity.es, revistacloud.com in cloudnews.tech, medijev istega upravljavca kot to spletno mesto.',
          'brechas.es: uredniški register kršitev, ki zadevajo ljudi v Španiji. Uporabljamo le dejstva (organizacija, datum, vrste podatkov in e-naslov za varstvo podatkov) in povezave; besedilo je naše in vedno navedemo izvirni zapis.',
          'Bonjour la fuite: skupnostni register kršitev, ki zadevajo ljudi v Franciji, z licenco MIT. Uporabljamo njegove podatke in povezave; besedilo je naše in vedno navedemo izvirni zapis.',
          'Have I Been Pwned: javni seznam uhajanj podatkov z vsega sveta z licenco CC BY 4.0. Izključimo tiste, ki jih označuje kot občutljive, sezname za neželeno pošto, izmišljene in umaknjene.',
          'Viri se posodobijo ob vsaki objavi nove različice spletnega mesta.',
          'Ne ti projekti ne ContactDPO niso uradni kanal za prijavo kršitev: te se prijavijo organu za varstvo podatkov.',
        ],
      },
      {
        id: 'idioma',
        h2: 'Jezik besedil',
        parrafos: [
          'Besedila Have I Been Pwned so prikazana tako, kot so objavljena. Druga napiše ContactDPO ali pa so samodejno ustvarjena iz dejstev posameznega primera. Niso prevedena, njihov jezik pa je naveden. Strani in predloge pa so prevedene.',
        ],
      },
      {
        id: 'dpd',
        h2: 'E-naslovi DPO',
        parrafos: [
          'E-naslov je »preverjen«, ko smo ga videli na spletnem mestu same organizacije, običajno v njenem pravilniku o zasebnosti. Shranimo povezavo in datum.',
          'Če ga nismo preverili, ga pa navaja zapis brechas.es, ga prikažemo z ustrezno oznako. Če ga ni, polje ostane prazno, da ga izpolnite sami.',
          'E-naslovi se spreminjajo: pred pošiljanjem preverite pravilnik o zasebnosti organizacije.',
        ],
      },
      {
        id: 'plantillas',
        h2: 'Predloge',
        parrafos: [
          'Temeljijo na Uredbi (EU) 2016/679. So zgolj v pomoč in ne nadomeščajo pravnega svetovanja.',
          'Besedilo lahko pred pošiljanjem uredite. Za to, kar pošljete, odgovarjate sami.',
        ],
      },
      {
        id: 'errores',
        h2: 'Napake',
        parrafos: [
          'Če opazite napačen podatek, e-naslov, ki ne deluje več, ali predlogo, ki bi jo bilo mogoče izboljšati, nam to sporočite prek strani Sodelujte.',
        ],
      },
      {
        id: 'responsable',
        h2: 'Kdo stoji za projektom',
        parrafos: [
          'Gre za osebni in brezplačni projekt brez sponzorjev in oglasov. Ni povezan z navedenimi organizacijami niti z organi za varstvo podatkov.',
        ],
      },
    ],
  },

  colaborar: {
    titulo: 'Sodelujte',
    descripcion: 'Kako lahko pomagate: e-naslovi DPO, prevodi, viri o kršitvah, popravki in koda.',
    h1: 'Sodelujte',
    entradilla: 'Spletno mesto se izboljša z vsakim preverjenim e-naslovom, vsakim pregledanim prevodom in vsako popravljeno napako.',
    secciones: [
      {
        id: 'dpd',
        h2: 'Predlagajte e-naslov DPO',
        parrafos: [
          'Navedite organizacijo, e-naslov in spletni naslov strani organizacije, na kateri je objavljen, običajno njenega pravilnika o zasebnosti. Brez te strani ga ne moremo označiti kot preverjenega.',
        ],
      },
      {
        id: 'traducir',
        h2: 'Prevedite ali preglejte jezik',
        parrafos: [
          'Razen španščine je spletno mesto prevedeno z umetno inteligenco. Dopisi predvsem potrebujejo pregled rojenih govorcev z znanjem varstva podatkov: to so besedila, ki jih ljudje pošiljajo podjetjem in organom. Vsak jezik je v svoji mapi v kodi, vodnik TRANSLATING.md pa pojasnjuje, kako ga pregledati ali dodati novega.',
        ],
      },
      {
        id: 'fuentes',
        h2: 'Predlagajte vir o kršitvah',
        parrafos: [
          'Iščemo javne registre kršitev po organizacijah z licenco, ki dovoljuje ponovno uporabo, in v obliki, ki jo je mogoče samodejno brati.',
        ],
      },
      {
        id: 'errores',
        h2: 'Popravite napako',
        parrafos: [
          'E-naslov, ki vrača sporočila, napačen datum, nejasen stavek: vse šteje. Priložite vir, ki to dokazuje.',
        ],
      },
      {
        id: 'codigo',
        h2: 'Izvorna koda',
        parrafos: ['Spletno mesto je odprtokodno z licenco MIT.'],
      },
    ],
    acceso: 'Repozitorij je za zdaj zaseben. Dostop omogočimo usposobljenim osebam, ki želijo pomagati pri prevodih, pravnih besedilih ali kodi, ko preverimo, da je stik resničen. Pišite nam, kdo ste, pri čem želite pomagati in kakšno je vaše uporabniško ime na GitHubu.',
    contacto: 'Pišite avtorju',
    repositorio: 'Oglejte si repozitorij',
  },

  avisoCompleto: {
    h2: 'Je obvestilo, ki ste ga prejeli, popolno?',
    intro: 'Če kršitev verjetno pomeni veliko tveganje za vas, vas mora organizacija obvestiti brez nepotrebnega odlašanja in v jasnem jeziku (člen 34 GDPR). Primerjajte sporočilo s tem seznamom.',
    debe: 'GDPR zahteva navedbo',
    obligatorio: [
      'Kaj se je zgodilo: vrsta kršitve.',
      'Na koga se obrniti: kontakt DPO ali druge kontaktne točke.',
      'Kakšne so verjetne posledice.',
      'Katere ukrepe so sprejeli ali jih bodo sprejeli za odpravo kršitve in zmanjšanje škode.',
    ],
    ademas: 'Španski organ zahteva še',
    recomendado: [
      'Kdaj se je zgodilo.',
      'Kateri osebni podatki so prizadeti.',
      'Kaj lahko storite sami, da se zaščitite.',
    ],
    cierre: 'Če kaj manjka, zahtevajte: pismo o kršitvi na tem spletnem mestu vsebuje skoraj vsa ta vprašanja. Po mnenju španskega organa se lahko nepopolno obvestilo šteje, kot da ni bilo poslano, zato ga shranite za primer pritožbe. Če ni velikega tveganja, vas morda niso dolžni obvestiti, vendar lahko vseeno vprašate.',
    enlace: 'So vas obvestili? Preverite, ali je sporočilo popolno',
  },

  filtro: {
    nav: 'Filtriraj po državi',
    todos: 'Vse države',
    buscar: 'Poišči državo',
    ninguno: 'Ni ustrezne države',
    brechas: 'Kršitve',
    empresas: 'Organizacije',
    anios: 'Vsa leta',
    riesgos: 'Vse stopnje tveganja',
    notaRiesgo: 'Tveganje je okvirno in je odvisno od najobčutljivejšega podatka v posameznem primeru: zelo visoko pri zdravstvenih ali drugih posebej varovanih podatkih ali popolnih podatkih o kartici; visoko pri številkah dokumentov, bančnih računih ali geslih; srednje pri kontaktnih podatkih; nizko, če gre samo za e-naslov. Če vir navaja svoje tveganje, prikažemo njegovo. Ne pove, koliko ljudi je prizadetih.',
    mas: 'Prikaži več',
    filtros: 'Filtri',
    limpiar: 'Počisti filtre',
    nada: 'Nič ne ustreza tem filtrom.',
    nota: 'Država izhaja iz zapisa ali spletnega naslova organizacije. Kršitve brez jasne države so pod »Vse države«.',
  },

  paginacion: {
    anterior: 'Prejšnja',
    siguiente: 'Naslednja',
    pagina: (n: number, total: number) => `Stran ${n} od ${total}`,
    titulo: (n: number) => `Nedavne kršitve, stran ${n}`,
    nav: 'Številčenje strani',
  },

  ico: {
    nombre: 'ICO (Združeno kraljestvo)',
    titulo: 'Prijave pri ICO',
    texto: (n: number) =>
      n === 1
        ? 'Ta organizacija je pri ICO, organu za varstvo podatkov Združenega kraljestva, prijavila kibernetski incident, ki je zadeval osebne podatke.'
        : `Ta organizacija je pri ICO, organu za varstvo podatkov Združenega kraljestva, prijavila kibernetske incidente (${n}), ki so zadevali osebne podatke.`,
    aviso: 'ICO objavi samo organizacijo, sektor in datume: ne navaja, kateri podatki so bili prizadeti in koliko ljudi. Prijava še ne pomeni, da je bil incident resen; DPO vprašajte, ali zadeva vas.',
    uk: 'V Združenem kraljestvu velja UK GDPR z enakimi pravicami kot GDPR. Če ne odgovorijo, se pritožba vloži pri ICO.',
    recibida: 'Prijavljeno',
    cerrada: 'ICO je zadevo zaključil',
    decision: 'Odločitev',
    ref: 'Zadeva',
    sector: 'Sektor',
    licencia: 'Vsebuje informacije javnega sektorja z licenco Open Government Licence v3.0.',
    noEncontrada: 'Te organizacije v podatkih ICO nismo našli.',
    criterio: 'ICO (Združeno kraljestvo): primeri kršitev, ki jih organizacije prijavijo britanskemu organu, objavljeni vsako četrtletje z licenco Open Government Licence v3.0. Uporabljamo samo tiste, označene kot kibernetski incident, in jih združujemo po organizacijah. Ne vsebujejo opisa niti vrst podatkov.',
  },

  marco: {
    avisoSuspendida: 'Opozorilo: ko smo preverjali, je imel ta organ začasno ustavljeno vlaganje pritožb. Preverite njegovo stran.',
    avisoLander: (enlace: string) => `V Nemčiji so za zasebna podjetja pristojni organi posameznih zveznih dežel: ${enlace}.`,
    listaLander: 'seznam organov zveznih dežel',
    idioma: 'Jezik dopisa',
    idiomaAyuda: 'Privzeto jezik spletnega mesta. Spremenite ga, če je organizacija v drugi državi.',
    entidad: 'Kje je organizacija?',
    entidadAyuda: 'Od tega je odvisno, kateri zakon navaja dopis. Če ne veste, se navede samo GDPR, ki velja v vsej EU.',
    residencia: 'Kje prebivate?',
    residenciaAyuda: 'Od tega je odvisno, pri katerem organu se lahko pritožite, če ne odgovorijo: to lahko vedno storite v svoji državi, tudi če je organizacija v drugi.',
    noSe: 'Ne vem',
    elige: 'Izberite svojo državo',
    ue: 'Evropska unija',
    eee: 'Evropski gospodarski prostor',
    otros: 'Drugo',
    fuera: 'Zunaj Evrope',
    autoridadDe: (enlace: string) => `Kopirajte ga v pritožbo pri svojem organu za varstvo podatkov: ${enlace}. Priložite svojo zahtevo in dokazilo, da ste jo poslali.`,
    tambienIco: (enlace: string) => `Ker je organizacija v Združenem kraljestvu, se lahko pritožite tudi pri organu ${enlace}.`,
    autonomicas: (lista: string) => `Pritožba zoper regionalni ali lokalni javni organ v Andaluziji, Kataloniji ali Baskiji se vloži pri organu te regije, ne pri AEPD: ${lista}.`,
    fueraAyuda: 'Če prebivate zunaj Evrope, se lahko pritožite pri organu države, v kateri je organizacija, ali države, v kateri je prišlo do kršitve.',
  },

  blf: {
    volumen: 'Prizadeti',
    subcontratista: 'Prek',
    reivindicada: 'Kršitev so si pripisali tisti, ki trdijo, da imajo podatke; organizacija je ni potrdila.',
    sensibles: 'Vključuje posebne vrste podatkov (člen 9 GDPR): zdravje, mnenja, poreklo …',
  },

  requisitos: {
    h2: 'Zahteve nekaterih nadzornih organov',
    intro:
      'Vsak organ ima svoj postopek. Te razlike smo preverili 20. decembra 2026; pred pritožbo vedno preverite stran svojega organa.',
    lista: [
      ['Madžarska, Poljska in Bolgarija', 'za spletno pritožbo zahtevajo nacionalno elektronsko identifikacijo ali podpis. Brez tega je treba uporabiti drugo pot, na primer navadno pošto: preverite njihovo stran.'],
      ['Latvija, Slovenija, Romunija in Nemčija', 'nimajo spletnega obrazca. Pritožbo vložite z obrazcem za prenos, po e-pošti ali navadni pošti ali v obliki PDF.'],
      ['Nemčija', 'za zasebna podjetja je pristojen organ posamezne zvezne dežele (Land), ne zvezni organ.'],
      ['Švedska', 'zahteva, da ste se najprej obrnili na organizacijo in počakali en mesec, kot to omogoča to spletno mesto.'],
      ['Belgija', 'ko smo preverjali, je imela začasno ustavljeno vlaganje pritožb.'],
    ],
  },

  traduccion: {
    aviso: 'Ta prevod je bil narejen z umetno inteligenco in čaka na pregled rojenega govorca.',
    revisar: 'Pomagajte ga pregledati',
    todos: 'Vsi jeziki',
  },
}

export default paginas
