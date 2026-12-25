import type { Paginas } from '../es/paginas'

const paginas: Paginas = {
  piePagina: {
    lema: 'Žiadajte vysvetlenie od toho, kto nechal uniknúť vaše osobné údaje, v ktorejkoľvek krajine Európskej únie.',
    navegacion: 'Päta stránky',
    proyecto: 'Projekt',
    fuentes: 'Zdroje',
    participa: 'Zapojte sa',
    idioma: 'Jazyk',
    autoridades: 'Úrady na ochranu údajov v EÚ',
    codigo: 'Zdrojový kód',
    codigoPronto: 'Zdrojový kód (už čoskoro)',
    proponerDpd: 'Navrhnúť e-mail zodpovednej osoby',
    creado: 'Vytvorili',
    y: 'a',
    alojamiento: 'Spolupráca na privátnom cloudovom hostingu so Stackscale.',
    cookies: 'Tento web nepoužíva súbory cookie, okrem nevyhnutných technických súborov cookie,',
    cookiesEnlace: 'ktoré môže nastaviť poskytovateľ hostingu',
    cookiesTitulo: 'Súbory cookie',
    cookiesTexto:
      'Tento web nenastavuje vlastné súbory cookie ani súbory cookie tretích strán, reklamné ani analytické. Iba sieť, ktorá web distribuuje a chráni (Cloudflare), môže vo výnimočných prípadoch použiť nevyhnutný technický súbor cookie na ochranu webu pred automatizovanými útokmi. Neslúži na vašu identifikáciu ani sledovanie, a preto vás nežiadame o súhlas.',
  },

  manifiesto: {
    titulo: 'Manifest',
    descripcion: 'Prečo tento web existuje: pýtať sa na svoje údaje je právo a nemalo by si to vyžadovať advokáta.',
    h1: 'Vaše údaje, vaše odpovede',
    entradilla:
      'Keď firma stratí vaše údaje, zvyčajne dostanete všeobecný e-mail, alebo ani to nie. Máte právo na viac: vedieť, ktorých údajov sa to týka, čo sa stalo a čo s tým urobia. Tento web existuje preto, aby vám uplatnenie tohto práva trvalo päť minút.',
    principios: [
      ['Pýtať sa je právo', 'Všeobecné nariadenie o ochrane údajov ukladá povinnosť odpovedať do mesiaca a bezplatne. Nie je to láskavosť ani sťažnosť: je to zákon.'],
      ['Bez advokátov a nekonečných formulárov', 'Zrozumiteľné šablóny s citovanými článkami, ktoré si môžete prečítať a upraviť pred odoslaním.'],
      ['Vaše údaje nie sú náš biznis', 'Bez registrácie, bez reklamy a bez profilov: počítame návštevy, nie ľudí. Čo napíšete, neopustí váš prehliadač.'],
      ['Otvorené a citované zdroje', 'Každý únik odkazuje na svoj pôvodný zdroj a zobrazuje sa v jazyku, v ktorom bol zverejnený.'],
      ['Celá Európa', 'Rovnaké nariadenie vo všetkých krajinách Únie. Web hovorí viacerými jazykmi a chce hovoriť ďalšími.'],
      ['Otvorený kód', 'Ktokoľvek si môže overiť, ako funguje, skopírovať ho alebo vylepšiť.'],
    ],
    cierre: 'Čím viac ľudí sa bude pýtať, tým drahšie subjekty vyjde, keď údaje nechránia.',
  },

  criterios: {
    titulo: 'Zásady',
    descripcion: 'Odkiaľ pochádzajú úniky a e-maily zodpovedných osôb, ako sa zobrazujú a kto stojí za týmto webom.',
    h1: 'Zásady',
    entradilla: 'Čo zverejňujeme, odkiaľ to pochádza a aké to má obmedzenia.',
    secciones: [
      {
        id: 'fuentes',
        h2: 'Odkiaľ pochádzajú úniky',
        parrafos: [
          'ContactDPO: vlastné záznamy o prípadoch, hlavne zo Španielska a Francúzska, ktoré píšeme podľa oficiálnych vyhlásení a tlače, s odkazom na každý zdroj. Zoznamy obetí zverejňované zločincami nikdy nepoužívame. Ak existujú, na prvom mieste uvádzame články z opensecurity.es, revistacloud.com a cloudnews.tech, médií toho istého prevádzkovateľa ako tento web.',
          'brechas.es: redakčný prehľad únikov, ktoré sa týkajú ľudí v Španielsku. Preberáme len fakty (organizácia, dátum, druhy údajov a e-mail pre ochranu údajov) a odkazy; text je náš a vždy uvádzame pôvodný záznam.',
          'Bonjour la fuite: spoločne vytváraný prehľad únikov, ktoré sa týkajú ľudí vo Francúzsku, pod licenciou MIT. Preberáme jeho údaje a odkazy; text je náš a vždy uvádzame pôvodný záznam.',
          'Have I Been Pwned: verejný zoznam únikov z celého sveta s licenciou CC BY 4.0. Vynechávame tie, ktoré označuje ako citlivé, spamové zoznamy, vymyslené a stiahnuté úniky.',
          'Zdroje sa aktualizujú pri každom zverejnení novej verzie webu.',
          'Tieto projekty ani ContactDPO nie sú oficiálnym miestom na oznamovanie únikov: tie sa oznamujú úradu na ochranu osobných údajov.',
        ],
      },
      {
        id: 'idioma',
        h2: 'Jazyk textov',
        parrafos: [
          'Texty z Have I Been Pwned sa zobrazujú tak, ako boli zverejnené. Ostatné píše ContactDPO alebo sa vytvárajú automaticky z faktov daného prípadu. Neprekladajú sa a uvádza sa, v akom sú jazyku. Stránky a šablóny preložené sú.',
        ],
      },
      {
        id: 'dpd',
        h2: 'E-maily zodpovedných osôb',
        parrafos: [
          'E-mail je „overený“, ak sme ho videli na webe samotného subjektu, zvyčajne v jeho zásadách ochrany osobných údajov. Uchovávame odkaz a dátum.',
          'Ak sme ho neoverili, ale uvádza ho záznam na brechas.es, zobrazíme ho s touto informáciou. Ak žiadny nie je, pole zostane prázdne, aby ste ho vyplnili sami.',
          'E-maily sa menia: pred odoslaním skontrolujte zásady ochrany osobných údajov subjektu.',
        ],
      },
      {
        id: 'plantillas',
        h2: 'Šablóny',
        parrafos: [
          'Vychádzajú z nariadenia (EÚ) 2016/679. Sú len orientačné a nenahrádzajú radu právnika.',
          'Text môžete pred odoslaním upraviť. Za to, čo odošlete, zodpovedáte vy.',
        ],
      },
      {
        id: 'errores',
        h2: 'Chyby',
        parrafos: [
          'Ak uvidíte nesprávny údaj, e-mail, ktorý už nefunguje, alebo šablónu, ktorú by bolo možné vylepšiť, dajte nám vedieť cez stránku Zapojte sa.',
        ],
      },
      {
        id: 'responsable',
        h2: 'Kto za tým stojí',
        parrafos: [
          'Ide o osobný a bezplatný projekt, bez sponzorov a reklamy. Nemá žiadny vzťah k uvedeným subjektom ani k úradom na ochranu osobných údajov.',
        ],
      },
    ],
  },

  colaborar: {
    titulo: 'Zapojte sa',
    descripcion: 'Ako pomôcť: e-maily zodpovedných osôb, preklady, zdroje únikov, opravy a kód.',
    h1: 'Zapojte sa',
    entradilla: 'Web sa zlepšuje s každým overeným e-mailom, každým skontrolovaným prekladom a každou opravenou chybou.',
    secciones: [
      {
        id: 'dpd',
        h2: 'Navrhnite e-mail zodpovednej osoby',
        parrafos: [
          'Uveďte subjekt, e-mail a adresu stránky samotného subjektu, kde sa nachádza, zvyčajne jeho zásad ochrany osobných údajov. Bez tejto stránky ho nemôžeme označiť ako overený.',
        ],
      },
      {
        id: 'traducir',
        h2: 'Preložte alebo skontrolujte jazyk',
        parrafos: [
          'Okrem španielčiny bol web preložený pomocou AI. Predovšetkým listy potrebujú kontrolu rodenými hovoriacimi so znalosťou ochrany osobných údajov: ľudia ich posielajú firmám a úradom. Každý jazyk má v kóde svoj priečinok a sprievodca TRANSLATING.md vysvetľuje, ako ho skontrolovať alebo pridať nový.',
        ],
      },
      {
        id: 'fuentes',
        h2: 'Navrhnite zdroj únikov',
        parrafos: [
          'Hľadáme verejné prehľady únikov podľa subjektov s licenciou, ktorá umožňuje opakované použitie, a v strojovo čitateľnom formáte.',
        ],
      },
      {
        id: 'errores',
        h2: 'Opravte chybu',
        parrafos: [
          'E-mail, ktorý sa vracia, nesprávny dátum, nejasná veta: počíta sa všetko. Uveďte zdroj, ktorý to dokazuje.',
        ],
      },
      {
        id: 'codigo',
        h2: 'Zdrojový kód',
        parrafos: ['Web je open source s licenciou MIT.'],
      },
    ],
    acceso: 'Repozitár je zatiaľ súkromný. Prístup dávame kvalifikovaným ľuďom, ktorí chcú pomôcť s prekladmi, právnymi textami alebo kódom, po overení, že je kontakt skutočný. Napíšte nám, kto ste, s čím chcete pomôcť a svoje používateľské meno na GitHube.',
    contacto: 'Napísať autorovi',
    repositorio: 'Zobraziť repozitár',
  },

  avisoCompleto: {
    h2: 'Je oznámenie, ktoré ste dostali, úplné?',
    intro: 'Ak pre vás únik pravdepodobne predstavuje vysoké riziko, organizácia vás musí informovať bez zbytočného odkladu a zrozumiteľne (čl. 34 GDPR). Porovnajte jej správu s týmto zoznamom.',
    debe: 'GDPR vyžaduje uviesť',
    obligatorio: [
      'Čo sa stalo: povahu porušenia.',
      'Na koho sa obrátiť: kontakt na zodpovednú osobu alebo iné kontaktné miesto.',
      'Aké sú pravdepodobné následky.',
      'Aké opatrenia prijali alebo prijmú na nápravu a zmiernenie škôd.',
    ],
    ademas: 'Španielsky úrad navyše požaduje',
    recomendado: [
      'Kedy sa to stalo.',
      'Ktorých osobných údajov sa to týka.',
      'Čo môžete urobiť na svoju ochranu.',
    ],
    cierre: 'Ak niečo chýba, vyžiadajte si to: list o porušení ochrany údajov na tomto webe sa pýta na takmer všetky tieto body. Podľa španielskeho úradu sa neúplné oznámenie môže považovať za neuskutočnené, preto si ho uschovajte pre prípad sťažnosti. Ak nehrozí vysoké riziko, nemusia byť povinní vás informovať, ale opýtať sa môžete aj tak.',
    enlace: 'Dostali ste oznámenie? Skontrolujte, či je úplné',
  },

  filtro: {
    nav: 'Filtrovať podľa krajiny',
    todos: 'Všetky krajiny',
    buscar: 'Hľadať krajinu',
    ninguno: 'Nezodpovedá žiadna krajina',
    brechas: 'Úniky',
    empresas: 'Organizácie',
    anios: 'Všetky roky',
    riesgos: 'Všetky úrovne rizika',
    notaRiesgo: 'Riziko je orientačné a závisí od najcitlivejšieho údaja v danom prípade: veľmi vysoké pri údajoch o zdraví alebo iných osobitne chránených údajoch či úplných údajoch o karte; vysoké pri číslach dokladov, bankových účtoch alebo heslách; stredné pri kontaktných údajoch; nízke, ak ide len o e-mail. Ak zdroj uvádza vlastné riziko, zobrazujeme to jeho. Nehovorí, koľkých ľudí sa prípad týka.',
    mas: 'Zobraziť ďalšie',
    filtros: 'Filtre',
    limpiar: 'Vymazať filtre',
    nada: 'Týmto filtrom nič nezodpovedá.',
    nota: 'Krajina vychádza zo záznamu alebo z webovej adresy subjektu. Úniky bez jasnej krajiny nájdete v časti „Všetky krajiny“.',
  },

  paginacion: {
    anterior: 'Predchádzajúca',
    siguiente: 'Ďalšia',
    pagina: (n: number, total: number) => `Strana ${n} z ${total}`,
    titulo: (n: number) => `Nedávne úniky, strana ${n}`,
    nav: 'Stránkovanie',
  },

  ico: {
    nombre: 'ICO (Spojené kráľovstvo)',
    titulo: 'Oznámenia pre ICO',
    texto: (n: number) =>
      n === 1
        ? 'Tento subjekt oznámil ICO, britskému úradu na ochranu osobných údajov, kybernetický bezpečnostný incident týkajúci sa osobných údajov.'
        : `Tento subjekt oznámil ICO, britskému úradu na ochranu osobných údajov, kybernetické bezpečnostné incidenty týkajúce sa osobných údajov (počet: ${n}).`,
    aviso: 'ICO zverejňuje len subjekt, odvetvie a dátumy: neuvádza, ktorých údajov sa incident týkal ani koľkých ľudí. To, že bol oznámený, neznamená, že bol závažný; opýtajte sa zodpovednej osoby, či sa vás týka.',
    uk: 'V Spojenom kráľovstve platí UK GDPR s rovnakými právami ako GDPR. Ak neodpovedia, sťažnosť sa podáva na ICO.',
    recibida: 'Oznámené',
    cerrada: 'Uzavreté úradom ICO',
    decision: 'Rozhodnutie',
    ref: 'Spis',
    sector: 'Odvetvie',
    licencia: 'Obsahuje informácie verejného sektora poskytnuté s licenciou Open Government Licence v3.0.',
    noEncontrada: 'Tento subjekt sme v údajoch ICO nenašli.',
    criterio: 'ICO (Spojené kráľovstvo): prípady únikov, ktoré organizácie oznamujú britskému úradu, zverejňované štvrťročne s licenciou Open Government Licence v3.0. Používame len tie, ktoré sú označené ako kybernetický bezpečnostný incident, a zoskupujeme ich podľa subjektu. Neobsahujú opis ani typy údajov.',
  },

  marco: {
    avisoSuspendida: 'Upozornenie: keď sme to overovali, mal tento úrad dočasne pozastavené podávanie sťažností. Skontrolujte jeho stránku.',
    avisoLander: (enlace: string) => `V Nemecku dohliada na súkromné firmy úrad každej spolkovej krajiny: ${enlace}.`,
    listaLander: 'zoznam úradov spolkových krajín',
    idioma: 'Jazyk listu',
    idiomaAyuda: 'Predvolene jazyk webu. Zmeňte ho, ak je subjekt v inej krajine.',
    entidad: 'Kde sa subjekt nachádza?',
    entidadAyuda: 'Rozhoduje o tom, aký predpis list cituje. Ak to neviete, cituje sa len GDPR, ktoré platí v celej EÚ.',
    residencia: 'Kde bývate?',
    residenciaAyuda: 'Rozhoduje o tom, ktorému úradu môžete podať sťažnosť, ak neodpovedia: vždy to môžete urobiť vo svojej krajine, aj keď je subjekt v inej.',
    noSe: 'Neviem',
    elige: 'Vyberte svoju krajinu',
    ue: 'Európska únia',
    eee: 'Európsky hospodársky priestor',
    otros: 'Ostatné',
    fuera: 'Mimo Európy',
    autoridadDe: (enlace: string) => `Skopírujte ho do sťažnosti pre svoj úrad na ochranu osobných údajov: ${enlace}. Priložte svoju žiadosť a doklad o jej odoslaní.`,
    tambienIco: (enlace: string) => `Keďže je subjekt v Spojenom kráľovstve, môžete podať sťažnosť aj na: ${enlace}.`,
    autonomicas: (lista: string) => `Sťažnosť na regionálny alebo miestny verejný subjekt v Andalúzii, Katalánsku alebo Baskicku sa podáva na úrade daného regiónu, nie na AEPD: ${lista}.`,
    fueraAyuda: 'Ak bývate mimo Európy, môžete podať sťažnosť úradu krajiny, v ktorej sa subjekt nachádza, alebo krajiny, v ktorej došlo k porušeniu.',
  },

  blf: {
    volumen: 'Dotknutých osôb',
    subcontratista: 'Prostredníctvom',
    reivindicada: 'Únik si pripisujú tí, ktorí tvrdia, že majú údaje; subjekt ho nepotvrdil.',
    sensibles: 'Zahŕňa osobitné kategórie údajov (čl. 9 GDPR): zdravie, názory, pôvod…',
  },

  requisitos: {
    h2: 'Požiadavky niektorých úradov',
    intro:
      'Každý úrad má vlastný postup. Tieto rozdiely sme overili 20. decembra 2026; pred podaním sťažnosti vždy skontrolujte stránku svojho úradu.',
    lista: [
      ['Maďarsko, Poľsko a Bulharsko', 'na podanie sťažnosti cez internet vyžadujú vnútroštátnu elektronickú identifikáciu alebo podpis. Bez nich treba použiť inú cestu, napríklad poštu: skontrolujte ich stránku.'],
      ['Lotyšsko, Slovinsko, Rumunsko a Nemecko', 'nemajú webový formulár. Sťažnosť sa podáva pomocou dokumentu na stiahnutie, e-mailom alebo poštou, alebo v súbore PDF.'],
      ['Nemecko', 'na súkromné firmy dohliada úrad každej spolkovej krajiny (Land), nie spolkový úrad.'],
      ['Švédsko', 'vyžaduje, aby ste sa najprv obrátili na subjekt a počkali mesiac, ako to robí tento web.'],
      ['Belgicko', 'keď sme to overovali, malo dočasne pozastavené podávanie sťažností.'],
    ],
  },

  traduccion: {
    aviso: 'Tento preklad bol vytvorený pomocou AI a čaká na kontrolu rodeným hovoriacim.',
    revisar: 'Pomôžte ho skontrolovať',
    todos: 'Všetky jazyky',
  },
}

export default paginas
