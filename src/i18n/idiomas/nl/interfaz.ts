/** Textos de la interfaz: menús, portada, ficha, formulario… */
import { formatoFecha } from '../../comun'
import type { Interfaz } from '../es/interfaz'
import plantillas, { fecha, locale } from './plantillas'

const nl: Interfaz = {
  codigo: 'nl',
  nombre: 'Nederlands',
  locale,
  fecha,
  fechaCorta: (iso: string) => formatoFecha(locale, iso, 'corta'),
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  /** Qué hace la web, en este idioma; la marca (ContactDPO) es la misma en todos. */
  descriptor: 'Vraag het de FG',
  saltar: 'Naar de inhoud',
  inicio: 'home',
  idioma: 'Taal',
  nav: { escribir: 'Schrijf een FG', como: 'Hoe het werkt', privacidad: 'Privacy' },
  pie: {
    lema: 'Gratis, zonder account en zonder op te slaan wat je typt.',
    fuentes: 'Bronnen van de datalekken',
    aviso: 'Ga voordat je een klacht verstuurt goed na of je dat in jouw geval kunt doen. Deze website geeft geen juridisch advies en raadt geen verzending aan: ze laat alleen zien wat je zou kunnen doen als het op jou van toepassing is.',
  },

  portada: {
    titulo: 'ContactDPO: vraag uitleg over je gelekte gegevens',
    antetitulo: 'Gratis · Zonder account · Je gegevens blijven bij jou',
    lema: 'Vraag wie je gegevens heeft gelekt wat ermee is gebeurd.',
    entradilla:
      'Zoek de organisatie, vul je gegevens in en wij stellen de brief aan haar functionaris voor gegevensbescherming op, met verwijzing naar de wet. Je verstuurt hem zelf, vanuit je eigen e-mail.',
    buscar: 'Bedrijf of organisatie',
    buscarAyuda: (total: string, conBrechasEs: boolean, conBonjour: boolean) =>
      `Zoek in ${total} datalekken van eigen bronnen, bedrijven en media, ${conBrechasEs ? 'brechas.es, ' : ''}${conBonjour ? 'Bonjour la fuite, ' : ''}Have I Been Pwned en de Britse ICO. Wat je typt, verlaat je browser niet.`,
    sinResultados: 'We hebben die organisatie niet gevonden. Je kunt haar FG toch schrijven met de algemene voorbeeldbrief.',
    escribirSinBrecha: 'Schrijf een willekeurige organisatie',
    resultados: (n: number) => (n ? `${n} ${n === 1 ? 'resultaat' : 'resultaten'}` : 'Geen resultaten'),
    conDpd: 'E-mailadres FG bekend',
    recientes: 'Recente datalekken',
    noEsta: 'Staat de jouwe er niet bij? Schrijf een willekeurige organisatie →',
  },

  pasos: {
    titulo: 'Hoe het werkt',
    lista: [
      { t: 'Zoek de organisatie', d: 'Het bedrijf of de overheidsinstantie die het datalek had of die je gegevens heeft.' },
      { t: 'Kies en vul in', d: 'Klacht, inzage, wissing of herinnering. Je ziet de brief terwijl je typt.' },
      { t: 'Verstuur hem zelf', d: 'Hij opent in je e-mail, al gericht aan de FG. Ze hebben een maand om te antwoorden.' },
    ],
  },

  ficha: {
    titulo: (entidad: string) => `Datalek bij ${entidad}: vraag het de FG`,
    descripcion: (entidad: string, f: string) =>
      `Wat er bekend is over het datalek bij ${entidad} van ${fecha(f)} en hoe je de functionaris voor gegevensbescherming vraagt of het jou raakt.`,
    volver: 'Zoek een andere organisatie',
    antetitulo: 'Datalek',
    aviso: 'Melding',
    publicada: 'Gepubliceerd',
    incidente: 'Incident',
    cuentas: 'Getroffen accounts',
    riesgo: 'Risico',
    riesgos: { 'muy-alto': 'Zeer hoog', alto: 'Hoog', medio: 'Gemiddeld', bajo: 'Laag' },
    dpd: 'FG',
    dpdOk: 'E-mailadres gecontroleerd',
    dpdFuente: 'E-mailadres volgens brechas.es',
    dpdNo: 'E-mailadres nog niet gevonden',
    dpdDerechos: 'E-mailadres voor privacyverzoeken',
    dpdPostal: 'Alleen per post',
    pendiente: 'Omvang nog onduidelijk: de organisatie heeft nog niet laten weten welke gegevens zijn getroffen.',
    esperar: 'Het heeft nu nog geen zin om de brief over het datalek te versturen: de organisatie weet mogelijk zelf nog niet of het jou betreft. Wacht tot zij dat duidelijk maakt of je informeert.',
    noVerificada: 'Have I Been Pwned heeft dit datalek niet kunnen verifiëren.',
    quePaso: 'Wat er is gebeurd',
    datos: 'Welke gegevens zijn getroffen',
    respuesta: 'Wat de organisatie heeft gedaan',
    consejo: 'Wat je kunt doen',
    fuentes: 'Bronnen',
    fichaDe: 'Melding van',
    textoEn: (idioma: string) => `Tekst in het ${idioma}, zoals gepubliceerd door de bron.`,
    /** Fichas escritas por nosotros. */
    textoPropio: (idioma: string, revisado: string) => `Tekst in het ${idioma}, door ContactDPO geschreven op basis van de vermelde bronnen. Laatst gecontroleerd: ${revisado}.`,
    textoGenerado: (idioma: string, fuente: string) => `Tekst in het ${idioma}, door ContactDPO gegenereerd op basis van de feiten die ${fuente} vermeldt.`,
  },

  escribir: {
    titulo: 'Schrijf de FG van een willekeurige organisatie',
    descripcion:
      'Voorbeeldbrieven om je rechten op gegevensbescherming uit te oefenen bij elk bedrijf of elke overheidsinstantie, ook als die niet in ons overzicht van datalekken staat.',
    antetitulo: 'Je rechten',
    entradilla:
      'Ook zonder datalek heb je het recht te weten welke gegevens een bedrijf of overheidsinstantie over je bewaart, waarvoor die worden gebruikt, en te vragen ze te wissen.',
  },

  generador: {
    titulo: 'Stel je brief op',
    privacidad: 'Wat je typt, verlaat je browser niet: het bericht opent in je eigen e-mailprogramma.',
    paso1: 'Wat wil je vragen?',
    grupos: { inicial: 'Eerste verzoek', seguimiento: 'Als ze niet hebben geantwoord' },
    paso2: 'Aan wie is het gericht?',
    paso2Autoridad: 'Tegen wie dien je de klacht in?',
    paso3: 'Je gegevens',
    paso3Ayuda: 'Hiermee kan de organisatie je identificeren. Ze worden nergens opgeslagen.',
    paso4: 'Controleer en verstuur',
    obligatorio: 'verplicht',
    paraEnviar: 'om hem per e-mail te versturen',
    campos: {
      nombre: 'Volledige naam',
      correo: 'Je e-mailadres',
      documento: 'Nummer identiteitsbewijs',
      telefono: 'Telefoon',
      entidad: 'Organisatie',
      fechaAviso: 'Datum van de melding van het datalek',
      fechaSolicitud: 'Wanneer je je verzoek hebt verstuurd',
    },
    ejemplos: { nombre: 'Voornaam Achternaam', correo: 'jij@voorbeeld.nl', dpd: 'fg@bedrijf.nl', documento: '', telefono: '06 12345678' },
    cambiarEntidad: 'Andere organisatie kiezen',
    correoDpd: 'E-mailadres van de FG',
    dpdComprobado: (enlace: string) => `Gecontroleerd op ${enlace}. Kijk of het nog klopt.`,
    dpdPolitica: 'haar privacyverklaring',
    dpdDeBrechas: 'Vermeld in de melding van brechas.es. Controleer het in hun privacyverklaring.',
    dpdAyuda: 'Je vindt het in de privacyverklaring op hun website. Het begint vaak met “fg”, “dpo”, “privacy” of “gegevensbescherming”.',
    derechosAyuda: 'Dit is het adres dat de organisatie opgeeft voor privacyverzoeken, niet dat van haar FG.',
    postalTitulo: 'Postadres van de FG',
    postalAyuda: 'We hebben geen e-mailadres van de FG gevonden. Druk de brief af, onderteken hem en verstuur hem aangetekend. Bewaar het verzendbewijs.',
    buscarDpd: 'Zoek hun privacyverklaring',
    buscarDpdConsulta: (entidad: string) => `${entidad} privacyverklaring functionaris voor gegevensbescherming`,
    otraPestana: '(opent in een nieuw tabblad)',
    errorCorreo: 'Dit lijkt geen geldig e-mailadres. Controleer of het een @ en een domein bevat.',
    errorDocumento: 'De letter past niet bij het nummer. Controleer het.',
    ayudaCorreo: 'Gebruik het adres waarmee de organisatie je kent: zo kunnen ze je vinden zonder om een identiteitsbewijs te vragen.',
    ayudaDocumento: 'Alleen als de organisatie je niet op een andere manier kan identificeren. Stuur geen kopie van je identiteitsbewijs, tenzij ze daar met een reden om vragen.',
    opcionales: 'Nummer identiteitsbewijs of telefoon toevoegen',
    opcional: '(optioneel)',
    para: 'Aan',
    asunto: 'Onderwerp',
    mensaje: 'Bericht',
    sinDpd: '[e-mailadres van de FG]',
    abrirCorreo: 'Openen in mijn e-mail',
    copiar: 'Kopiëren',
    copiarDpd: 'E-mailadres van de FG kopiëren',
    copiarAsunto: 'Onderwerp kopiëren',
    copiarMensaje: 'Bericht kopiëren',
    copiado: 'Gekopieerd',
    largo: 'Het bericht is te lang voor je e-mailprogramma. Bij het openen kopiëren we de tekst: plak die in het bericht.',
    sinCorreo: 'Opent je e-mail niet of is de tekst afgekapt? Kopieer de ontvanger, het onderwerp en het bericht en plak ze in een nieuwe e-mail.',
    sinJs: 'De zoekfunctie en het formulier hebben JavaScript nodig, omdat de brief in je browser wordt opgesteld.',
    falta: (cosas: string[]) => `Nog nodig: ${cosas.join(', ').replace(/, ([^,]*)$/, ' en $1')}.`,
    faltas: {
      entidad: 'de naam van de organisatie',
      dpd: 'het e-mailadres van de FG',
      nombre: 'je naam',
      correo: 'je e-mailadres',
      fechaSolicitud: 'de datum van je verzoek',
    },
    plazoVigente: (hasta: string) => `Er is nog geen maand verstreken sinds je verzoek. Wacht tot de termijn voorbij is, tenzij je al een ontoereikend antwoord hebt gekregen. Uiterste datum: ${hasta}.`,
    listoEnviar: 'Klaar om te versturen.',
    listoCopiar: 'Klaar om te kopiëren.',
    listoImprimir: 'Klaar om af te drukken en per post te versturen.',
    autoridad: (enlace: string) => `Kopieer het in je klacht bij de ${enlace}. Voeg je verzoek en het bewijs dat je het hebt verstuurd bij.`,
    autoridadGenerica: 'Kopieer het en dien het in bij de gegevensbeschermingsautoriteit van je land.',
    autoridadesUe: 'Lijst van gegevensbeschermingsautoriteiten in de EU',
    plazo: 'Ze hebben een maand om te antwoorden.',
    plazoTexto: 'Bewaar een kopie van de verstuurde e-mail: die heb je nodig als je een klacht moet indienen bij de toezichthouder.',
    imprimir: 'Afdrukken of opslaan als pdf',
    recordar: 'Herinner me over een maand',
    recordarAyuda: 'Downloadt een afspraak voor je agenda. Die bevat alleen de naam van de organisatie en de link naar deze pagina.',
    recordarTitulo: (entidad: string) => `Controleren of ${entidad || 'de organisatie'} mijn verzoek heeft beantwoord`,
    recordarTexto: 'Als ze niet hebben geantwoord, stuur dan de herinnering of dien een klacht in bij de toezichthoudende autoriteit:',
    recordarArchivo: 'herinnering-fg.ics',
    impresoFecha: 'Datum',
    textoEscrito: 'Tekst van de brief',
  },

  privacidad: {
    titulo: 'Privacy',
    descripcion: 'Welke gegevens deze website verwerkt: niets van wat je typt.',
    h1: 'We slaan niet op wat je typt',
    entradilla:
      'Deze website bestaat uit statische pagina’s. De voorbeeldbrieven worden in je browser ingevuld en nooit naar een server van ons gestuurd.',
    h2a: 'Wat er met je gegevens gebeurt',
    puntos: [
      'De knop “Openen in mijn e-mail” geeft de tekst door aan je eigen e-mailprogramma. Jij beslist of je het verstuurt.',
      'Er zijn geen accounts, geen formulieren die worden verzonden en geen database.',
      'We gebruiken geen cookies en slaan niets op in je browser.',
      'Er zijn geen analysediensten of scripts van derden. De lettertypen komen van deze website zelf.',
      'De zoekfunctie downloadt een index van datalekken en filtert die op je apparaat: wat je typt, verlaat het niet.',
      'De agendaherinnering wordt in je browser gemaakt en bevat alleen de naam van de organisatie en de link naar de pagina.',
    ],
    h2b: 'Wat wel wordt vastgelegd',
    parrafos: [
      'Om de pagina’s te leveren en tegen aanvallen te beschermen, gaan je IP-adres en andere technische gegevens van het verzoek via Cloudflare, dat de website verspreidt, en via onze server. Onze server wordt gehost bij Stackscale. Op onze server houden we geen bezoekerslogboek bij. Cloudflare kan die gegevens gedurende beperkte tijd bewaren, volgens zijn privacybeleid.',
      'Je browser kan aanbieden je naam of e-mailadres automatisch in te vullen: dat is een functie van de browser, en die gegevens blijven op je apparaat.',
    ],
    h2c: 'Verantwoordelijke en je rechten',
    responsable: 'Verantwoordelijke voor deze website:',
    derechos: [
      'De rechtsgrond is het gerechtvaardigd belang om de website aan te bieden en te beveiligen (artikel 6, lid 1, onder f, AVG). Cloudflare is een bedrijf uit de Verenigde Staten; die gegevens kunnen dus buiten de Europese Economische Ruimte worden verwerkt, met de waarborgen die de AVG vereist.',
      'Je kunt je rechten op inzage, wissing, bezwaar en de andere rechten uit de AVG uitoefenen door de verantwoordelijke te schrijven, en ook een klacht indienen bij je gegevensbeschermingsautoriteit. Omdat we niet bewaren wat je typt, hebben we normaal gesproken geen gegevens die jou identificeren.',
      'De pagina’s over datalekken bevatten openbare informatie over organisaties. Staat er een persoonsgegeven van jou in, schrijf ons dan en we bekijken het.',
      'Als je ons schrijft, gebruiken we je e-mailadres en wat je ons vertelt alleen om je te antwoorden en je verzoek te behandelen.',
    ],
  },

  como: {
    titulo: 'Hoe je na een datalek de FG om uitleg vraagt',
    descripcion:
      'Wat een functionaris voor gegevensbescherming is, wat je na een datalek kunt vragen, hoeveel tijd ze hebben om te antwoorden en wat je doet als ze niet reageren.',
    h1: 'Hoe je na een datalek de FG om uitleg vraagt',
    entradilla:
      'Als een organisatie de controle over je gegevens is kwijtgeraakt, heb je het recht te weten wat ermee is gebeurd. De Algemene verordening gegevensbescherming (AVG) geldt op dezelfde manier in de hele Europese Unie.',
    quien: 'Wie is de FG?',
    quienTexto:
      'De functionaris voor gegevensbescherming (FG) houdt toezicht op hoe de organisatie persoonsgegevens verwerkt en behandelt verzoeken van mensen die hun rechten uitoefenen. Overheidsinstanties en veel bedrijven zijn verplicht er een aan te wijzen en de contactgegevens te publiceren (artikelen 37 tot en met 39 AVG). Je vindt ze meestal in de privacyverklaring.',
    que: 'Wat je kunt vragen',
    queLista: [
      ['Inzage', ' (art. 15): een kopie van je gegevens, waarvoor ze worden gebruikt en met wie ze worden gedeeld.'],
      ['Informatie over het datalek', ': of het jou raakt, welke gegevens en welke maatregelen zijn genomen. Als het datalek een hoog risico met zich meebrengt, moeten ze het je melden (art. 34).'],
      ['Wissing', ' (art. 17): dat ze je gegevens wissen als ze geen reden meer hebben om ze te bewaren.'],
    ],
    plazos: 'Termijnen',
    plazosTexto:
      'De organisatie moet binnen een maand antwoorden. Ze kan die termijn met nog twee maanden verlengen als ze dat motiveert en het je binnen de eerste maand laat weten (art. 12, lid 3). Antwoorden is kosteloos.',
    noContesta: 'Als ze niet antwoorden',
    noContestaTexto:
      'Stuur een herinnering en, als ze nog steeds niet antwoorden, dien dan een klacht in bij de toezichthoudende autoriteit van je land (art. 77). Voeg je verzoek en het bewijs dat je het hebt verstuurd bij.',
    autoridadPais: 'In Spanje is dat de',
    boton: 'Zoek een organisatie',
  },

  noEncontrada: { titulo: 'Pagina niet gevonden', h1: 'Deze pagina bestaat niet', volver: 'Terug naar de zoekfunctie' },
}

export default nl
