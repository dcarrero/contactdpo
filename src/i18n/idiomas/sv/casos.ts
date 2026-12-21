import type { Casos } from '../es/casos'

const casos: Casos = {
  proveedores: {
    titulo: 'Angripna leverantörer',
    lema: 'Ibland riktas attacken inte mot företaget du känner till, utan mot ett annat som arbetar åt det.',
    de: 'Drabbade via {x}',
    texto: 'Om du har haft kontakt med någon av dessa organisationer kan dina uppgifter ha läckt från {x}, även om namnet inte säger dig något. Det kan röra sig om mer än en attack.',
    quien: 'Vem ska du skriva till? Oftast organisationen du hade kontakt med: det är den som anlitade tjänsten och som ska svara dig.',
    ficha: 'Sida om {x}',
    otros: 'Andra leverantörer',
  },
  estados: {
    estado: 'Status',
    confirmada: 'Bekräftad',
    pendiente: 'Ej bekräftad',
    anunciada: 'Påstådd av angriparen',
    todos: 'Alla statusar',
    nota: '”Bekräftad” betyder att organisationen, en myndighet, pressen eller det ursprungliga registret uppger det. ”Påstådd av angriparen” betyder att organisationen inte har bekräftat det.',
  },
  consulta: {
    titulo: 'Är det läge att skriva redan nu?',
    ayuda: 'Tre frågor som vägledning. Vi sparar inte dina svar.',
    p1: 'Är eller har du varit kund, användare eller anställd hos organisationen?',
    p2: 'Har den meddelat dig eller bekräftat vilka uppgifter som är drabbade?',
    p3: 'Har du redan skrivit till den?',
    si: 'Ja',
    no: 'Nej',
    inicio: 'Svara så föreslår vi nästa steg. Beslutet är ditt.',
    ajeno: 'Om du aldrig har haft något med organisationen att göra är du kanske inte drabbad. Om du har fått ett meddelande, kontrollera först att det är äkta.',
    puedes: 'Du kan fråga om du är drabbad och vilka uppgifter det gäller. Läs igenom brevet noga innan du skickar det.',
    escrito: 'Om en månad har gått utan svar kan du skicka en påminnelse eller vända dig till dataskyddsmyndigheten.',
  },
  queHacer: {
    titulo: 'Vad du kan göra för varje typ av uppgift',
    lema: 'Markera uppgifterna som nämns i meddelandet så ser du vad du bör göra först. Vi sparar inte dina val.',
    pregunta: 'Vilka av dina uppgifter har läckt?',
    despues: 'Vill du fråga organisationen? Sök upp den och se om det är läge att skriva redan nu.',
    datos: {
      clave: { nombre: 'Lösenord', primero: 'Byt det i den tjänsten och överallt där du använder det.', luego: 'Slå sedan på tvåstegsverifiering.' },
      tarjeta: { nombre: 'Bankkort', primero: 'Kontakta banken och fråga om kortet bör spärras.', luego: 'Kontrollera dragningarna och reklamera dem du inte känner igen så snart som möjligt.' },
      banco: { nombre: 'Bankkonto', primero: 'Berätta för banken att ditt kontonummer har läckt och kontrollera transaktionerna.', luego: 'Reklamera till banken dem du inte har godkänt.' },
      documento: { nombre: 'Id-handling eller personnummer', primero: 'Var uppmärksam på avtal eller lån i ditt namn som du inte har ansökt om.', luego: 'Om en kopia har läckt, fråga polisen om du bör anmäla det och förnya handlingen. Om någon använder din identitet, polisanmäl det.' },
      salud: { nombre: 'Hälsouppgifter', primero: 'Var misstänksam mot den som nämner dem för att be om pengar eller fler uppgifter.', luego: 'Även om personen känner till verkliga detaljer kan det vara bedrägeri.' },
      contacto: { nombre: 'Telefon, e-post eller adress', primero: 'Var misstänksam mot samtal och meddelanden som nämner incidenten för att få lösenord eller betalningar.', luego: 'Gå själv till den officiella webbplatsen, inte via en länk du får.' },
    },
  },
  baja: {
    titulo: 'Är du inte längre kund?',
    texto: 'Du kan begära att de raderar uppgifter om dig som de inte längre behöver. Då finns det mindre att förlora om det händer igen.',
    retener: 'De får behålla det lagen kräver, till exempel fakturor, men måste tala om vad och varför.',
    bloqueo: 'I Spanien ska det som måste sparas enligt lag, till exempel fakturor, spärras så att det inte används för andra ändamål.',
    cliente: 'Om du fortfarande är kund måste du först säga upp kontot eller avtalet.',
    consejo: 'Skriv från den e-postadress de känner dig under och skicka inte med din id-handling om de inte ber om den med ett skäl.',
    modelo: '{x}: officiell mall',
    web: '{x}: officiell webbplats',
  },
  correccion: {
    titulo: 'Är något fel på den här sidan?',
    texto: 'Du kan skriva till oss, men vi uppdaterar sidorna utifrån vad den berörda organisationen publicerar, webbplatser som följer dataläckor och nyhetsmedierna. Om vi gör annorlunda i framtiden skriver vi det här.',
    entidad: 'Om du företräder organisationen är det bästa att publicera ett uttalande: vi länkar till det bland de andra källorna.',
    escribir: 'Skriv till ContactDPO',
    asunto: 'Sida om {x}',
  },
}

export default casos
