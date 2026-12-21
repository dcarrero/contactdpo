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
}

export default casos
