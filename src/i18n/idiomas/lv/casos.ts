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
      tarjeta: { nombre: 'Bankas karte', primero: 'Informē banku un jautā, vai karte jābloķē.', luego: 'Pārbaudi maksājumus un pēc iespējas ātrāk apstrīdi tos, kurus neatpazīsti.' },
      banco: { nombre: 'Bankas konts', primero: 'Informē banku, ka tavs konta numurs ir nopludināts, un pārbaudi darījumus.', luego: 'Apstrīdi bankā tos, kurus neesi atļāvis.' },
      documento: { nombre: 'Personu apliecinošs dokuments vai personas kods', primero: 'Uzmanies no līgumiem vai aizdevumiem uz tava vārda, kurus neesi pieprasījis.', luego: 'Ja nopludināta kopija, jautā policijai, vai par to jāziņo un dokuments jāmaina. Ja kāds izmanto tavu identitāti, ziņo policijai.' },
      salud: { nombre: 'Veselības dati', primero: 'Neuzticies nevienam, kas tos piemin, lai prasītu naudu vai vēl citus datus.', luego: 'Pat ja šis cilvēks zina patiesas detaļas, tā var būt krāpšana.' },
      contacto: { nombre: 'Tālrunis, e-pasts vai adrese', primero: 'Neuzticies zvaniem un ziņām, kas piemin šo gadījumu, lai prasītu paroles vai maksājumus.', luego: 'Atver oficiālo vietni pats, nevis no atsūtītas saites.' },
    },
  },
  baja: {
    titulo: 'Vairs neesi klients?',
    texto: 'Vari lūgt dzēst datus par tevi, kas viņiem vairs nav vajadzīgi. Tad būs mazāk ko zaudēt, ja tas atkārtosies.',
    retener: 'Viņi drīkst paturēt to, ko prasa likums, piemēram, rēķinus, bet viņiem jāpasaka, ko un kāpēc.',
    bloqueo: 'Spānijā tas, kas jāglabā saskaņā ar likumu, piemēram, rēķini, jābloķē, lai to neizmantotu citiem mērķiem.',
    cliente: 'Ja joprojām esi klients, vispirms jāslēdz konts vai līgums.',
    consejo: 'Raksti no e-pasta, ar kuru tevi pazīst, un nepievieno personu apliecinošu dokumentu, ja to nepieprasa, norādot iemeslu.',
    modelo: '{x}: oficiālais paraugs',
    web: '{x}: oficiālā vietne',
  },
  correccion: {
    titulo: 'Vai šajā lapā ir kļūda?',
    texto: 'Vari mums rakstīt, taču lapas atjaunojam pēc tā, ko publicē skartā organizācija, vietnes, kas seko datu noplūdēm, un plašsaziņas līdzekļi. Ja nākotnē rīkosimies citādi, to paziņosim šeit.',
    entidad: 'Ja pārstāvi organizāciju, visnoderīgāk ir publicēt paziņojumu: pievienosim saiti uz to līdzās citiem avotiem.',
    escribir: 'Rakstīt ContactDPO',
    asunto: 'Lapa: {x}',
  },
}

export default casos
