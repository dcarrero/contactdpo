import type { Casos } from '../es/casos'

const casos: Casos = {
  proveedores: {
    titulo: 'Aangevallen leveranciers',
    lema: 'Soms is niet het bedrijf dat je kent aangevallen, maar een ander bedrijf dat ervoor werkt.',
    de: 'Getroffen via {x}',
    texto: 'Als je met een van deze organisaties te maken hebt gehad, kunnen je gegevens uit de systemen van {x} zijn gelekt, ook al zegt die naam je niets. Het kan om meer dan één aanval gaan.',
    quien: 'Aan wie schrijf je? Meestal aan de organisatie waarmee je te maken had: die heeft de dienst ingeschakeld en moet je antwoorden.',
    ficha: 'Pagina over {x}',
    otros: 'Andere leveranciers',
  },
  estados: {
    estado: 'Status',
    confirmada: 'Bevestigd',
    pendiente: 'Nog te bevestigen',
    anunciada: 'Geclaimd door de aanvaller',
    todos: 'Alle statussen',
    nota: '‘Bevestigd’ betekent dat de organisatie, een autoriteit, de pers of het oorspronkelijke register het meldt. ‘Geclaimd door de aanvaller’ betekent dat de organisatie het niet heeft bevestigd.',
  },
  consulta: {
    titulo: 'Heeft het nu al zin om te schrijven?',
    ayuda: 'Drie vragen om je op weg te helpen. We bewaren je antwoorden niet.',
    p1: 'Ben of was je klant, gebruiker of werknemer van deze organisatie?',
    p2: 'Heeft de organisatie je ingelicht of bevestigd welke gegevens zijn getroffen?',
    p3: 'Heb je al geschreven?',
    si: 'Ja',
    no: 'Nee',
    inicio: 'Beantwoord de vragen en we stellen de volgende stap voor. Jij beslist.',
    ajeno: 'Als je nooit met de organisatie te maken hebt gehad, is dit misschien niet op jou van toepassing. Heb je een melding gekregen, controleer dan eerst of die echt is.',
    puedes: 'Je kunt vragen of je getroffen bent en om welke gegevens het gaat. Lees de brief goed door voordat je hem verstuurt.',
    escrito: 'Is er een maand zonder antwoord voorbij, dan kun je een herinnering sturen of naar de gegevensbeschermingsautoriteit stappen.',
  },
  queHacer: {
    titulo: 'Wat te doen per soort gegevens',
    lema: 'Vink de gegevens aan die in de melding staan en zie wat je eerst moet doen. We bewaren je keuzes niet.',
    pregunta: 'Welke gegevens van jou zijn gelekt?',
    despues: 'Wil je het de organisatie vragen? Zoek haar op en kijk of het nu al zin heeft om te schrijven.',
    datos: {
      clave: { nombre: 'Wachtwoord', primero: 'Wijzig het bij die dienst en overal waar je het nog meer gebruikt.', luego: 'Zet daarna tweestapsverificatie aan.' },
      tarjeta: { nombre: 'Bankpas of creditcard', primero: 'Waarschuw je bank en vraag of je de kaart moet laten blokkeren.', luego: 'Controleer de afschrijvingen en betwist wat je niet herkent zo snel mogelijk.' },
      banco: { nombre: 'Bankrekening', primero: 'Meld je bank dat je rekeningnummer is gelekt en controleer je transacties.', luego: 'Betwist bij je bank wat je niet hebt goedgekeurd.' },
      documento: { nombre: 'Identiteitsbewijs of burgerservicenummer', primero: 'Let op contracten of leningen op jouw naam die je niet hebt aangevraagd.', luego: 'Is er een kopie gelekt, vraag dan aan de politie of je dit moet melden en het document moet vernieuwen. Gebruikt iemand jouw identiteit, doe dan aangifte.' },
      salud: { nombre: 'Gezondheidsgegevens', primero: 'Wantrouw iedereen die ze noemt om geld of meer gegevens te vragen.', luego: 'Ook als iemand echte details kent, kan het oplichting zijn.' },
      contacto: { nombre: 'Telefoon, e-mail of adres', primero: 'Wantrouw telefoontjes en berichten die het lek noemen om wachtwoorden of betalingen te vragen.', luego: 'Ga zelf naar de officiële website, niet via een toegestuurde link.' },
    },
  },
  baja: {
    titulo: 'Ben je geen klant meer?',
    texto: 'Je kunt vragen om de gegevens over jou te wissen die de organisatie niet meer nodig heeft. Dan is er minder te verliezen als het opnieuw gebeurt.',
    retener: 'Wat ze wettelijk moeten bewaren, zoals facturen, mogen ze houden, maar ze moeten je vertellen wat en waarom.',
    bloqueo: 'In Spanje moet wat wettelijk bewaard moet blijven, zoals facturen, worden geblokkeerd zodat het niet voor andere doelen wordt gebruikt.',
    cliente: 'Ben je nog klant, dan moet je eerst opzeggen.',
    consejo: 'Schrijf vanaf het e-mailadres waarmee ze je kennen en stuur geen identiteitsbewijs mee als ze daar niet met een reden om vragen.',
    modelo: '{x}: officieel model',
    web: '{x}: officiële website',
  },
  correccion: {
    titulo: 'Klopt er iets niet op deze pagina?',
    texto: 'Je kunt ons schrijven, maar we werken de pagina’s bij met wat de betrokken organisatie publiceert, sites die datalekken volgen en de media. Als we dat in de toekomst anders aanpakken, melden we het hier.',
    entidad: 'Vertegenwoordig je de organisatie, publiceer dan het liefst een verklaring: we linken die naast de andere bronnen.',
    escribir: 'Schrijf naar ContactDPO',
    asunto: 'Pagina over {x}',
  },
}

export default casos
