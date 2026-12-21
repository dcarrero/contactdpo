/** Textos de la interfaz: menús, portada, ficha, formulario… */
import { formatoFecha } from '../../comun'
import type { Interfaz } from '../es/interfaz'
import plantillas, { fecha, locale } from './plantillas'

const sv: Interfaz = {
  codigo: 'sv',
  nombre: 'Svenska',
  locale,
  fecha,
  fechaCorta: (iso: string) => formatoFecha(locale, iso, 'corta'),
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  /** Qué hace la web, en este idioma; la marca (ContactDPO) es la misma en todos. */
  descriptor: 'Fråga dataskyddsombudet',
  saltar: 'Hoppa till innehållet',
  inicio: 'start',
  idioma: 'Språk',
  nav: { escribir: 'Skriv till ett dataskyddsombud', como: 'Så fungerar det', privacidad: 'Integritet' },
  pie: {
    lema: 'Gratis, utan registrering och utan att spara det du skriver.',
    fuentes: 'Källor till dataläckorna',
    aviso: 'Kontrollera att du har rätt att klaga i ditt fall innan du skickar något. Webbplatsen ger inte juridisk rådgivning och rekommenderar inga utskick: den föreslår bara vad du skulle kunna göra om det gäller dig.',
  },

  portada: {
    titulo: 'ContactDPO: få svar om dina läckta uppgifter',
    antetitulo: 'Gratis · Utan registrering · Dina uppgifter stannar hos dig',
    lema: 'Fråga den som har läckt dina uppgifter vad som har hänt med dem.',
    entradilla:
      'Sök efter organisationen, fyll i dina uppgifter så skriver vi brevet till dess dataskyddsombud med hänvisning till lagen. Du skickar det själv, från din egen e-post.',
    buscar: 'Företag eller organisation',
    buscarAyuda: (total: string, conBrechasEs: boolean, conBonjour: boolean) =>
      `Sök bland ${total} dataläckor från egna källor, företag och medier, ${conBrechasEs ? 'brechas.es, ' : ''}${conBonjour ? 'Bonjour la fuite, ' : ''}Have I Been Pwned och brittiska ICO. Det du skriver lämnar inte din webbläsare.`,
    sinResultados: 'Vi hittade inte den organisationen. Du kan ändå skriva till dess dataskyddsombud med den allmänna mallen.',
    escribirSinBrecha: 'Skriv till valfri organisation',
    resultados: (n: number) => (n ? `${n} resultat` : 'Inga resultat'),
    conDpd: 'Dataskyddsombudets e-post finns',
    recientes: 'Senaste dataläckor',
    noEsta: 'Finns inte din med? Skriv till valfri organisation →',
  },

  pasos: {
    titulo: 'Så fungerar det',
    lista: [
      { t: 'Sök efter organisationen', d: 'Det företag eller den myndighet som har drabbats av dataläckan eller som har dina uppgifter.' },
      { t: 'Välj och fyll i', d: 'Klagomål, tillgång, radering eller påminnelse. Du ser brevet medan du skriver.' },
      { t: 'Skicka det själv', d: 'Det öppnas i din e-post, redan adresserat till dataskyddsombudet. De har en månad på sig att svara.' },
    ],
  },

  ficha: {
    titulo: (entidad: string) => `Dataläcka hos ${entidad}: fråga dataskyddsombudet`,
    descripcion: (entidad: string, f: string) =>
      `Vad som är känt om dataläckan hos ${entidad} den ${fecha(f)} och hur du frågar dataskyddsombudet om den berör dig.`,
    volver: 'Sök efter en annan organisation',
    antetitulo: 'Dataläcka',
    aviso: 'Meddelande',
    publicada: 'Publicerad',
    incidente: 'Incident',
    cuentas: 'Berörda konton',
    riesgo: 'Risk',
    riesgos: { 'muy-alto': 'Mycket hög', alto: 'Hög', medio: 'Medel', bajo: 'Låg' },
    dpd: 'Dataskyddsombud',
    dpdOk: 'E-post kontrollerad',
    dpdFuente: 'E-post enligt brechas.es',
    dpdNo: 'E-post inte hittad än',
    dpdDerechos: 'E-post för att utöva rättigheter',
    dpdPostal: 'Endast via vanlig post',
    pendiente: 'Omfattningen är oklar: organisationen har ännu inte meddelat vilka uppgifter som har påverkats.',
    esperar: 'Just nu är det ingen mening med att skicka brevet om incidenten: organisationen vet kanske inte ännu om du är drabbad. Vänta tills den klargör det eller meddelar dig.',
    noVerificada: 'Have I Been Pwned har inte kunnat verifiera denna dataläcka.',
    quePaso: 'Vad som hände',
    datos: 'Vilka uppgifter som påverkades',
    respuesta: 'Vad organisationen har gjort',
    consejo: 'Vad du kan göra',
    fuentes: 'Källor',
    fichaDe: 'Meddelande från',
    textoEn: (idioma: string) => `Text på ${idioma}, så som källan har publicerat den.`,
    /** Fichas escritas por nosotros. */
    textoPropio: (idioma: string, revisado: string) => `Text på ${idioma}, skriven av ContactDPO utifrån de angivna källorna. Senast granskad: ${revisado}.`,
    textoGenerado: (idioma: string, fuente: string) => `Text på ${idioma}, genererad av ContactDPO utifrån de fakta som ${fuente} har registrerat.`,
  },

  escribir: {
    titulo: 'Skriv till dataskyddsombudet i valfri organisation',
    descripcion:
      'Mallar för att utöva dina dataskyddsrättigheter gentemot alla företag och myndigheter, även om de inte finns i vårt register över dataläckor.',
    antetitulo: 'Dina rättigheter',
    entradilla:
      'Även utan en dataläcka har du rätt att veta vilka uppgifter ett företag eller en myndighet har om dig, vad de används till, och att begära att de raderas.',
  },

  generador: {
    titulo: 'Skriv ditt brev',
    privacidad: 'Det du skriver lämnar inte din webbläsare: meddelandet öppnas i ditt eget e-postprogram.',
    paso1: 'Vad vill du begära?',
    grupos: { inicial: 'Första begäran', seguimiento: 'Om de inte har svarat' },
    paso2: 'Vem ska det till?',
    paso2Autoridad: 'Vem klagar du på?',
    paso3: 'Dina uppgifter',
    paso3Ayuda: 'Med dem kan organisationen identifiera dig. De sparas ingenstans.',
    paso4: 'Granska och skicka',
    obligatorio: 'obligatoriskt',
    paraEnviar: 'för att skicka det med e-post',
    campos: {
      nombre: 'För- och efternamn',
      correo: 'Din e-postadress',
      documento: 'Nummer på ID-handling',
      telefono: 'Telefon',
      entidad: 'Organisation',
      fechaAviso: 'Datum för meddelandet om dataläckan',
      fechaSolicitud: 'När du skickade din begäran',
    },
    ejemplos: { nombre: 'Förnamn Efternamn', correo: 'du@exempel.se', dpd: 'dataskyddsombud@foretag.se', documento: '', telefono: '070-123 45 67' },
    cambiarEntidad: 'Byt organisation',
    correoDpd: 'Dataskyddsombudets e-post',
    dpdComprobado: (enlace: string) => `Kontrollerad på ${enlace}. Se till att den fortfarande gäller.`,
    dpdPolitica: 'dess integritetspolicy',
    dpdDeBrechas: 'Uppgiven i meddelandet från brechas.es. Kontrollera den i deras integritetspolicy.',
    dpdAyuda: 'Du hittar den i integritetspolicyn på deras webbplats. Den börjar ofta med ”dataskydd”, ”dpo”, ”integritet” eller ”privacy”.',
    derechosAyuda: 'Det är adressen som organisationen anger för att utöva rättigheter, inte dataskyddsombudets.',
    postalTitulo: 'Dataskyddsombudets postadress',
    postalAyuda: 'Vi har inte hittat någon e-post till dataskyddsombudet. Skriv ut brevet, underteckna det och skicka det rekommenderat. Spara kvittot.',
    buscarDpd: 'Sök efter deras integritetspolicy',
    buscarDpdConsulta: (entidad: string) => `${entidad} integritetspolicy dataskyddsombud`,
    otraPestana: '(öppnas i en ny flik)',
    errorCorreo: 'Det ser inte ut som en giltig e-postadress. Kontrollera att den har @ och en domän.',
    errorDocumento: 'Bokstaven stämmer inte med numret. Kontrollera det.',
    ayudaCorreo: 'Använd den som organisationen känner dig under, så kan de hitta dig utan att be om legitimation.',
    ayudaDocumento: 'Bara om organisationen inte kan identifiera dig på annat sätt. Skicka ingen kopia av din ID-handling om de inte ber om det med ett skäl.',
    opcionales: 'Lägg till ID-nummer eller telefon',
    opcional: '(valfritt)',
    para: 'Till',
    asunto: 'Ämne',
    mensaje: 'Meddelande',
    sinDpd: '[dataskyddsombudets e-post]',
    abrirCorreo: 'Öppna i min e-post',
    copiar: 'Kopiera',
    copiarDpd: 'Kopiera dataskyddsombudets e-post',
    copiarAsunto: 'Kopiera ämnet',
    copiarMensaje: 'Kopiera meddelandet',
    copiado: 'Kopierat',
    largo: 'Meddelandet är för långt för ditt e-postprogram. Vi kopierar texten när du öppnar det: klistra in den i mejlet.',
    sinCorreo: 'Öppnas inte din e-post, eller är texten avkortad? Kopiera mottagaren, ämnet och meddelandet och klistra in dem i ett nytt mejl.',
    sinJs: 'Sökningen och formuläret kräver JavaScript, eftersom brevet skapas i din webbläsare.',
    falta: (cosas: string[]) => `Saknas: ${cosas.join(', ').replace(/, ([^,]*)$/, ' och $1')}.`,
    faltas: {
      entidad: 'organisationens namn',
      dpd: 'dataskyddsombudets e-post',
      nombre: 'ditt namn',
      correo: 'din e-postadress',
      fechaSolicitud: 'datum för din begäran',
    },
    plazoVigente: (hasta: string) => `Det har ännu inte gått en månad sedan din begäran. Vänta tills tidsfristen har löpt ut, om du inte redan har fått ett otillräckligt svar. Sista dag: ${hasta}.`,
    listoEnviar: 'Klart att skicka.',
    listoCopiar: 'Klart att kopiera.',
    listoImprimir: 'Klart att skriva ut och skicka med post.',
    autoridad: (enlace: string) => `Kopiera in det i ditt klagomål till ${enlace}. Bifoga din begäran och bevis på att du har skickat den.`,
    autoridadGenerica: 'Kopiera det och lämna in det till dataskyddsmyndigheten i ditt land.',
    autoridadesUe: 'Lista över dataskyddsmyndigheter i EU',
    plazo: 'De har en månad på sig att svara.',
    plazoTexto: 'Spara en kopia av det skickade e-postmeddelandet: du behöver det om du måste klaga hos myndigheten.',
    imprimir: 'Skriv ut eller spara som PDF',
    recordar: 'Påminn mig om en månad',
    recordarAyuda: 'Laddar ner en händelse till din kalender. Den innehåller bara organisationens namn och länken till den här sidan.',
    recordarTitulo: (entidad: string) => `Kontrollera om ${entidad || 'organisationen'} har besvarat min begäran`,
    recordarTexto: 'Om de inte har svarat, skicka påminnelsen eller lämna in ett klagomål till tillsynsmyndigheten:',
    recordarArchivo: 'paminnelse-dataskyddsombud.ics',
    impresoFecha: 'Datum',
    textoEscrito: 'Brevets text',
  },

  privacidad: {
    titulo: 'Integritet',
    descripcion: 'Vilka uppgifter den här webbplatsen behandlar: inget av det du skriver.',
    h1: 'Vi sparar inte det du skriver',
    entradilla:
      'Den här webbplatsen består av statiska sidor. Mallarna fylls i i din webbläsare och skickas aldrig till någon server hos oss.',
    h2a: 'Vad som händer med dina uppgifter',
    puntos: [
      'Knappen ”Öppna i min e-post” lämnar över texten till ditt eget e-postprogram. Du bestämmer om du vill skicka den.',
      'Det finns inga konton, inga formulär som skickas in och ingen databas.',
      'Vi använder inga kakor och sparar ingenting i din webbläsare.',
      'Det finns ingen statistik och inga skript från tredje part. Typsnitten hämtas från den här webbplatsen.',
      'Sökfunktionen laddar ner ett index över dataläckor och filtrerar det på din enhet: det du skriver lämnar den inte.',
      'Kalenderpåminnelsen skapas i din webbläsare och innehåller bara organisationens namn och länken till sidan.',
    ],
    h2b: 'Vad som faktiskt registreras',
    parrafos: [
      'För att leverera sidorna och skydda dem mot angrepp passerar din IP-adress och andra tekniska uppgifter om begäran genom Cloudflare, som distribuerar webbplatsen, och genom vår server. Vår server finns hos Stackscale. Vi för ingen besökslogg på vår server. Cloudflare kan spara uppgifterna under en begränsad tid enligt sin integritetspolicy.',
      'Din webbläsare kan erbjuda att fylla i ditt namn eller din e-postadress automatiskt: det är en funktion i webbläsaren, och uppgifterna stannar på din enhet.',
    ],
    h2c: 'Personuppgiftsansvarig och dina rättigheter',
    responsable: 'Personuppgiftsansvarig för webbplatsen:',
    derechos: [
      'Den rättsliga grunden är det berättigade intresset av att tillhandahålla webbplatsen och hålla den säker (artikel 6.1 f i dataskyddsförordningen). Cloudflare är ett företag i USA, så uppgifterna kan behandlas utanför Europeiska ekonomiska samarbetsområdet med de skyddsåtgärder som förordningen kräver.',
      'Du kan utöva din rätt till tillgång, radering, invändning och övriga rättigheter enligt dataskyddsförordningen genom att skriva till den personuppgiftsansvariga, och du kan även klaga hos din dataskyddsmyndighet. Eftersom vi inte sparar det du skriver har vi normalt inga uppgifter som identifierar dig.',
      'Sidorna om incidenter innehåller offentlig information om organisationer. Om någon av dem visar en personuppgift om dig, skriv till oss så ser vi över det.',
      'Om du skriver till oss använder vi din e-postadress och det du berättar endast för att svara dig och hantera ditt ärende.',
    ],
  },

  como: {
    titulo: 'Så frågar du dataskyddsombudet efter en dataläcka',
    descripcion:
      'Vad ett dataskyddsombud är, vad du kan begära efter en dataläcka, hur lång tid de har på sig att svara och vad du gör om de inte svarar.',
    h1: 'Så frågar du dataskyddsombudet efter en dataläcka',
    entradilla:
      'Om en organisation har förlorat kontrollen över dina uppgifter har du rätt att veta vad som har hänt med dem. Dataskyddsförordningen (GDPR) gäller på samma sätt i hela Europeiska unionen.',
    quien: 'Vem är dataskyddsombudet?',
    quienTexto:
      'Dataskyddsombudet övervakar hur organisationen behandlar personuppgifter och tar hand om förfrågningar från personer som utövar sina rättigheter. Myndigheter och många företag är skyldiga att utse ett och att publicera dess kontaktuppgifter (artiklarna 37–39 i dataskyddsförordningen). De finns oftast i integritetspolicyn.',
    que: 'Vad du kan begära',
    queLista: [
      ['Tillgång', ' (art. 15): en kopia av dina uppgifter, vad de används till och vem de delas med.'],
      ['Information om dataläckan', ': om den berör dig, vilka uppgifter och vilka åtgärder som har vidtagits. Om läckan innebär en hög risk måste de informera dig (art. 34).'],
      ['Radering', ' (art. 17): att de raderar dina uppgifter om de inte längre har skäl att spara dem.'],
    ],
    plazos: 'Tidsfrister',
    plazosTexto:
      'Organisationen ska svara inom en månad. Den får förlänga tiden med ytterligare två månader om den motiverar det och meddelar dig inom den första månaden (art. 12.3). Det är kostnadsfritt att få svar.',
    noContesta: 'Om de inte svarar',
    noContestaTexto:
      'Skicka en påminnelse och, om de fortfarande inte svarar, lämna in ett klagomål till tillsynsmyndigheten i ditt land (art. 77). Bifoga din begäran och bevis på att du har skickat den.',
    autoridadPais: 'I Spanien är det',
    boton: 'Sök efter en organisation',
  },

  noEncontrada: { titulo: 'Sidan hittades inte', h1: 'Den här sidan finns inte', volver: 'Tillbaka till sökningen' },
}

export default sv
