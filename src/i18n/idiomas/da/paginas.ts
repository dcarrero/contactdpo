import type { Paginas } from '../es/paginas'

const paginas: Paginas = {
  piePagina: {
    lema: 'Bed dem, der har lækket dine personoplysninger, om en forklaring, i ethvert land i Den Europæiske Union.',
    navegacion: 'Sidefod',
    proyecto: 'Projektet',
    fuentes: 'Kilder',
    participa: 'Vær med',
    idioma: 'Sprog',
    autoridades: 'Myndigheder i EU',
    codigo: 'Kildekode',
    codigoPronto: 'Kildekode (kommer snart)',
    proponerDpd: 'Foreslå en DPO-e-mail',
    creado: 'Lavet af',
    y: 'og',
    alojamiento: 'Samarbejde om privat cloud-hosting med Stackscale.',
    cookies: 'Denne hjemmeside bruger ingen cookies, bortset fra de strengt nødvendige tekniske cookies',
    cookiesEnlace: 'som hostingudbyderen kan sætte',
    cookiesTitulo: 'Cookies',
    cookiesTexto:
      'Denne hjemmeside sætter hverken egne cookies eller tredjepartscookies og ingen cookies til annoncer eller statistik. Kun netværket, der distribuerer og beskytter siden (Cloudflare), kan i enkelte tilfælde bruge en strengt nødvendig teknisk cookie til at beskytte siden mod automatiserede angreb. Den bruges ikke til at identificere eller spore dig, og derfor beder vi ikke om samtykke.',
  },

  manifiesto: {
    titulo: 'Manifest',
    descripcion: 'Hvorfor denne hjemmeside findes: at spørge til dine oplysninger er en ret og bør ikke kræve en advokat.',
    h1: 'Dine oplysninger, dine svar',
    entradilla:
      'Når en virksomhed mister dine oplysninger, får du som regel en generisk e-mail, hvis overhovedet noget. Du har ret til mere: til at vide, hvilke oplysninger, hvad der er sket, og hvad de vil gøre. Denne hjemmeside findes, for at det kun skal tage dig fem minutter at udøve den ret.',
    principios: [
      ['At spørge er en ret', 'Databeskyttelsesforordningen kræver et gratis svar inden for en måned. Det er ikke en tjeneste eller en klage: det er loven.'],
      ['Ingen advokater, ingen endeløse formularer', 'Klare skabeloner med henvisning til artiklerne, som du kan læse og ændre, før du sender dem.'],
      ['Dine oplysninger er ikke vores forretning', 'Ingen oprettelse, ingen annoncer og ingen profiler: Vi tæller besøg, ikke personer. Det, du skriver, forlader ikke din browser.'],
      ['Åbne kilder med kildeangivelse', 'Hvert databrud linker til den oprindelige kilde og vises på det sprog, det blev offentliggjort på.'],
      ['Hele Europa', 'Den samme forordning i alle EU-lande. Hjemmesiden taler flere sprog og vil gerne tale flere.'],
      ['Åben kildekode', 'Alle kan se, hvordan den virker, kopiere den eller forbedre den.'],
    ],
    cierre: 'Jo flere der spørger, jo dyrere bliver det for organisationerne ikke at beskytte oplysningerne.',
  },

  criterios: {
    titulo: 'Kriterier',
    descripcion: 'Hvor databruddene og DPO-e-mailadresserne kommer fra, hvordan de vises, og hvem der står bag denne hjemmeside.',
    h1: 'Kriterier',
    entradilla: 'Hvad vi offentliggør, hvor det kommer fra, og hvilke begrænsninger det har.',
    secciones: [
      {
        id: 'fuentes',
        h2: 'Hvor databruddene kommer fra',
        parrafos: [
          'ContactDPO: vores egne beskrivelser af sager, især fra Spanien og Frankrig, skrevet ud fra officielle meddelelser og pressen, med link til hver kilde. Vi bruger aldrig de lister over ofre, som kriminelle offentliggør. Når de findes, viser vi først artikler fra opensecurity.es, revistacloud.com og cloudnews.tech, som er medier med samme ansvarlige som dette websted.',
          'brechas.es: en redaktionel oversigt over databrud, der rammer personer i Spanien. Vi bruger kun fakta (organisation, dato, datatyper og e-mail for databeskyttelse) og links; teksten er vores egen, og vi henviser altid til den oprindelige meddelelse.',
          'Bonjour la fuite: en fælles oversigt over databrud, der rammer personer i Frankrig, under MIT-licens. Vi bruger dens data og links; teksten er vores egen, og vi henviser altid til den oprindelige meddelelse.',
          'Have I Been Pwned: en offentlig liste over databrud fra hele verden med licensen CC BY 4.0. Vi udelader dem, den markerer som følsomme, spamlister samt opdigtede og tilbagetrukne brud.',
          'Kilderne opdateres, hver gang en ny version af hjemmesiden offentliggøres.',
          'Hverken disse projekter eller ContactDPO er en officiel kanal til anmeldelse af databrud: Det sker hos databeskyttelsesmyndigheden.',
        ],
      },
      {
        id: 'idioma',
        h2: 'Teksternes sprog',
        parrafos: [
          'Tekster fra Have I Been Pwned vises, som de er offentliggjort. De øvrige er skrevet af ContactDPO eller genereret automatisk ud fra de faktiske oplysninger i hver sag. De oversættes ikke, og sproget er angivet. Siderne og skabelonerne er derimod oversat.',
        ],
      },
      {
        id: 'dpd',
        h2: 'DPO-e-mailadresser',
        parrafos: [
          'En e-mailadresse er »kontrolleret«, når vi har set den på organisationens egen hjemmeside, som regel i dens privatlivspolitik. Vi gemmer linket og datoen.',
          'Hvis vi ikke har kontrolleret den, men meddelelsen fra brechas.es nævner den, viser vi den og gør opmærksom på det. Hvis der ikke er nogen, er feltet tomt, så du selv kan udfylde det.',
          'E-mailadresser ændrer sig: tjek organisationens privatlivspolitik, før du sender.',
        ],
      },
      {
        id: 'plantillas',
        h2: 'Skabeloner',
        parrafos: [
          'De bygger på forordning (EU) 2016/679. De er vejledende og erstatter ikke juridisk rådgivning.',
          'Du kan redigere teksten, før du sender den. Du er selv ansvarlig for det, du sender.',
        ],
      },
      {
        id: 'errores',
        h2: 'Fejl',
        parrafos: [
          'Hvis du ser en forkert oplysning, en e-mailadresse, der ikke længere virker, eller en skabelon, der kan forbedres, så fortæl os det via siden Vær med.',
        ],
      },
      {
        id: 'responsable',
        h2: 'Hvem står bag',
        parrafos: [
          'Det er et personligt og gratis projekt uden sponsorer eller annoncer. Det har ingen forbindelse til de organisationer, der optræder, eller til databeskyttelsesmyndighederne.',
        ],
      },
    ],
  },

  colaborar: {
    titulo: 'Vær med',
    descripcion: 'Sådan kan du hjælpe: DPO-e-mailadresser, oversættelser, kilder til databrud, rettelser og kode.',
    h1: 'Vær med',
    entradilla: 'Hjemmesiden bliver bedre med hver kontrolleret e-mailadresse, hver gennemlæst oversættelse og hver rettet fejl.',
    secciones: [
      {
        id: 'dpd',
        h2: 'Foreslå en DPO-e-mail',
        parrafos: [
          'Angiv organisationen, e-mailadressen og adressen på organisationens egen side, hvor den står, som regel privatlivspolitikken. Uden den side kan vi ikke markere den som kontrolleret.',
        ],
      },
      {
        id: 'traducir',
        h2: 'Oversæt eller gennemlæs et sprog',
        parrafos: [
          'Bortset fra spansk er hjemmesiden oversat med AI. Især brevene har brug for at blive gennemlæst af personer med sproget som modersmål og kendskab til databeskyttelse: folk sender dem til organisationer og myndigheder. Hvert sprog ligger i sin egen mappe i koden, og vejledningen TRANSLATING.md forklarer, hvordan man gennemlæser et sprog eller tilføjer et nyt.',
        ],
      },
      {
        id: 'fuentes',
        h2: 'Foreslå en kilde til databrud',
        parrafos: [
          'Vi søger offentlige oversigter over databrud fordelt på organisationer, med en licens, der tillader genbrug, og i et maskinlæsbart format.',
        ],
      },
      {
        id: 'errores',
        h2: 'Ret en fejl',
        parrafos: [
          'En e-mail, der kommer retur, en forkert dato, en uklar sætning: alt tæller. Angiv den kilde, der dokumenterer det.',
        ],
      },
      {
        id: 'codigo',
        h2: 'Kildekode',
        parrafos: ['Hjemmesiden er open source under MIT-licensen.'],
      },
    ],
    acceso: 'Repositoriet er indtil videre privat. Vi giver adgang til kvalificerede personer, der vil bidrage med oversættelser, juridiske tekster eller kode, når vi har bekræftet, at kontakten er ægte. Skriv til os, hvem du er, hvad du vil hjælpe med, og dit GitHub-brugernavn.',
    contacto: 'Skriv til forfatteren',
    repositorio: 'Se repositoriet',
  },

  avisoCompleto: {
    h2: 'Er den underretning, du har fået, fuldstændig?',
    intro: 'Hvis bruddet sandsynligvis indebærer en høj risiko for dig, skal organisationen underrette dig uden unødig forsinkelse og i et klart sprog (databeskyttelsesforordningens artikel 34). Sammenlign beskeden med denne liste.',
    debe: 'Forordningen kræver, at der står',
    obligatorio: [
      'Hvad der er sket: bruddets karakter.',
      'Hvem du kan spørge: kontaktoplysninger på DPO’en eller et andet kontaktpunkt.',
      'Hvad de sandsynlige konsekvenser er.',
      'Hvilke foranstaltninger der er truffet eller planlagt for at håndtere bruddet og begrænse skaden.',
    ],
    ademas: 'Den spanske myndighed beder også om',
    recomendado: [
      'Hvornår det skete.',
      'Hvilke personoplysninger der er berørt.',
      'Hvad du selv kan gøre for at beskytte dig.',
    ],
    cierre: 'Mangler der noget, så bed om det: Brevet om et databrud på dette websted spørger om næsten alle disse punkter. Ifølge den spanske myndighed kan en ufuldstændig underretning anses for ikke at være givet, så gem den, hvis du får brug for at klage. Er der ingen høj risiko, har de måske ikke pligt til at underrette dig, men du kan stadig spørge.',
    enlace: 'Er du blevet underrettet? Tjek, om beskeden er fuldstændig',
  },

  filtro: {
    nav: 'Filtrér efter land',
    todos: 'Alle lande',
    buscar: 'Søg efter land',
    ninguno: 'Intet land matcher',
    brechas: 'Databrud',
    empresas: 'Organisationer',
    anios: 'Alle år',
    riesgos: 'Alle risikoniveauer',
    notaRiesgo: 'Risikoen er vejledende og afhænger af den mest følsomme oplysning i hver sag: meget høj ved helbredsoplysninger eller andre særligt beskyttede oplysninger eller fulde kortoplysninger; høj ved id-numre, bankkonti eller adgangskoder; middel ved kontaktoplysninger; lav, hvis det kun er e-mailadressen. Hvis kilden selv angiver en risiko, viser vi den. Den siger ikke, hvor mange der er berørt.',
    mas: 'Vis flere',
    filtros: 'Filtre',
    limpiar: 'Ryd filtre',
    nada: 'Intet matcher disse filtre.',
    nota: 'Landet kommer fra opslaget eller fra organisationens webadresse. Brud uden et tydeligt land findes under »Alle lande«.',
  },

  paginacion: {
    anterior: 'Forrige',
    siguiente: 'Næste',
    pagina: (n: number, total: number) => `Side ${n} af ${total}`,
    titulo: (n: number) => `Seneste databrud, side ${n}`,
    nav: 'Sidenavigation',
  },

  ico: {
    nombre: 'ICO (Storbritannien)',
    titulo: 'Anmeldelser til ICO',
    texto: (n: number) => `Denne organisation har anmeldt ${n === 1 ? 'en cybersikkerhedshændelse' : `${n} cybersikkerhedshændelser`} med personoplysninger til ICO, Storbritanniens databeskyttelsesmyndighed.`,
    aviso: 'ICO offentliggør kun organisationen, sektoren og datoerne: ikke hvilke oplysninger der er ramt, eller hvor mange personer. At et brud er anmeldt, betyder ikke, at det var alvorligt; spørg DPO’en, om det berører dig.',
    uk: 'I Storbritannien gælder UK GDPR med de samme rettigheder som databeskyttelsesforordningen. Hvis de ikke svarer, indgiver du klagen til ICO.',
    recibida: 'Anmeldt',
    cerrada: 'Afsluttet af ICO',
    decision: 'Afgørelse',
    ref: 'Sag',
    sector: 'Sektor',
    licencia: 'Indeholder oplysninger fra den offentlige sektor under Open Government Licence v3.0.',
    noEncontrada: 'Vi har ikke fundet denne organisation i ICO’s data.',
    criterio: 'ICO (Storbritannien): databrud, som organisationer anmelder til den britiske myndighed, offentliggjort hvert kvartal under Open Government Licence v3.0. Vi bruger kun dem, der er markeret som cybersikkerhedshændelser, og grupperer dem efter organisation. De indeholder hverken beskrivelse eller typer af oplysninger.',
  },

  marco: {
    avisoSuspendida: 'Bemærk: da vi tjekkede, havde denne myndighed midlertidigt indstillet modtagelsen af klager. Tjek dens side.',
    avisoLander: (enlace: string) => `I Tyskland føres tilsynet med private virksomheder af myndigheden i hver delstat: ${enlace}.`,
    listaLander: 'liste over delstaternes myndigheder',
    idioma: 'Brevets sprog',
    idiomaAyuda: 'Som standard hjemmesidens sprog. Skift det, hvis organisationen er i et andet land.',
    entidad: 'Hvor er organisationen?',
    entidadAyuda: 'Det afgør, hvilken lov brevet henviser til. Hvis du ikke ved det, henviser det kun til databeskyttelsesforordningen, som gælder i hele EU.',
    residencia: 'Hvor bor du?',
    residenciaAyuda: 'Det afgør, hvilken myndighed du kan klage til, hvis de ikke svarer: du kan altid klage i dit eget land, også selv om organisationen er i et andet.',
    noSe: 'Ved ikke',
    elige: 'Vælg dit land',
    ue: 'Den Europæiske Union',
    eee: 'Det Europæiske Økonomiske Samarbejdsområde',
    otros: 'Andre',
    fuera: 'Uden for Europa',
    autoridadDe: (enlace: string) => `Kopiér det ind i din klage til din databeskyttelsesmyndighed: ${enlace}. Vedlæg din anmodning og dokumentation for, at du har sendt den.`,
    tambienIco: (enlace: string) => `Da organisationen er i Storbritannien, kan du også klage til ${enlace}.`,
    autonomicas: (lista: string) => `Klager over en regional eller lokal offentlig myndighed i Andalusien, Catalonien eller Baskerlandet skal sendes til den pågældende regions myndighed, ikke til AEPD: ${lista}.`,
    fueraAyuda: 'Hvis du bor uden for Europa, kan du klage til myndigheden i det land, hvor organisationen er, eller i det land, hvor overtrædelsen fandt sted.',
  },

  blf: {
    volumen: 'Berørte',
    subcontratista: 'Via',
    reivindicada: 'Hævdet af dem, der siger, at de har oplysningerne; organisationen har ikke bekræftet det.',
    sensibles: 'Omfatter følsomme oplysninger (art. 9 i databeskyttelsesforordningen): helbred, holdninger, oprindelse…',
  },

  requisitos: {
    h2: 'Krav hos nogle myndigheder',
    intro:
      'Hver myndighed har sin egen procedure. Vi tjekkede disse forskelle den 20. december 2026; tjek altid din myndigheds side, før du klager.',
    lista: [
      ['Ungarn, Polen og Bulgarien', 'for at klage online kræver de elektronisk identifikation eller signatur fra deres eget land. Uden den må du bruge en anden vej, f.eks. almindelig post: tjek deres side.'],
      ['Letland, Slovenien, Rumænien og Tyskland', 'har ingen webformular. Man klager med et dokument, der kan downloades, med e-mail eller almindelig post eller med en PDF.'],
      ['Tyskland', 'tilsynet med private virksomheder føres af myndigheden i hver delstat (Land), ikke af den føderale myndighed.'],
      ['Sverige', 'kræver, at du først har spurgt organisationen og ventet en måned, sådan som denne hjemmeside gør.'],
      ['Belgien', 'da vi tjekkede, havde myndigheden midlertidigt indstillet modtagelsen af klager.'],
    ],
  },

  traduccion: {
    aviso: 'Denne oversættelse er lavet med AI og mangler at blive gennemlæst af en person med dansk som modersmål.',
    revisar: 'Hjælp med at gennemlæse den',
    todos: 'Alle sprog',
  },
}

export default paginas
