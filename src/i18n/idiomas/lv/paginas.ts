import type { Paginas } from '../es/paginas'

/** Latviešu valodā skaitļiem, kas beidzas ar 1 (izņemot 11), lieto vienskaitli. */
const vienskaitlis = (n: number) => n % 10 === 1 && n % 100 !== 11

const paginas: Paginas = {
  piePagina: {
    lema: 'Pieprasi paskaidrojumu no tiem, kas nopludināja tavus personas datus, jebkurā Eiropas Savienības valstī.',
    navegacion: 'Kājene',
    proyecto: 'Projekts',
    fuentes: 'Avoti',
    participa: 'Piedalies',
    idioma: 'Valoda',
    autoridades: 'ES iestādes',
    codigo: 'Pirmkods',
    codigoPronto: 'Pirmkods (drīzumā)',
    proponerDpd: 'Ieteikt DAS e-pastu',
    creado: 'Autori:',
    y: 'un',
    alojamiento: 'Sadarbība privātā mākoņa mitināšanā ar Stackscale.',
    cookies: 'Šī vietne neizmanto sīkdatnes, izņemot obligāti nepieciešamās tehniskās sīkdatnes,',
    cookiesEnlace: 'ko var iestatīt mitināšanas pakalpojuma sniedzējs',
    cookiesTitulo: 'Sīkdatnes',
    cookiesTexto:
      'Šī vietne neiestata ne savas, ne trešo pušu sīkdatnes, ne reklāmas, ne analītikas sīkdatnes. Tikai tīkls, kas izplata un aizsargā vietni (Cloudflare), dažkārt var izmantot obligāti nepieciešamu tehnisku sīkdatni, lai aizsargātu vietni pret automatizētiem uzbrukumiem. Tā netiek izmantota, lai tevi identificētu vai izsekotu, tāpēc mēs neprasām tavu piekrišanu.',
  },

  manifiesto: {
    titulo: 'Manifests',
    descripcion: 'Kāpēc šī vietne pastāv: jautāt par saviem datiem ir tiesības, un tam nevajadzētu būt nepieciešamam juristam.',
    h1: 'Tavi dati, tavas atbildes',
    entradilla:
      'Kad uzņēmums pazaudē tavus datus, parasti saņem vispārīgu e-pastu, ja vispār kaut ko. Tev ir tiesības uz vairāk: zināt, kurus datus, kas notika un ko organizācija darīs. Šī vietne pastāv, lai šo tiesību īstenošana tev aizņemtu piecas minūtes.',
    principios: [
      ['Jautāt ir tiesības', 'Vispārīgā datu aizsardzības regula prasa atbildēt viena mēneša laikā un bez maksas. Tā nav laipnība un nav sūdzība: tā ir likuma prasība.'],
      ['Bez juristiem un bezgalīgām veidlapām', 'Skaidras veidnes ar atsaucēm uz pantiem, ko vari izlasīt un mainīt pirms nosūtīšanas.'],
      ['Tavi dati nav mūsu bizness', 'Bez reģistrācijas, bez reklāmām un bez profiliem: mēs skaitām apmeklējumus, nevis cilvēkus. Tas, ko ieraksti, nepamet tavu pārlūku.'],
      ['Atklāti un citēti avoti', 'Katram pārkāpumam ir saite uz sākotnējo avotu, un tas tiek parādīts valodā, kurā tika publicēts.'],
      ['Visa Eiropa', 'Viena un tā pati regula visās ES valstīs. Vietne runā vairākās valodās un vēlas runāt vēl vairākās.'],
      ['Atvērtais pirmkods', 'Ikviens var pārbaudīt, kā tā darbojas, to kopēt vai uzlabot.'],
    ],
    cierre: 'Jo vairāk cilvēku jautā, jo dārgāk organizācijām izmaksā datu neaizsargāšana.',
  },

  criterios: {
    titulo: 'Kritēriji',
    descripcion: 'No kurienes nāk pārkāpumi un DAS e-pasti, kā tie tiek parādīti un kas ir šīs vietnes autors.',
    h1: 'Kritēriji',
    entradilla: 'Ko mēs publicējam, no kurienes tas nāk un kādas ir tā robežas.',
    secciones: [
      {
        id: 'fuentes',
        h2: 'No kurienes nāk pārkāpumi',
        parrafos: [
          'ContactDPO: mūsu pašu apraksti par gadījumiem, galvenokārt no Spānijas un Francijas, kas rakstīti, izmantojot oficiālus paziņojumus un presi, ar saiti uz katru avotu. Mēs nekad neizmantojam noziedznieku publicētos upuru sarakstus. Ja tādi ir, vispirms norādām rakstus no opensecurity.es, revistacloud.com un cloudnews.tech; par šiem medijiem atbild tā pati persona, kas par šo vietni.',
          'brechas.es: redakcionāls reģistrs ar pārkāpumiem, kas skar cilvēkus Spānijā. Mēs izmantojam tikai faktus (organizācija, datums, datu veidi un datu aizsardzības e-pasts) un saites; teksts ir mūsu, un mēs vienmēr norādām sākotnējo paziņojumu.',
          'Bonjour la fuite: kopīgi veidots reģistrs ar pārkāpumiem, kas skar cilvēkus Francijā, ar MIT licenci. Mēs izmantojam tā datus un saites; teksts ir mūsu, un mēs vienmēr norādām sākotnējo paziņojumu.',
          'Have I Been Pwned: publisks datu noplūžu saraksts no visas pasaules ar licenci CC BY 4.0. Mēs izslēdzam tās noplūdes, ko tas atzīmē kā sensitīvas, surogātpasta sarakstus, kā arī izdomātas un atsauktas noplūdes.',
          'Avoti tiek atjaunināti ikreiz, kad tiek publicēta jauna vietnes versija.',
          'Ne šie projekti, ne ContactDPO nav oficiāls kanāls pārkāpumu paziņošanai: to dara datu aizsardzības iestādē.',
        ],
      },
      {
        id: 'idioma',
        h2: 'Tekstu valoda',
        parrafos: [
          'Have I Been Pwned teksti tiek parādīti tā, kā tie publicēti. Pārējos raksta ContactDPO vai tie tiek automātiski izveidoti no katra gadījuma faktiem. Tie netiek tulkoti, un ir norādīta to valoda. Lapas un veidnes ir tulkotas.',
        ],
      },
      {
        id: 'dpd',
        h2: 'DAS e-pasti',
        parrafos: [
          'E-pasts ir “pārbaudīts”, ja esam to redzējuši pašas organizācijas tīmekļa vietnē, parasti tās privātuma politikā. Mēs saglabājam saiti un datumu.',
          'Ja neesam to pārbaudījuši, bet brechas.es paziņojumā tas ir norādīts, mēs to parādām un par to informējam. Ja e-pasta nav, lauks paliek tukšs, lai tu to aizpildītu.',
          'E-pasti mainās: pirms sūtīšanas pārbaudi organizācijas privātuma politiku.',
        ],
      },
      {
        id: 'plantillas',
        h2: 'Veidnes',
        parrafos: [
          'Tās balstās uz Regulu (ES) 2016/679. Tās ir orientējošas un neaizstāj juridisku konsultāciju.',
          'Pirms nosūtīšanas vari tekstu rediģēt. Par to, ko nosūti, atbildība ir tava.',
        ],
      },
      {
        id: 'errores',
        h2: 'Kļūdas',
        parrafos: ['Ja pamani nepareizus datus, e-pastu, kas vairs nedarbojas, vai veidni, ko varētu uzlabot, paziņo mums lapā “Piedalies”.'],
      },
      {
        id: 'responsable',
        h2: 'Kas ir autors',
        parrafos: [
          'Tas ir bezmaksas personīgs projekts bez sponsoriem un reklāmām. Tam nav nekādas saistības ar sarakstā minētajām organizācijām vai datu aizsardzības iestādēm.',
        ],
      },
    ],
  },

  colaborar: {
    titulo: 'Piedalies',
    descripcion: 'Kā palīdzēt: DAS e-pasti, tulkojumi, pārkāpumu avoti, labojumi un kods.',
    h1: 'Piedalies',
    entradilla: 'Vietne kļūst labāka ar katru pārbaudītu e-pastu, katru pārskatītu tulkojumu un katru izlabotu kļūdu.',
    secciones: [
      {
        id: 'dpd',
        h2: 'Iesaki DAS e-pastu',
        parrafos: [
          'Norādi organizāciju, e-pastu un tās organizācijas lapas adresi, kurā tas redzams, parasti privātuma politiku. Bez šīs lapas mēs nevaram to atzīmēt kā pārbaudītu.',
        ],
      },
      {
        id: 'traducir',
        h2: 'Tulko vai pārskati valodu',
        parrafos: [
          'Izņemot spāņu valodu, vietne ir tulkota ar mākslīgo intelektu. Vispirms vēstulēm vajadzīga pārskatīšana, ko veic dzimtās valodas runātāji ar zināšanām datu aizsardzībā: cilvēki tās sūta organizācijām un iestādēm. Katra valoda ir atsevišķa mape kodā, un rokasgrāmata TRANSLATING.md paskaidro, kā to pārskatīt vai pievienot jaunu.',
        ],
      },
      {
        id: 'fuentes',
        h2: 'Iesaki pārkāpumu avotu',
        parrafos: ['Mēs meklējam publiskus pārkāpumu reģistrus pa organizācijām, kuru licence atļauj atkalizmantošanu un kuru formāts ir mašīnlasāms.'],
      },
      {
        id: 'errores',
        h2: 'Izlabo kļūdu',
        parrafos: ['E-pasts, kas atgriežas, nepareizs datums, neskaidrs teikums: viss ir svarīgi. Pievieno avotu, kas to pierāda.'],
      },
      {
        id: 'codigo',
        h2: 'Pirmkods',
        parrafos: ['Vietnei ir atvērtais pirmkods ar MIT licenci.'],
      },
    ],
    acceso: 'Pagaidām repozitorijs ir privāts. Piekļuvi dodam kvalificētiem cilvēkiem, kuri vēlas palīdzēt ar tulkojumiem, juridiskiem tekstiem vai kodu, kad esam pārbaudījuši, ka saziņa ir īsta. Uzraksti mums, kas tu esi, ar ko vēlies palīdzēt un kāds ir tavs GitHub lietotājvārds.',
    contacto: 'Sazināties ar autoru',
    repositorio: 'Skatīt repozitoriju',
  },

  avisoCompleto: {
    h2: 'Vai saņemtais paziņojums ir pilnīgs?',
    intro: 'Ja pārkāpums jums varētu radīt augstu risku, organizācijai par to jāpaziņo bez nepamatotas kavēšanās un skaidrā valodā (VDAR 34. pants). Salīdziniet ziņojumu ar šo sarakstu.',
    debe: 'VDAR prasa norādīt',
    obligatorio: [
      'Kas noticis: pārkāpuma raksturu.',
      'Kam jautāt: DAS vai cita kontaktpunkta kontaktinformāciju.',
      'Kādas ir iespējamās sekas.',
      'Kādi pasākumi veikti vai plānoti, lai novērstu pārkāpumu un mazinātu kaitējumu.',
    ],
    ademas: 'Spānijas iestāde prasa arī',
    recomendado: [
      'Kad tas notika.',
      'Kuri personas dati ir skarti.',
      'Ko varat darīt, lai sevi pasargātu.',
    ],
    cierre: 'Ja kaut kā trūkst, pieprasiet to: šīs vietnes vēstulē par pārkāpumu ir jautājumi par gandrīz visiem šiem punktiem. Pēc Spānijas iestādes domām, nepilnīgu paziņojumu var uzskatīt par nesniegtu, tāpēc saglabājiet to gadījumam, ja būs jāiesniedz sūdzība. Ja augsta riska nav, viņiem var nebūt pienākuma jūs informēt, taču jautāt varat tik un tā.',
    enlace: 'Vai jums paziņoja? Pārbaudiet, vai ziņojums ir pilnīgs',
  },

  filtro: {
    nav: 'Filtrēt pēc valsts',
    todos: 'Visas valstis',
    buscar: 'Meklēt valsti',
    ninguno: 'Neviena valsts neatbilst',
    brechas: 'Pārkāpumi',
    empresas: 'Organizācijas',
    anios: 'Visi gadi',
    riesgos: 'Visi riska līmeņi',
    notaRiesgo: 'Risks ir orientējošs un ir atkarīgs no jutīgākajiem datiem katrā gadījumā: ļoti augsts, ja ir veselības vai citi īpaši aizsargāti dati vai pilni kartes dati; augsts, ja ir dokumentu numuri, bankas konti vai paroles; vidējs, ja ir kontaktinformācija; zems, ja ir tikai e-pasta adrese. Ja avots norāda savu riska līmeni, rādām to. Tas neliecina par to, cik cilvēku ir skarti.',
    mas: 'Rādīt vairāk',
    filtros: 'Filtri',
    limpiar: 'Notīrīt filtrus',
    nada: 'Šiem filtriem nekas neatbilst.',
    nota: 'Valsts noteikta pēc ieraksta vai organizācijas tīmekļa adreses. Pārkāpumi bez skaidras valsts ir sadaļā “Visas valstis”.',
  },

  paginacion: {
    anterior: 'Iepriekšējā',
    siguiente: 'Nākamā',
    pagina: (n: number, total: number) => `${n}. lapa no ${total}`,
    titulo: (n: number) => `Jaunākie pārkāpumi, ${n}. lapa`,
    nav: 'Lapošana',
  },

  ico: {
    nombre: 'ICO (Apvienotā Karaliste)',
    titulo: 'Paziņojumi ICO',
    texto: (n: number) =>
      `Šī organizācija ziņoja ICO, Apvienotās Karalistes datu aizsardzības iestādei, par ${n === 1 ? 'kiberdrošības incidentu' : vienskaitlis(n) ? `${n} kiberdrošības incidentu` : `${n} kiberdrošības incidentiem`} ar personas datiem.`,
    aviso: 'ICO publicē tikai organizāciju, nozari un datumus: tas nenorāda, kuri dati tika skarti un cik cilvēku. Paziņošana nenozīmē, ka pārkāpums bija nopietns; pajautā DAS, vai tas skar tevi.',
    uk: 'Apvienotajā Karalistē piemēro UK GDPR, kas paredz tās pašas tiesības kā ES VDAR. Ja atbildes nav, iesniedz sūdzību ICO.',
    recibida: 'Paziņots',
    cerrada: 'ICO slēdza',
    decision: 'Lēmums',
    ref: 'Lieta',
    sector: 'Nozare',
    licencia: 'Satur publiskā sektora informāciju, kas licencēta saskaņā ar Open Government Licence v3.0.',
    noEncontrada: 'Mēs neatradām šo organizāciju ICO datos.',
    criterio: 'ICO (Apvienotā Karaliste): pārkāpumu gadījumi, par kuriem organizācijas ziņo Apvienotās Karalistes iestādei un kuri tiek publicēti reizi ceturksnī ar Open Government Licence v3.0. Mēs izmantojam tikai tos, kas atzīmēti kā kiberdrošības incidenti, un grupējam tos pa organizācijām. Tajos nav apraksta un datu veidu.',
  },

  marco: {
    avisoSuspendida: 'Uzmanību: pārbaudes laikā šī iestāde bija uz laiku apturējusi sūdzību pieņemšanu. Pārbaudi tās lapu.',
    avisoLander: (enlace: string) => `Vācijā privātos uzņēmumus uzrauga katras federālās zemes iestāde: ${enlace}.`,
    listaLander: 'federālo zemju (Länder) iestāžu saraksts',
    idioma: 'Vēstules valoda',
    idiomaAyuda: 'Pēc noklusējuma vietnes valoda. Maini to, ja organizācija atrodas citā valstī.',
    entidad: 'Kur atrodas organizācija?',
    entidadAyuda: 'No tā atkarīgs, uz kuru tiesību aktu atsaucas vēstule. Ja nezini, tiek minēta tikai VDAR, kas ir spēkā visā ES.',
    residencia: 'Kur tu dzīvo?',
    residenciaAyuda: 'No tā atkarīgs, kurai iestādei vari iesniegt sūdzību, ja atbildes nav: to vienmēr vari darīt savā valstī, pat ja organizācija atrodas citur.',
    noSe: 'Nezinu',
    elige: 'Izvēlies savu valsti',
    ue: 'Eiropas Savienība',
    eee: 'Eiropas Ekonomikas zona',
    otros: 'Citas',
    fuera: 'Ārpus Eiropas',
    autoridadDe: (enlace: string) => `Iekopē to savā sūdzībā, ko iesniedz savai datu aizsardzības iestādei: ${enlace}. Pievieno savu pieprasījumu un pierādījumu, ka to nosūtīji.`,
    tambienIco: (enlace: string) => `Tā kā organizācija atrodas Apvienotajā Karalistē, sūdzību vari iesniegt arī šai iestādei: ${enlace}.`,
    autonomicas: (lista: string) => `Sūdzību par Andalūzijas, Katalonijas vai Basku zemes reģionālu vai vietēju publisku iestādi iesniedz attiecīgā reģiona iestādei, nevis AEPD: ${lista}.`,
    fueraAyuda: 'Ja dzīvo ārpus Eiropas, vari iesniegt sūdzību tās valsts iestādei, kurā atrodas organizācija vai kurā notika pārkāpums.',
  },

  blf: {
    volumen: 'Skarti',
    subcontratista: 'Caur',
    reivindicada: 'To apgalvo tie, kas saka, ka viņu rīcībā ir dati; organizācija to nav apstiprinājusi.',
    sensibles: 'Ietver īpašu kategoriju personas datus (VDAR 9. pants): veselība, uzskati, izcelsme…',
  },

  requisitos: {
    h2: 'Dažu iestāžu prasības',
    intro:
      'Katrai iestādei ir sava procedūra. Šīs atšķirības pārbaudījām 2026. gada 20. decembrī; pirms sūdzības iesniegšanas vienmēr pārbaudi savas iestādes lapu.',
    lista: [
      ['Ungārija, Polija un Bulgārija', 'lai iesniegtu sūdzību tiešsaistē, nepieciešama attiecīgās valsts elektroniskā identifikācija vai elektroniskais paraksts. Bez tā jāizmanto cits veids, piemēram, pasts: pārbaudi to lapu.'],
      ['Latvija, Slovēnija, Rumānija un Vācija', 'nav tīmekļa veidlapas. Sūdzību iesniedz ar lejupielādējamu dokumentu, pa e-pastu vai pastu, vai PDF formātā.'],
      ['Vācija', 'privātos uzņēmumus uzrauga katras federālās zemes (Land) iestāde, nevis federālā iestāde.'],
      ['Zviedrija', 'prasa vispirms vērsties organizācijā un nogaidīt mēnesi, kā to dara šī vietne.'],
      ['Beļģija', 'pārbaudes laikā tā bija uz laiku apturējusi sūdzību pieņemšanu.'],
    ] as [string, string][],
  },

  traduccion: {
    aviso: 'Šis tulkojums ir veikts ar mākslīgo intelektu un gaida dzimtās valodas runātāja pārskatīšanu.',
    revisar: 'Palīdzi to pārskatīt',
    todos: 'Visas valodas',
  },
}

export default paginas
