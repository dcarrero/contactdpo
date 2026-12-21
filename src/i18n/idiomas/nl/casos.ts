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
}

export default casos
