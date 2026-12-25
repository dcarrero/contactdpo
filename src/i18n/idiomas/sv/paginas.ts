import type { Paginas } from '../es/paginas'

const paginas: Paginas = {
  piePagina: {
    lema: 'Begär en förklaring av den som har läckt dina personuppgifter, i alla länder i Europeiska unionen.',
    navegacion: 'Sidfot',
    proyecto: 'Projektet',
    fuentes: 'Källor',
    participa: 'Delta',
    idioma: 'Språk',
    autoridades: 'Myndigheter i EU',
    codigo: 'Källkod',
    codigoPronto: 'Källkod (kommer snart)',
    proponerDpd: 'Föreslå ett dataskyddsombuds e-post',
    creado: 'Skapad av',
    y: 'och',
    alojamiento: 'Samarbete om privat molnhosting med Stackscale.',
    cookies: 'Den här webbplatsen använder inga kakor, förutom de tekniska kakor som är absolut nödvändiga',
    cookiesEnlace: 'och som webbhotellet kan sätta',
    cookiesTitulo: 'Kakor',
    cookiesTexto:
      'Den här webbplatsen sätter varken egna kakor eller kakor från tredje part, och inga kakor för reklam eller statistik. Endast nätverket som distribuerar och skyddar webbplatsen (Cloudflare) kan i enstaka fall använda en absolut nödvändig teknisk kaka för att skydda webbplatsen mot automatiserade attacker. Den används inte för att identifiera eller spåra dig, och därför ber vi inte om samtycke.',
  },

  manifiesto: {
    titulo: 'Manifest',
    descripcion: 'Varför den här webbplatsen finns: att fråga om dina uppgifter är en rättighet och borde inte kräva en advokat.',
    h1: 'Dina uppgifter, dina svar',
    entradilla:
      'När ett företag förlorar dina uppgifter får du oftast ett allmänt hållet e-postmeddelande, om ens det. Du har rätt till mer: att veta vilka uppgifter, vad som har hänt och vad de tänker göra. Den här webbplatsen finns för att det bara ska ta dig fem minuter att utöva den rätten.',
    principios: [
      ['Att fråga är en rättighet', 'Dataskyddsförordningen kräver ett kostnadsfritt svar inom en månad. Det är ingen tjänst och inget klagomål: det är lag.'],
      ['Inga advokater, inga ändlösa formulär', 'Tydliga mallar med hänvisning till artiklarna, som du kan läsa och ändra innan du skickar dem.'],
      ['Dina uppgifter är inte vår affär', 'Ingen registrering, ingen reklam och inga profiler: vi räknar besök, inte personer. Det du skriver lämnar inte din webbläsare.'],
      ['Öppna källor med källhänvisning', 'Varje dataläcka länkar till sin ursprungliga källa och visas på det språk den publicerades på.'],
      ['Hela Europa', 'Samma förordning i alla EU-länder. Webbplatsen talar flera språk och vill tala fler.'],
      ['Öppen källkod', 'Vem som helst kan granska hur den fungerar, kopiera den eller förbättra den.'],
    ],
    cierre: 'Ju fler som frågar, desto dyrare blir det för organisationerna att inte skydda uppgifterna.',
  },

  criterios: {
    titulo: 'Kriterier',
    descripcion: 'Varifrån dataläckorna och dataskyddsombudens e-postadresser kommer, hur de visas och vem som står bakom webbplatsen.',
    h1: 'Kriterier',
    entradilla: 'Vad vi publicerar, varifrån det kommer och vilka begränsningar det har.',
    secciones: [
      {
        id: 'fuentes',
        h2: 'Varifrån dataläckorna kommer',
        parrafos: [
          'ContactDPO: våra egna beskrivningar av fall, främst i Spanien och Frankrike, skrivna utifrån officiella meddelanden och pressen, med länk till varje källa. Vi använder aldrig de listor över offer som brottslingar publicerar. När sådana finns visas först artiklar från opensecurity.es, revistacloud.com och cloudnews.tech, medier med samma ansvarige som den här webbplatsen.',
          'brechas.es: ett redaktionellt register över dataläckor som drabbar personer i Spanien. Vi använder bara fakta (organisation, datum, typer av uppgifter och e-post för dataskydd) och länkar; texten är vår egen och vi hänvisar alltid till det ursprungliga meddelandet.',
          'Bonjour la fuite: ett gemensamt register över dataläckor som drabbar personer i Frankrike, under MIT-licens. Vi använder dess uppgifter och länkar; texten är vår egen och vi hänvisar alltid till det ursprungliga meddelandet.',
          'Have I Been Pwned: en öppen lista över dataläckor i hela världen, med licensen CC BY 4.0. Vi utesluter de läckor den markerar som känsliga, spamlistor samt påhittade och tillbakadragna läckor.',
          'Källorna uppdateras varje gång en ny version av webbplatsen publiceras.',
          'Varken dessa projekt eller ContactDPO är en officiell kanal för att anmäla dataläckor: det görs hos dataskyddsmyndigheten.',
        ],
      },
      {
        id: 'idioma',
        h2: 'Texternas språk',
        parrafos: [
          'Texterna från Have I Been Pwned visas så som de har publicerats. Övriga texter är skrivna av ContactDPO eller genererade automatiskt utifrån fakta i varje fall. De översätts inte, och språket anges. Sidorna och mallarna är däremot översatta.',
        ],
      },
      {
        id: 'dpd',
        h2: 'Dataskyddsombudens e-postadresser',
        parrafos: [
          'En e-postadress är ”kontrollerad” när vi har sett den på organisationens egen webbplats, oftast i dess integritetspolicy. Vi sparar länken och datumet.',
          'Om vi inte har kontrollerat den men meddelandet från brechas.es anger den, visar vi den och talar om det. Om det inte finns någon lämnas fältet tomt så att du kan fylla i det själv.',
          'E-postadresser ändras: kontrollera organisationens integritetspolicy innan du skickar.',
        ],
      },
      {
        id: 'plantillas',
        h2: 'Mallar',
        parrafos: [
          'De bygger på förordning (EU) 2016/679. De är vägledande och ersätter inte juridisk rådgivning.',
          'Du kan redigera texten innan du skickar den. Du ansvarar själv för det du skickar.',
        ],
      },
      {
        id: 'errores',
        h2: 'Fel',
        parrafos: [
          'Om du ser en felaktig uppgift, en e-postadress som inte längre fungerar eller en mall som kan bli bättre, berätta det för oss via sidan Delta.',
        ],
      },
      {
        id: 'responsable',
        h2: 'Vem som står bakom',
        parrafos: [
          'Det är ett personligt och kostnadsfritt projekt, utan sponsorer eller reklam. Det har ingen koppling till de organisationer som förekommer eller till dataskyddsmyndigheterna.',
        ],
      },
    ],
  },

  colaborar: {
    titulo: 'Delta',
    descripcion: 'Så kan du hjälpa till: dataskyddsombudens e-postadresser, översättningar, källor till dataläckor, rättelser och kod.',
    h1: 'Delta',
    entradilla: 'Webbplatsen blir bättre med varje kontrollerad e-postadress, varje granskad översättning och varje rättat fel.',
    secciones: [
      {
        id: 'dpd',
        h2: 'Föreslå ett dataskyddsombuds e-post',
        parrafos: [
          'Ange organisationen, e-postadressen och adressen till organisationens egen sida där den står, oftast integritetspolicyn. Utan den sidan kan vi inte markera den som kontrollerad.',
        ],
      },
      {
        id: 'traducir',
        h2: 'Översätt eller granska ett språk',
        parrafos: [
          'Förutom spanskan är webbplatsen översatt med AI. Framför allt breven behöver granskas av personer med språket som modersmål och kunskap om dataskydd: människor skickar dem till organisationer och myndigheter. Varje språk ligger i en egen mapp i koden, och guiden TRANSLATING.md förklarar hur man granskar ett språk eller lägger till ett nytt.',
        ],
      },
      {
        id: 'fuentes',
        h2: 'Föreslå en källa till dataläckor',
        parrafos: [
          'Vi söker öppna register över dataläckor per organisation, med en licens som tillåter återanvändning och i ett maskinläsbart format.',
        ],
      },
      {
        id: 'errores',
        h2: 'Rätta ett fel',
        parrafos: [
          'En e-postadress som studsar, ett felaktigt datum, en otydlig mening: allt räknas. Ange källan som visar det.',
        ],
      },
      {
        id: 'codigo',
        h2: 'Källkod',
        parrafos: ['Webbplatsen är öppen källkod under MIT-licensen.'],
      },
    ],
    acceso: 'Kodförrådet är privat tills vidare. Vi ger åtkomst till kvalificerade personer som vill bidra med översättningar, juridiska texter eller kod, efter att vi har kontrollerat att kontakten är äkta. Skriv till oss och berätta vem du är, vad du vill hjälpa till med och ditt GitHub-användarnamn.',
    contacto: 'Skriv till upphovspersonen',
    repositorio: 'Visa kodförrådet',
  },

  avisoCompleto: {
    h2: 'Är meddelandet du har fått fullständigt?',
    intro: 'Om incidenten sannolikt innebär en hög risk för dig måste organisationen informera dig utan onödigt dröjsmål och på ett tydligt språk (artikel 34 i dataskyddsförordningen). Jämför meddelandet med den här listan.',
    debe: 'Enligt förordningen måste det framgå',
    obligatorio: [
      'Vad som har hänt: incidentens art.',
      'Vem du kan fråga: kontaktuppgifter till dataskyddsombudet eller en annan kontaktpunkt.',
      'Vilka de sannolika konsekvenserna är.',
      'Vilka åtgärder som har vidtagits eller planeras för att hantera incidenten och begränsa skadan.',
    ],
    ademas: 'Den spanska myndigheten begär också',
    recomendado: [
      'När det hände.',
      'Vilka personuppgifter som berörs.',
      'Vad du själv kan göra för att skydda dig.',
    ],
    cierre: 'Om något saknas, be om det: brevet om en dataläcka på den här webbplatsen frågar om nästan alla dessa punkter. Enligt den spanska myndigheten kan ett ofullständigt meddelande anses som inte lämnat, så spara det ifall du behöver klaga. Om det inte finns någon hög risk är de kanske inte skyldiga att informera dig, men du kan ändå fråga.',
    enlace: 'Har du informerats? Kontrollera om meddelandet är fullständigt',
  },

  filtro: {
    nav: 'Filtrera efter land',
    todos: 'Alla länder',
    buscar: 'Sök land',
    ninguno: 'Inget land matchar',
    brechas: 'Dataläckor',
    empresas: 'Organisationer',
    anios: 'Alla år',
    riesgos: 'Alla risknivåer',
    notaRiesgo: 'Risken är vägledande och beror på den känsligaste uppgiften i varje fall: mycket hög vid hälsouppgifter eller andra särskilt skyddade uppgifter eller fullständiga kortuppgifter; hög vid id-nummer, bankkonton eller lösenord; medel vid kontaktuppgifter; låg om det bara gäller e-postadressen. Om källan anger en egen risk visar vi den. Den säger inte hur många som är drabbade.',
    mas: 'Visa fler',
    filtros: 'Filter',
    limpiar: 'Rensa filter',
    nada: 'Inget matchar dessa filter.',
    nota: 'Landet kommer från posten eller från organisationens webbadress. Incidenter utan tydligt land finns under ”Alla länder”.',
  },

  paginacion: {
    anterior: 'Föregående',
    siguiente: 'Nästa',
    pagina: (n: number, total: number) => `Sida ${n} av ${total}`,
    titulo: (n: number) => `Senaste dataläckor, sida ${n}`,
    nav: 'Sidnumrering',
  },

  ico: {
    nombre: 'ICO (Storbritannien)',
    titulo: 'Anmälningar till ICO',
    texto: (n: number) => `Den här organisationen har anmält ${n === 1 ? 'en cybersäkerhetsincident' : `${n} cybersäkerhetsincidenter`} med personuppgifter till ICO, Storbritanniens dataskyddsmyndighet.`,
    aviso: 'ICO publicerar bara organisationen, sektorn och datumen: inte vilka uppgifter som påverkades eller hur många personer. Att en incident har anmälts betyder inte att den var allvarlig; fråga dataskyddsombudet om den berör dig.',
    uk: 'I Storbritannien gäller UK GDPR, med samma rättigheter som dataskyddsförordningen. Om de inte svarar lämnar du in klagomålet till ICO.',
    recibida: 'Anmäld',
    cerrada: 'Avslutad av ICO',
    decision: 'Beslut',
    ref: 'Ärende',
    sector: 'Sektor',
    licencia: 'Innehåller information från den offentliga sektorn under Open Government Licence v3.0.',
    noEncontrada: 'Vi har inte hittat den här organisationen i ICO:s uppgifter.',
    criterio: 'ICO (Storbritannien): incidenter som organisationer anmäler till den brittiska myndigheten, publicerade varje kvartal under Open Government Licence v3.0. Vi använder bara de som är markerade som cybersäkerhetsincidenter och grupperar dem per organisation. De innehåller ingen beskrivning och inga typer av uppgifter.',
  },

  marco: {
    avisoSuspendida: 'Observera: när vi kontrollerade hade den här myndigheten tillfälligt stoppat inlämningen av klagomål. Se dess sida.',
    avisoLander: (enlace: string) => `I Tyskland ansvarar myndigheten i varje delstat för tillsynen över privata företag: ${enlace}.`,
    listaLander: 'lista över delstaternas myndigheter',
    idioma: 'Brevets språk',
    idiomaAyuda: 'Som standard webbplatsens språk. Ändra det om organisationen finns i ett annat land.',
    entidad: 'Var finns organisationen?',
    entidadAyuda: 'Det avgör vilken lag brevet hänvisar till. Om du inte vet hänvisar det bara till dataskyddsförordningen, som gäller i hela EU.',
    residencia: 'Var bor du?',
    residenciaAyuda: 'Det avgör vilken myndighet du kan klaga hos om de inte svarar: du kan alltid klaga i ditt eget land, även om organisationen finns i ett annat.',
    noSe: 'Vet inte',
    elige: 'Välj ditt land',
    ue: 'Europeiska unionen',
    eee: 'Europeiska ekonomiska samarbetsområdet',
    otros: 'Övriga',
    fuera: 'Utanför Europa',
    autoridadDe: (enlace: string) => `Kopiera in det i ditt klagomål till din dataskyddsmyndighet: ${enlace}. Bifoga din begäran och bevis på att du har skickat den.`,
    tambienIco: (enlace: string) => `Eftersom organisationen finns i Storbritannien kan du också klaga hos ${enlace}.`,
    autonomicas: (lista: string) => `Klagomål mot ett regionalt eller lokalt offentligt organ i Andalusien, Katalonien eller Baskien lämnas till den regionens myndighet, inte till AEPD: ${lista}.`,
    fueraAyuda: 'Om du bor utanför Europa kan du klaga hos myndigheten i det land där organisationen finns eller där överträdelsen skedde.',
  },

  blf: {
    volumen: 'Berörda',
    subcontratista: 'Via',
    reivindicada: 'Hävdad av dem som säger sig ha uppgifterna; organisationen har inte bekräftat den.',
    sensibles: 'Innehåller känsliga personuppgifter (art. 9 i dataskyddsförordningen): hälsa, åsikter, ursprung…',
  },

  requisitos: {
    h2: 'Krav hos vissa myndigheter',
    intro:
      'Varje myndighet har sitt eget förfarande. Vi kontrollerade dessa skillnader den 20 december 2026; se alltid din myndighets sida innan du klagar.',
    lista: [
      ['Ungern, Polen och Bulgarien', 'för att klaga via internet krävs elektronisk identifiering eller underskrift från det egna landet. Utan den får du använda en annan väg, till exempel vanlig post: se deras sida.'],
      ['Lettland, Slovenien, Rumänien och Tyskland', 'har inget webbformulär. Man klagar med ett nedladdningsbart dokument, via e-post eller vanlig post, eller med en PDF.'],
      ['Tyskland', 'tillsynen över privata företag sköts av myndigheten i varje delstat (Land), inte av den federala myndigheten.'],
      ['Sverige', 'kräver att du först har vänt dig till organisationen och väntat en månad, precis som den här webbplatsen gör.'],
      ['Belgien', 'när vi kontrollerade hade myndigheten tillfälligt stoppat inlämningen av klagomål.'],
    ],
  },

  traduccion: {
    aviso: 'Den här översättningen är gjord med AI och har ännu inte granskats av en person med svenska som modersmål.',
    revisar: 'Hjälp till att granska den',
    todos: 'Alla språk',
  },
}

export default paginas
