import type { Paginas } from '../es/paginas'

const paginas: Paginas = {
  piePagina: {
    lema: 'Vraag uitleg aan wie je persoonsgegevens heeft gelekt, in elk land van de Europese Unie.',
    navegacion: 'Voettekst',
    proyecto: 'Het project',
    fuentes: 'Bronnen',
    participa: 'Doe mee',
    idioma: 'Taal',
    autoridades: 'Autoriteiten in de EU',
    codigo: 'Broncode',
    codigoPronto: 'Broncode (binnenkort)',
    proponerDpd: 'Een e-mailadres van een FG voorstellen',
    creado: 'Gemaakt door',
    y: 'en',
    alojamiento: 'Samenwerking voor private cloudhosting met Stackscale.',
    cookies: 'Deze website gebruikt geen cookies, behalve de strikt noodzakelijke technische cookies',
    cookiesEnlace: 'die de hostingprovider kan plaatsen',
    cookiesTitulo: 'Cookies',
    cookiesTexto:
      'Deze website plaatst geen eigen cookies of cookies van derden, en geen cookies voor advertenties of analyse. Alleen het netwerk dat de site verspreidt en beschermt (Cloudflare) kan in bepaalde gevallen een strikt noodzakelijke technische cookie gebruiken om de site te beschermen tegen geautomatiseerde aanvallen. Die dient niet om je te identificeren of te volgen, en daarom vragen we geen toestemming.',
  },

  manifiesto: {
    titulo: 'Manifest',
    descripcion: 'Waarom deze website bestaat: vragen naar je gegevens is een recht en zou geen advocaat moeten vereisen.',
    h1: 'Jouw gegevens, jouw antwoorden',
    entradilla:
      'Als een bedrijf je gegevens kwijtraakt, krijg je meestal een algemene e-mail, of zelfs dat niet. Je hebt recht op meer: te weten welke gegevens, wat er is gebeurd en wat ze gaan doen. Deze website bestaat zodat het uitoefenen van dat recht je vijf minuten kost.',
    principios: [
      ['Vragen is een recht', 'De Algemene verordening gegevensbescherming verplicht tot een kosteloos antwoord binnen een maand. Het is geen gunst en geen klacht: het is de wet.'],
      ['Geen advocaten, geen eindeloze formulieren', 'Duidelijke voorbeeldbrieven met de artikelen erbij, die je kunt lezen en aanpassen voordat je ze verstuurt.'],
      ['Jouw gegevens zijn niet ons verdienmodel', 'Geen account, geen advertenties en geen profielen: we tellen bezoeken, geen mensen. Wat je typt, verlaat je browser niet.'],
      ['Open bronnen, met vermelding', 'Elk datalek verwijst naar de oorspronkelijke bron en wordt getoond in de taal waarin het is gepubliceerd.'],
      ['Heel Europa', 'Dezelfde verordening in alle landen van de Unie. De website spreekt meerdere talen en wil er meer spreken.'],
      ['Open source', 'Iedereen kan nagaan hoe het werkt, het kopiëren of verbeteren.'],
    ],
    cierre: 'Hoe meer mensen vragen stellen, hoe duurder het voor organisaties wordt om gegevens niet te beschermen.',
  },

  criterios: {
    titulo: 'Criteria',
    descripcion: 'Waar de datalekken en de e-mailadressen van FG’s vandaan komen, hoe ze worden getoond en wie achter deze website zit.',
    h1: 'Criteria',
    entradilla: 'Wat we publiceren, waar het vandaan komt en wat de beperkingen zijn.',
    secciones: [
      {
        id: 'fuentes',
        h2: 'Waar de datalekken vandaan komen',
        parrafos: [
          'ContactDPO: eigen beschrijvingen van gevallen, vooral in Spanje en Frankrijk, door ons geschreven op basis van officiële verklaringen en de pers, met een link naar elke bron. We gebruiken nooit de slachtofferlijsten die criminelen publiceren. Als ze er zijn, staan artikelen van opensecurity.es, revistacloud.com en cloudnews.tech bovenaan; deze media hebben dezelfde beheerder als deze website.',
          'brechas.es: een redactioneel overzicht van datalekken die mensen in Spanje treffen. We nemen alleen feiten (organisatie, datum, soorten gegevens en e-mailadres voor gegevensbescherming) en links over; de tekst is van ons en we vermelden altijd de oorspronkelijke melding.',
          'Bonjour la fuite: een gezamenlijk bijgehouden overzicht van datalekken die mensen in Frankrijk treffen, onder de MIT-licentie. We nemen de gegevens en links over; de tekst is van ons en we vermelden altijd de oorspronkelijke melding.',
          'Have I Been Pwned: een openbare lijst van datalekken wereldwijd, met een CC BY 4.0-licentie. We laten de lekken weg die als gevoelig zijn gemarkeerd, spamlijsten, verzonnen en ingetrokken lekken.',
          'De bronnen worden bijgewerkt telkens wanneer er een nieuwe versie van de website wordt gepubliceerd.',
          'Deze projecten en ContactDPO zijn geen officieel kanaal om datalekken te melden: dat doe je bij de gegevensbeschermingsautoriteit.',
        ],
      },
      {
        id: 'idioma',
        h2: 'Taal van de teksten',
        parrafos: [
          'De teksten van Have I Been Pwned worden getoond zoals ze zijn gepubliceerd. De andere zijn door ContactDPO geschreven of automatisch gegenereerd op basis van de feiten van elk geval. Ze worden niet vertaald en de taal wordt vermeld. De pagina’s en de voorbeeldbrieven zijn wel vertaald.',
        ],
      },
      {
        id: 'dpd',
        h2: 'E-mailadressen van FG’s',
        parrafos: [
          'Een e-mailadres is “gecontroleerd” als we het hebben gezien op de eigen website van de organisatie, meestal in de privacyverklaring. We bewaren de link en de datum.',
          'Als we het niet hebben gecontroleerd, maar de melding van brechas.es het vermeldt, tonen we het en zeggen we dat erbij. Is er geen adres, dan blijft het veld leeg zodat je het zelf kunt invullen.',
          'E-mailadressen veranderen: controleer de privacyverklaring van de organisatie voordat je verstuurt.',
        ],
      },
      {
        id: 'plantillas',
        h2: 'Voorbeeldbrieven',
        parrafos: [
          'Ze zijn gebaseerd op Verordening (EU) 2016/679. Ze zijn bedoeld als hulpmiddel en vervangen geen juridisch advies.',
          'Je kunt de tekst aanpassen voordat je hem verstuurt. Je bent zelf verantwoordelijk voor wat je verstuurt.',
        ],
      },
      {
        id: 'errores',
        h2: 'Fouten',
        parrafos: [
          'Zie je een onjuist gegeven, een e-mailadres dat niet meer werkt of een voorbeeldbrief die beter kan? Laat het ons weten via de pagina Doe mee.',
        ],
      },
      {
        id: 'responsable',
        h2: 'Wie erachter zit',
        parrafos: [
          'Het is een persoonlijk en gratis project, zonder sponsors of advertenties. Het heeft geen band met de genoemde organisaties of met de gegevensbeschermingsautoriteiten.',
        ],
      },
    ],
  },

  colaborar: {
    titulo: 'Doe mee',
    descripcion: 'Hoe je kunt helpen: e-mailadressen van FG’s, vertalingen, bronnen van datalekken, correcties en code.',
    h1: 'Doe mee',
    entradilla: 'De website wordt beter met elk gecontroleerd e-mailadres, elke nagekeken vertaling en elke verbeterde fout.',
    secciones: [
      {
        id: 'dpd',
        h2: 'Stel een e-mailadres van een FG voor',
        parrafos: [
          'Geef de organisatie, het e-mailadres en het adres van de eigen pagina van de organisatie waarop het staat, meestal de privacyverklaring. Zonder die pagina kunnen we het niet als gecontroleerd markeren.',
        ],
      },
      {
        id: 'traducir',
        h2: 'Vertaal of controleer een taal',
        parrafos: [
          'Behalve het Spaans is de website met AI vertaald. Vooral de brieven moeten worden nagekeken door moedertaalsprekers met kennis van gegevensbescherming: mensen sturen ze naar organisaties en autoriteiten. Elke taal staat in een eigen map in de code, en de handleiding TRANSLATING.md legt uit hoe je een taal controleert of toevoegt.',
        ],
      },
      {
        id: 'fuentes',
        h2: 'Stel een bron van datalekken voor',
        parrafos: [
          'We zoeken openbare overzichten van datalekken per organisatie, met een licentie die hergebruik toestaat en in een machineleesbaar formaat.',
        ],
      },
      {
        id: 'errores',
        h2: 'Verbeter een fout',
        parrafos: [
          'Een e-mailadres dat niet aankomt, een verkeerde datum, een onduidelijke zin: alles telt. Vermeld de bron die het aantoont.',
        ],
      },
      {
        id: 'codigo',
        h2: 'Broncode',
        parrafos: ['De website is open source onder de MIT-licentie.'],
      },
    ],
    acceso: 'De repository is voorlopig privé. We geven toegang aan gekwalificeerde mensen die willen meewerken aan vertalingen, juridische teksten of code, nadat we hebben gecontroleerd dat het contact echt is. Schrijf ons wie je bent, waarmee je wilt helpen en wat je GitHub-gebruikersnaam is.',
    contacto: 'Schrijf de auteur',
    repositorio: 'Bekijk de repository',
  },

  avisoCompleto: {
    h2: 'Is de melding die u hebt gekregen volledig?',
    intro: 'Als het datalek waarschijnlijk een hoog risico voor u inhoudt, moet de organisatie u onverwijld en in duidelijke taal informeren (artikel 34 AVG). Vergelijk het bericht met deze lijst.',
    debe: 'Volgens de AVG moet erin staan',
    obligatorio: [
      'Wat er is gebeurd: de aard van het datalek.',
      'Bij wie u terechtkunt: de contactgegevens van de FG of een ander contactpunt.',
      'Wat de waarschijnlijke gevolgen zijn.',
      'Welke maatregelen zijn of worden genomen om het lek aan te pakken en de schade te beperken.',
    ],
    ademas: 'De Spaanse toezichthouder vraagt daarnaast',
    recomendado: [
      'Wanneer het is gebeurd.',
      'Welke persoonsgegevens zijn getroffen.',
      'Wat u zelf kunt doen om u te beschermen.',
    ],
    cierre: 'Ontbreekt er iets, vraag er dan naar: de brief over een datalek op deze site vraagt naar bijna al deze punten. Volgens de Spaanse toezichthouder kan een onvolledige melding gelden als niet gedaan; bewaar het bericht dus voor een eventuele klacht. Is er geen hoog risico, dan hoeft men u misschien niet te informeren, maar u kunt het altijd vragen.',
    enlace: 'Bent u geïnformeerd? Controleer of het bericht volledig is',
  },

  filtro: {
    nav: 'Filteren op land',
    todos: 'Alle landen',
    buscar: 'Land zoeken',
    ninguno: 'Geen land gevonden',
    brechas: 'Datalekken',
    empresas: 'Organisaties',
    anios: 'Alle jaren',
    riesgos: 'Alle risiconiveaus',
    notaRiesgo: 'Het risico is indicatief en hangt af van het gevoeligste gegeven in elke zaak: zeer hoog bij gezondheidsgegevens of andere extra beschermde gegevens, of volledige kaartgegevens; hoog bij identiteitsnummers, bankrekeningen of wachtwoorden; gemiddeld bij contactgegevens; laag als het alleen om het e-mailadres gaat. Als de bron zelf een risico vermeldt, tonen we dat. Het zegt niet hoeveel mensen zijn getroffen.',
    mas: 'Meer tonen',
    filtros: 'Filters',
    limpiar: 'Filters wissen',
    nada: 'Niets gevonden met deze filters.',
    nota: 'Het land komt uit de vermelding of uit het webadres van de organisatie. Datalekken zonder duidelijk land staan onder ‘Alle landen’.',
  },

  paginacion: {
    anterior: 'Vorige',
    siguiente: 'Volgende',
    pagina: (n: number, total: number) => `Pagina ${n} van ${total}`,
    titulo: (n: number) => `Recente datalekken, pagina ${n}`,
    nav: 'Paginering',
  },

  ico: {
    nombre: 'ICO (Verenigd Koninkrijk)',
    titulo: 'Meldingen bij de ICO',
    texto: (n: number) => `Deze organisatie heeft ${n === 1 ? 'een cyberbeveiligingsincident' : `${n} cyberbeveiligingsincidenten`} met persoonsgegevens gemeld bij de ICO, de gegevensbeschermingsautoriteit van het Verenigd Koninkrijk.`,
    aviso: 'De ICO publiceert alleen de organisatie, de sector en de data: niet welke gegevens zijn getroffen of hoeveel mensen. Dat er een melding is gedaan, betekent niet dat het ernstig was; vraag de FG of het jou raakt.',
    uk: 'In het Verenigd Koninkrijk geldt de UK GDPR, met dezelfde rechten als de AVG. Als ze niet antwoorden, dien je de klacht in bij de ICO.',
    recibida: 'Gemeld',
    cerrada: 'Gesloten door de ICO',
    decision: 'Besluit',
    ref: 'Dossier',
    sector: 'Sector',
    licencia: 'Bevat informatie uit de publieke sector met een Open Government Licence v3.0.',
    noEncontrada: 'We hebben deze organisatie niet gevonden in de gegevens van de ICO.',
    criterio: 'ICO (Verenigd Koninkrijk): datalekken die organisaties bij de Britse autoriteit melden, elk kwartaal gepubliceerd onder de Open Government Licence v3.0. We gebruiken alleen de zaken die als cyberbeveiligingsincident zijn aangemerkt en groeperen ze per organisatie. Ze bevatten geen beschrijving en geen soorten gegevens.',
  },

  marco: {
    avisoSuspendida: 'Let op: toen we het controleerden, had deze autoriteit het indienen van klachten tijdelijk opgeschort. Bekijk haar pagina.',
    avisoLander: (enlace: string) => `In Duitsland valt het toezicht op particuliere bedrijven onder de autoriteit van elke deelstaat: ${enlace}.`,
    listaLander: 'lijst van de autoriteiten van de Länder',
    idioma: 'Taal van de brief',
    idiomaAyuda: 'Standaard de taal van de website. Wijzig die als de organisatie in een ander land zit.',
    entidad: 'Waar zit de organisatie?',
    entidadAyuda: 'Dit bepaalt welke wet de brief noemt. Weet je het niet, dan noemt de brief alleen de AVG, die in de hele EU geldt.',
    residencia: 'Waar woon je?',
    residenciaAyuda: 'Dit bepaalt bij welke autoriteit je een klacht kunt indienen als ze niet antwoorden: dat kan altijd in je eigen land, ook als de organisatie elders zit.',
    noSe: 'Weet ik niet',
    elige: 'Kies je land',
    ue: 'Europese Unie',
    eee: 'Europese Economische Ruimte',
    otros: 'Overige',
    fuera: 'Buiten Europa',
    autoridadDe: (enlace: string) => `Kopieer het in je klacht bij je gegevensbeschermingsautoriteit: ${enlace}. Voeg je verzoek en het bewijs dat je het hebt verstuurd bij.`,
    tambienIco: (enlace: string) => `Omdat de organisatie in het Verenigd Koninkrijk zit, kun je ook een klacht indienen bij de ${enlace}.`,
    autonomicas: (lista: string) => `Een klacht tegen een regionale of lokale overheidsinstantie in Andalusië, Catalonië of Baskenland dien je in bij de autoriteit van die regio, niet bij de AEPD: ${lista}.`,
    fueraAyuda: 'Als je buiten Europa woont, kun je een klacht indienen bij de autoriteit van het land waar de organisatie zit of van het land waar de inbreuk plaatsvond.',
  },

  blf: {
    volumen: 'Getroffenen',
    subcontratista: 'Via',
    reivindicada: 'Opgeëist door wie zegt de gegevens te hebben; de organisatie heeft het niet bevestigd.',
    sensibles: 'Bevat bijzondere persoonsgegevens (art. 9 AVG): gezondheid, opvattingen, afkomst…',
  },

  requisitos: {
    h2: 'Vereisten van sommige autoriteiten',
    intro:
      'Elke autoriteit heeft haar eigen procedure. We hebben deze verschillen op 20 december 2026 gecontroleerd; bekijk altijd de pagina van jouw autoriteit voordat je een klacht indient.',
    lista: [
      ['Hongarije, Polen en Bulgarije', 'voor een klacht via internet vragen ze een elektronische identificatie of handtekening uit dat land. Zonder die identificatie moet je een andere weg kiezen, zoals de post: bekijk hun pagina.'],
      ['Letland, Slovenië, Roemenië en Duitsland', 'hebben geen webformulier. Je dient de klacht in met een downloadbaar document, per e-mail of per post, of met een pdf.'],
      ['Duitsland', 'het toezicht op particuliere bedrijven valt onder de autoriteit van elke deelstaat (Land), niet onder de federale autoriteit.'],
      ['Zweden', 'eist dat je het eerst aan de organisatie hebt gevraagd en een maand hebt gewacht, zoals deze website doet.'],
      ['België', 'toen we het controleerden, was het indienen van klachten tijdelijk opgeschort.'],
    ],
  },

  traduccion: {
    aviso: 'Deze vertaling is gemaakt met AI en moet nog worden nagekeken door een moedertaalspreker.',
    revisar: 'Help met nakijken',
    todos: 'Alle talen',
  },
}

export default paginas
