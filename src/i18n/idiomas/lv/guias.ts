import type { Guias } from '../es/guias'

const guias: Guias = {
  guias: {
    titulo: 'Ceļveži',
    lema: 'Īsas atbildes uz to, kas pēc datu noplūdes satrauc visvairāk.',
    todas: 'Visi ceļveži',
    otras: 'Citi ceļveži',
    fuentes: 'Uz ko balstāmies',
    lista: {
      documento: {
        ruta: 'nopludis-mans-personas-dokuments',
        titulo: 'Noplūdis mans personas dokuments: ko darīt?',
        lema: 'Ar dokumenta kopiju ir vieglāk uzdoties par tevi nekā tikai ar numuru. Lūk, kam pievērst uzmanību.',
        partes: [
          { t: 'Noskaidro, kas noplūdis', p: ['Jautā organizācijai, vai noplūdis tikai numurs vai arī dokumenta foto vai kopija.'] },
          { t: 'Seko līdzi, kas tiek darīts tavā vārdā', p: ['Pārbaudi savus kontus un esi piesardzīgs ar vēstulēm, rēķiniem vai parādu paziņojumiem, ko neatpazīsti.', 'Pieprasi savas valsts kredītu un parādnieku reģistriem datus, kas tiem ir par tevi. Pirmā kopija ir bez maksas.'] },
          { t: 'Ja kāds jau ir izmantojis tavu identitāti', p: ['Ziņo policijai un saglabā iesnieguma kopiju.', 'Nosūti to uzņēmumam, kurā tavā vārdā kaut kas noslēgts, un lūdz to anulēt un dzēst parādu.'] },
          { t: 'Kad to nomainīt', p: ['Ja noplūdusi kopija, jautā policijai vai iestādei, kas izsniedz dokumentu, vai tas jānomaina. Dažās valstīs numurs nemainās.'] },
        ],
      },
      banco: {
        ruta: 'viniem-ir-mans-konta-numurs',
        titulo: 'Viņiem ir mans konta numurs: ko viņi var izdarīt?',
        lema: 'Viņi var mēģināt iekasēt naudu ar tiešo debetu vai uzdoties par tavu banku.',
        partes: [
          { t: 'Vispirms', p: ['Informē banku un bieži pārbaudi darījumus, arī mazos.', 'Jautā, vai vari ierobežot, kuri uzņēmumi drīkst iekasēt naudu ar tiešo debetu.'] },
          { t: 'Ja redzi maksājumu, ko neesi apstiprinājis', p: ['Ziņo bankai, tiklīdz to pamani: ilgākais termiņš ir trīspadsmit mēneši.', 'Bankai nauda jāatmaksā ne vēlāk kā līdz nākamās darba dienas beigām. Tā drīkst kavēties tikai tad, ja tai ir pamats aizdomām, ka krāpšanu esi veicis tu.', 'Tiešo debetu eiro, ko biji apstiprinājis, var atgūt astoņu nedēļu laikā. Par citām valūtām jautā bankai.'] },
          { t: 'Uzmanies no „bankas” zvana', p: ['Tas, kam ir tavs vārds un konta numurs, var izlikties, ka zvana no tavas bankas. Neizpaud kodus vai paroles un nepārskaiti naudu uz „drošu kontu”.', 'Noliec klausuli un pats piezvani uz numuru, kas norādīts tavā kartē.'] },
        ],
      },
      clave: {
        ruta: 'nopludusi-mana-parole',
        titulo: 'Noplūdusi mana parole: kuras mainīt vispirms?',
        lema: 'Apdraudēts ir ne tikai skartais konts, bet visi, kuros ir tāda pati parole.',
        partes: [
          { t: 'Vispirms nomaini šīs', p: ['Skartā pakalpojuma un sava e-pasta paroli, jo caur to atjauno pārējās.', 'Pēc tam bankas, veikalu ar saglabātu karti un sociālo tīklu paroli, ja izmantoji tādu pašu vai līdzīgu.'] },
          { t: 'Izraidi tos, kas jau iekļuvuši', p: ['Izraksties citās ierīcēs. E-pastā pārbaudi, vai neviens nav mainījis atkopšanas datus vai pievienojis pārsūtīšanu.'] },
          { t: 'Pat ja tā bija šifrēta', p: ['Šifrētas paroles dažkārt var uzlauzt, īpaši īsas vai bieži lietotas. Tik un tā nomaini to.'] },
          { t: 'Ieslēdz divpakāpju apstiprināšanu', p: ['Tad tam, kam ir tava parole, pietrūks otrā soļa. Parasti tā ir konta drošības iestatījumos.'] },
          { t: 'Katrai vietnei cita', p: ['Paroļu pārvaldnieks tās izveido un atceras tavā vietā.'] },
        ],
      },
      mensajes: {
        ruta: 'ka-atpazit-viltotu-zinu',
        titulo: 'Kā atpazīt viltotu ziņu pēc datu noplūdes',
        lema: 'Ar taviem īstajiem datiem krāpšana izskatās daudz ticamāka.',
        partes: [
          { t: 'Brīdinājuma pazīmes', p: ['Tā steidzina vai biedē.', 'Tā prasa paroli, kodu vai maksājumu.', 'Tā grib, lai atver saiti vai kaut ko instalē.', 'Tā izmanto tavus datus, lai izskatītos uzticama. Tas, ka kāds tos zina, nepierāda, kas viņš ir.'] },
          { t: 'Kā pārbaudīt', p: ['Neatbildi un neizmanto saiti. Pats atver oficiālo vietni vai zvani uz numuru, ko jau zini.', 'Organizācija tiešām var tevi informēt pa e-pastu, bet tava parole tai nav vajadzīga.'] },
          { t: 'Ja jau esi noklikšķinājis vai sniedzis datus', p: ['Ja kaut ko instalēji, atvieno ierīci no interneta, nepieslēdzies ar to saviem kontiem un lūdz palīdzību.', 'Ja sniedzi kartes datus vai kodu, nekavējoties zvani bankai.', 'Ja ievadīji paroli, nomaini to visur, kur to lieto, no ierīces, kurai uzticies.', 'Saglabā ziņu un ziņo par to.'] },
        ],
      },
      preguntar: {
        ruta: 'ka-jautat-uznemumam-par-saviem-datiem',
        titulo: 'Kā jautāt uzņēmumam par saviem datiem',
        lema: 'Tev ir tiesības zināt, kādi dati tam par tevi ir, un tam tevi jāinformē, ja noplūde tev rada augstu risku. Jautāt var bez maksas.',
        partes: [
          { t: 'Kam rakstīt', p: ['Datu aizsardzības speciālistam, ja organizācijai tāds ir. E-pasts parasti ir privātuma politikā. Ja to neatrodi, raksti klientu apkalpošanai.'] },
          { t: 'Ko prasīt', p: ['Vai ir skarti tavi dati un kuri.', 'Kas noticis, kopš kura laika un kas izdarīts, lai to novērstu.', 'To datu kopiju, kas viņiem ir par tevi, un ar ko tie kopīgoti.'] },
          { t: 'Kā to izdarīt', p: ['Raksti no e-pasta, ar kuru tevi pazīst, un saglabā kopiju. Nesūti personas dokumentu, ja to neprasa ar pamatojumu.'] },
          { t: 'Cik daudz laika viņiem ir', p: ['Viens mēnesis. Sarežģītā gadījumā to var pagarināt vēl par diviem, bet par to tev jāpaziņo pirmā mēneša laikā.', 'Ja viņi neatbild vai atbilde tevi nepārliecina, vari iesniegt sūdzību datu aizsardzības iestādei.'] },
        ],
      },
      dinero: {
        ruta: 'man-prasa-naudu-vai-piedava-kompensaciju',
        titulo: 'Man prasa naudu vai piedāvā kompensāciju',
        lema: 'Pēc datu noplūdes var notikt abas lietas. Esi piesardzīgs: bieži tā ir krāpšana.',
        partes: [
          { t: 'Ja draud publicēt tavus datus', p: ['Nemaksā un neatbildi: maksājums negarantē, ka datus izdzēsīs, un var radīt jaunas prasības.', 'Saglabā ziņas un ziņo policijai.'] },
          { t: 'Ja tev piedāvā kompensāciju', p: ['Esi piesardzīgs, ja neesi to prasījis, ja tai pievienota saite vai ja prasa paroli vai priekšapmaksu.', 'Pārbaudi organizācijas oficiālajā vietnē, neizmantojot ziņā esošo saiti.'] },
          { t: 'Kad to tiešām var prasīt', p: ['Datu aizsardzības tiesību akti dod tev tiesības uz kompensāciju, ja organizācija tos ir pārkāpusi un tas tev radījis kaitējumu, materiālu vai nemateriālu.', 'Ar noplūdi vien nepietiek: kaitējums jāpierāda. Pamatotas bailes, ka tavus datus izmantos ļaunprātīgi, var tikt ņemtas vērā.', 'To prasa organizācijai vai tiesā. Datu aizsardzības iestāde var piemērot sankcijas, bet parasti kompensāciju nepiešķir. Saglabā rēķinus, iesniegumus un ziņas un vispirms konsultējies ar juristu vai patērētāju organizāciju.'] },
        ],
      },
    },
  },
  meses: {
    titulo: 'Mēnesis skaitļos',
    lema: 'Katra mēneša kopsavilkums pēc mūsu apkopotajiem gadījumiem.',
    casos: 'Mēneša gadījumi',
    anterior: 'Iepriekšējais mēnesis: {x}',
    destacados: 'Augstākā riska gadījumi',
    nota: 'Skaitļi var nedaudz mainīties, ja par šī mēneša gadījumiem uzzinās vēlāk.',
    base: 'Šī mēneša gadījumi, kuros zināms datu veids: {x}.',
    otros: 'Citi mēneši',
  },
}

export default guias
