import type { Guias } from '../es/guias'

const guias: Guias = {
  guias: {
    titulo: 'Gidsen',
    lema: 'Korte antwoorden op wat mensen na een datalek het meest bezighoudt.',
    todas: 'Alle gidsen',
    otras: 'Andere gidsen',
    fuentes: 'Waar we ons op baseren',
    lista: {
      documento: {
        ruta: 'mijn-identiteitsbewijs-is-gelekt',
        titulo: 'Mijn identiteitsbewijs is gelekt: wat nu?',
        lema: 'Met een kopie van het document kan iemand zich makkelijker als jou voordoen dan met alleen het nummer. Hier moet je op letten.',
        partes: [
          { t: 'Zoek uit wat er is gelekt', p: ['Vraag de organisatie of alleen het nummer is gelekt of ook een foto of kopie van het document.'] },
          { t: 'Let op wat er in jouw naam gebeurt', p: ['Controleer je rekeningen en wantrouw brieven, facturen of aanmaningen die je niet herkent.', 'Vraag de kredietregisters in je land welke gegevens ze over je hebben. De eerste kopie is gratis.'] },
          { t: 'Als iemand je identiteit al heeft gebruikt', p: ['Doe aangifte bij de politie en bewaar een kopie.', 'Stuur die naar het bedrijf waar iets op jouw naam is afgesloten en vraag om het te annuleren en de schuld te wissen.'] },
          { t: 'Wanneer je het moet vernieuwen', p: ['Is er een kopie gelekt, vraag dan de politie of de instantie die het afgeeft of je het moet vernieuwen. In sommige landen verandert het nummer dan niet.'] },
        ],
      },
      banco: {
        ruta: 'ze-hebben-mijn-rekeningnummer',
        titulo: 'Ze hebben mijn rekeningnummer: wat kunnen ze doen?',
        lema: 'Ze kunnen proberen geld af te schrijven via automatische incasso of zich voordoen als je bank.',
        partes: [
          { t: 'Wat je eerst doet', p: ['Waarschuw je bank en controleer vaak je afschrijvingen, ook de kleine.', 'Vraag of je kunt beperken welke bedrijven via automatische incasso mogen afschrijven.'] },
          { t: 'Als je een afschrijving ziet die je niet hebt goedgekeurd', p: ['Meld het je bank zodra je het ziet: de uiterste termijn is dertien maanden.', 'De bank moet je het geld uiterlijk aan het einde van de volgende werkdag teruggeven. Dat mag alleen later als de bank redenen heeft om te vermoeden dat je zelf de fraude hebt gepleegd.', 'Een automatische incasso in euro’s die je wel had goedgekeurd, kun je acht weken lang terugboeken. Vraag het je bank bij andere valuta.'] },
          { t: 'Pas op voor het telefoontje van de ‘bank’', p: ['Wie je naam en rekeningnummer heeft, kan doen alsof hij van je bank belt. Geef geen codes of wachtwoorden en maak geen geld over naar een ‘veilige rekening’.', 'Hang op en bel zelf het nummer op je bankpas.'] },
        ],
      },
      clave: {
        ruta: 'mijn-wachtwoord-is-gelekt',
        titulo: 'Mijn wachtwoord is gelekt: welke eerst wijzigen?',
        lema: 'Niet alleen het getroffen account loopt gevaar, maar elk account met hetzelfde wachtwoord.',
        partes: [
          { t: 'Wijzig deze eerst', p: ['Dat van de getroffen dienst en dat van je e-mail, want daarmee herstel je de andere.', 'Daarna je bank, winkels waar je kaart is opgeslagen en sociale media, als je hetzelfde of een vergelijkbaar wachtwoord gebruikte.'] },
          { t: 'Gooi eruit wie al binnen is', p: ['Meld je af op andere apparaten. Controleer in je e-mail of niemand de herstelgegevens heeft gewijzigd of een doorstuurregel heeft toegevoegd.'] },
          { t: 'Ook als het versleuteld was', p: ['Versleutelde wachtwoorden zijn soms te kraken, vooral korte of veelgebruikte. Wijzig het toch.'] },
          { t: 'Zet verificatie in twee stappen aan', p: ['Wie je wachtwoord heeft, mist dan nog de tweede stap. Je vindt dit meestal bij de beveiligingsinstellingen van elk account.'] },
          { t: 'Een ander wachtwoord voor elke site', p: ['Een wachtwoordmanager maakt en onthoudt ze voor je.'] },
        ],
      },
      mensajes: {
        ruta: 'een-nepbericht-herkennen',
        titulo: 'Een nepbericht herkennen na een datalek',
        lema: 'Met je echte gegevens lijkt oplichting veel geloofwaardiger.',
        partes: [
          { t: 'Waarschuwingstekens', p: ['Het jaagt je op of maakt je bang.', 'Het vraagt om een wachtwoord, een code of een betaling.', 'Het wil dat je een link opent of iets installeert.', 'Het gebruikt jouw gegevens om betrouwbaar te lijken. Dat iemand ze kent, bewijst niet wie het is.'] },
          { t: 'Hoe je het controleert', p: ['Antwoord niet en gebruik de link niet. Ga zelf naar de officiële website of bel een nummer dat je al kent.', 'De organisatie kan je echt per e-mail waarschuwen, maar heeft daar je wachtwoord niet voor nodig.'] },
          { t: 'Als je al hebt geklikt of gegevens hebt gegeven', p: ['Heb je iets geïnstalleerd, verbreek dan de internetverbinding van het apparaat, log er niet mee in op je accounts en vraag hulp.', 'Heb je kaartgegevens of een code gegeven, bel dan meteen je bank.', 'Heb je een wachtwoord ingevuld, wijzig het dan overal waar je het gebruikt, vanaf een betrouwbaar apparaat.', 'Bewaar het bericht en meld het.'] },
        ],
      },
      preguntar: {
        ruta: 'een-bedrijf-vragen-naar-je-gegevens',
        titulo: 'Een bedrijf vragen naar je gegevens',
        lema: 'Je hebt het recht om te weten welke gegevens het van je heeft, en het moet je waarschuwen als een datalek een hoog risico voor je oplevert. Vragen is gratis.',
        partes: [
          { t: 'Aan wie je schrijft', p: ['Aan de functionaris gegevensbescherming, als de organisatie die heeft. Het e-mailadres staat meestal in de privacyverklaring. Vind je het niet, schrijf dan naar de klantenservice.'] },
          { t: 'Wat je vraagt', p: ['Of jouw gegevens zijn getroffen en welke.', 'Wat er is gebeurd, sinds wanneer en wat ze hebben gedaan om het op te lossen.', 'Een kopie van de gegevens die ze van je hebben en met wie ze die hebben gedeeld.'] },
          { t: 'Hoe je het doet', p: ['Schrijf vanaf het e-mailadres dat ze van je kennen en bewaar een kopie. Stuur je identiteitsbewijs niet mee, tenzij ze er met een reden om vragen.'] },
          { t: 'Hoeveel tijd ze hebben', p: ['Eén maand. Bij een complexe zaak mogen er twee bij komen, maar dat moeten ze je binnen de eerste maand laten weten.', 'Antwoorden ze niet of overtuigt het antwoord je niet, dan kun je een klacht indienen bij de gegevensbeschermingsautoriteit.'] },
        ],
      },
      dinero: {
        ruta: 'ze-vragen-geld-of-bieden-schadevergoeding',
        titulo: 'Ze vragen me geld of bieden me schadevergoeding',
        lema: 'Na een datalek kan allebei gebeuren. Wees op je hoede: vaak is het oplichting.',
        partes: [
          { t: 'Als ze dreigen je gegevens te publiceren', p: ['Betaal niet en antwoord niet: betalen garandeert niet dat ze worden gewist en kan tot nieuwe eisen leiden.', 'Bewaar de berichten en doe aangifte bij de politie.'] },
          { t: 'Als ze je een vergoeding aanbieden', p: ['Wees op je hoede als je er niet om hebt gevraagd, als er een link bij zit of als ze een wachtwoord of een vooruitbetaling vragen.', 'Controleer het op de officiële website van de organisatie, zonder de link in het bericht te gebruiken.'] },
          { t: 'Wanneer je wel kunt claimen', p: ['De privacywet geeft je recht op schadevergoeding als de organisatie die wet heeft overtreden en jij daardoor schade hebt geleden, materieel of immaterieel.', 'Het datalek alleen is niet genoeg: je moet de schade aantonen. Gegronde angst voor misbruik van je gegevens kan meetellen.', 'Je vraagt de vergoeding aan de organisatie of via de rechter. De gegevensbeschermingsautoriteit kan sancties opleggen, maar kent meestal geen schadevergoeding toe. Bewaar facturen, aangiftes en berichten en vraag eerst advies aan een advocaat of consumentenorganisatie.'] },
        ],
      },
    },
  },
  meses: {
    titulo: 'De maand in cijfers',
    lema: 'Een overzicht van elke maand, op basis van de zaken die we bijhouden.',
    casos: 'Zaken deze maand',
    anterior: 'Vorige maand: {x}',
    destacados: 'Zaken met het hoogste risico',
    nota: 'De cijfers kunnen iets veranderen als zaken uit die maand later bekend worden.',
    base: 'Zaken van deze maand waarvan het soort gegevens bekend is: {x}.',
    otros: 'Andere maanden',
  },
}

export default guias
