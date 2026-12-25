import type { Paginas } from '../es/paginas'

const paginas: Paginas = {
  piePagina: {
    lema: 'Žádejte vysvětlení od toho, kdo nechal uniknout vaše osobní údaje, v kterékoli zemi Evropské unie.',
    navegacion: 'Zápatí',
    proyecto: 'Projekt',
    fuentes: 'Zdroje',
    participa: 'Zapojte se',
    idioma: 'Jazyk',
    autoridades: 'Úřady pro ochranu údajů v EU',
    codigo: 'Zdrojový kód',
    codigoPronto: 'Zdrojový kód (již brzy)',
    proponerDpd: 'Navrhnout e-mail pověřence',
    creado: 'Vytvořili',
    y: 'a',
    alojamiento: 'Spolupráce na privátním cloudovém hostingu se Stackscale.',
    cookies: 'Tento web nepoužívá cookies, kromě nezbytných technických cookies,',
    cookiesEnlace: 'které může nastavit poskytovatel hostingu',
    cookiesTitulo: 'Cookies',
    cookiesTexto:
      'Tento web nenastavuje vlastní cookies ani cookies třetích stran, reklamní ani analytické. Pouze síť, která web distribuuje a chrání (Cloudflare), může ve výjimečných případech použít nezbytnou technickou cookie k ochraně webu před automatizovanými útoky. Neslouží k vaší identifikaci ani ke sledování, a proto vás nežádáme o souhlas.',
  },

  manifiesto: {
    titulo: 'Manifest',
    descripcion: 'Proč tento web existuje: ptát se na své údaje je právo a nemělo by to vyžadovat advokáta.',
    h1: 'Vaše údaje, vaše odpovědi',
    entradilla:
      'Když firma ztratí vaše údaje, obvykle dostanete obecný e-mail, nebo ani to ne. Máte právo na víc: vědět, kterých údajů se to týká, co se stalo a co s tím udělají. Tento web existuje proto, aby vám uplatnění tohoto práva zabralo pět minut.',
    principios: [
      ['Ptát se je právo', 'Obecné nařízení o ochraně osobních údajů ukládá povinnost odpovědět do měsíce a zdarma. Není to laskavost ani stížnost: je to zákon.'],
      ['Bez advokátů a nekonečných formulářů', 'Srozumitelné šablony s citovanými články, které si můžete přečíst a upravit před odesláním.'],
      ['Vaše údaje nejsou náš byznys', 'Bez registrace, bez reklamy a bez profilů: počítáme návštěvy, ne lidi. Co napíšete, neopustí váš prohlížeč.'],
      ['Otevřené a citované zdroje', 'Každý únik odkazuje na svůj původní zdroj a zobrazuje se v jazyce, ve kterém byl zveřejněn.'],
      ['Celá Evropa', 'Stejné nařízení ve všech zemích Unie. Web mluví několika jazyky a chce mluvit dalšími.'],
      ['Otevřený kód', 'Kdokoli si může ověřit, jak funguje, zkopírovat ho nebo vylepšit.'],
    ],
    cierre: 'Čím víc lidí se bude ptát, tím dráž subjekty vyjde, když údaje nechrání.',
  },

  criterios: {
    titulo: 'Zásady',
    descripcion: 'Odkud pocházejí úniky a e-maily pověřenců, jak se zobrazují a kdo za tímto webem stojí.',
    h1: 'Zásady',
    entradilla: 'Co zveřejňujeme, odkud to pochází a jaká to má omezení.',
    secciones: [
      {
        id: 'fuentes',
        h2: 'Odkud pocházejí úniky',
        parrafos: [
          'ContactDPO: vlastní záznamy o případech, hlavně ze Španělska a Francie, které píšeme podle oficiálních prohlášení a tisku, s odkazem na každý zdroj. Seznamy obětí zveřejňované zločinci nikdy nepoužíváme. Pokud existují, uvádíme na prvním místě články z opensecurity.es, revistacloud.com a cloudnews.tech, médií stejného provozovatele jako tento web.',
          'brechas.es: redakční přehled úniků, které se týkají lidí ve Španělsku. Přebíráme jen fakta (organizace, datum, druhy údajů a e-mail pro ochranu údajů) a odkazy; text je náš a vždy uvádíme původní záznam.',
          'Bonjour la fuite: společně vytvářený přehled úniků, které se týkají lidí ve Francii, pod licencí MIT. Přebíráme jeho údaje a odkazy; text je náš a vždy uvádíme původní záznam.',
          'Have I Been Pwned: veřejný seznam úniků z celého světa s licencí CC BY 4.0. Vynecháváme ty, které označuje jako citlivé, spamové seznamy, vymyšlené a stažené úniky.',
          'Zdroje se aktualizují při každém zveřejnění nové verze webu.',
          'Tyto projekty ani ContactDPO nejsou oficiálním místem pro ohlašování úniků: ta se podávají u úřadu pro ochranu osobních údajů.',
        ],
      },
      {
        id: 'idioma',
        h2: 'Jazyk textů',
        parrafos: [
          'Texty z Have I Been Pwned se zobrazují tak, jak byly zveřejněny. Ostatní píše ContactDPO nebo se vytvářejí automaticky z faktů daného případu. Nepřekládají se a je uvedeno, v jakém jsou jazyce. Stránky a šablony přeložené jsou.',
        ],
      },
      {
        id: 'dpd',
        h2: 'E-maily pověřenců',
        parrafos: [
          'E-mail je „ověřený“, pokud jsme ho viděli na webu samotného subjektu, obvykle v jeho zásadách ochrany osobních údajů. Uchováváme odkaz a datum.',
          'Pokud jsme ho neověřili, ale uvádí ho záznam na brechas.es, zobrazíme ho s touto informací. Pokud žádný není, pole zůstane prázdné, abyste ho vyplnili sami.',
          'E-maily se mění: před odesláním zkontrolujte zásady ochrany osobních údajů subjektu.',
        ],
      },
      {
        id: 'plantillas',
        h2: 'Šablony',
        parrafos: [
          'Vycházejí z nařízení (EU) 2016/679. Jsou pouze orientační a nenahrazují radu právníka.',
          'Text můžete před odesláním upravit. Za to, co odešlete, odpovídáte vy.',
        ],
      },
      {
        id: 'errores',
        h2: 'Chyby',
        parrafos: [
          'Pokud uvidíte nesprávný údaj, e-mail, který už nefunguje, nebo šablonu, kterou by šlo vylepšit, dejte nám vědět přes stránku Zapojte se.',
        ],
      },
      {
        id: 'responsable',
        h2: 'Kdo za tím stojí',
        parrafos: [
          'Jde o osobní a bezplatný projekt, bez sponzorů a reklamy. Nemá žádný vztah k uvedeným subjektům ani k úřadům pro ochranu osobních údajů.',
        ],
      },
    ],
  },

  colaborar: {
    titulo: 'Zapojte se',
    descripcion: 'Jak pomoci: e-maily pověřenců, překlady, zdroje úniků, opravy a kód.',
    h1: 'Zapojte se',
    entradilla: 'Web se zlepšuje s každým ověřeným e-mailem, každým zkontrolovaným překladem a každou opravenou chybou.',
    secciones: [
      {
        id: 'dpd',
        h2: 'Navrhněte e-mail pověřence',
        parrafos: [
          'Uveďte subjekt, e-mail a adresu stránky samotného subjektu, kde je uveden, obvykle jeho zásad ochrany osobních údajů. Bez této stránky ho nemůžeme označit jako ověřený.',
        ],
      },
      {
        id: 'traducir',
        h2: 'Přeložte nebo zkontrolujte jazyk',
        parrafos: [
          'Kromě španělštiny byl web přeložen pomocí AI. Především dopisy potřebují kontrolu rodilými mluvčími se znalostí ochrany osobních údajů: lidé je posílají firmám a úřadům. Každý jazyk má v kódu svou složku a průvodce TRANSLATING.md vysvětluje, jak ho zkontrolovat nebo přidat nový.',
        ],
      },
      {
        id: 'fuentes',
        h2: 'Navrhněte zdroj úniků',
        parrafos: [
          'Hledáme veřejné přehledy úniků podle subjektů s licencí, která umožňuje opakované použití, a ve strojově čitelném formátu.',
        ],
      },
      {
        id: 'errores',
        h2: 'Opravte chybu',
        parrafos: [
          'E-mail, který se vrací, chybné datum, nejasná věta: počítá se všechno. Uveďte zdroj, který to dokládá.',
        ],
      },
      {
        id: 'codigo',
        h2: 'Zdrojový kód',
        parrafos: ['Web je open source s licencí MIT.'],
      },
    ],
    acceso: 'Repozitář je prozatím soukromý. Přístup dáváme kvalifikovaným lidem, kteří chtějí pomoci s překlady, právními texty nebo kódem, poté co ověříme, že je kontakt skutečný. Napište nám, kdo jste, s čím chcete pomoci a své uživatelské jméno na GitHubu.',
    contacto: 'Napsat autorovi',
    repositorio: 'Zobrazit repozitář',
  },

  avisoCompleto: {
    h2: 'Je oznámení, které jste dostali, úplné?',
    intro: 'Pokud pro vás únik pravděpodobně představuje vysoké riziko, musí vás organizace informovat bez zbytečného odkladu a srozumitelně (čl. 34 GDPR). Porovnejte její zprávu s tímto seznamem.',
    debe: 'GDPR vyžaduje uvést',
    obligatorio: [
      'Co se stalo: povahu porušení.',
      'Na koho se obrátit: kontakt na pověřence nebo jiné kontaktní místo.',
      'Jaké jsou pravděpodobné důsledky.',
      'Jaká opatření byla přijata nebo se chystají k nápravě a zmírnění škod.',
    ],
    ademas: 'Španělský úřad navíc požaduje',
    recomendado: [
      'Kdy k tomu došlo.',
      'Kterých osobních údajů se to týká.',
      'Co můžete udělat pro svou ochranu.',
    ],
    cierre: 'Pokud něco chybí, vyžádejte si to: dopis o porušení zabezpečení na tomto webu se ptá na téměř všechny tyto body. Podle španělského úřadu může být neúplné oznámení považováno za neučiněné, proto si je uschovejte pro případ stížnosti. Pokud nehrozí vysoké riziko, nemusí mít organizace povinnost vás informovat, ale zeptat se můžete i tak.',
    enlace: 'Dostali jste oznámení? Zkontrolujte, zda je úplné',
  },

  filtro: {
    nav: 'Filtrovat podle země',
    todos: 'Všechny země',
    buscar: 'Hledat zemi',
    ninguno: 'Žádná země neodpovídá',
    brechas: 'Úniky',
    empresas: 'Organizace',
    anios: 'Všechny roky',
    riesgos: 'Všechny úrovně rizika',
    notaRiesgo: 'Riziko je orientační a závisí na nejcitlivějším údaji v daném případu: velmi vysoké u údajů o zdraví nebo jiných zvlášť chráněných údajů či úplných údajů o kartě; vysoké u čísel dokladů, bankovních účtů nebo hesel; střední u kontaktních údajů; nízké, pokud jde jen o e-mail. Pokud zdroj uvádí vlastní riziko, zobrazujeme to jeho. Neříká, kolika lidí se případ týká.',
    mas: 'Zobrazit další',
    filtros: 'Filtry',
    limpiar: 'Vymazat filtry',
    nada: 'Těmto filtrům nic neodpovídá.',
    nota: 'Země vychází ze záznamu nebo z webové adresy subjektu. Úniky bez jasné země najdete ve „Všechny země“.',
  },

  paginacion: {
    anterior: 'Předchozí',
    siguiente: 'Další',
    pagina: (n: number, total: number) => `Stránka ${n} z ${total}`,
    titulo: (n: number) => `Nedávné úniky, stránka ${n}`,
    nav: 'Stránkování',
  },

  ico: {
    nombre: 'ICO (Spojené království)',
    titulo: 'Ohlášení u ICO',
    texto: (n: number) =>
      n === 1
        ? 'Tento subjekt ohlásil ICO, britskému úřadu pro ochranu osobních údajů, kybernetický bezpečnostní incident týkající se osobních údajů.'
        : `Tento subjekt ohlásil ICO, britskému úřadu pro ochranu osobních údajů, kybernetické bezpečnostní incidenty týkající se osobních údajů (počet: ${n}).`,
    aviso: 'ICO zveřejňuje jen subjekt, odvětví a data: neuvádí, kterých údajů se incident týkal ani kolika lidí. To, že byl ohlášen, neznamená, že byl závažný; zeptejte se pověřence, zda se vás týká.',
    uk: 'Ve Spojeném království platí UK GDPR se stejnými právy jako GDPR. Pokud neodpoví, stížnost se podává u ICO.',
    recibida: 'Ohlášeno',
    cerrada: 'Uzavřeno ICO',
    decision: 'Rozhodnutí',
    ref: 'Spis',
    sector: 'Odvětví',
    licencia: 'Obsahuje informace veřejného sektoru poskytnuté s licencí Open Government Licence v3.0.',
    noEncontrada: 'Tento subjekt jsme v údajích ICO nenašli.',
    criterio: 'ICO (Spojené království): případy úniků, které organizace ohlašují britskému úřadu, zveřejňované čtvrtletně s licencí Open Government Licence v3.0. Používáme jen ty, které jsou označené jako kybernetický bezpečnostní incident, a seskupujeme je podle subjektu. Neobsahují popis ani typy údajů.',
  },

  marco: {
    avisoSuspendida: 'Upozornění: když jsme to ověřovali, měl tento úřad dočasně pozastavené podávání stížností. Zkontrolujte jeho stránku.',
    avisoLander: (enlace: string) => `V Německu dohlíží na soukromé firmy úřad každé spolkové země: ${enlace}.`,
    listaLander: 'seznam úřadů spolkových zemí',
    idioma: 'Jazyk dopisu',
    idiomaAyuda: 'Ve výchozím nastavení jazyk webu. Změňte ho, pokud je subjekt v jiné zemi.',
    entidad: 'Kde se subjekt nachází?',
    entidadAyuda: 'Rozhoduje o tom, jaký předpis dopis cituje. Pokud to nevíte, cituje se jen GDPR, které platí v celé EU.',
    residencia: 'Kde bydlíte?',
    residenciaAyuda: 'Rozhoduje o tom, u kterého úřadu můžete podat stížnost, pokud neodpoví: vždy to můžete udělat ve své zemi, i když je subjekt v jiné.',
    noSe: 'Nevím',
    elige: 'Vyberte svou zemi',
    ue: 'Evropská unie',
    eee: 'Evropský hospodářský prostor',
    otros: 'Ostatní',
    fuera: 'Mimo Evropu',
    autoridadDe: (enlace: string) => `Zkopírujte ho do stížnosti u svého úřadu pro ochranu osobních údajů: ${enlace}. Přiložte svou žádost a doklad o jejím odeslání.`,
    tambienIco: (enlace: string) => `Protože je subjekt ve Spojeném království, můžete podat stížnost také u ${enlace}.`,
    autonomicas: (lista: string) => `Stížnost na regionální nebo místní veřejný subjekt v Andalusii, Katalánsku nebo Baskicku se podává u úřadu daného regionu, nikoli u AEPD: ${lista}.`,
    fueraAyuda: 'Pokud bydlíte mimo Evropu, můžete podat stížnost u úřadu země, kde se subjekt nachází, nebo země, kde k porušení došlo.',
  },

  blf: {
    volumen: 'Dotčených osob',
    subcontratista: 'Prostřednictvím',
    reivindicada: 'Únik si připisují ti, kdo tvrdí, že údaje mají; subjekt ho nepotvrdil.',
    sensibles: 'Zahrnuje zvláštní kategorie údajů (čl. 9 GDPR): zdraví, názory, původ…',
  },

  requisitos: {
    h2: 'Požadavky některých úřadů',
    intro:
      'Každý úřad má vlastní postup. Tyto rozdíly jsme ověřili 20. prosince 2026; před podáním stížnosti vždy zkontrolujte stránku svého úřadu.',
    lista: [
      ['Maďarsko, Polsko a Bulharsko', 'pro podání stížnosti přes internet vyžadují vnitrostátní elektronickou identifikaci nebo podpis. Bez nich je třeba použít jinou cestu, například poštu: zkontrolujte jejich stránku.'],
      ['Lotyšsko, Slovinsko, Rumunsko a Německo', 'nemají webový formulář. Stížnost se podává pomocí dokumentu ke stažení, e-mailem nebo poštou, nebo v souboru PDF.'],
      ['Německo', 'na soukromé firmy dohlíží úřad každé spolkové země (Land), nikoli spolkový úřad.'],
      ['Švédsko', 'vyžaduje, abyste se nejprve obrátili na subjekt a počkali měsíc, jak to dělá tento web.'],
      ['Belgie', 'když jsme to ověřovali, měla dočasně pozastavené podávání stížností.'],
    ],
  },

  traduccion: {
    aviso: 'Tento překlad byl vytvořen pomocí AI a čeká na kontrolu rodilým mluvčím.',
    revisar: 'Pomozte ho zkontrolovat',
    todos: 'Všechny jazyky',
  },
}

export default paginas
