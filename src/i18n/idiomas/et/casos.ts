import type { Casos } from '../es/casos'

const casos: Casos = {
  proveedores: {
    titulo: 'Rünnatud teenusepakkujad',
    lema: 'Mõnikord ei tabanud rünnak ettevõtet, mida tead, vaid teist, kes tema heaks töötab.',
    de: 'Puudutatud organisatsioonid: {x}',
    texto: 'Kui oled mõne sellise organisatsiooniga kokku puutunud, võisid sinu andmed lekkida teenusepakkuja {x} süsteemidest, isegi kui see nimi sulle midagi ei ütle. Tegu võib olla rohkem kui ühe rünnakuga.',
    quien: 'Kellele kirjutada? Tavaliselt organisatsioonile, kellega kokku puutusid: tema tellis teenuse ja tema peaks sulle vastama.',
    ficha: 'Leht: {x}',
    otros: 'Teised teenusepakkujad',
  },
  estados: {
    estado: 'Olek',
    confirmada: 'Kinnitatud',
    pendiente: 'Kinnitamata',
    anunciada: 'Ründaja väide',
    todos: 'Kõik olekud',
    nota: '„Kinnitatud“ tähendab, et sellest teatab organisatsioon, ametiasutus, ajakirjandus või algne register. „Ründaja väide“ tähendab, et organisatsioon ei ole seda kinnitanud.',
  },
  consulta: {
    titulo: 'Kas on mõtet juba kirjutada?',
    ayuda: 'Kolm küsimust, mis aitavad otsustada. Me ei salvesta sinu vastuseid.',
    p1: 'Kas oled või oled olnud selle organisatsiooni klient, kasutaja või töötaja?',
    p2: 'Kas ta on sind teavitanud või kinnitanud, milliseid andmeid see puudutab?',
    p3: 'Kas oled talle juba kirjutanud?',
    si: 'Jah',
    no: 'Ei',
    inicio: 'Vasta ja pakume välja järgmise sammu. Otsus on sinu.',
    ajeno: 'Kui sul pole selle organisatsiooniga kunagi sidet olnud, ei pruugi see sind puudutada. Kui oled saanud teate, kontrolli kõigepealt, kas see on ehtne.',
    puedes: 'Võid küsida, kas see puudutab sind ja milliseid andmeid. Loe kiri enne saatmist hoolikalt läbi.',
    escrito: 'Kui kuu aega on vastuseta möödunud, võid saata meeldetuletuse või pöörduda andmekaitseasutuse poole.',
  },
  queHacer: {
    titulo: 'Mida iga andmeliigi puhul teha',
    lema: 'Märgi teates nimetatud andmed ja näed, mida kõigepealt teha. Me ei salvesta sinu valikuid.',
    pregunta: 'Millised sinu andmed lekkisid?',
    despues: 'Tahad organisatsioonilt küsida? Otsi see üles ja vaata, kas on mõtet juba kirjutada.',
    datos: {
      clave: { nombre: 'Parool', primero: 'Muuda see selles teenuses ja kõikjal mujal, kus seda kasutad.', luego: 'Seejärel lülita sisse kaheastmeline autentimine.' },
      tarjeta: { nombre: 'Pangakaart', primero: 'Teavita panka ja küsi, kas kaart tuleks sulgeda.', luego: 'Kontrolli makseid ja vaidlusta tundmatud võimalikult kiiresti.' },
      banco: { nombre: 'Pangakonto', primero: 'Teavita panka, et sinu kontonumber on lekkinud, ja kontrolli tehinguid.', luego: 'Vaidlusta pangas need, mida sa ei ole lubanud.' },
      documento: { nombre: 'Isikut tõendav dokument või isikukood', primero: 'Jälgi, kas sinu nimel on lepinguid või laene, mida sa ei ole taotlenud.', luego: 'Kui lekkis koopia, küsi politseilt, kas peaksid sellest teatama ja dokumendi uuendama. Kui keegi kasutab sinu identiteeti, teata politseile.' },
      salud: { nombre: 'Terviseandmed', primero: 'Ära usalda kedagi, kes neile viidates raha või lisaandmeid küsib.', luego: 'Isegi kui ta teab tõelisi üksikasju, võib see olla pettus.' },
      contacto: { nombre: 'Telefon, e-post või aadress', primero: 'Ära usalda kõnesid ega sõnumeid, mis juhtumile viidates paroole või makseid küsivad.', luego: 'Mine ametlikule veebisaidile ise, mitte saadetud lingi kaudu.' },
    },
  },
  baja: {
    titulo: 'Sa ei ole enam klient?',
    texto: 'Võid paluda kustutada sinu andmed, mida neil enam vaja ei ole. Siis on vähem kaotada, kui see kordub.',
    retener: 'Seadusega nõutud andmed, näiteks arved, võivad nad alles jätta, kuid peavad ütlema, mida ja miks.',
    bloqueo: 'Hispaanias tuleb seaduse järgi säilitatavad andmed, näiteks arved, lukustada, et neid muuks ei kasutataks.',
    cliente: 'Kui oled endiselt klient, pead kõigepealt konto või lepingu lõpetama.',
    consejo: 'Kirjuta e-posti aadressilt, mille kaudu sind tuntakse, ja ära lisa isikut tõendavat dokumenti, kui seda põhjendatult ei küsita.',
    modelo: '{x}: ametlik näidis',
    web: '{x}: ametlik veebileht',
  },
  correccion: {
    titulo: 'Kas sellel lehel on viga?',
    texto: 'Võid meile kirjutada, kuid uuendame lehti selle põhjal, mida avaldab asjaomane organisatsioon, lekkeid jälgivad saidid ja meedia. Kui me tulevikus teisiti toimime, anname sellest siin teada.',
    entidad: 'Kui esindad organisatsiooni, on kõige kasulikum avaldada teade: lisame sellele lingi teiste allikate kõrvale.',
    escribir: 'Kirjuta ContactDPO-le',
    asunto: 'Leht: {x}',
  },
}

export default casos
