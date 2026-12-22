import { formatoFecha } from '../../comun'
import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'

export const locale = 'hr-HR'
/** Datum u hrvatskom obliku (»1. prosinca 2026.«), s točkom iza godine. U predlošcima nikad ne stoji na kraju rečenice. */
export const fecha = (iso: string) => {
  // Solo consta el mes (AAAA-MM).
  if (iso.length === 7) return formatoFecha(locale, iso)
  const [a, m, d] = iso.split('-').map(Number)
  if (!a || !m || !d) return ''
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(Date.UTC(a, m - 1, d)))
}
const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

/** Potpis s identifikacijskim podacima. Isprava i telefon prikazuju se samo ako su upisani. */
const firma = (d: Datos) =>
  [
    o(d.nombre, 'ime i prezime'),
    d.documento.trim() && `Identifikacijska isprava: ${d.documento.trim()}`,
    o(d.correo, 'vaša adresa e-pošte'),
    d.telefono.trim() && `Telefon: ${d.telefono.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

/** Primatelj bez deklinacije naziva organizacije. */
const destinatario = (d: Datos) =>
  `${o(d.entidad, 'naziv organizacije')}
n/p službenika za zaštitu podataka

Poštovani,`

const contexto = (d: Datos) =>
  d.fechaAviso
    ? `u vezi s povredom osobnih podataka o kojoj ste izvijestili dana ${fecha(d.fechaAviso)}`
    : 'u vezi s povredom osobnih podataka koja se odnosi na vašu organizaciju'

/**
 * Predlošci na hrvatskom za bilo koju državu EU-a: navode samo Opću uredbu o zaštiti podataka, bez nacionalnih zakona.
 * Čekaju pregled izvornog govornika sa znanjem o zaštiti podataka.
 */
const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: 'Zahtjev zbog povrede podataka',
    descripcion: 'Koji su vaši podaci zahvaćeni i što je organizacija poduzela.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `Zahtjev u vezi s povredom osobnih podataka – ${o(d.nombre, 'ime')}`,
    cuerpo: (d) => `${destinatario(d)}

obraćam vam se ${contexto(d)}, kao ispitanik čiji su osobni podaci možda zahvaćeni.

Na temelju članaka 15., 33. i 34. Uredbe (EU) 2016/679 (Opća uredba o zaštiti podataka – GDPR) molim da me u roku od mjesec dana pisanim putem obavijestite o sljedećem:

1. Kada se povreda dogodila, u čemu se sastojala i kada ste za nju saznali.
2. Je li povreda zahvatila moje osobne podatke i, ako jest, koji su točno podaci ugroženi.
3. Nalaze li se među njima podaci za prijavu i, ako se nalaze, kako su lozinke bile zaštićene.
4. Datum kada ste nadzorno tijelo izvijestili o povredi i referentni broj te obavijesti, ako postoji.
5. Vjerojatne posljedice za mene i što mi preporučujete da učinim kako bih se zaštitio odnosno zaštitila.
6. Mjere poduzete za ograničavanje povrede i smanjenje rizika od krađe identiteta, prijevare ili phishinga.
7. Jesu li zahvaćeni podaci za prijavu ili identifikatori blokirani ili zamijenjeni.
8. Kopiju osobnih podataka koje obrađujete o meni, u skladu s člankom 15. stavkom 3. GDPR-a.

Zadržavam pravo podnijeti pritužbu nadzornom tijelu i zahtijevati naknadu štete koja bi mi mogla pripadati na temelju članka 82. GDPR-a.

Možete me identificirati putem ove adrese e-pošte, koja je povezana s mojim odnosom s vama. Ako vam za pronalaženje mojih podataka trebaju dodatne informacije, molim vas da mi navedete koje.

S poštovanjem,
${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: 'Pravo na pristup',
    descripcion: 'Kopija vaših podataka, u koje ih svrhe koriste i s kim ih dijele.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Ostvarivanje prava na pristup (članak 15. GDPR-a) – ${o(d.nombre, 'ime')}`,
    cuerpo: (d) => `${destinatario(d)}

u skladu s člankom 15. Uredbe (EU) 2016/679 (Opća uredba o zaštiti podataka – GDPR) molim da mi besplatno i u roku od mjesec dana dostavite:

1. Potvrdu obrađujete li osobne podatke koji se odnose na mene.
2. Kopiju tih podataka.
3. Svrhe obrade i kategorije osobnih podataka koji se obrađuju.
4. Primatelje kojima su podaci otkriveni ili će im biti otkriveni, posebno primatelje izvan Europske unije.
5. Predviđeno razdoblje pohrane ili, ako to nije moguće, kriterije za utvrđivanje tog razdoblja.
6. Izvor podataka, ako ih niste prikupili od mene.
7. Postoji li automatizirano donošenje odluka, uključujući izradu profila, te logiku koja se pri tome primjenjuje.

Možete me identificirati putem ove adrese e-pošte. Ako vam trebaju dodatne informacije, molim vas da mi navedete koje.

S poštovanjem,
${firma(d)}`,
  },
  {
    tipo: 'supresion',
    grupo: 'inicial',
    titulo: 'Pravo na brisanje',
    descripcion: 'Da izbrišu vaše podatke ako ih više nemaju razloga čuvati.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Ostvarivanje prava na brisanje (članak 17. GDPR-a) – ${o(d.nombre, 'ime')}`,
    cuerpo: (d) => `${destinatario(d)}

u skladu s člankom 17. Uredbe (EU) 2016/679 (Opća uredba o zaštiti podataka – GDPR) zahtijevam brisanje osobnih podataka koje obrađujete o meni, osim onih koje ste dužni čuvati na temelju zakona. U tom slučaju molim da mi navedete koje podatke čuvate, koji propis to zahtijeva i koliko dugo.

Također vas molim da u skladu s člankom 19. GDPR-a o brisanju obavijestite primatelje kojima ste otkrili moje podatke te da mi u roku od mjesec dana pisanim putem potvrdite da je brisanje provedeno.

S poštovanjem,
${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    grupo: 'seguimiento',
    titulo: 'Podsjetnik',
    descripcion: 'Prošao je mjesec dana od vašeg zahtjeva, a odgovor niste dobili.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `Zahtjev bez odgovora u roku – ${o(d.nombre, 'ime')}`,
    cuerpo: (d) => `${destinatario(d)}

dana ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[datum vašeg zahtjeva]'} upućen vam je moj zahtjev u vezi s mojim osobnim podacima, na koji do danas nije stigao odgovor.

Člankom 12. stavkom 3. Uredbe (EU) 2016/679 (Opća uredba o zaštiti podataka – GDPR) propisano je da ste dužni odgovoriti u roku od mjesec dana. Taj se rok može produljiti za dodatna dva mjeseca samo ako to obrazložite i o tome me obavijestite u roku od prvog mjeseca.

Molim da odgovorite što prije. U suprotnome, uslijedit će pritužba nadzornom tijelu.

S poštovanjem,
${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    grupo: 'seguimiento',
    titulo: 'Pritužba nadzornom tijelu',
    descripcion: 'Tekst za nadzorno tijelo ako i dalje ne odgovaraju ili odgovor nije dovoljan.',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => 'Pritužba zbog neodgovaranja na zahtjev za ostvarivanje prava',
    cuerpo: (d) => `Na temelju članka 77. Uredbe (EU) 2016/679 (Opća uredba o zaštiti podataka – GDPR) podnosim pritužbu protiv voditelja obrade: ${o(d.entidad, 'naziv organizacije')}.

Činjenice:

${numerar([
  d.brecha && `${d.fechaAviso ? `Voditelj obrade je dana ${fecha(d.fechaAviso)} objavio da je došlo do` : 'Kod voditelja obrade došlo je do'} povrede sigurnosti koja može zahvatiti moje osobne podatke.`,
  `Dana ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[datum vašeg zahtjeva]'} službenik za zaštitu podataka voditelja obrade zaprimio je moj zahtjev za ostvarivanje prava u skladu s člancima 15. do 22. GDPR-a.`,
  !d.plazoVigente && `Rok od mjesec dana iz članka 12. stavka 3. GDPR-a istekao je bez potpunog odgovora.`,
])}

${d.brecha ? `Predlažem da se voditelju obrade naloži da odgovori na moj zahtjev te da se ispita je li ispunio svoje obveze u pogledu sigurnosti i izvješćivanja (članci 32., 33. i 34. GDPR-a).` : `Predlažem da se voditelju obrade naloži da odgovori na moj zahtjev.`}

Prilažem kopiju svojeg zahtjeva i, ako postoji, primljenog odgovora.

${o(d.nombre, 'ime i prezime')}`,
  },
]

export default plantillas
