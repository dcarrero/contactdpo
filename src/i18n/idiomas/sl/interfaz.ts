/** Textos de la interfaz: menús, portada, ficha, formulario… */
import { formatoFecha } from '../../comun'
import type { Interfaz } from '../es/interfaz'
import plantillas, { locale } from './plantillas'

const fecha = (iso: string) => formatoFecha(locale, iso)

const sl: Interfaz = {
  codigo: 'sl',
  nombre: 'Slovenščina',
  locale,
  /** Suelta va en nominativo; las cartas usan el genitivo de plantillas.ts. */
  fecha,
  fechaCorta: (iso: string) => formatoFecha(locale, iso, 'corta'),
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  /** Qué hace la web, en este idioma; la marca (ContactDPO) es la misma en todos. */
  descriptor: 'Vprašajte DPO',
  saltar: 'Skoči na vsebino',
  inicio: 'domov',
  idioma: 'Jezik',
  nav: { menu: 'Meni', ayuda: 'Pomoč', escribir: 'Pišite DPO', como: 'Kako deluje', avisar: 'Kam prijaviti', privacidad: 'Zasebnost' },
  pie: {
    lema: 'Brezplačno, brez registracije in brez shranjevanja tega, kar napišete.',
    fuentes: 'Viri o kršitvah',
    aviso: 'Preden pošljete pritožbo, se prepričajte, da jo v svojem primeru lahko vložite. To spletno mesto ne daje pravnih nasvetov in pošiljanja ne priporoča: le predlaga, kaj bi lahko storili, če to velja za vas.',
  },

  portada: {
    titulo: 'ContactDPO: izvedite, kaj se je zgodilo z vašimi podatki po uhajanju',
    antetitulo: 'Brezplačno · Brez registracije · Vaši podatki se ne shranjujejo',
    lema: 'Vprašajte tiste, pri katerih so uhajali vaši podatki, kaj se je z njimi zgodilo.',
    entradilla:
      'Poiščite organizacijo, izpolnite svoje podatke in pripravimo vam dopis za njeno pooblaščeno osebo za varstvo podatkov z navedbo zakonske podlage. Pošljete ga sami, s svojega e-poštnega naslova.',
    buscar: 'Podjetje ali organ',
    buscarAyuda: (total: string, conBrechasEs: boolean, conBonjour: boolean) =>
      `Iskanje med ${total} kršitvami iz lastnih virov, podjetij in medijev ter iz virov ${conBrechasEs ? 'brechas.es, ' : ''}${conBonjour ? 'Bonjour la fuite, ' : ''}Have I Been Pwned in britanskega ICO. Kar napišete, ne zapusti vašega brskalnika.`,
    sinResultados: 'Te organizacije nismo našli. Njeni pooblaščeni osebi lahko vseeno pišete s splošno predlogo.',
    escribirSinBrecha: 'Pišite kateri koli organizaciji',
    resultados: (n: number) => {
      if (!n) return 'Ni zadetkov'
      const z = n % 100
      const beseda = z === 1 ? 'zadetek' : z === 2 ? 'zadetka' : z === 3 || z === 4 ? 'zadetki' : 'zadetkov'
      return `${n} ${beseda}`
    },
    conDpd: 'Z e-naslovom DPO',
    recientes: 'Nedavne kršitve',
    noEsta: 'Vaše ni na seznamu? Pišite kateri koli organizaciji →',
  },

  pasos: {
    titulo: 'Kako deluje',
    lista: [
      { t: 'Poiščite organizacijo', d: 'Podjetje ali organ, pri katerem je prišlo do kršitve ali ki hrani vaše podatke.' },
      { t: 'Izberite in izpolnite', d: 'Zahteva zaradi kršitve, dostop, izbris ali opomnik. Dopis vidite že med pisanjem.' },
      { t: 'Pošljite ga sami', d: 'Odpre se v vašem e-poštnem programu, že naslovljen na DPO. Na odgovor imajo en mesec.' },
    ],
  },

  ficha: {
    titulo: (entidad: string) => `Kršitev podatkov – ${entidad}: vprašajte DPO`,
    descripcion: (entidad: string, f: string) =>
      `Kaj je znano o kršitvi podatkov (${entidad}, ${fecha(f)}) in kako pooblaščeno osebo za varstvo podatkov vprašati, ali zadeva tudi vas.`,
    volver: 'Poiščite drugo organizacijo',
    antetitulo: 'Kršitev podatkov',
    aviso: 'Obvestilo',
    publicada: 'Objavljeno',
    incidente: 'Datum kršitve',
    cuentas: 'Prizadeti računi',
    riesgo: 'Tveganje',
    riesgos: { 'muy-alto': 'Zelo visoko', alto: 'Visoko', medio: 'Srednje', bajo: 'Nizko' },
    dpd: 'DPO',
    dpdOk: 'E-naslov preverjen',
    dpdFuente: 'E-naslov po navedbi brechas.es',
    dpdNo: 'E-naslov še ni znan',
    dpdDerechos: 'E-naslov za uveljavljanje pravic',
    dpdPostal: 'Samo po navadni pošti',
    pendiente: 'Obseg še ni potrjen: organizacija še ni pojasnila, kateri podatki so bili prizadeti.',
    esperar: 'Za zdaj nima smisla pošiljati dopisa o kršitvi: organizacija morda še ne ve, ali vas zadeva. Počakajte, da to pojasni ali vas obvesti.',
    noVerificada: 'Have I Been Pwned te kršitve ni mogel preveriti.',
    quePaso: 'Kaj se je zgodilo',
    cronologia: 'Časovnica',
    datos: 'Prizadeti podatki',
    respuesta: 'Kaj je storila organizacija',
    consejo: 'Kaj lahko storite',
    fuentes: 'Viri',
    fichaDe: 'Zapis vira',
    avisoEntidad: 'Obvestilo organizacije prizadetim osebam, brez javne povezave, vir:',
    textoEn: (idioma: string) => `Besedilo v izvirnem jeziku (${idioma}), kot ga je objavil vir.`,
    /** Fichas escritas por nosotros. */
    textoPropio: (idioma: string, revisado: string) => `Besedilo v jeziku: ${idioma}, ki ga je ContactDPO napisal na podlagi navedenih virov. Zadnji pregled: ${revisado}.`,
    textoGenerado: (idioma: string, fuente: string) => `Besedilo v jeziku: ${idioma}, ki ga je ContactDPO ustvaril iz dejstev, ki jih navaja ${fuente}.`,
  },

  escribir: {
    titulo: 'Pišite DPO katere koli organizacije',
    descripcion:
      'Predloge za uveljavljanje vaših pravic glede varstva podatkov pri katerem koli podjetju ali organu, tudi če ga ni v našem registru kršitev.',
    antetitulo: 'Vaše pravice',
    entradilla:
      'Tudi brez kršitve imate pravico vedeti, katere vaše podatke hrani podjetje ali organ, za kaj jih uporablja, in zahtevati, da jih izbriše.',
  },

  generador: {
    titulo: 'Pripravite svoj dopis',
    privacidad: 'Kar napišete, ne zapusti vašega brskalnika: sporočilo se odpre v vašem e-poštnem programu.',
    paso1: 'Kaj želite zahtevati?',
    grupos: { inicial: 'Prva zahteva', seguimiento: 'Če vam niso odgovorili' },
    paso2: 'Komu je namenjen?',
    paso2Autoridad: 'Zoper koga vlagate pritožbo?',
    paso3: 'Vaši podatki',
    paso3Ayuda: 'Z njimi vas organizacija prepozna. Nikjer se ne shranjujejo.',
    paso4: 'Preglejte in pošljite',
    obligatorio: 'obvezno',
    paraEnviar: 'za pošiljanje po e-pošti',
    campos: {
      nombre: 'Ime in priimek',
      correo: 'Vaš e-poštni naslov',
      documento: 'Številka osebnega dokumenta',
      telefono: 'Telefon',
      entidad: 'Organizacija',
      fechaAviso: 'Datum obvestila o kršitvi',
      fechaSolicitud: 'Kdaj ste poslali zahtevo',
    },
    ejemplos: { nombre: 'Ime Priimek', correo: 'ime@primer.si', dpd: 'dpo@podjetje.si', documento: '', telefono: '' },
    cambiarEntidad: 'Zamenjajte organizacijo',
    correoDpd: 'E-naslov DPO',
    dpdComprobado: (enlace: string) => `Preverjeno: ${enlace}. Preverite, ali še velja.`,
    dpdPolitica: 'pravilnik o zasebnosti organizacije',
    dpdDeBrechas: 'Navaja ga zapis brechas.es. Preverite ga v njihovem pravilniku o zasebnosti.',
    dpdAyuda: 'Najdete ga v pravilniku o zasebnosti na njihovem spletnem mestu. Pogosto se začne z »dpo«, »zasebnost« ali »varstvopodatkov«.',
    derechosAyuda: 'Ta naslov organizacija navaja za uveljavljanje pravic; to ni naslov njenega DPO.',
    postalTitulo: 'Poštni naslov DPO',
    postalAyuda: 'E-naslova DPO nismo našli. Pismo natisnite, podpišite in pošljite priporočeno. Potrdilo shranite.',
    buscarDpd: 'Poiščite njihov pravilnik o zasebnosti',
    buscarDpdConsulta: (entidad: string) => `${entidad} pravilnik o zasebnosti pooblaščena oseba za varstvo podatkov`,
    otraPestana: '(odpre se v novem zavihku)',
    errorCorreo: 'To ni videti kot veljaven e-poštni naslov. Preverite, ali vsebuje @ in domeno.',
    errorDocumento: 'Črka se ne ujema s številko. Preverite jo.',
    ayudaCorreo: 'Uporabite naslov, po katerem vas organizacija pozna, da vas lahko najde brez osebnega dokumenta.',
    ayudaDocumento: 'Samo če vas organizacija ne more identificirati drugače. Kopije dokumenta ne pošiljajte, razen če jo zahtevajo z utemeljenim razlogom.',
    opcionales: 'Dodajte številko dokumenta ali telefon',
    opcional: '(neobvezno)',
    para: 'Za',
    asunto: 'Zadeva',
    mensaje: 'Sporočilo',
    sinDpd: '[e-naslov DPO]',
    abrirCorreo: 'Odpri v moji e-pošti',
    copiar: 'Kopiraj',
    copiarDpd: 'Kopiraj e-naslov DPO',
    copiarAsunto: 'Kopiraj zadevo',
    copiarMensaje: 'Kopiraj sporočilo',
    copiado: 'Kopirano',
    largo: 'Sporočilo je predolgo za vaš e-poštni program. Ob odprtju besedilo kopiramo: prilepite ga v telo sporočila.',
    sinCorreo: 'Se e-pošta ne odpre ali je besedilo odrezano? Kopirajte prejemnika, zadevo in sporočilo ter jih prilepite v novo e-poštno sporočilo.',
    sinJs: 'Iskalnik in obrazec potrebujeta JavaScript, ker se dopis pripravi v vašem brskalniku.',
    falta: (cosas: string[]) => `Manjka še: ${cosas.join(', ').replace(/, ([^,]*)$/, ' in $1')}.`,
    faltas: {
      entidad: 'naziv organizacije',
      dpd: 'e-naslov DPO',
      nombre: 'vaše ime',
      correo: 'vaš e-poštni naslov',
      fechaSolicitud: 'datum vaše zahteve',
    },
    plazoVigente: (hasta: string) => `Od vaše zahteve še ni minil en mesec. Počakajte do konca roka, razen če ste že prejeli nezadosten odgovor. Zadnji dan roka: ${hasta}.`,
    listoEnviar: 'Pripravljeno za pošiljanje.',
    listoCopiar: 'Pripravljeno za kopiranje.',
    listoImprimir: 'Pripravljeno za tiskanje in pošiljanje po pošti.',
    autoridad: (enlace: string) => `Kopirajte ga v pritožbo, ki jo vložite pri organu: ${enlace}. Priložite svojo zahtevo in dokazilo, da ste jo poslali.`,
    autoridadGenerica: 'Kopirajte ga in ga predložite organu za varstvo podatkov v svoji državi.',
    autoridadesUe: 'Seznam nadzornih organov v EU',
    plazo: 'Na odgovor imajo en mesec.',
    plazoTexto: 'Shranite kopijo poslanega e-sporočila: potrebovali jo boste, če se boste morali pritožiti pri nadzornem organu.',
    imprimir: 'Natisni ali shrani kot PDF',
    recordar: 'Opomni me čez en mesec',
    recordarAyuda: 'Prenese dogodek za vaš koledar. Vsebuje samo ime organizacije in povezavo do te strani.',
    recordarTitulo: (entidad: string) => `Preverite, ali je organizacija (${entidad || 'naziv'}) odgovorila na mojo zahtevo`,
    recordarTexto: 'Če niso odgovorili, pošljite opomnik ali vložite pritožbo pri nadzornem organu:',
    recordarArchivo: 'opomnik-dpo.ics',
    impresoFecha: 'Datum',
    textoEscrito: 'Besedilo dopisa',
  },

  privacidad: {
    titulo: 'Zasebnost',
    descripcion: 'Katere podatke obdeluje to spletno mesto: nobenega od tistih, ki jih napišete.',
    h1: 'Ne shranjujemo tega, kar napišete',
    entradilla:
      'To spletno mesto je sestavljeno iz statičnih strani. Predloge se izpolnijo v vašem brskalniku in se nikoli ne pošljejo na noben naš strežnik.',
    h2a: 'Kaj se zgodi z vašimi podatki',
    puntos: [
      'Gumb »Odpri v moji e-pošti« prenese besedilo v vaš e-poštni program. Sami se odločite, ali ga boste poslali.',
      'Ni uporabniških računov, obrazcev, ki bi se pošiljali, ali podatkovne zbirke.',
      'Ne uporabljamo piškotkov in v vašem brskalniku ne shranjujemo ničesar.',
      'Obiske štejemo s storitvijo Cloudflare Web Analytics, brez piškotkov in brez profilov. To je edina skripta tretje osebe. Pisave se nalagajo s tega spletnega mesta.',
      'Iskalnik prenese seznam kršitev in ga filtrira v vaši napravi: kar napišete, je ne zapusti.',
      'Koledarski opomnik nastane v vašem brskalniku in vsebuje samo ime organizacije in povezavo do strani.',
    ],
    h2b: 'Kaj se vendarle beleži',
    parrafos: [
      'Da vam dostavimo strani in jih zaščitimo pred napadi, vaš naslov IP in drugi tehnični podatki zahteve gredo prek Cloudflara, ki gosti in razširja spletno mesto. Ne beležimo, kdo obišče spletno mesto. Cloudflare lahko te podatke hrani omejen čas v skladu s svojim pravilnikom o zasebnosti.',
      'Da vemo, katere strani so obiskane, uporabljamo Cloudflare Web Analytics: skripto, ki pošlje ogledano stran, spletno mesto, s katerega prihajate, in tehnične podatke, kot sta brskalnik in čas nalaganja. Ne uporablja piškotkov, ničesar ne shrani v vaš brskalnik in ne pošilja tega, kar napišete. Cloudflare navaja, da naslova IP ne hrani. Če jo blokirate, spletno mesto deluje enako. Pravna podlaga je zakoniti interes, da vemo, katere strani so koristne (člen 6(1)(f) GDPR).',
      'Vaš brskalnik vam lahko ponudi samodejno izpolnjevanje imena ali e-poštnega naslova: to je njegova funkcija in ti podatki ostanejo v vaši napravi.',
      'Povezave do virov pri posameznih primerih lahko vsebujejo »?ref=contactdpo.com«: medij izve, da obisk prihaja s tega spletnega mesta, ne pa, katero stran ste gledali ali kdo ste.',
    ],
    h2c: 'Upravljavec in vaše pravice',
    responsable: 'Upravljavec tega spletnega mesta:',
    derechos: [
      'Pravna podlaga je zakoniti interes za zagotavljanje spletnega mesta in njegove varnosti (člen 6(1)(f) GDPR). Cloudflare je podjetje iz Združenih držav, zato se ti podatki lahko obdelujejo zunaj Evropskega gospodarskega prostora z zaščitnimi ukrepi, ki jih zahteva GDPR.',
      'Pravice do dostopa, izbrisa, ugovora in druge pravice iz GDPR lahko uveljavljate tako, da pišete upravljavcu, pritožite pa se lahko tudi pri svojem organu za varstvo podatkov. Ker ne shranjujemo tega, kar pišete, praviloma nimamo podatkov, ki bi vas identificirali.',
      'Strani o kršitvah vsebujejo javne informacije o organizacijah. Če je na kateri vaš osebni podatek, nam pišite in ga bomo preverili.',
      'Če nam pišete, vaš e-poštni naslov in to, kar nam sporočite, uporabimo samo za odgovor in obravnavo vaše prošnje.',
    ],
  },

  como: {
    titulo: 'Kako se po kršitvi podatkov obrniti na DPO',
    descripcion:
      'Kdo je pooblaščena oseba za varstvo podatkov, kaj jo lahko vprašate po kršitvi, koliko časa ima za odgovor in kaj storiti, če ne odgovori.',
    h1: 'Kako se po kršitvi obrniti na DPO',
    entradilla:
      'Če je organizacija izgubila nadzor nad vašimi podatki, imate pravico vedeti, kaj se je z njimi zgodilo. Splošna uredba o varstvu podatkov (GDPR) velja enako v vsej Evropski uniji.',
    quien: 'Kdo je DPO?',
    quienTexto:
      'Pooblaščena oseba za varstvo podatkov (DPO) spremlja, kako organizacija obdeluje osebne podatke, in obravnava zahteve posameznikov, ki uveljavljajo svoje pravice. Javni organi in mnoga podjetja jo morajo imenovati in objaviti njene kontaktne podatke (členi 37 do 39 GDPR). Običajno jih najdete v pravilniku o zasebnosti.',
    que: 'Kaj lahko zahtevate',
    queLista: [
      ['Dostop', ' (člen 15): kopijo vaših podatkov, za kaj jih uporabljajo in s kom jih delijo.'],
      ['Informacije o kršitvi', ': ali zadeva vas, katere podatke in katere ukrepe so sprejeli. Če kršitev pomeni veliko tveganje, vas morajo o njej obvestiti (člen 34).'],
      ['Izbris', ' (člen 17): da izbrišejo vaše podatke, če nimajo več razloga, da jih hranijo.'],
    ],
    plazos: 'Roki',
    plazosTexto:
      'Organizacija mora odgovoriti v enem mesecu. Rok lahko podaljša za dodatna dva meseca, če to utemelji in vas o tem obvesti v prvem mesecu (člen 12(3)). Odgovor je brezplačen.',
    noContesta: 'Če ne odgovorijo',
    noContestaTexto:
      'Pošljite opomnik, in če še vedno ne odgovorijo, vložite pritožbo pri nadzornem organu v svoji državi (člen 77). Priložite svojo zahtevo in dokazilo, da ste jo poslali.',
    autoridadPais: 'V Španiji je to',
    boton: 'Poiščite organizacijo',
  },

  noEncontrada: { titulo: 'Strani ni mogoče najti', h1: 'Ta stran ne obstaja', volver: 'Nazaj na iskalnik' },
}

export default sl
