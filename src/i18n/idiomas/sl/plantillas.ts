import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'

export const locale = 'sl-SI'
const MESECI = ['januarja', 'februarja', 'marca', 'aprila', 'maja', 'junija', 'julija', 'avgusta', 'septembra', 'oktobra', 'novembra', 'decembra']
/** Fecha en genitivo («1. decembra 2026»), como pide «dne» en las cartas. Intl solo da el nominativo. */
export const fecha = (iso: string) => {
  const [a, m, d] = iso.split('-').map(Number)
  return a && m && d ? `${d}. ${MESECI[m - 1]} ${a}` : ''
}
const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

/** Podpis z identifikacijskimi podatki. Dokument in telefon se izpišeta le, če sta izpolnjena. */
const firma = (d: Datos) =>
  [
    o(d.nombre, 'ime in priimek'),
    d.documento.trim() && `Osebni dokument: ${d.documento.trim()}`,
    o(d.correo, 'vaš e-poštni naslov'),
    d.telefono.trim() && `Telefon: ${d.telefono.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

/** Naslovnik brez sklanjanja imena organizacije. */
const destinatario = (d: Datos) =>
  `${o(d.entidad, 'naziv organizacije')}
Pooblaščena oseba za varstvo podatkov

Spoštovani,`

const contexto = (d: Datos) =>
  d.fechaAviso
    ? `v zvezi s kršitvijo varstva osebnih podatkov, o kateri ste obvestili dne ${fecha(d.fechaAviso)}`
    : 'v zvezi s kršitvijo varstva osebnih podatkov, ki zadeva vašo organizacijo'

/**
 * Predloge v slovenščini za katero koli državo EU: navajajo samo Splošno uredbo o varstvu podatkov, brez nacionalnih zakonov.
 * Čakajo na pregled rojenega govorca z znanjem varstva podatkov.
 */
const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: 'Zahteva zaradi kršitve',
    descripcion: 'Kateri vaši podatki so bili prizadeti in kaj je organizacija ukrenila.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `Zahteva v zvezi s kršitvijo varstva osebnih podatkov – ${o(d.nombre, 'ime')}`,
    cuerpo: (d) => `${destinatario(d)}

na vas se obračam ${contexto(d)}, kot posameznik, čigar osebni podatki so morda prizadeti.

Na podlagi členov 15, 33 in 34 Uredbe (EU) 2016/679 (Splošna uredba o varstvu podatkov – GDPR) vas prosim, da me v roku enega meseca pisno obvestite o naslednjem:

1. Kdaj je prišlo do kršitve, kaj se je zgodilo in kdaj ste zanjo izvedeli.
2. Ali je kršitev zadevala moje osebne podatke in, če je, kateri podatki natančno so bili ogroženi.
3. Ali so med njimi tudi podatki za prijavo in, če so, kako so bila zaščitena gesla.
4. Datum, ko ste o kršitvi uradno obvestili nadzorni organ, in referenčno številko obvestila, če obstaja.
5. Verjetne posledice zame in kaj mi priporočate, da se zaščitim.
6. Ukrepe, sprejete za obvladovanje kršitve in zmanjšanje tveganja kraje identitete, goljufije ali lažnega predstavljanja (phishinga).
7. Ali so bili prizadeti podatki za prijavo ali identifikatorji blokirani ali zamenjani.
8. Kopijo osebnih podatkov, ki jih obdelujete o meni, v skladu s členom 15(3) GDPR.

Pridržujem si pravico, da vložim pritožbo pri nadzornem organu in uveljavljam odškodnino, ki bi mi lahko pripadala v skladu s členom 82 GDPR.

Identificirate me lahko po tem e-poštnem naslovu, ki je povezan z mojim razmerjem z vami. Če za iskanje mojih podatkov potrebujete dodatne informacije, mi prosim sporočite, katere.

S spoštovanjem,
${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: 'Pravica dostopa',
    descripcion: 'Kopija vaših podatkov, za kaj jih uporabljajo in s kom jih delijo.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Uveljavljanje pravice dostopa (člen 15 GDPR) – ${o(d.nombre, 'ime')}`,
    cuerpo: (d) => `${destinatario(d)}

v skladu s členom 15 Uredbe (EU) 2016/679 (Splošna uredba o varstvu podatkov – GDPR) vas prosim, da mi brezplačno in v roku enega meseca posredujete:

1. Potrditev, ali obdelujete osebne podatke, ki se nanašajo name.
2. Kopijo teh podatkov.
3. Namene obdelave in vrste obdelovanih osebnih podatkov.
4. Uporabnike, ki so jim bili ali jim bodo osebni podatki razkriti, zlasti uporabnike zunaj Evropske unije.
5. Predvideno obdobje hrambe ali, če to ni mogoče, merila, ki se uporabijo za določitev tega obdobja.
6. Vir podatkov, če jih niste pridobili od mene.
7. Ali obstaja avtomatizirano sprejemanje odločitev, vključno z oblikovanjem profilov, in razlogi zanj.

Identificirate me lahko po tem e-poštnem naslovu. Če potrebujete dodatne informacije, mi prosim sporočite, katere.

S spoštovanjem,
${firma(d)}`,
  },
  {
    tipo: 'supresion',
    grupo: 'inicial',
    titulo: 'Pravica do izbrisa',
    descripcion: 'Naj izbrišejo vaše podatke, če nimajo več razloga, da jih hranijo.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Uveljavljanje pravice do izbrisa (člen 17 GDPR) – ${o(d.nombre, 'ime')}`,
    cuerpo: (d) => `${destinatario(d)}

v skladu s členom 17 Uredbe (EU) 2016/679 (Splošna uredba o varstvu podatkov – GDPR) zahtevam izbris osebnih podatkov, ki jih obdelujete o meni, razen tistih, ki jih morate hraniti po zakonu. V tem primeru vas prosim, da mi sporočite, katere podatke hranite, kateri predpis to zahteva in kako dolgo.

Prosim vas tudi, da v skladu s členom 19 GDPR o izbrisu obvestite uporabnike, ki ste jim moje podatke razkrili, in mi v roku enega meseca pisno potrdite, da je bil izbris izveden.

S spoštovanjem,
${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    grupo: 'seguimiento',
    titulo: 'Opomnik',
    descripcion: 'Od vaše zahteve je minil mesec in odgovora niste prejeli.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `Zahteva brez odgovora v roku – ${o(d.nombre, 'ime')}`,
    cuerpo: (d) => `${destinatario(d)}

dne ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[datum vaše zahteve]'} ste prejeli mojo zahtevo v zvezi z mojimi osebnimi podatki, na katero do danes ni bilo odgovora.

Člen 12(3) Uredbe (EU) 2016/679 (Splošna uredba o varstvu podatkov – GDPR) določa, da morate odgovoriti v enem mesecu. Ta rok se lahko podaljša za največ dva meseca, če to utemeljite in me o tem obvestite v prvem mesecu.

Prosim, da odgovorite čim prej. Če tega ne boste storili, bo sledila pritožba pri nadzornem organu.

S spoštovanjem,
${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    grupo: 'seguimiento',
    titulo: 'Pritožba pri nadzornem organu',
    descripcion: 'Besedilo za nadzorni organ, če še vedno ne odgovorijo ali odgovor ne zadošča.',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => 'Pritožba zaradi neodzivnosti na zahtevo za uveljavljanje pravic',
    cuerpo: (d) => `Na podlagi člena 77 Uredbe (EU) 2016/679 (Splošna uredba o varstvu podatkov – GDPR) vlagam pritožbo zoper upravljavca: ${o(d.entidad, 'naziv organizacije')}.

Dejstva:

${numerar([
  d.brecha && `${d.fechaAviso ? `Upravljavec je dne ${fecha(d.fechaAviso)} sporočil, da je prišlo do` : 'Pri upravljavcu je prišlo do'} kršitve varnosti, ki lahko zadeva moje osebne podatke.`,
  `Dne ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[datum vaše zahteve]'} je pooblaščena oseba za varstvo podatkov upravljavca prejela mojo zahtevo za uveljavljanje pravic v skladu s členi 15 do 22 GDPR.`,
  !d.plazoVigente && `Enomesečni rok iz člena 12(3) GDPR je potekel brez popolnega odgovora.`,
])}

${d.brecha ? `Predlagam, da se upravljavcu naloži, naj odgovori na mojo zahtevo, in da se preveri, ali je izpolnil svoje obveznosti glede varnosti in uradnega obveščanja (členi 32, 33 in 34 GDPR).` : `Predlagam, da se upravljavcu naloži, naj odgovori na mojo zahtevo.`}

Prilagam kopijo svoje zahteve in, če obstaja, prejetega odgovora.

${o(d.nombre, 'ime in priimek')}`,
  },
]

export default plantillas
