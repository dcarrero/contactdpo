import type { Guias } from '../es/guias'

const guias: Guias = {
  guias: {
    titulo: 'Guider',
    lema: 'Korta svar på det som oroar mest efter en dataläcka.',
    todas: 'Alla guider',
    otras: 'Fler guider',
    fuentes: 'Vad vi utgår från',
    lista: {
      documento: {
        ruta: 'min-id-handling-har-lackt',
        titulo: 'Min id-handling har läckt: vad gör jag?',
        lema: 'Med en kopia av handlingen är det lättare att utge sig för att vara du än med bara numret. Det här bör du hålla koll på.',
        partes: [
          { t: 'Ta reda på vad som har läckt', p: ['Fråga organisationen om bara numret har läckt eller även ett foto eller en kopia av handlingen.'] },
          { t: 'Håll koll på vad som görs i ditt namn', p: ['Kontrollera dina konton och var misstänksam mot brev, fakturor eller krav som du inte känner igen.', 'Be kreditupplysningsföretagen i ditt land om de uppgifter de har om dig. Den första kopian är gratis.'] },
          { t: 'Om någon redan har använt din identitet', p: ['Polisanmäl det och spara en kopia av anmälan.', 'Skicka den till företaget där något har tecknats i ditt namn och be dem häva avtalet och ta bort skulden.'] },
          { t: 'När du bör förnya den', p: ['Om en kopia har läckt, fråga polisen eller myndigheten som utfärdar handlingen om du bör förnya den. I en del länder ändras inte numret.'] },
        ],
      },
      banco: {
        ruta: 'de-har-mitt-kontonummer',
        titulo: 'De har mitt kontonummer: vad kan de göra?',
        lema: 'De kan försöka dra pengar via autogiro eller utge sig för att vara din bank.',
        partes: [
          { t: 'Först av allt', p: ['Meddela banken och kontrollera ofta dina transaktioner, även de små.', 'Fråga om du kan begränsa vilka företag som får dra pengar via autogiro.'] },
          { t: 'Om du ser en betalning som du inte har godkänt', p: ['Reklamera den till banken så snart du ser den: den längsta tiden är tretton månader.', 'Banken ska betala tillbaka senast i slutet av nästa bankdag. Den får bara dröja om den har skäl att misstänka att det är du som har begått bedrägeriet.', 'Ett autogiro i euro som du hade godkänt kan återbetalas i åtta veckor. Fråga banken om andra valutor.'] },
          { t: 'Se upp för samtalet från ”banken”', p: ['Den som har ditt namn och kontonummer kan låtsas ringa från din bank. Lämna inte ut koder eller lösenord och flytta inte pengar till ett ”säkert konto”.', 'Lägg på och ring själv numret på ditt kort.'] },
        ],
      },
      clave: {
        ruta: 'mitt-losenord-har-lackt',
        titulo: 'Mitt lösenord har läckt: vilka ska jag byta först?',
        lema: 'Faran gäller inte bara det drabbade kontot, utan alla konton med samma lösenord.',
        partes: [
          { t: 'Byt de här först', p: ['Lösenordet till den drabbade tjänsten och till din e-post, eftersom de andra återställs via den.', 'Därefter banken, butiker där ditt kort är sparat och sociala medier, om du använde samma eller ett liknande lösenord.'] },
          { t: 'Stäng ute den som redan har kommit in', p: ['Logga ut från andra enheter. Kontrollera i e-posten att ingen har ändrat återställningsuppgifterna eller lagt till en vidarebefordran.'] },
          { t: 'Även om det var krypterat', p: ['Krypterade lösenord kan ibland knäckas, särskilt korta eller vanliga. Byt det ändå.'] },
          { t: 'Slå på tvåstegsverifiering', p: ['Då saknar den som har ditt lösenord det andra steget. Den finns oftast i kontots säkerhetsinställningar.'] },
          { t: 'Ett eget för varje webbplats', p: ['En lösenordshanterare skapar dem och minns dem åt dig.'] },
        ],
      },
      mensajes: {
        ruta: 'kanna-igen-ett-falskt-meddelande',
        titulo: 'Känn igen ett falskt meddelande efter en dataläcka',
        lema: 'Med dina riktiga uppgifter verkar ett bedrägeri mycket mer trovärdigt.',
        partes: [
          { t: 'Varningstecken', p: ['Det stressar eller skrämmer dig.', 'Det ber om ett lösenord, en kod eller en betalning.', 'Det vill att du öppnar en länk eller installerar något.', 'Det använder dina uppgifter för att verka pålitligt. Att någon kan dem bevisar inte vem det är.'] },
          { t: 'Så kontrollerar du', p: ['Svara inte och använd inte länken. Gå själv till den officiella webbplatsen eller ring ett nummer du redan känner till.', 'Organisationen kan verkligen meddela dig via e-post, men behöver inte ditt lösenord för det.'] },
          { t: 'Om du redan har klickat eller lämnat uppgifter', p: ['Om du har installerat något, koppla bort enheten från internet, logga inte in på dina konton med den och be om hjälp.', 'Om du har lämnat kortuppgifter eller en kod, ring banken direkt.', 'Om du har skrivit in ett lösenord, byt det överallt där du använder det, från en enhet du litar på.', 'Spara meddelandet och anmäl det.'] },
        ],
      },
      preguntar: {
        ruta: 'fraga-ett-foretag-om-dina-uppgifter',
        titulo: 'Så frågar du ett företag om dina uppgifter',
        lema: 'Du har rätt att veta vilka uppgifter det har om dig, och det måste meddela dig om en läcka innebär hög risk för dig. Det är gratis att fråga.',
        partes: [
          { t: 'Vem du skriver till', p: ['Till dataskyddsombudet, om organisationen har ett. E-postadressen finns oftast i integritetspolicyn. Hittar du den inte kan du skriva till kundtjänst.'] },
          { t: 'Vad du kan fråga om', p: ['Om dina uppgifter är drabbade och vilka.', 'Vad som har hänt, sedan när och vad de har gjort åt det.', 'En kopia av de uppgifter de har om dig och vem de har delat dem med.'] },
          { t: 'Så gör du', p: ['Skriv från den e-postadress de känner till och spara en kopia. Skicka inte din id-handling om de inte ber om den och anger ett skäl.'] },
          { t: 'Hur lång tid de har på sig', p: ['En månad. De kan förlänga med två till om fallet är komplicerat, men måste meddela dig inom den första månaden.', 'Om de inte svarar eller om svaret inte övertygar dig kan du klaga hos dataskyddsmyndigheten.'] },
        ],
      },
      dinero: {
        ruta: 'nagon-kraver-pengar-eller-erbjuder-ersattning',
        titulo: 'Någon kräver pengar eller erbjuder ersättning',
        lema: 'Efter en dataläcka kan båda delarna hända. Var misstänksam: ofta är det ett bedrägeri.',
        partes: [
          { t: 'Om de hotar att publicera dina uppgifter', p: ['Betala inte och svara inte: att betala garanterar inte att de raderas och kan leda till fler krav.', 'Spara meddelandena och polisanmäl.'] },
          { t: 'Om de erbjuder dig ersättning', p: ['Var misstänksam om du inte har bett om den, om den kommer med en länk eller om de vill ha ett lösenord eller en betalning i förskott.', 'Kontrollera på organisationens officiella webbplats, utan att använda länken i meddelandet.'] },
          { t: 'När du faktiskt kan begära ersättning', p: ['Dataskyddslagstiftningen ger dig rätt till ersättning om organisationen har brutit mot den och det har orsakat dig skada, ekonomisk eller ideell.', 'Läckan räcker inte i sig: du måste visa skadan. En välgrundad oro för att dina uppgifter missbrukas kan räknas.', 'Du begär den av organisationen eller i domstol. Dataskyddsmyndigheten kan besluta om sanktioner men ger oftast ingen ersättning. Spara fakturor, anmälningar och meddelanden och fråga först en jurist eller en konsumentorganisation.'] },
        ],
      },
    },
  },
  meses: {
    titulo: 'Månaden i siffror',
    lema: 'En sammanfattning av varje månad, utifrån de fall vi samlar in.',
    casos: 'Månadens fall',
    anterior: 'Föregående månad: {x}',
    destacados: 'Fall med högst risk',
    nota: 'Siffrorna kan ändras något om fall från den månaden blir kända senare.',
    base: 'Fall den här månaden där typen av uppgift är känd: {x}.',
    otros: 'Andra månader',
  },
}

export default guias
