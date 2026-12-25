/** Textos de la interfaz: menús, portada, ficha, formulario… */
import type { Interfaz } from '../es/interfaz'
import plantillas, { fecha, locale } from './plantillas'

/** Latviešu valodā skaitļiem, kas beidzas ar 1 (izņemot 11), lieto vienskaitli. */
const vienskaitlis = (n: number) => n % 10 === 1 && n % 100 !== 11

const lv: Interfaz = {
  codigo: 'lv',
  nombre: 'Latviešu',
  locale,
  fecha,
  fechaCorta: fecha,
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  /** Qué hace la web, en este idioma; la marca (ContactDPO) es la misma en todos. */
  descriptor: 'Jautā datu aizsardzības speciālistam',
  saltar: 'Pāriet uz saturu',
  inicio: 'sākums',
  idioma: 'Valoda',
  nav: { menu: 'Izvēlne', ayuda: 'Palīdzība', escribir: 'Rakstīt datu aizsardzības speciālistam', como: 'Kā tas darbojas', avisar: 'Kur ziņot', privacidad: 'Privātums' },
  pie: {
    lema: 'Bez maksas, bez reģistrācijas un nekas no ierakstītā netiek saglabāts.',
    fuentes: 'Pārkāpumu avoti',
    aviso: 'Pirms sūdzības nosūtīšanas pārliecinies, ka savā gadījumā vari to iesniegt. Šī vietne nesniedz juridiskas konsultācijas un neiesaka neko sūtīt: tā tikai norāda, ko tu varētu darīt, ja tas attiecas uz tevi.',
  },

  portada: {
    titulo: 'ContactDPO: uzzini, kas noticis ar taviem nopludinātajiem datiem',
    antetitulo: 'Bez maksas · Bez reģistrācijas · Tavi dati paliek pie tevis',
    lema: 'Pajautā tiem, kas nopludināja tavus datus, kas ar tiem noticis.',
    entradilla:
      'Atrodi organizāciju, ievadi savus datus, un mēs sagatavosim vēstuli tās datu aizsardzības speciālistam ar atsaucēm uz tiesību aktiem. Tu to nosūti no sava e-pasta.',
    buscar: 'Uzņēmums vai iestāde',
    buscarAyuda: (total: string, conBrechasEs: boolean, conBonjour: boolean) =>
      `Meklē starp ${total} pārkāpumiem no pašu avotiem, uzņēmumiem un medijiem, ${conBrechasEs ? 'brechas.es, ' : ''}${conBonjour ? 'Bonjour la fuite, ' : ''}Have I Been Pwned un ICO. Tas, ko ieraksti, nepamet tavu pārlūku.`,
    sinResultados: 'Mēs neatradām šo organizāciju. Tu tik un tā vari rakstīt tās datu aizsardzības speciālistam, izmantojot vispārīgo veidni.',
    escribirSinBrecha: 'Rakstīt jebkurai organizācijai',
    resultados: (n: number) => (n ? `${n} ${vienskaitlis(n) ? 'rezultāts' : 'rezultāti'}` : 'Nav rezultātu'),
    conDpd: 'Ir DAS e-pasts',
    recientes: 'Jaunākie pārkāpumi',
    noEsta: 'Nav sarakstā? Raksti jebkurai organizācijai →',
  },

  pasos: {
    titulo: 'Kā tas darbojas',
    lista: [
      { t: 'Atrodi organizāciju', d: 'Uzņēmums vai valsts iestāde, kurā noticis pārkāpums vai kuras rīcībā ir tavi dati.' },
      { t: 'Izvēlies un aizpildi', d: 'Pieprasījums par pārkāpumu, piekļuve, dzēšana vai atgādinājums. Vēstuli redzi jau rakstīšanas laikā.' },
      { t: 'Nosūti to', d: 'Vēstule atveras tavā e-pastā, jau adresēta datu aizsardzības speciālistam. Atbildei ir viens mēnesis.' },
    ],
  },

  ficha: {
    titulo: (entidad: string) => `Datu aizsardzības pārkāpums: ${entidad} – jautā datu aizsardzības speciālistam`,
    descripcion: (entidad: string, f: string) =>
      `Kas zināms par pārkāpumu (${entidad}, ${fecha(f)}) un kā pajautāt organizācijas datu aizsardzības speciālistam, vai tas skar tevi.`,
    volver: 'Meklēt citu organizāciju',
    antetitulo: 'Datu aizsardzības pārkāpums',
    aviso: 'Paziņojums',
    publicada: 'Publicēts',
    incidente: 'Pārkāpuma datums',
    cuentas: 'Skartie konti',
    riesgo: 'Risks',
    riesgos: { 'muy-alto': 'Ļoti augsts', alto: 'Augsts', medio: 'Vidējs', bajo: 'Zems' },
    dpd: 'DAS',
    dpdOk: 'E-pasts pārbaudīts',
    dpdFuente: 'E-pastu norādījis brechas.es',
    dpdNo: 'E-pasts vēl nav atrasts',
    dpdDerechos: 'E-pasts tiesību īstenošanai',
    dpdPostal: 'Tikai pa pastu',
    pendiente: 'Apjoms nav zināms: organizācija vēl nav precizējusi, kuri dati ir skarti.',
    esperar: 'Pagaidām nav jēgas sūtīt vēstuli par pārkāpumu: organizācija, iespējams, vēl nezina, vai tas skar tevi. Pagaidi, līdz tā to precizē vai tev paziņo.',
    noVerificada: 'Have I Been Pwned nav varējis apstiprināt šo pārkāpumu.',
    quePaso: 'Kas notika',
    cronologia: 'Notikumu gaita',
    datos: 'Skartie dati',
    respuesta: 'Ko organizācija darīja',
    consejo: 'Ko tu vari darīt',
    fuentes: 'Avoti',
    fichaDe: 'Paziņojuma avots',
    avisoEntidad: 'Organizācijas paziņojums skartajām personām, bez publiskas saites, avots:',
    textoEn: (idioma: string) => `Teksts valodā: ${idioma}, tāds, kādu to publicējis avots.`,
    /** Fichas escritas por nosotros. */
    textoPropio: (idioma: string, revisado: string) => `Teksts valodā: ${idioma}. To uzrakstīja ContactDPO, izmantojot norādītos avotus. Pēdējā pārbaude: ${revisado}.`,
    textoGenerado: (idioma: string, fuente: string) => `Teksts valodā: ${idioma}. To izveidoja ContactDPO, izmantojot ${fuente} apkopotos faktus.`,
  },

  escribir: {
    titulo: 'Raksti jebkuras organizācijas datu aizsardzības speciālistam',
    descripcion:
      'Veidnes, lai īstenotu savas datu aizsardzības tiesības attiecībā uz jebkuru uzņēmumu vai valsts iestādi, pat ja tā nav mūsu pārkāpumu reģistrā.',
    antetitulo: 'Tavas tiesības',
    entradilla:
      'Arī bez pārkāpuma tev ir tiesības zināt, kādus datus par tevi apstrādā uzņēmums vai valsts iestāde, kādiem nolūkiem, un lūgt tos dzēst.',
  },

  generador: {
    titulo: 'Sagatavo savu vēstuli',
    privacidad: 'Tas, ko ieraksti, nepamet tavu pārlūku: ziņojums atveras tavā e-pasta lietotnē.',
    paso1: 'Ko vēlies pieprasīt?',
    grupos: { inicial: 'Pirmais pieprasījums', seguimiento: 'Ja atbilde nav saņemta' },
    paso2: 'Kam vēstule adresēta?',
    paso2Autoridad: 'Par ko ir sūdzība?',
    paso3: 'Tavi dati',
    paso3Ayuda: 'Pēc tiem organizācija var tevi identificēt. Tie netiek nekur saglabāti.',
    paso4: 'Pārbaudi un nosūti',
    obligatorio: 'obligāti',
    paraEnviar: 'lai nosūtītu pa e-pastu',
    campos: {
      nombre: 'Vārds un uzvārds',
      correo: 'Tava e-pasta adrese',
      documento: 'Personu apliecinoša dokumenta numurs',
      telefono: 'Tālrunis',
      entidad: 'Organizācija',
      fechaAviso: 'Paziņojuma par pārkāpumu datums',
      fechaSolicitud: 'Kad nosūtīji savu pieprasījumu',
    },
    ejemplos: { nombre: 'Vārds Uzvārds', correo: 'vards@epasts.lv', dpd: 'das@uznemums.lv', documento: '', telefono: '' },
    cambiarEntidad: 'Mainīt organizāciju',
    correoDpd: 'DAS e-pasts',
    dpdComprobado: (enlace: string) => `Pārbaudīts avotā: ${enlace}. Pārliecinies, ka tas joprojām ir aktuāls.`,
    dpdPolitica: 'organizācijas privātuma politika',
    dpdDeBrechas: 'Norādīts brechas.es paziņojumā. Salīdzini to ar organizācijas privātuma politiku.',
    dpdAyuda: 'To atradīsi organizācijas tīmekļa vietnes privātuma politikā. Bieži tas sākas ar “das”, “dpo”, “privacy” vai “datuaizsardziba”.',
    derechosAyuda: 'Šo adresi organizācija norāda tiesību īstenošanai; tā nav DAS adrese.',
    postalTitulo: 'DAS pasta adrese',
    postalAyuda: 'Mēs neatradām DAS e-pastu. Izdrukā vēstuli, paraksti to un nosūti ierakstītā sūtījumā. Saglabā kvīti.',
    buscarDpd: 'Meklēt organizācijas privātuma politiku',
    buscarDpdConsulta: (entidad: string) => `${entidad} privātuma politika datu aizsardzības speciālists`,
    otraPestana: '(atveras jaunā cilnē)',
    errorCorreo: 'Šī neizskatās pēc derīgas e-pasta adreses. Pārbaudi, vai tajā ir @ un domēns.',
    errorDocumento: 'Burts neatbilst numuram. Lūdzu, pārbaudi.',
    ayudaCorreo: 'Izmanto to adresi, pēc kuras organizācija tevi pazīst, lai tevi varētu atrast, neprasot personu apliecinošu dokumentu.',
    ayudaDocumento: 'Tikai tad, ja organizācija nevar tevi identificēt citādi. Nesūti personu apliecinoša dokumenta kopiju, ja vien to nepieprasa pamatoti.',
    opcionales: 'Pievienot dokumenta numuru vai tālruni',
    opcional: '(nav obligāti)',
    para: 'Kam',
    asunto: 'Temats',
    mensaje: 'Ziņojums',
    sinDpd: '[DAS e-pasts]',
    abrirCorreo: 'Atvērt manā e-pastā',
    copiar: 'Kopēt',
    copiarDpd: 'Kopēt DAS e-pastu',
    copiarAsunto: 'Kopēt tematu',
    copiarMensaje: 'Kopēt ziņojumu',
    copiado: 'Nokopēts',
    largo: 'Ziņojums ir pārāk garš tavai e-pasta lietotnei. Atverot mēs nokopējam tekstu: ielīmē to vēstulē.',
    sinCorreo: 'E-pasts neatveras vai teksts ir aprauts? Nokopē adresātu, tematu un ziņojumu un ielīmē tos jaunā e-pasta vēstulē.',
    sinJs: 'Meklēšanai un veidlapai ir vajadzīgs JavaScript, jo vēstule tiek sagatavota tavā pārlūkprogrammā.',
    falta: (cosas: string[]) => `Vēl trūkst: ${cosas.join(', ').replace(/, ([^,]*)$/, ' un $1')}.`,
    faltas: {
      entidad: 'organizācijas nosaukums',
      dpd: 'DAS e-pasts',
      nombre: 'tavs vārds',
      correo: 'tava e-pasta adrese',
      fechaSolicitud: 'tava pieprasījuma datums',
    },
    plazoVigente: (hasta: string) => `Kopš tava pieprasījuma vēl nav pagājis mēnesis. Sagaidi termiņa beigas, ja vien jau neesi saņēmis nepietiekamu atbildi. Termiņš: ${hasta}.`,
    listoEnviar: 'Gatavs nosūtīšanai.',
    listoCopiar: 'Gatavs kopēšanai.',
    listoImprimir: 'Gatavs drukāšanai un nosūtīšanai pa pastu.',
    autoridad: (enlace: string) => `Iekopē to savā sūdzībā, ko iesniedz šai iestādei: ${enlace}. Pievieno savu pieprasījumu un pierādījumu, ka to nosūtīji.`,
    autoridadGenerica: 'Nokopē to un iesniedz savas valsts datu aizsardzības iestādei.',
    autoridadesUe: 'ES datu aizsardzības iestāžu saraksts',
    plazo: 'Atbildei ir viens mēnesis.',
    plazoTexto: 'Saglabā nosūtītā e-pasta kopiju: tā būs vajadzīga, ja nāksies iesniegt sūdzību iestādei.',
    imprimir: 'Drukāt vai saglabāt kā PDF',
    recordar: 'Atgādināt man pēc mēneša',
    recordarAyuda: 'Lejupielādē notikumu tavam kalendāram. Tas satur tikai organizācijas nosaukumu un saiti uz šo lapu.',
    recordarTitulo: (entidad: string) => `Pārbaudīt, vai ir saņemta atbilde uz manu pieprasījumu (${entidad || 'organizācija'})`,
    recordarTexto: 'Ja atbilde nav saņemta, nosūti atgādinājumu vai iesniedz sūdzību uzraudzības iestādei:',
    recordarArchivo: 'atgadinajums-das.ics',
    impresoFecha: 'Datums',
    textoEscrito: 'Vēstules teksts',
  },

  privacidad: {
    titulo: 'Privātums',
    descripcion: 'Kādus datus apstrādā šī vietne: neko no tā, ko tu ieraksti.',
    h1: 'Mēs nesaglabājam to, ko tu ieraksti',
    entradilla:
      'Šī vietne sastāv no statiskām lapām. Veidnes tiek aizpildītas tavā pārlūkā un nekad netiek nosūtītas uz kādu no mūsu serveriem.',
    h2a: 'Kas notiek ar taviem datiem',
    puntos: [
      'Poga “Atvērt manā e-pastā” nodod tekstu tavai e-pasta lietotnei. Tu izlem, vai to sūtīt.',
      'Nav kontu, nosūtāmu veidlapu un datubāzes.',
      'Mēs neizmantojam sīkdatnes un neko nesaglabājam tavā pārlūkā.',
      'Apmeklējumus skaitām ar Cloudflare Web Analytics, bez sīkdatnēm un bez profiliem. Tas ir vienīgais trešās puses skripts. Fonti tiek ielādēti no šīs vietnes.',
      'Meklēšana lejupielādē pārkāpumu rādītāju un filtrē to tavā ierīcē: tas, ko ieraksti, to nepamet.',
      'Kalendāra atgādinājums tiek izveidots tavā pārlūkprogrammā un satur tikai organizācijas nosaukumu un saiti uz lapu.',
    ],
    h2b: 'Kas tiek reģistrēts',
    parrafos: [
      'Lai tev piegādātu lapas un aizsargātu tās no uzbrukumiem, tava IP adrese un citi pieprasījuma tehniskie dati iet caur Cloudflare, kas mitina un izplata vietni. Mēs nereģistrējam, kas apmeklē vietni. Cloudflare var glabāt šos datus ierobežotu laiku saskaņā ar savu privātuma politiku.',
      'Lai zinātu, kuras lapas tiek apmeklētas, izmantojam Cloudflare Web Analytics: skriptu, kas nosūta skatīto lapu, vietni, no kuras tu nāc, un tehniskus datus, piemēram, pārlūku un ielādes laiku. Tas neizmanto sīkdatnes, neko nesaglabā tavā pārlūkā un nesūta to, ko tu raksti. Cloudflare norāda, ka IP adresi neglabā. Ja to bloķē, vietne darbojas tāpat. Juridiskais pamats ir leģitīmā interese zināt, kuras lapas ir noderīgas (VDAR 6. panta 1. punkta f) apakšpunkts).',
      'Tavs pārlūks var piedāvāt automātiski aizpildīt tavu vārdu vai e-pastu: tā ir pārlūka funkcija, un dati paliek tavā ierīcē.',
      'Saitēs uz katra gadījuma avotiem var būt “?ref=contactdpo.com”: tas norāda medijam, ka apmeklējums nāk no šīs vietnes, bet ne to, kuru lapu skatījāt vai kas esat.',
    ],
    h2c: 'Pārzinis un tavas tiesības',
    responsable: 'Šīs vietnes pārzinis:',
    derechos: [
      'Juridiskais pamats ir leģitīmās intereses nodrošināt vietni un tās drošību (VDAR 6. panta 1. punkta f) apakšpunkts). Cloudflare ir ASV uzņēmums, tāpēc šos datus var apstrādāt ārpus Eiropas Ekonomikas zonas ar VDAR prasītajām garantijām.',
      'Tiesības piekļūt datiem, tos dzēst, iebilst un citas VDAR paredzētās tiesības vari īstenot, rakstot pārzinim, kā arī vari iesniegt sūdzību savai datu aizsardzības iestādei. Tā kā mēs neglabājam to, ko raksti, mums parasti nav datu, kas tevi identificētu.',
      'Pārkāpumu lapās ir publiska informācija par organizācijām. Ja kādā no tām ir tavi personas dati, uzraksti mums, un mēs to pārbaudīsim.',
      'Ja mums raksti, tavu e-pasta adresi un sniegto informāciju izmantojam tikai, lai tev atbildētu un izskatītu tavu lūgumu.',
    ],
  },

  como: {
    titulo: 'Kā jautāt datu aizsardzības speciālistam par datu aizsardzības pārkāpumu',
    descripcion:
      'Kas ir datu aizsardzības speciālists, ko vari jautāt pēc pārkāpuma, cik ilgā laikā jāatbild un ko darīt, ja atbildes nav.',
    h1: 'Kā jautāt datu aizsardzības speciālistam pēc pārkāpuma',
    entradilla:
      'Ja organizācija ir zaudējusi kontroli pār taviem datiem, tev ir tiesības zināt, kas ar tiem noticis. Vispārīgā datu aizsardzības regula (VDAR) visā Eiropas Savienībā tiek piemērota vienādi.',
    quien: 'Kas ir datu aizsardzības speciālists?',
    quienTexto:
      'Datu aizsardzības speciālists (DAS) uzrauga, kā organizācija apstrādā personas datus, un izskata to cilvēku pieprasījumus, kuri īsteno savas tiesības. Valsts iestādēm un daudziem uzņēmumiem tas ir jāieceļ un jāpublicē tā kontaktinformācija (VDAR 37.–39. pants). Parasti to var atrast privātuma politikā.',
    que: 'Ko vari pieprasīt',
    queLista: [
      ['Piekļuvi', ' (15. pants): savu datu kopiju, kam tos izmanto un ar ko tos kopīgo.'],
      ['Informāciju par pārkāpumu', ': vai tas skar tevi, kurus datus un kādi pasākumi veikti. Ja pārkāpums rada augstu risku, organizācijai par to jāinformē tevi (34. pants).'],
      ['Dzēšanu', ' (17. pants): lai tavus datus dzēš, ja organizācijai vairs nav pamata tos glabāt.'],
    ],
    plazos: 'Termiņi',
    plazosTexto:
      'Organizācijai jāatbild viena mēneša laikā. Tā var pagarināt termiņu vēl par diviem mēnešiem, ja to pamato un informē tevi par to pirmā mēneša laikā (12. panta 3. punkts). Atbilde ir bez maksas.',
    noContesta: 'Ja atbildes nav',
    noContestaTexto:
      'Nosūti atgādinājumu un, ja atbildes joprojām nav, iesniedz sūdzību savas valsts uzraudzības iestādei (77. pants). Pievieno savu pieprasījumu un pierādījumu, ka to nosūtīji.',
    autoridadPais: 'Spānijā tā ir',
    boton: 'Meklēt organizāciju',
  },

  noEncontrada: { titulo: 'Lapa nav atrasta', h1: 'Šī lapa nepastāv', volver: 'Atpakaļ uz meklēšanu' },
}

export default lv
