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
  queHacer: {
    titulo: 'Ko darīt ar katru datu veidu',
    lema: 'Atzīmē paziņojumā minētos datus un uzzini, ko darīt vispirms. Tavu izvēli nesaglabājam.',
    pregunta: 'Kādi tavi dati ir nopludināti?',
    despues: 'Vēlies jautāt organizācijai? Atrodi to un uzzini, vai ir jēga rakstīt jau tagad.',
    datos: {
      clave: { nombre: 'Parole', primero: 'Nomaini to šajā pakalpojumā un visur citur, kur to izmanto.', luego: 'Pēc tam ieslēdz divpakāpju verifikāciju.' },
      tarjeta: { nombre: 'Bankas karte', primero: 'Pārbaudi maksājumus un jautā bankai, vai karti vajadzētu nomainīt.', luego: 'Maksājumus, kurus neatpazīsti, pēc iespējas ātrāk apstrīdi bankā.' },
      banco: { nombre: 'Bankas konts', primero: 'Pārbaudi tiešā debeta maksājumus un darījumus kontā.', luego: 'Apstrīdi bankā tos, kurus neesi atļāvis.' },
      documento: { nombre: 'Personu apliecinošs dokuments vai personas kods', primero: 'Uzmanies no līgumiem vai aizdevumiem uz tava vārda, kurus neesi pieprasījis.', luego: 'Ja tāds parādās, ziņo policijai un informē uzņēmumu, kas to apstrādāja.' },
      salud: { nombre: 'Veselības dati', primero: 'Neuzticies nevienam, kas tos piemin, lai prasītu naudu vai vēl citus datus.', luego: 'Pat ja šis cilvēks zina patiesas detaļas, tā var būt krāpšana.' },
      contacto: { nombre: 'Tālrunis, e-pasts vai adrese', primero: 'Neuzticies zvaniem un ziņām, kas piemin šo gadījumu, lai prasītu paroles vai maksājumus.', luego: 'Atver oficiālo vietni pats, nevis no atsūtītas saites.' },
    },
  },
}

export default casos
