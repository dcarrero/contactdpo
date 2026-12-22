import { formatoFecha } from '../../comun'
import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'

export const locale = 'sk-SK'

/**
 * Dátumy sa formátujú tu, a nie pomocou formatoFecha z ../../comun: tá odstraňuje prvú bodku
 * a z „1. decembra 2026“ by urobila „1 decembra 2026“, čo je v slovenčine chyba.
 */
const formato = (iso: string, mesiac: 'long' | 'numeric') => {
  const [a, m, d] = iso.split('-').map(Number)
  if (!a || !m || !d) return ''
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: mesiac, year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(a, m - 1, d)),
  )
}
/** Si solo consta el mes (AAAA-MM), se escribe sin día. */
export const fecha = (iso: string) => (iso.length === 7 ? formatoFecha(locale, iso) : formato(iso, 'long'))
export const fechaCorta = (iso: string) => formato(iso, 'numeric')
const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

/** Identifikačný blok pod podpisom. Doklad a telefón sa zobrazia, len ak sú vyplnené. */
const firma = (d: Datos) =>
  [
    o(d.nombre, 'meno a priezvisko'),
    d.documento.trim() && `Číslo dokladu totožnosti: ${d.documento.trim()}`,
    o(d.correo, 'váš e-mail'),
    d.telefono.trim() && `Telefón: ${d.telefono.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

/** Názov subjektu stojí za pomlčkou v 1. páde, aby sa nemusel skloňovať. */
const destinatario = (d: Datos) =>
  `K rukám zodpovednej osoby – ${o(d.entidad, 'názov subjektu')}

Vážená pani, vážený pán,`

const contexto = (d: Datos) => (d.fechaAviso ? ` oznámené dňa ${fecha(d.fechaAviso)}` : ', ku ktorému u vás došlo')

/**
 * Slovenské šablóny pre akúkoľvek krajinu EÚ: odkazujú len na všeobecné nariadenie (GDPR), bez vnútroštátnych
 * zákonov. Terminológia podľa slovenského znenia nariadenia (EÚ) 2016/679 (EUR-Lex). Čaká na kontrolu
 * rodeným hovoriacim so znalosťou ochrany osobných údajov.
 */
const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: 'Žiadosť v súvislosti s únikom údajov',
    descripcion: 'Ktorých vašich údajov sa únik týka a čo s tým subjekt urobil.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `Žiadosť týkajúca sa porušenia ochrany osobných údajov – ${o(d.nombre, 'meno a priezvisko')}`,
    cuerpo: (d) => `${destinatario(d)}

obraciam sa na vás ako dotknutá osoba, ktorej sa môže týkať porušenie ochrany osobných údajov${contexto(d)}.

Na základe článkov 15, 33 a 34 nariadenia (EÚ) 2016/679 (GDPR) žiadam, aby ste mi do jedného mesiaca písomne oznámili:

1. Kedy k porušeniu došlo, v čom spočívalo a kedy ste sa o ňom dozvedeli.
2. Či sa porušenie týka mojich osobných údajov, a ak áno, ktorých konkrétnych údajov.
3. Či sú medzi nimi prihlasovacie údaje, a ak áno, ako boli chránené heslá.
4. Dátum, kedy ste porušenie oznámili dozornému orgánu, a číslo konania, ak existuje.
5. Pravdepodobné následky pre mňa a čo mi odporúčate urobiť na svoju ochranu.
6. Opatrenia prijaté na zvládnutie porušenia a na zníženie rizika krádeže identity, podvodu alebo phishingu.
7. Či boli dotknuté prihlasovacie údaje alebo identifikátory zablokované alebo obnovené.
8. Kópiu osobných údajov, ktoré o mne spracúvate, v súlade s čl. 15 ods. 3 GDPR.

Vyhradzujem si právo podať sťažnosť dozornému orgánu a uplatniť nárok na náhradu škody, ktorá mi môže patriť podľa článku 82 GDPR.

Identifikovať ma môžete podľa tejto e-mailovej adresy, ktorú vo vzťahu s vami používam. Ak na vyhľadanie mojich údajov potrebujete ďalšie informácie, oznámte mi, prosím, aké.

S pozdravom
${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: 'Právo na prístup',
    descripcion: 'Kópia vašich údajov, na čo ich používajú a komu ich poskytujú.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Uplatnenie práva na prístup (čl. 15 GDPR) – ${o(d.nombre, 'meno a priezvisko')}`,
    cuerpo: (d) => `${destinatario(d)}

v súlade s článkom 15 nariadenia (EÚ) 2016/679 (GDPR) žiadam, aby ste mi bezplatne a do jedného mesiaca poskytli:

1. Potvrdenie, či spracúvate osobné údaje, ktoré sa ma týkajú.
2. Kópiu týchto údajov.
3. Účely spracúvania a kategórie spracúvaných údajov.
4. Príjemcov, ktorým boli alebo budú údaje poskytnuté, najmä príjemcov mimo Európskej únie.
5. Predpokladanú dobu uchovávania, alebo ak to nie je možné, kritériá na jej určenie.
6. Zdroj údajov, ak neboli získané odo mňa.
7. Informáciu, či dochádza k automatizovanému rozhodovaniu vrátane profilovania, a použitý postup.

Identifikovať ma môžete podľa tejto e-mailovej adresy. Ak potrebujete ďalšie informácie, oznámte mi, prosím, aké.

S pozdravom
${firma(d)}`,
  },
  {
    tipo: 'supresion',
    grupo: 'inicial',
    titulo: 'Právo na vymazanie',
    descripcion: 'Aby vaše údaje vymazali, ak už nemajú dôvod ich uchovávať.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Uplatnenie práva na vymazanie (čl. 17 GDPR) – ${o(d.nombre, 'meno a priezvisko')}`,
    cuerpo: (d) => `${destinatario(d)}

v súlade s článkom 17 nariadenia (EÚ) 2016/679 (GDPR) žiadam o vymazanie osobných údajov, ktoré o mne spracúvate, s výnimkou tých, ktoré ste povinní uchovávať podľa zákona. V takom prípade mi, prosím, oznámte, ktoré údaje uchovávate, aký predpis to vyžaduje a počas akej doby.

Žiadam vás tiež, aby ste vymazanie oznámili príjemcom, ktorým ste moje údaje poskytli, v súlade s článkom 19 GDPR, a aby ste mi do jedného mesiaca písomne potvrdili, že sa vykonalo.

S pozdravom
${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    grupo: 'seguimiento',
    titulo: 'Pripomienka',
    descripcion: 'Od vašej žiadosti uplynul mesiac a odpoveď neprišla.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `Žiadosť nevybavená v lehote – ${o(d.nombre, 'meno a priezvisko')}`,
    cuerpo: (d) => `${destinatario(d)}

dňa ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[dátum vašej žiadosti]'} vám bola zaslaná moja žiadosť týkajúca sa mojich osobných údajov, na ktorú doteraz neprišla odpoveď.

Podľa čl. 12 ods. 3 nariadenia (EÚ) 2016/679 (GDPR) ste povinní odpovedať do jedného mesiaca. Túto lehotu možno predĺžiť o ďalšie dva mesiace, len ak je to odôvodnené a počas prvého mesiaca ma o tom informujete.

Žiadam vás o odpoveď čo najskôr. V opačnom prípade podám sťažnosť dozornému orgánu.

S pozdravom
${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    grupo: 'seguimiento',
    titulo: 'Sťažnosť dozornému orgánu',
    descripcion: 'Text pre dozorný orgán, ak stále neodpovedajú alebo odpoveď nestačí.',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => 'Sťažnosť pre nevybavenie žiadosti dotknutej osoby',
    cuerpo: (d) => `Podľa článku 77 nariadenia (EÚ) 2016/679 (GDPR) podávam sťažnosť voči prevádzkovateľovi: ${o(d.entidad, 'názov subjektu')}.

Skutkový stav:

${numerar([
  d.brecha && `${d.fechaAviso ? `Dňa ${fecha(d.fechaAviso)} prevádzkovateľ oznámil porušenie` : 'U prevádzkovateľa došlo k porušeniu'} ochrany údajov, ktoré sa môže týkať mojich osobných údajov.`,
  `Dňa ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[dátum vašej žiadosti]'} bola jeho zodpovednej osobe zaslaná moja žiadosť o uplatnenie práv podľa článkov 15 až 22 GDPR.`,
  !d.plazoVigente && `Uplynula jednomesačná lehota podľa čl. 12 ods. 3 GDPR bez toho, aby bola poskytnutá úplná odpoveď.`,
])}

${d.brecha ? `Žiadam, aby bol prevádzkovateľ vyzvaný na vybavenie mojej žiadosti a aby sa prešetrilo, či splnil svoje povinnosti v oblasti bezpečnosti a oznamovania (články 32, 33 a 34 GDPR).` : `Žiadam, aby bol prevádzkovateľ vyzvaný na vybavenie mojej žiadosti.`}

Prikladám kópiu svojej žiadosti a prípadne aj prijatej odpovede.

${o(d.nombre, 'meno a priezvisko')}`,
  },
]

export default plantillas
