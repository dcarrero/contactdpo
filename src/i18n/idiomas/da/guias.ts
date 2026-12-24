import type { Guias } from '../es/guias'

const guias: Guias = {
  guias: {
    titulo: 'Guider',
    lema: 'Korte svar på det, der bekymrer mest efter et databrud.',
    todas: 'Alle guider',
    otras: 'Flere guider',
    fuentes: 'Hvad vi bygger på',
    lista: {
      documento: {
        ruta: 'mit-id-dokument-er-laekket',
        titulo: 'Mit id-dokument er lækket: Hvad gør jeg?',
        lema: 'Med en kopi af dokumentet er det lettere at udgive sig for at være dig end med nummeret alene. Det skal du holde øje med.',
        partes: [
          { t: 'Find ud af, hvad der er lækket', p: ['Spørg organisationen, om kun nummeret er lækket, eller også et foto eller en kopi af dokumentet.'] },
          { t: 'Hold øje med, hvad der sker i dit navn', p: ['Tjek dine konti, og vær på vagt over for breve, regninger eller rykkere, du ikke kender.', 'Bed kredit- og skyldnerregistrene i dit land om de oplysninger, de har om dig. Den første kopi er gratis.'] },
          { t: 'Hvis nogen allerede har brugt din identitet', p: ['Anmeld det til politiet, og gem en kopi af anmeldelsen.', 'Send den til virksomheden, hvor der er indgået en aftale i dit navn, og bed dem annullere den og slette gælden.'] },
          { t: 'Hvornår du bør forny det', p: ['Hvis en kopi er lækket, så spørg politiet eller den myndighed, der udsteder dokumentet, om du bør forny det. I nogle lande ændres nummeret ikke.'] },
        ],
      },
      banco: {
        ruta: 'de-har-mit-kontonummer',
        titulo: 'De har mit kontonummer: Hvad kan de gøre?',
        lema: 'De kan forsøge at trække penge via direkte debitering eller udgive sig for at være din bank.',
        partes: [
          { t: 'Først og fremmest', p: ['Giv din bank besked, og tjek ofte dine posteringer, også de små.', 'Spørg, om du kan begrænse, hvilke virksomheder der må trække penge via direkte debitering.'] },
          { t: 'Hvis du ser en betaling, du ikke har godkendt', p: ['Gør indsigelse hos banken, så snart du ser den: Den længste frist er tretten måneder.', 'Banken skal give dig pengene tilbage senest ved udgangen af næste arbejdsdag. Den må kun vente, hvis den har grund til at mistænke, at det er dig, der har begået svindlen.', 'En direkte debitering i euro, som du havde godkendt, kan tilbageføres i otte uger. Spørg din bank om andre valutaer.'] },
          { t: 'Pas på opkaldet fra »banken«', p: ['Den, der har dit navn og kontonummer, kan lade som om, de ringer fra din bank. Giv ikke koder eller adgangskoder, og flyt ikke penge til en »sikker konto«.', 'Læg på, og ring selv til nummeret på dit kort.'] },
        ],
      },
      clave: {
        ruta: 'min-adgangskode-er-laekket',
        titulo: 'Min adgangskode er lækket: Hvilke skal jeg ændre først?',
        lema: 'Faren gælder ikke kun den berørte konto, men alle konti med samme adgangskode.',
        partes: [
          { t: 'Skift disse først', p: ['Den til den berørte tjeneste og den til din e-mail, for det er via den, de andre nulstilles.', 'Derefter banken, butikker, hvor dit kort er gemt, og sociale medier, hvis du brugte samme eller en lignende adgangskode.'] },
          { t: 'Luk dem ude, der allerede er inde', p: ['Log ud på andre enheder. Tjek i din e-mail, at ingen har ændret oplysningerne til gendannelse eller oprettet en videresendelse.'] },
          { t: 'Også selvom den var krypteret', p: ['Krypterede adgangskoder kan nogle gange brydes, især korte eller almindelige. Skift den alligevel.'] },
          { t: 'Slå totrinsbekræftelse til', p: ['Så mangler den, der har din adgangskode, det andet trin. Du finder den som regel i kontoens sikkerhedsindstillinger.'] },
          { t: 'En ny til hvert websted', p: ['En adgangskodeadministrator laver dem og husker dem for dig.'] },
        ],
      },
      mensajes: {
        ruta: 'genkend-en-falsk-besked',
        titulo: 'Sådan genkender du en falsk besked efter et databrud',
        lema: 'Med dine rigtige oplysninger virker svindel meget mere troværdig.',
        partes: [
          { t: 'Advarselstegn', p: ['Den presser eller skræmmer dig.', 'Den beder om en adgangskode, en kode eller en betaling.', 'Den vil have dig til at åbne et link eller installere noget.', 'Den bruger dine oplysninger for at virke troværdig. At nogen kender dem, beviser ikke, hvem de er.'] },
          { t: 'Sådan tjekker du', p: ['Svar ikke, og brug ikke linket. Gå selv ind på det officielle websted, eller ring til et nummer, du allerede kender.', 'Organisationen kan godt skrive til dig på e-mail, men den har ikke brug for din adgangskode til det.'] },
          { t: 'Hvis du allerede har klikket eller givet oplysninger', p: ['Hvis du har installeret noget, så afbryd enheden fra internettet, log ikke ind på dine konti med den, og få hjælp.', 'Hvis du har givet kortoplysninger eller en kode, så ring til banken med det samme.', 'Hvis du har skrevet en adgangskode, så skift den alle de steder, du bruger den, fra en enhed, du stoler på.', 'Gem beskeden, og anmeld den.'] },
        ],
      },
      preguntar: {
        ruta: 'spoerg-en-virksomhed-om-dine-oplysninger',
        titulo: 'Sådan spørger du en virksomhed om dine oplysninger',
        lema: 'Du har ret til at vide, hvilke oplysninger den har om dig, og den skal give dig besked, hvis et brud medfører høj risiko for dig. Det er gratis at spørge.',
        partes: [
          { t: 'Hvem du skriver til', p: ['Til databeskyttelsesrådgiveren, hvis organisationen har en. E-mailadressen står som regel i privatlivspolitikken. Finder du den ikke, så skriv til kundeservice.'] },
          { t: 'Hvad du kan spørge om', p: ['Om dine oplysninger er berørt, og hvilke.', 'Hvad der er sket, siden hvornår, og hvad de har gjort for at løse det.', 'En kopi af de oplysninger, de har om dig, og hvem de har delt dem med.'] },
          { t: 'Sådan gør du', p: ['Skriv fra den e-mail, de kender dig på, og gem en kopi. Send ikke dit id-dokument, medmindre de beder om det og giver en grund.'] },
          { t: 'Hvor lang tid de har', p: ['En måned. De kan forlænge med to mere, hvis sagen er kompleks, men de skal give dig besked inden for den første måned.', 'Hvis de ikke svarer, eller svaret ikke overbeviser dig, kan du klage til databeskyttelsesmyndigheden.'] },
        ],
      },
      dinero: {
        ruta: 'nogen-kraever-penge-eller-tilbyder-erstatning',
        titulo: 'Nogen kræver penge eller tilbyder mig erstatning',
        lema: 'Efter et databrud kan begge dele ske. Vær på vagt: Ofte er det svindel.',
        partes: [
          { t: 'Hvis de truer med at offentliggøre dine oplysninger', p: ['Betal ikke, og svar ikke: Betaling garanterer ikke, at de bliver slettet, og kan føre til flere krav.', 'Gem beskederne, og anmeld det til politiet.'] },
          { t: 'Hvis de tilbyder dig erstatning', p: ['Vær på vagt, hvis du ikke har bedt om den, hvis den kommer med et link, eller hvis de vil have en adgangskode eller en betaling på forhånd.', 'Tjek det på organisationens officielle websted uden at bruge linket i beskeden.'] },
          { t: 'Hvornår du faktisk kan kræve erstatning', p: ['Databeskyttelsesreglerne giver dig ret til erstatning, hvis organisationen har overtrådt dem, og det har skadet dig økonomisk eller på anden måde.', 'Bruddet alene er ikke nok: Du skal bevise skaden. En velbegrundet frygt for, at dine oplysninger bliver misbrugt, kan tælle med.', 'Du kræver den af organisationen eller ved domstolene. Databeskyttelsesmyndigheden kan reagere med sanktioner, men tilkender normalt ikke erstatning. Gem regninger, anmeldelser og beskeder, og spørg først en advokat eller en forbrugerorganisation.'] },
        ],
      },
    },
  },
  meses: {
    titulo: 'Måneden i tal',
    lema: 'Et overblik over hver måned ud fra de sager, vi samler.',
    casos: 'Månedens sager',
    anterior: 'Forrige måned: {x}',
    destacados: 'Sager med højest risiko',
    nota: 'Tallene kan ændre sig lidt, hvis sager fra måneden bliver kendt senere.',
    base: 'Sager i denne måned, hvor typen af oplysninger er kendt: {x}.',
    otros: 'Andre måneder',
  },
}

export default guias
