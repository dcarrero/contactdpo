/** Textos de la interfaz: menús, portada, ficha, formulario… */
import type { Interfaz } from '../es/interfaz'
import plantillas, { fecha, fechaCorta, locale } from './plantillas'

const hu: Interfaz = {
  codigo: 'hu',
  nombre: 'Magyar',
  locale,
  fecha,
  fechaCorta,
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  /** Qué hace la web, en este idioma; la marca (ContactDPO) es la misma en todos. */
  descriptor: 'Kérdezze a DPO-t',
  saltar: 'Ugrás a tartalomra',
  inicio: 'kezdőlap',
  idioma: 'Nyelv',
  nav: { escribir: 'Írjon egy DPO-nak', como: 'Hogyan működik?', privacidad: 'Adatvédelem' },
  pie: {
    lema: 'Ingyenes, regisztráció nélkül, és nem tároljuk, amit beír.',
    fuentes: 'Az incidensek forrásai',
    aviso: 'Ezek a minták csak tájékoztató jellegűek, és nem helyettesítik a jogi szakember tanácsát.',
  },

  portada: {
    titulo: 'ContactDPO: kérjen magyarázatot a kiszivárgott adataira',
    antetitulo: 'Ingyenes · Regisztráció nélkül · Adatait nem tároljuk',
    lema: 'Kérdezze meg azt, aki kiszivárogtatta az adatait, hogy mi történt velük.',
    entradilla:
      'Keresse meg a szervezetet, adja meg az adatait, mi pedig elkészítjük a levelet az adatvédelmi tisztviselőjének, a jogszabályi hivatkozásokkal együtt. A levelet Ön küldi el, a saját e-mail-címéről.',
    buscar: 'Cég vagy szervezet',
    buscarAyuda: (total: string, conBrechasEs: boolean, conBonjour: boolean) =>
      `${total} incidens között keres saját forrásaink, cégek és a sajtó, valamint a ${conBrechasEs ? 'brechas.es, a ' : ''}${conBonjour ? 'Bonjour la fuite, a ' : ''}Have I Been Pwned és a brit ICO adataiból. Amit beír, nem hagyja el a böngészőjét.`,
    sinResultados: 'Nem találtuk ezt a szervezetet. Az általános mintával így is írhat az adatvédelmi tisztviselőjének.',
    escribirSinBrecha: 'Írjon bármely szervezetnek',
    resultados: (n: number) => (n ? `${n} találat` : 'Nincs találat'),
    conDpd: 'A DPO e-mail-címével',
    recientes: 'Legutóbbi incidensek',
    noEsta: 'Nem találja a sajátját? Írjon bármely szervezetnek →',
  },

  pasos: {
    titulo: 'Hogyan működik?',
    lista: [
      { t: 'Keresse meg a szervezetet', d: 'Azt a céget vagy szervezetet, amelynél az incidens történt, vagy amely kezeli az adatait.' },
      { t: 'Válasszon és töltse ki', d: 'Incidenssel kapcsolatos megkeresés, hozzáférés, törlés vagy emlékeztető. Gépelés közben látja a levelet.' },
      { t: 'Küldje el Ön', d: 'A levél megnyílik az e-mail-programjában, már a DPO-nak címezve. Egy hónapjuk van a válaszadásra.' },
    ],
  },

  ficha: {
    titulo: (entidad: string) => `${entidad} – adatvédelmi incidens: kérdezze a DPO-t`,
    descripcion: (entidad: string, f: string) =>
      `${entidad}: mit tudunk az adatvédelmi incidensről (${fecha(f)}), és hogyan kérdezheti meg a szervezet adatvédelmi tisztviselőjét, hogy érinti-e Önt.`,
    volver: 'Másik szervezet keresése',
    antetitulo: 'Adatvédelmi incidens',
    aviso: 'Közlemény',
    publicada: 'Közzétéve',
    incidente: 'Incidens',
    cuentas: 'Érintett fiókok',
    riesgo: 'Kockázat',
    riesgos: { 'muy-alto': 'Nagyon magas', alto: 'Magas', medio: 'Közepes', bajo: 'Alacsony' },
    dpd: 'DPO',
    dpdOk: 'Ellenőrzött e-mail-cím',
    dpdFuente: 'A brechas.es által megadott e-mail-cím',
    dpdNo: 'Az e-mail-cím még nincs meg',
    pendiente: 'Az érintett kör még nem ismert: a szervezet még nem tisztázta, mely adatokat érintette az incidens.',
    noVerificada: 'A Have I Been Pwned nem tudta ellenőrizni ezt az incidenst.',
    quePaso: 'Mi történt',
    datos: 'Mely adatokat érintette',
    respuesta: 'Mit tett a szervezet',
    consejo: 'Mit tehet Ön',
    fuentes: 'Források',
    fichaDe: 'Adatlap forrása:',
    textoEn: (idioma: string) => `Eredeti szöveg (nyelve: ${idioma}), ahogyan a forrás közzétette.`,
    /** Fichas escritas por nosotros. */
    textoPropio: (idioma: string, revisado: string) => `A szöveg nyelve: ${idioma}; a ContactDPO írta a megadott források alapján. Utolsó ellenőrzés: ${revisado}.`,
  },

  escribir: {
    titulo: 'Írjon bármely szervezet adatvédelmi tisztviselőjének',
    descripcion:
      'Minták adatvédelmi jogai gyakorlásához bármely céggel vagy szervezettel szemben, akkor is, ha nem szerepel az incidensnyilvántartásunkban.',
    antetitulo: 'Az Ön jogai',
    entradilla:
      'Incidens nélkül is joga van tudni, milyen adatokat tárol Önről egy cég vagy szervezet, mire használja őket, és kérheti a törlésüket.',
  },

  generador: {
    titulo: 'Készítse el a levelét',
    privacidad: 'Amit beír, nem hagyja el a böngészőjét: az üzenet a saját e-mail-programjában nyílik meg.',
    paso1: 'Mit szeretne kérni?',
    grupos: { inicial: 'Első kérelem', seguimiento: 'Ha nem válaszoltak' },
    paso2: 'Kinek szól?',
    paso2Autoridad: 'Kivel szemben tesz panaszt?',
    paso3: 'Az Ön adatai',
    paso3Ayuda: 'Ezek alapján azonosítja Önt a szervezet. Sehol sem tároljuk őket.',
    paso4: 'Ellenőrzés és küldés',
    obligatorio: 'kötelező',
    paraEnviar: 'az e-mailes küldéshez',
    campos: {
      nombre: 'Teljes név',
      correo: 'Az Ön e-mail-címe',
      documento: 'Személyazonosító okmány száma',
      telefono: 'Telefonszám',
      entidad: 'Szervezet',
      fechaAviso: 'Az incidensről szóló értesítés dátuma',
      fechaSolicitud: 'Mikor küldte el a kérelmét',
    },
    ejemplos: { nombre: 'Vezetéknév Keresztnév', correo: 'on@pelda.hu', dpd: 'adatvedelem@ceg.hu', documento: '', telefono: '' },
    cambiarEntidad: 'Szervezet módosítása',
    correoDpd: 'A DPO e-mail-címe',
    dpdComprobado: (enlace: string) => `Ellenőrizve itt: ${enlace}. Nézze meg, hogy továbbra is ez-e az érvényes cím.`,
    dpdPolitica: 'a szervezet adatkezelési tájékoztatója',
    dpdDeBrechas: 'A brechas.es adatlapja szerint. Ellenőrizze a szervezet adatkezelési tájékoztatójában.',
    dpdAyuda: 'A szervezet honlapján, az adatkezelési tájékoztatóban találja. Gyakran így kezdődik: „dpo”, „adatvedelem” vagy „privacy”.',
    buscarDpd: 'Adatkezelési tájékoztató keresése',
    buscarDpdConsulta: (entidad: string) => `${entidad} adatkezelési tájékoztató adatvédelmi tisztviselő`,
    otraPestana: '(új lapon nyílik meg)',
    errorCorreo: 'Ez nem tűnik érvényes e-mail-címnek. Ellenőrizze, hogy van-e benne @ és domain.',
    errorDocumento: 'A betű nem felel meg a számnak. Kérjük, ellenőrizze.',
    ayudaCorreo: 'Azt adja meg, amelyen a szervezet ismeri Önt: így igazolvány kérése nélkül is beazonosíthatják.',
    ayudaDocumento: 'Csak akkor, ha a szervezet másként nem tudja azonosítani Önt. Ne küldjön másolatot az igazolványáról, hacsak nem kérik indokolással.',
    opcionales: 'Igazolványszám vagy telefonszám hozzáadása',
    opcional: '(nem kötelező)',
    para: 'Címzett',
    asunto: 'Tárgy',
    mensaje: 'Üzenet',
    sinDpd: '[a DPO e-mail-címe]',
    abrirCorreo: 'Megnyitás az e-mail-programomban',
    copiar: 'Másolás',
    copiarDpd: 'A DPO e-mail-címének másolása',
    copiarAsunto: 'A tárgy másolása',
    copiarMensaje: 'Üzenet másolása',
    copiado: 'Kimásolva',
    largo: 'Az üzenet túl hosszú az Ön e-mail-programjának. Megnyitáskor a szöveget a vágólapra másoljuk: illessze be az üzenet törzsébe.',
    sinCorreo: 'Nem nyílik meg az e-mail, vagy csonka a szöveg? Másolja ki a címzettet, a tárgyat és az üzenetet, és illessze be egy új e-mailbe.',
    sinJs: 'A kereső és az űrlap JavaScriptet igényel, mert a levél az Ön böngészőjében készül.',
    falta: (cosas: string[]) => `Hiányzik: ${cosas.join(', ').replace(/, ([^,]*)$/, ' és $1')}.`,
    faltas: {
      entidad: 'a szervezet neve',
      dpd: 'a DPO e-mail-címe',
      nombre: 'az Ön neve',
      correo: 'az Ön e-mail-címe',
      fechaSolicitud: 'a kérelem dátuma',
    },
    plazoVigente: (hasta: string) => `A kérelme óta még nem telt el egy hónap. Várja meg a határidő végét, kivéve, ha már kapott választ, és az nem elegendő. Határidő: ${hasta}.`,
    listoEnviar: 'Küldésre kész.',
    listoCopiar: 'Másolásra kész.',
    autoridad: (enlace: string) => `Másolja be a panaszába, amelyet itt nyújthat be: ${enlace}. Csatolja a kérelmét és annak igazolását, hogy elküldte.`,
    autoridadGenerica: 'Másolja ki, és nyújtsa be az országa adatvédelmi hatóságához.',
    autoridadesUe: 'Az uniós adatvédelmi hatóságok listája',
    plazo: 'Egy hónapjuk van a válaszadásra.',
    plazoTexto: 'Őrizze meg az elküldött e-mail másolatát: szüksége lesz rá, ha panaszt kell tennie a hatóságnál.',
    imprimir: 'Nyomtatás vagy mentés PDF-be',
    recordar: 'Emlékeztessen egy hónap múlva',
    recordarAyuda: 'Letölt egy eseményt a naptárába. Csak a szervezet nevét és ennek az oldalnak a hivatkozását tartalmazza.',
    recordarTitulo: (entidad: string) => `Ellenőrizni, hogy válaszolt-e a kérelmemre: ${entidad || 'a szervezet'}`,
    recordarTexto: 'Ha nem válaszoltak, küldje el az emlékeztetőt, vagy tegyen panaszt a felügyeleti hatóságnál:',
    recordarArchivo: 'dpo-emlekezteto.ics',
    impresoFecha: 'Dátum',
    textoEscrito: 'A levél szövege',
  },

  privacidad: {
    titulo: 'Adatvédelem',
    descripcion: 'Milyen adatokat kezel ez a weboldal: semmit abból, amit beír.',
    h1: 'Nem tároljuk, amit beír',
    entradilla:
      'Ez a weboldal statikus oldalakból áll. A mintákat a böngészője tölti ki, és nem kerülnek el egyetlen szerverünkre sem.',
    h2a: 'Mi történik az adataival',
    puntos: [
      'A „Megnyitás az e-mail-programomban” gomb a szöveget a saját e-mail-programjának adja át. Ön dönti el, hogy elküldi-e.',
      'Nincsenek fiókok, elküldött űrlapok vagy adatbázis.',
      'Nem használunk sütiket, és semmit sem tárolunk a böngészőjében.',
      'Nincs látogatottságmérés, és nincsenek harmadik féltől származó szkriptek. A betűtípusokat maga ez a weboldal szolgálja ki.',
      'A kereső letölti az incidensek jegyzékét, és az Ön eszközén szűri: amit beír, nem hagyja el az eszközét.',
      'A naptári emlékeztető az Ön böngészőjében készül, és csak a szervezet nevét és az oldal hivatkozását tartalmazza.',
    ],
    h2b: 'Ami mégis naplózásra kerül',
    parrafos: [
      'Az oldalak kiszolgálásához és a támadások elleni védelemhez az Ön IP-címe és a kérés egyéb műszaki adatai áthaladnak a weboldalt terjesztő Cloudflare rendszerén és a saját kiszolgálónkon. A kiszolgálónk a Stackscale-nél található. A saját kiszolgálónkon nem vezetünk látogatási naplót. A Cloudflare ezeket az adatokat az adatvédelmi szabályzata szerint korlátozott ideig megőrizheti.',
      'A böngészője felajánlhatja a neve vagy az e-mail-címe automatikus kitöltését: ez a böngésző saját funkciója, és ezek az adatok az Ön eszközén maradnak.',
    ],
    h2c: 'Adatkezelő és az Ön jogai',
    responsable: 'A weboldal adatkezelője:',
    derechos: [
      'A jogalap a weboldal működtetéséhez és biztonságához fűződő jogos érdek (a GDPR 6. cikke (1) bekezdésének f) pontja). A Cloudflare egyesült államokbeli vállalat, ezért ezeket az adatokat az Európai Gazdasági Térségen kívül is kezelhetik, a GDPR által megkövetelt garanciák mellett.',
      'A hozzáféréshez, törléshez, tiltakozáshoz való jogát és a GDPR szerinti többi jogát úgy gyakorolhatja, hogy ír az adatkezelőnek, és panaszt is tehet az adatvédelmi hatóságánál. Mivel nem tároljuk, amit beír, általában nincs olyan adatunk, amely Önt azonosítaná.',
      'Az incidensek oldalai szervezetekről szóló nyilvános információkat tartalmaznak. Ha valamelyiken az Ön személyes adata szerepel, írjon nekünk, és megvizsgáljuk.',
      'Ha ír nekünk, az e-mail-címét és a közölt információkat csak arra használjuk, hogy válaszoljunk és intézzük a kérését.',
    ],
  },

  como: {
    titulo: 'Hogyan forduljon az adatvédelmi tisztviselőhöz egy adatvédelmi incidens után',
    descripcion:
      'Ki az adatvédelmi tisztviselő (DPO), mit kérhet tőle egy incidens után, mennyi ideje van válaszolni, és mit tehet, ha nem válaszol.',
    h1: 'Hogyan forduljon a DPO-hoz egy incidens után',
    entradilla:
      'Ha egy szervezet elvesztette az ellenőrzést az adatai felett, joga van megtudni, mi történt velük. Az általános adatvédelmi rendelet (GDPR) az Európai Unió egész területén ugyanúgy alkalmazandó.',
    quien: 'Ki a DPO?',
    quienTexto:
      'Az adatvédelmi tisztviselő (DPO) felügyeli, hogyan kezeli a szervezet a személyes adatokat, és foglalkozik a jogaikat gyakorló személyek megkereséseivel. A közhatalmi szervek és sok vállalat köteles adatvédelmi tisztviselőt kijelölni, és közzétenni az elérhetőségét (a GDPR 37–39. cikke). Általában az adatkezelési tájékoztatóban szerepel.',
    que: 'Mit kérhet',
    queLista: [
      ['Hozzáférés', ' (15. cikk): az adatai másolatát, azt, hogy mire használják őket, és kivel osztják meg.'],
      ['Tájékoztatás az incidensről', ': érinti-e Önt, mely adatokat, és milyen intézkedéseket hoztak. Ha az incidens magas kockázattal jár, tájékoztatniuk kell Önt (34. cikk).'],
      ['Törlés', ' (17. cikk): az adatai törlését, ha már nincs okuk megőrizni őket.'],
    ],
    plazos: 'Határidők',
    plazosTexto:
      'A szervezetnek egy hónapon belül kell válaszolnia. Ezt további két hónappal meghosszabbíthatja, ha megindokolja, és erről az első hónapon belül tájékoztatja Önt (12. cikk (3) bekezdés). A válasz díjmentes.',
    noContesta: 'Ha nem válaszol',
    noContestaTexto:
      'Küldjön emlékeztetőt, és ha továbbra sem válaszol, tegyen panaszt az országa szerinti felügyeleti hatóságnál (77. cikk). Csatolja a kérelmét és annak igazolását, hogy elküldte.',
    autoridadPais: 'Spanyolországban ez a következő:',
    boton: 'Szervezet keresése',
  },

  noEncontrada: { titulo: 'Az oldal nem található', h1: 'Ez az oldal nem létezik', volver: 'Vissza a keresőhöz' },
}

export default hu
