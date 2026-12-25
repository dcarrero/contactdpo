/** Textos de la interfaz: menús, portada, ficha, formulario… */
import { formatoFecha } from '../../comun'
import type { Interfaz } from '../es/interfaz'
import plantillas, { fecha, locale } from './plantillas'

const hr: Interfaz = {
  codigo: 'hr',
  nombre: 'Hrvatski',
  locale,
  fecha,
  fechaCorta: (iso: string) => formatoFecha(locale, iso, 'corta'),
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  /** Qué hace la web, en este idioma; la marca (ContactDPO) es la misma en todos. */
  descriptor: 'Pitajte DPO-a',
  saltar: 'Preskoči na sadržaj',
  inicio: 'početna',
  idioma: 'Jezik',
  nav: { menu: 'Izbornik', ayuda: 'Pomoć', escribir: 'Pišite DPO-u', como: 'Kako funkcionira', avisar: 'Gdje prijaviti', privacidad: 'Privatnost' },
  pie: {
    lema: 'Besplatno, bez registracije i bez spremanja onoga što napišete.',
    fuentes: 'Izvori o povredama',
    aviso: 'Prije slanja pritužbe provjerite možete li je podnijeti u svom slučaju. Ova stranica ne daje pravne savjete i ne preporučuje slanje: samo predlaže što biste mogli učiniti ako se to odnosi na vas.',
  },

  portada: {
    titulo: 'ContactDPO: saznajte što se dogodilo s vašim procurjelim podacima',
    antetitulo: 'Besplatno · Bez registracije · Vaši podaci se ne spremaju',
    lema: 'Pitajte one od kojih su procurjeli vaši podaci što se s njima dogodilo.',
    entradilla:
      'Pronađite organizaciju, upišite svoje podatke i pripremit ćemo dopis za njezina službenika za zaštitu podataka, s navedenim propisima. Šaljete ga sami, sa svoje adrese e-pošte.',
    buscar: 'Tvrtka ili tijelo',
    buscarAyuda: (total: string, conBrechasEs: boolean, conBonjour: boolean) =>
      `Baza sadrži ${total} povreda iz vlastitih izvora, od tvrtki i iz medija te iz izvora ${conBrechasEs ? 'brechas.es, ' : ''}${conBonjour ? 'Bonjour la fuite, ' : ''}Have I Been Pwned i britanskog ICO-a. Ono što upišete ne napušta vaš preglednik.`,
    sinResultados: 'Tu organizaciju nismo pronašli. Njezinu službeniku za zaštitu podataka svejedno možete pisati pomoću općeg predloška.',
    escribirSinBrecha: 'Pišite bilo kojoj organizaciji',
    resultados: (n: number) => {
      if (!n) return 'Nema rezultata'
      const d = n % 10
      const s = n % 100
      return `${n} ${d === 1 && s !== 11 ? 'rezultat' : 'rezultata'}`
    },
    conDpd: 'S adresom DPO-a',
    recientes: 'Nedavne povrede',
    noEsta: 'Vaše nema na popisu? Pišite bilo kojoj organizaciji →',
  },

  pasos: {
    titulo: 'Kako funkcionira',
    lista: [
      { t: 'Pronađite organizaciju', d: 'Tvrtku ili tijelo kod kojeg je došlo do povrede ili koje ima vaše podatke.' },
      { t: 'Odaberite i ispunite', d: 'Zahtjev zbog povrede, pristup, brisanje ili podsjetnik. Dopis vidite dok pišete.' },
      { t: 'Pošaljite ga sami', d: 'Otvara se u vašoj e-pošti, već naslovljen na DPO-a. Imaju mjesec dana za odgovor.' },
    ],
  },

  ficha: {
    titulo: (entidad: string) => `Povreda podataka – ${entidad}: pitajte DPO-a`,
    descripcion: (entidad: string, f: string) =>
      `Što se zna o povredi podataka (${entidad}, ${fecha(f)}) i kako pitati službenika za zaštitu podataka odnosi li se na vas.`,
    volver: 'Potražite drugu organizaciju',
    antetitulo: 'Povreda podataka',
    aviso: 'Obavijest',
    publicada: 'Objavljeno',
    incidente: 'Datum povrede',
    cuentas: 'Zahvaćeni računi',
    riesgo: 'Rizik',
    riesgos: { 'muy-alto': 'Vrlo visok', alto: 'Visok', medio: 'Srednji', bajo: 'Nizak' },
    dpd: 'DPO',
    dpdOk: 'Adresa provjerena',
    dpdFuente: 'Adresa prema brechas.es',
    dpdNo: 'Adresa još nije pronađena',
    dpdDerechos: 'E-pošta za ostvarivanje prava',
    dpdPostal: 'Samo poštom',
    pendiente: 'Opseg još nije potvrđen: organizacija još nije pojasnila koji su podaci zahvaćeni.',
    esperar: 'Zasad nema smisla slati dopis o povredi podataka: organizacija možda još ne zna odnosi li se na vas. Pričekajte da to pojasni ili da vas obavijesti.',
    noVerificada: 'Have I Been Pwned nije mogao provjeriti ovu povredu.',
    quePaso: 'Što se dogodilo',
    cronologia: 'Vremenski slijed',
    datos: 'Zahvaćeni podaci',
    respuesta: 'Što je organizacija poduzela',
    consejo: 'Što možete učiniti',
    fuentes: 'Izvori',
    fichaDe: 'Zapis iz izvora',
    avisoEntidad: 'Obavijest organizacije pogođenim osobama, bez javne poveznice, izvor:',
    textoEn: (idioma: string) => `Tekst na izvornom jeziku (${idioma}), kako ga je objavio izvor.`,
    /** Fichas escritas por nosotros. */
    textoPropio: (idioma: string, revisado: string) => `Tekst na jeziku: ${idioma}, koji je ContactDPO napisao na temelju navedenih izvora. Zadnja provjera: ${revisado}.`,
    textoGenerado: (idioma: string, fuente: string) => `Tekst na jeziku: ${idioma}, koji je ContactDPO izradio iz činjenica koje navodi ${fuente}.`,
  },

  escribir: {
    titulo: 'Pišite DPO-u bilo koje organizacije',
    descripcion:
      'Predlošci za ostvarivanje vaših prava na zaštitu podataka kod bilo koje tvrtke ili tijela, čak i ako nije u našem registru povreda.',
    antetitulo: 'Vaša prava',
    entradilla:
      'I bez povrede imate pravo znati koje vaše podatke tvrtka ili tijelo čuva, za što ih koristi, te zatražiti da ih izbriše.',
  },

  generador: {
    titulo: 'Pripremite svoj dopis',
    privacidad: 'Ono što upišete ne napušta vaš preglednik: poruka se otvara u vašem programu za e-poštu.',
    paso1: 'Što želite zatražiti?',
    grupos: { inicial: 'Prvi zahtjev', seguimiento: 'Ako vam nisu odgovorili' },
    paso2: 'Kome je namijenjen?',
    paso2Autoridad: 'Protiv koga podnosite pritužbu?',
    paso3: 'Vaši podaci',
    paso3Ayuda: 'Pomoću njih vas organizacija identificira. Nigdje se ne spremaju.',
    paso4: 'Provjerite i pošaljite',
    obligatorio: 'obavezno',
    paraEnviar: 'za slanje e-poštom',
    campos: {
      nombre: 'Ime i prezime',
      correo: 'Vaša adresa e-pošte',
      documento: 'Broj identifikacijske isprave',
      telefono: 'Telefon',
      entidad: 'Organizacija',
      fechaAviso: 'Datum obavijesti o povredi',
      fechaSolicitud: 'Kada ste poslali zahtjev',
    },
    ejemplos: { nombre: 'Ime Prezime', correo: 'ime@primjer.hr', dpd: 'dpo@tvrtka.hr', documento: '', telefono: '' },
    cambiarEntidad: 'Promijenite organizaciju',
    correoDpd: 'Adresa e-pošte DPO-a',
    dpdComprobado: (enlace: string) => `Provjereno: ${enlace}. Provjerite je li još važeća.`,
    dpdPolitica: 'politika privatnosti organizacije',
    dpdDeBrechas: 'Navodi je zapis brechas.es. Provjerite je u njihovoj politici privatnosti.',
    dpdAyuda: 'Nalazi se u politici privatnosti na njihovim mrežnim stranicama. Često počinje s „dpo”, „privatnost” ili „zastitapodataka”.',
    derechosAyuda: 'To je adresa koju organizacija navodi za ostvarivanje prava, a ne adresa njezina DPO-a.',
    postalTitulo: 'Poštanska adresa DPO-a',
    postalAyuda: 'Nismo pronašli e-poštu DPO-a. Ispišite pismo, potpišite ga i pošaljite preporučeno. Sačuvajte potvrdu.',
    buscarDpd: 'Potražite njihovu politiku privatnosti',
    buscarDpdConsulta: (entidad: string) => `${entidad} politika privatnosti službenik za zaštitu podataka`,
    otraPestana: '(otvara se u novoj kartici)',
    errorCorreo: 'Ovo ne izgleda kao valjana adresa e-pošte. Provjerite sadrži li @ i domenu.',
    errorDocumento: 'Slovo ne odgovara broju. Provjerite ga.',
    ayudaCorreo: 'Upotrijebite adresu po kojoj vas organizacija poznaje, kako bi vas mogla pronaći bez traženja isprave.',
    ayudaDocumento: 'Samo ako vas organizacija ne može identificirati na drugi način. Ne šaljite presliku isprave osim ako je zatraže uz obrazloženje.',
    opcionales: 'Dodajte broj isprave ili telefon',
    opcional: '(neobavezno)',
    para: 'Za',
    asunto: 'Predmet',
    mensaje: 'Poruka',
    sinDpd: '[adresa e-pošte DPO-a]',
    abrirCorreo: 'Otvori u mojoj e-pošti',
    copiar: 'Kopiraj',
    copiarDpd: 'Kopiraj adresu DPO-a',
    copiarAsunto: 'Kopiraj predmet',
    copiarMensaje: 'Kopiraj poruku',
    copiado: 'Kopirano',
    largo: 'Poruka je preduga za vaš program za e-poštu. Pri otvaranju kopiramo tekst: zalijepite ga u tijelo poruke.',
    sinCorreo: 'E-pošta se ne otvara ili je tekst odrezan? Kopirajte primatelja, predmet i poruku te ih zalijepite u novu poruku e-pošte.',
    sinJs: 'Tražilica i obrazac trebaju JavaScript jer se dopis priprema u vašem pregledniku.',
    falta: (cosas: string[]) => `Još nedostaje: ${cosas.join(', ').replace(/, ([^,]*)$/, ' i $1')}.`,
    faltas: {
      entidad: 'naziv organizacije',
      dpd: 'adresa e-pošte DPO-a',
      nombre: 'vaše ime',
      correo: 'vaša adresa e-pošte',
      fechaSolicitud: 'datum vašeg zahtjeva',
    },
    plazoVigente: (hasta: string) => `Od vašeg zahtjeva još nije prošlo mjesec dana. Pričekajte istek roka, osim ako ste već dobili nedostatan odgovor. Posljednji dan roka: ${hasta}.`,
    listoEnviar: 'Spremno za slanje.',
    listoCopiar: 'Spremno za kopiranje.',
    listoImprimir: 'Spremno za ispis i slanje poštom.',
    autoridad: (enlace: string) => `Kopirajte ga u pritužbu koju podnosite tijelu: ${enlace}. Priložite svoj zahtjev i dokaz da ste ga poslali.`,
    autoridadGenerica: 'Kopirajte ga i podnesite tijelu za zaštitu podataka u svojoj državi.',
    autoridadesUe: 'Popis nadzornih tijela u EU-u',
    plazo: 'Imaju mjesec dana za odgovor.',
    plazoTexto: 'Sačuvajte kopiju poslane poruke: trebat će vam ako budete morali podnijeti pritužbu nadzornom tijelu.',
    imprimir: 'Ispiši ili spremi kao PDF',
    recordar: 'Podsjeti me za mjesec dana',
    recordarAyuda: 'Preuzima događaj za vaš kalendar. Sadržava samo naziv organizacije i poveznicu na ovu stranicu.',
    recordarTitulo: (entidad: string) => `Provjeriti je li organizacija (${entidad || 'naziv'}) odgovorila na moj zahtjev`,
    recordarTexto: 'Ako nisu odgovorili, pošaljite podsjetnik ili podnesite pritužbu nadzornom tijelu:',
    recordarArchivo: 'podsjetnik-dpo.ics',
    impresoFecha: 'Datum',
    textoEscrito: 'Tekst dopisa',
  },

  privacidad: {
    titulo: 'Privatnost',
    descripcion: 'Koje podatke obrađuje ova stranica: nijedan od onih koje upišete.',
    h1: 'Ne spremamo ono što upišete',
    entradilla:
      'Ova se stranica sastoji od statičnih stranica. Predlošci se ispunjavaju u vašem pregledniku i nikada se ne šalju ni na jedan naš poslužitelj.',
    h2a: 'Što se događa s vašim podacima',
    puntos: [
      'Gumb „Otvori u mojoj e-pošti” prenosi tekst u vaš program za e-poštu. Vi odlučujete hoćete li ga poslati.',
      'Nema korisničkih računa, obrazaca koji se šalju ni baze podataka.',
      'Ne koristimo kolačiće i ništa ne spremamo u vaš preglednik.',
      'Posjete brojimo pomoću usluge Cloudflare Web Analytics, bez kolačića i bez profila. To je jedina skripta treće strane. Fontovi se učitavaju s ove stranice.',
      'Tražilica preuzima popis povreda i filtrira ga na vašem uređaju: ono što upišete ne napušta ga.',
      'Podsjetnik za kalendar izrađuje se u vašem pregledniku i sadržava samo naziv organizacije i poveznicu na stranicu.',
    ],
    h2b: 'Što se ipak bilježi',
    parrafos: [
      'Kako bismo vam isporučili stranice i zaštitili ih od napada, vaša IP adresa i drugi tehnički podaci zahtjeva prolaze kroz Cloudflare, koji hostira i distribuira stranicu. Ne bilježimo tko posjećuje stranicu. Cloudflare te podatke može čuvati ograničeno vrijeme, u skladu sa svojim pravilima o privatnosti.',
      'Kako bismo znali koje se stranice posjećuju, koristimo Cloudflare Web Analytics: skriptu koja šalje pregledanu stranicu, web-mjesto s kojeg dolazite i tehničke podatke, kao što su preglednik i vrijeme učitavanja. Ne koristi kolačiće, ništa ne sprema u vaš preglednik i ne šalje ono što upišete. Cloudflare navodi da ne čuva IP adresu. Ako je blokirate, stranica radi jednako. Pravna osnova je legitimni interes da znamo koje su stranice korisne (članak 6. stavak 1. točka (f) GDPR-a).',
      'Vaš preglednik može ponuditi automatsko popunjavanje imena ili adrese e-pošte: to je njegova funkcija i ti podaci ostaju na vašem uređaju.',
      'Poveznice na izvore uz pojedini slučaj mogu sadržavati „?ref=contactdpo.com”: medij tako saznaje da posjet dolazi s ove stranice, ali ne i koju ste stranicu gledali ni tko ste.',
    ],
    h2c: 'Voditelj obrade i vaša prava',
    responsable: 'Voditelj obrade ove stranice:',
    derechos: [
      'Pravna je osnova legitimni interes za pružanje stranice i njezinu sigurnost (članak 6. stavak 1. točka (f) GDPR-a). Cloudflare je tvrtka iz Sjedinjenih Država, pa se ti podaci mogu obrađivati izvan Europskoga gospodarskog prostora uz jamstva koja zahtijeva GDPR.',
      'Prava na pristup, brisanje, prigovor i ostala prava iz GDPR-a možete ostvariti tako da pišete voditelju obrade, a možete podnijeti i pritužbu svojem tijelu za zaštitu podataka. Budući da ne spremamo ono što pišete, u pravilu nemamo podatke koji vas identificiraju.',
      'Stranice o povredama sadržavaju javne informacije o organizacijama. Ako se na nekoj pojavi vaš osobni podatak, pišite nam i provjerit ćemo ga.',
      'Ako nam pišete, vašu adresu e-pošte i ono što nam navedete koristimo samo za odgovor i rješavanje vašeg upita.',
    ],
  },

  como: {
    titulo: 'Kako se nakon povrede podataka obratiti DPO-u',
    descripcion:
      'Tko je službenik za zaštitu podataka, što ga možete pitati nakon povrede, koliko vremena ima za odgovor i što učiniti ako ne odgovori.',
    h1: 'Kako se nakon povrede obratiti DPO-u',
    entradilla:
      'Ako je organizacija izgubila kontrolu nad vašim podacima, imate pravo znati što se s njima dogodilo. Opća uredba o zaštiti podataka (GDPR) primjenjuje se jednako u cijeloj Europskoj uniji.',
    quien: 'Tko je DPO?',
    quienTexto:
      'Službenik za zaštitu podataka (DPO) prati kako organizacija obrađuje osobne podatke i postupa po zahtjevima osoba koje ostvaruju svoja prava. Tijela javne vlasti i mnoge tvrtke moraju ga imenovati i objaviti njegove kontaktne podatke (članci 37. do 39. GDPR-a). Obično se nalaze u politici privatnosti.',
    que: 'Što možete zatražiti',
    queLista: [
      ['Pristup', ' (čl. 15.): kopiju svojih podataka, informaciju za što se koriste i s kim se dijele.'],
      ['Informacije o povredi', ': odnosi li se na vas, koji su podaci zahvaćeni i koje su mjere poduzete. Ako povreda predstavlja visok rizik, moraju vas o njoj obavijestiti (čl. 34.).'],
      ['Brisanje', ' (čl. 17.): da izbrišu vaše podatke ako ih više nemaju razloga čuvati.'],
    ],
    plazos: 'Rokovi',
    plazosTexto:
      'Organizacija mora odgovoriti u roku od mjesec dana. Rok može produljiti za dodatna dva mjeseca ako to obrazloži i o tome vas obavijesti u prvom mjesecu (čl. 12. st. 3.). Odgovor je besplatan.',
    noContesta: 'Ako ne odgovore',
    noContestaTexto:
      'Pošaljite podsjetnik, a ako i dalje ne odgovore, podnesite pritužbu nadzornom tijelu u svojoj državi (čl. 77.). Priložite svoj zahtjev i dokaz da ste ga poslali.',
    autoridadPais: 'U Španjolskoj je to',
    boton: 'Potražite organizaciju',
  },

  noEncontrada: { titulo: 'Stranica nije pronađena', h1: 'Ova stranica ne postoji', volver: 'Natrag na tražilicu' },
}

export default hr
