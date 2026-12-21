/** Textos de la interfaz: menús, portada, ficha, formulario… */
import { formatoFecha } from '../../comun'
import type { Interfaz } from '../es/interfaz'
import plantillas, { fecha, locale } from './plantillas'

const da: Interfaz = {
  codigo: 'da',
  nombre: 'Dansk',
  locale,
  fecha,
  fechaCorta: (iso: string) => formatoFecha(locale, iso, 'corta'),
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  /** Qué hace la web, en este idioma; la marca (ContactDPO) es la misma en todos. */
  descriptor: 'Spørg DPO’en',
  saltar: 'Gå til indhold',
  inicio: 'forside',
  idioma: 'Sprog',
  nav: { escribir: 'Skriv til en DPO', como: 'Sådan virker det', privacidad: 'Privatliv' },
  pie: {
    lema: 'Gratis, uden oprettelse og uden at gemme det, du skriver.',
    fuentes: 'Kilder til databruddene',
    aviso: 'Sørg for, at du kan klage i dit tilfælde, før du sender noget. Webstedet yder ikke juridisk rådgivning og anbefaler ikke, at du sender noget: Det foreslår kun, hvad du kunne gøre, hvis det er relevant for dig.',
  },

  portada: {
    titulo: 'ContactDPO: få svar om dine lækkede oplysninger',
    antetitulo: 'Gratis · Uden oprettelse · Dine oplysninger bliver hos dig',
    lema: 'Spørg dem, der har lækket dine oplysninger, hvad der er sket med dem.',
    entradilla:
      'Find organisationen, udfyld dine oplysninger, så skriver vi brevet til dens databeskyttelsesrådgiver med henvisning til loven. Du sender det selv fra din egen e-mail.',
    buscar: 'Virksomhed eller organisation',
    buscarAyuda: (total: string, conBrechasEs: boolean, conBonjour: boolean) =>
      `Søg blandt ${total} databrud fra egne kilder, virksomheder og medier, ${conBrechasEs ? 'brechas.es, ' : ''}${conBonjour ? 'Bonjour la fuite, ' : ''}Have I Been Pwned og den britiske ICO. Det, du skriver, forlader ikke din browser.`,
    sinResultados: 'Vi kunne ikke finde den organisation. Du kan stadig skrive til dens DPO med den generelle skabelon.',
    escribirSinBrecha: 'Skriv til en hvilken som helst organisation',
    resultados: (n: number) => (n ? `${n} ${n === 1 ? 'resultat' : 'resultater'}` : 'Ingen resultater'),
    conDpd: 'DPO’ens e-mail kendt',
    recientes: 'Seneste databrud',
    noEsta: 'Er din ikke på listen? Skriv til en hvilken som helst organisation →',
  },

  pasos: {
    titulo: 'Sådan virker det',
    lista: [
      { t: 'Find organisationen', d: 'Den virksomhed eller offentlige myndighed, der har haft databruddet eller har dine oplysninger.' },
      { t: 'Vælg og udfyld', d: 'Klage, indsigt, sletning eller påmindelse. Du ser brevet, mens du skriver.' },
      { t: 'Send det selv', d: 'Det åbner i din e-mail, allerede adresseret til DPO’en. De har en måned til at svare.' },
    ],
  },

  ficha: {
    titulo: (entidad: string) => `Databrud hos ${entidad}: spørg DPO’en`,
    descripcion: (entidad: string, f: string) =>
      `Hvad man ved om databruddet hos ${entidad} den ${fecha(f)}, og hvordan du spørger databeskyttelsesrådgiveren, om det berører dig.`,
    volver: 'Søg efter en anden organisation',
    antetitulo: 'Databrud',
    aviso: 'Meddelelse',
    publicada: 'Offentliggjort',
    incidente: 'Hændelse',
    cuentas: 'Berørte konti',
    riesgo: 'Risiko',
    riesgos: { 'muy-alto': 'Meget høj', alto: 'Høj', medio: 'Middel', bajo: 'Lav' },
    dpd: 'DPO',
    dpdOk: 'E-mail kontrolleret',
    dpdFuente: 'E-mail oplyst af brechas.es',
    dpdNo: 'E-mail ikke fundet endnu',
    dpdDerechos: 'E-mail til anmodninger om rettigheder',
    dpdPostal: 'Kun med almindelig post',
    pendiente: 'Omfang ikke afklaret: organisationen har endnu ikke oplyst, hvilke oplysninger der er ramt.',
    esperar: 'Lige nu giver det ikke mening at sende brevet om bruddet: organisationen ved måske endnu ikke, om du er berørt. Vent, til den afklarer det eller giver dig besked.',
    noVerificada: 'Have I Been Pwned har ikke kunnet bekræfte dette databrud.',
    quePaso: 'Hvad skete der',
    datos: 'Hvilke oplysninger er ramt',
    respuesta: 'Hvad organisationen har gjort',
    consejo: 'Hvad du kan gøre',
    fuentes: 'Kilder',
    fichaDe: 'Meddelelse fra',
    textoEn: (idioma: string) => `Tekst på ${idioma}, som offentliggjort af kilden.`,
    /** Fichas escritas por nosotros. */
    textoPropio: (idioma: string, revisado: string) => `Tekst på ${idioma}, skrevet af ContactDPO ud fra de angivne kilder. Senest gennemgået: ${revisado}.`,
    textoGenerado: (idioma: string, fuente: string) => `Tekst på ${idioma}, genereret af ContactDPO ud fra de fakta, som ${fuente} har registreret.`,
  },

  escribir: {
    titulo: 'Skriv til DPO’en i en hvilken som helst organisation',
    descripcion:
      'Skabeloner til at udøve dine databeskyttelsesrettigheder over for enhver virksomhed eller offentlig myndighed, også selv om den ikke står i vores oversigt over databrud.',
    antetitulo: 'Dine rettigheder',
    entradilla:
      'Også uden et databrud har du ret til at vide, hvilke oplysninger en virksomhed eller myndighed har om dig, hvad den bruger dem til, og til at bede om at få dem slettet.',
  },

  generador: {
    titulo: 'Skriv dit brev',
    privacidad: 'Det, du skriver, forlader ikke din browser: beskeden åbner i dit eget e-mailprogram.',
    paso1: 'Hvad vil du bede om?',
    grupos: { inicial: 'Første anmodning', seguimiento: 'Hvis de ikke har svaret' },
    paso2: 'Hvem skal det til?',
    paso2Autoridad: 'Hvem klager du over?',
    paso3: 'Dine oplysninger',
    paso3Ayuda: 'De gør det muligt for organisationen at identificere dig. De gemmes ingen steder.',
    paso4: 'Gennemse og send',
    obligatorio: 'påkrævet',
    paraEnviar: 'for at sende det med e-mail',
    campos: {
      nombre: 'Fulde navn',
      correo: 'Din e-mail',
      documento: 'ID-dokumentnummer',
      telefono: 'Telefon',
      entidad: 'Organisation',
      fechaAviso: 'Dato for meddelelsen om databruddet',
      fechaSolicitud: 'Hvornår du sendte din anmodning',
    },
    ejemplos: { nombre: 'Fornavn Efternavn', correo: 'dig@eksempel.dk', dpd: 'dpo@virksomhed.dk', documento: '', telefono: '12 34 56 78' },
    cambiarEntidad: 'Skift organisation',
    correoDpd: 'DPO’ens e-mail',
    dpdComprobado: (enlace: string) => `Kontrolleret på ${enlace}. Tjek, at den stadig er gældende.`,
    dpdPolitica: 'dens privatlivspolitik',
    dpdDeBrechas: 'Oplyst i meddelelsen fra brechas.es. Tjek den i deres privatlivspolitik.',
    dpdAyuda: 'Du finder den i privatlivspolitikken på deres hjemmeside. Den begynder ofte med »dpo«, »privacy«, »persondata« eller »databeskyttelse«.',
    derechosAyuda: 'Det er den adresse, organisationen oplyser til anmodninger om rettigheder, ikke DPO’ens.',
    postalTitulo: 'DPO’ens postadresse',
    postalAyuda: 'Vi har ikke fundet en e-mail til DPO’en. Udskriv brevet, underskriv det, og send det anbefalet. Gem kvitteringen.',
    buscarDpd: 'Søg efter deres privatlivspolitik',
    buscarDpdConsulta: (entidad: string) => `${entidad} privatlivspolitik databeskyttelsesrådgiver`,
    otraPestana: '(åbner i en ny fane)',
    errorCorreo: 'Det ligner ikke en gyldig e-mailadresse. Tjek, at den har et @ og et domæne.',
    errorDocumento: 'Bogstavet passer ikke til nummeret. Tjek det.',
    ayudaCorreo: 'Brug den, organisationen kender dig under, så de kan finde dig uden at bede om legitimation.',
    ayudaDocumento: 'Kun hvis organisationen ikke kan identificere dig på anden måde. Send ikke en kopi af dit ID, medmindre de beder om det med en begrundelse.',
    opcionales: 'Tilføj ID-nummer eller telefon',
    opcional: '(valgfrit)',
    para: 'Til',
    asunto: 'Emne',
    mensaje: 'Besked',
    sinDpd: '[DPO’ens e-mail]',
    abrirCorreo: 'Åbn i min e-mail',
    copiar: 'Kopiér',
    copiarDpd: 'Kopiér DPO’ens e-mail',
    copiarAsunto: 'Kopiér emnet',
    copiarMensaje: 'Kopiér beskeden',
    copiado: 'Kopieret',
    largo: 'Beskeden er for lang til dit e-mailprogram. Vi kopierer teksten, når du åbner det: Indsæt den i selve e-mailen.',
    sinCorreo: 'Åbner din e-mail ikke, eller er teksten afkortet? Kopiér modtageren, emnet og beskeden, og indsæt dem i en ny e-mail.',
    sinJs: 'Søgningen og formularen kræver JavaScript, fordi brevet udarbejdes i din browser.',
    falta: (cosas: string[]) => `Mangler: ${cosas.join(', ').replace(/, ([^,]*)$/, ' og $1')}.`,
    faltas: {
      entidad: 'organisationens navn',
      dpd: 'DPO’ens e-mail',
      nombre: 'dit navn',
      correo: 'din e-mail',
      fechaSolicitud: 'datoen for din anmodning',
    },
    plazoVigente: (hasta: string) => `Der er endnu ikke gået en måned siden din anmodning. Vent, til fristen er udløbet, medmindre du allerede har fået et utilstrækkeligt svar. Frist: ${hasta}.`,
    listoEnviar: 'Klar til at sende.',
    listoCopiar: 'Klar til at kopiere.',
    listoImprimir: 'Klar til at udskrive og sende med posten.',
    autoridad: (enlace: string) => `Kopiér det ind i din klage til ${enlace}. Vedlæg din anmodning og dokumentation for, at du har sendt den.`,
    autoridadGenerica: 'Kopiér det, og indgiv det til databeskyttelsesmyndigheden i dit land.',
    autoridadesUe: 'Liste over databeskyttelsesmyndigheder i EU',
    plazo: 'De har en måned til at svare.',
    plazoTexto: 'Gem en kopi af den sendte e-mail: du får brug for den, hvis du skal klage til myndigheden.',
    imprimir: 'Udskriv eller gem som PDF',
    recordar: 'Mind mig om det om en måned',
    recordarAyuda: 'Henter en begivenhed til din kalender. Den indeholder kun organisationens navn og linket til denne side.',
    recordarTitulo: (entidad: string) => `Tjek, om ${entidad || 'organisationen'} har besvaret min anmodning`,
    recordarTexto: 'Hvis de ikke har svaret, så send påmindelsen, eller klag til tilsynsmyndigheden:',
    recordarArchivo: 'dpo-paamindelse.ics',
    impresoFecha: 'Dato',
    textoEscrito: 'Brevets tekst',
  },

  privacidad: {
    titulo: 'Privatliv',
    descripcion: 'Hvilke oplysninger denne hjemmeside behandler: intet af det, du skriver.',
    h1: 'Vi gemmer ikke det, du skriver',
    entradilla:
      'Denne hjemmeside består af statiske sider. Skabelonerne udfyldes i din browser og sendes aldrig til en server hos os.',
    h2a: 'Hvad der sker med dine oplysninger',
    puntos: [
      'Knappen »Åbn i min e-mail« sender teksten videre til dit eget e-mailprogram. Du bestemmer, om du vil sende den.',
      'Der er ingen konti, ingen formularer, der indsendes, og ingen database.',
      'Vi bruger ingen cookies og gemmer intet i din browser.',
      'Der er ingen statistikværktøjer eller scripts fra tredjeparter. Skrifttyperne hentes fra denne hjemmeside.',
      'Søgningen henter et indeks over databrud og filtrerer det på din enhed: det, du skriver, forlader den ikke.',
      'Kalenderpåmindelsen oprettes i din browser og indeholder kun organisationens navn og linket til siden.',
    ],
    h2b: 'Hvad der bliver registreret',
    parrafos: [
      'For at levere siderne og beskytte dem mod angreb passerer din IP-adresse og andre tekniske data om forespørgslen gennem Cloudflare, der distribuerer hjemmesiden, og gennem vores server. Vores server hostes hos Stackscale. Vi fører ingen besøgslog på vores server. Cloudflare kan opbevare disse data i en begrænset periode i henhold til sin privatlivspolitik.',
      'Din browser kan tilbyde at udfylde dit navn eller din e-mail automatisk: det er en funktion i browseren, og oplysningerne bliver på din enhed.',
    ],
    h2c: 'Dataansvarlig og dine rettigheder',
    responsable: 'Dataansvarlig for denne hjemmeside:',
    derechos: [
      'Retsgrundlaget er den legitime interesse i at levere hjemmesiden og holde den sikker (artikel 6, stk. 1, litra f, i databeskyttelsesforordningen). Cloudflare er en virksomhed fra USA, så disse data kan blive behandlet uden for Det Europæiske Økonomiske Samarbejdsområde med de garantier, som forordningen kræver.',
      'Du kan udøve din ret til indsigt, sletning, indsigelse og de øvrige rettigheder efter databeskyttelsesforordningen ved at skrive til den dataansvarlige, og du kan også klage til din databeskyttelsesmyndighed. Da vi ikke gemmer det, du skriver, har vi normalt ingen data, der identificerer dig.',
      'Siderne om sikkerhedsbrud indeholder offentlige oplysninger om organisationer. Hvis der står en personoplysning om dig, så skriv til os, og vi ser på det.',
      'Hvis du skriver til os, bruger vi kun din e-mailadresse og det, du fortæller os, til at svare dig og behandle din henvendelse.',
    ],
  },

  como: {
    titulo: 'Sådan spørger du DPO’en efter et databrud',
    descripcion:
      'Hvad en databeskyttelsesrådgiver er, hvad du kan bede om efter et databrud, hvor lang tid de har til at svare, og hvad du gør, hvis de ikke svarer.',
    h1: 'Sådan spørger du DPO’en efter et databrud',
    entradilla:
      'Hvis en organisation har mistet kontrollen over dine oplysninger, har du ret til at vide, hvad der er sket med dem. Databeskyttelsesforordningen (GDPR) gælder på samme måde i hele Den Europæiske Union.',
    quien: 'Hvem er DPO’en?',
    quienTexto:
      'Databeskyttelsesrådgiveren (DPO) overvåger, hvordan organisationen behandler personoplysninger, og tager sig af henvendelser fra personer, der udøver deres rettigheder. Offentlige myndigheder og mange virksomheder skal udpege en og offentliggøre kontaktoplysningerne (artikel 37-39 i databeskyttelsesforordningen). De står som regel i privatlivspolitikken.',
    que: 'Hvad du kan bede om',
    queLista: [
      ['Indsigt', ' (art. 15): en kopi af dine oplysninger, hvad de bruges til, og hvem de deles med.'],
      ['Oplysninger om databruddet', ': om det berører dig, hvilke oplysninger og hvilke foranstaltninger der er truffet. Hvis bruddet indebærer en høj risiko, skal de underrette dig (art. 34).'],
      ['Sletning', ' (art. 17): at de sletter dine oplysninger, hvis de ikke længere har grund til at opbevare dem.'],
    ],
    plazos: 'Frister',
    plazosTexto:
      'Organisationen skal svare inden for en måned. Den kan forlænge fristen med yderligere to måneder, hvis den begrunder det og giver dig besked inden for den første måned (art. 12, stk. 3). Det er gratis at få svar.',
    noContesta: 'Hvis de ikke svarer',
    noContestaTexto:
      'Send en påmindelse, og hvis de stadig ikke svarer, så indgiv en klage til tilsynsmyndigheden i dit land (art. 77). Vedlæg din anmodning og dokumentation for, at du har sendt den.',
    autoridadPais: 'I Spanien er det',
    boton: 'Find en organisation',
  },

  noEncontrada: { titulo: 'Siden blev ikke fundet', h1: 'Denne side findes ikke', volver: 'Tilbage til søgningen' },
}

export default da
