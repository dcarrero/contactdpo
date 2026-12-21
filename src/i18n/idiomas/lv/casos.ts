import type { Casos } from '../es/casos'

const casos: Casos = {
  proveedores: {
    titulo: 'Uzbrukumā cietušie pakalpojumu sniedzēji',
    lema: 'Dažkārt uzbrukums nav vērsts pret uzņēmumu, ko tu pazīsti, bet pret citu, kas tam strādā.',
    de: 'Skartās organizācijas: {x}',
    texto: 'Ja tev ir bijusi saskare ar kādu no šīm organizācijām, tavi dati var būt nopludināti no {x} sistēmām, pat ja šis nosaukums tev neko neizsaka. Uzbrukumi var būt vairāki.',
    quien: 'Kam rakstīt? Parasti organizācijai, ar kuru tev bija saskare: tā izvēlējās pakalpojumu, un tai ir tev jāatbild.',
    ficha: 'Lapa: {x}',
    otros: 'Citi pakalpojumu sniedzēji',
  },
  estados: {
    estado: 'Statuss',
    confirmada: 'Apstiprināts',
    pendiente: 'Vēl nav apstiprināts',
    anunciada: 'Uzbrucēja apgalvojums',
    todos: 'Visi statusi',
    nota: '“Apstiprināts” nozīmē, ka par to ziņo organizācija, iestāde, prese vai sākotnējais reģistrs. “Uzbrucēja apgalvojums” nozīmē, ka organizācija to nav apstiprinājusi.',
  },
  consulta: {
    titulo: 'Vai ir jēga rakstīt jau tagad?',
    ayuda: 'Trīs jautājumi, kas palīdzēs izlemt. Tavas atbildes nesaglabājam.',
    p1: 'Vai esi vai esi bijis šīs organizācijas klients, lietotājs vai darbinieks?',
    p2: 'Vai tā tev ir paziņojusi vai apstiprinājusi, kuri dati ir skarti?',
    p3: 'Vai jau esi tai rakstījis?',
    si: 'Jā',
    no: 'Nē',
    inicio: 'Atbildi, un mēs ieteiksim nākamo soli. Lēmums ir tavs.',
    ajeno: 'Ja tev nekad nav bijis saistības ar šo organizāciju, iespējams, tas tevi neskar. Ja esi saņēmis paziņojumu, vispirms pārbaudi, vai tas ir īsts.',
    puedes: 'Vari jautāt, vai tas skar tevi un kurus datus. Pirms nosūtīšanas rūpīgi izlasi vēstuli.',
    escrito: 'Ja pagājis mēnesis bez atbildes, vari nosūtīt atgādinājumu vai vērsties datu aizsardzības iestādē.',
  },
}

export default casos
