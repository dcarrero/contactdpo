import { formatoFecha } from '../../comun'
import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'

export const locale = 'cs-CZ'

/**
 * Data se formátují zde, a ne pomocí formatoFecha ze ../../comun: ta odstraňuje první tečku
 * a z „1. prosince 2026“ by udělala „1 prosince 2026“, což je v češtině chyba.
 */
const formato = (iso: string, mesic: 'long' | 'numeric') => {
  const [a, m, d] = iso.split('-').map(Number)
  if (!a || !m || !d) return ''
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: mesic, year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(a, m - 1, d)),
  )
}
/** Si solo consta el mes (AAAA-MM), se escribe sin día. */
export const fecha = (iso: string) => (iso.length === 7 ? formatoFecha(locale, iso) : formato(iso, 'long'))
export const fechaCorta = (iso: string) => formato(iso, 'numeric')
const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

/** Identifikační blok pod podpisem. Doklad a telefon se zobrazí, jen pokud jsou vyplněny. */
const firma = (d: Datos) =>
  [
    o(d.nombre, 'jméno a příjmení'),
    d.documento.trim() && `Číslo dokladu totožnosti: ${d.documento.trim()}`,
    o(d.correo, 'váš e-mail'),
    d.telefono.trim() && `Telefon: ${d.telefono.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

/** Název subjektu stojí za pomlčkou v 1. pádě, aby se nemusel skloňovat. */
const destinatario = (d: Datos) =>
  `K rukám pověřence pro ochranu osobních údajů – ${o(d.entidad, 'název subjektu')}

Vážená paní, vážený pane,`

const contexto = (d: Datos) =>
  d.fechaAviso
    ? ` oznámené dne ${fecha(d.fechaAviso)}`
    : ', k němuž u vás došlo'

/**
 * České šablony pro jakoukoli zemi EU: odkazují pouze na obecné nařízení (GDPR), bez vnitrostátních zákonů.
 * Terminologie podle české verze nařízení (EU) 2016/679 (EUR-Lex). Čeká na kontrolu rodilým mluvčím
 * se znalostí ochrany osobních údajů.
 */
const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: 'Žádost kvůli úniku dat',
    descripcion: 'Kterých vašich údajů se únik týká a co s tím subjekt udělal.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `Žádost týkající se porušení zabezpečení osobních údajů – ${o(d.nombre, 'jméno a příjmení')}`,
    cuerpo: (d) => `${destinatario(d)}

obracím se na vás jako subjekt údajů, kterého se může týkat porušení zabezpečení osobních údajů${contexto(d)}.

Na základě článků 15, 33 a 34 nařízení (EU) 2016/679 (GDPR) žádám, abyste mi do jednoho měsíce písemně sdělili:

1. Kdy k porušení došlo, v čem spočívalo a kdy jste se o něm dozvěděli.
2. Zda se porušení týká mých osobních údajů, a pokud ano, kterých konkrétních údajů.
3. Zda jsou mezi nimi přihlašovací údaje, a pokud ano, jak byla chráněna hesla.
4. Datum, kdy jste porušení ohlásili dozorovému úřadu, a číslo jednací ohlášení, pokud existuje.
5. Pravděpodobné důsledky pro mě a co mi doporučujete udělat pro svou ochranu.
6. Opatření přijatá ke zvládnutí porušení a ke snížení rizika krádeže identity, podvodu nebo phishingu.
7. Zda byly dotčené přihlašovací údaje nebo identifikátory zablokovány či obnoveny.
8. Kopii osobních údajů, které o mně zpracováváte, v souladu s čl. 15 odst. 3 GDPR.

Vyhrazuji si právo podat stížnost u dozorového úřadu a uplatnit nárok na náhradu újmy, která mi může náležet podle článku 82 GDPR.

Identifikovat mě můžete podle této e-mailové adresy, kterou ve vztahu s vámi používám. Pokud k dohledání mých údajů potřebujete další informace, sdělte mi prosím, jaké.

S pozdravem
${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: 'Právo na přístup',
    descripcion: 'Kopie vašich údajů, k čemu je používají a komu je předávají.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Uplatnění práva na přístup (čl. 15 GDPR) – ${o(d.nombre, 'jméno a příjmení')}`,
    cuerpo: (d) => `${destinatario(d)}

v souladu s článkem 15 nařízení (EU) 2016/679 (GDPR) žádám, abyste mi bezplatně a do jednoho měsíce poskytli:

1. Potvrzení, zda zpracováváte osobní údaje, které se mě týkají.
2. Kopii těchto údajů.
3. Účely zpracování a kategorie zpracovávaných údajů.
4. Příjemce, kterým údaje byly nebo budou zpřístupněny, zejména příjemce mimo Evropskou unii.
5. Plánovanou dobu uložení, nebo není-li to možné, kritéria použitá pro její stanovení.
6. Zdroj údajů, pokud nebyly získány ode mě.
7. Informaci, zda dochází k automatizovanému rozhodování, včetně profilování, a použitý postup.

Identifikovat mě můžete podle této e-mailové adresy. Pokud potřebujete další informace, sdělte mi prosím, jaké.

S pozdravem
${firma(d)}`,
  },
  {
    tipo: 'supresion',
    grupo: 'inicial',
    titulo: 'Právo na výmaz',
    descripcion: 'Aby vaše údaje vymazali, pokud už nemají důvod je uchovávat.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Uplatnění práva na výmaz (čl. 17 GDPR) – ${o(d.nombre, 'jméno a příjmení')}`,
    cuerpo: (d) => `${destinatario(d)}

v souladu s článkem 17 nařízení (EU) 2016/679 (GDPR) žádám o výmaz osobních údajů, které o mně zpracováváte, s výjimkou těch, které jste povinni uchovávat ze zákona. V takovém případě mi prosím sdělte, které údaje uchováváte, jaký předpis to vyžaduje a po jakou dobu.

Žádám vás rovněž, abyste výmaz oznámili příjemcům, kterým jste mé údaje zpřístupnili, v souladu s článkem 19 GDPR, a abyste mi do jednoho měsíce písemně potvrdili, že byl proveden.

S pozdravem
${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    grupo: 'seguimiento',
    titulo: 'Upomínka',
    descripcion: 'Od vaší žádosti uplynul měsíc a odpověď nepřišla.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `Žádost nevyřízená ve lhůtě – ${o(d.nombre, 'jméno a příjmení')}`,
    cuerpo: (d) => `${destinatario(d)}

dne ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[datum vaší žádosti]'} vám byla zaslána moje žádost týkající se mých osobních údajů, na kterou dosud nepřišla odpověď.

Podle čl. 12 odst. 3 nařízení (EU) 2016/679 (GDPR) jste povinni odpovědět do jednoho měsíce. Tuto lhůtu lze prodloužit o další dva měsíce, jen pokud je to odůvodněné a v průběhu prvního měsíce mě o tom informujete.

Žádám vás o odpověď co nejdříve. V opačném případě podám stížnost u dozorového úřadu.

S pozdravem
${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    grupo: 'seguimiento',
    titulo: 'Stížnost u dozorového úřadu',
    descripcion: 'Text pro dozorový úřad, pokud stále neodpovídají nebo odpověď nestačí.',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => 'Stížnost pro nevyřízení žádosti subjektu údajů',
    cuerpo: (d) => `Podle článku 77 nařízení (EU) 2016/679 (GDPR) podávám stížnost na správce: ${o(d.entidad, 'název subjektu')}.

Skutkový stav:

${numerar([
  d.brecha && `${d.fechaAviso ? `Dne ${fecha(d.fechaAviso)} správce oznámil` : 'U správce došlo k'} porušení zabezpečení, které se může týkat mých osobních údajů.`,
  `Dne ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[datum vaší žádosti]'} byla jeho pověřenci pro ochranu osobních údajů zaslána moje žádost o uplatnění práv podle článků 15 až 22 GDPR.`,
  !d.plazoVigente && `Uplynula jednoměsíční lhůta podle čl. 12 odst. 3 GDPR, aniž by byla poskytnuta úplná odpověď.`,
])}

${d.brecha ? `Žádám, aby byl správce vyzván k vyřízení mé žádosti a aby bylo prošetřeno, zda splnil své povinnosti v oblasti zabezpečení a ohlašování (články 32, 33 a 34 GDPR).` : `Žádám, aby byl správce vyzván k vyřízení mé žádosti.`}

Přikládám kopii své žádosti a případně i obdržené odpovědi.

${o(d.nombre, 'jméno a příjmení')}`,
  },
]

export default plantillas
