import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'
import { formatoFecha } from '../../comun'

export const locale = 'ga-IE'
/**
 * Algunos navegadores (CLDR) escriben la fecha larga irlandesa como «Nollaig 1, 2026»; la forma habitual
 * en un texto es «1 Nollaig 2026» («ar an 1 Nollaig 2026»). Si el formato ya es ese, no se toca.
 */
export const fecha = (iso: string) => formatoFecha(locale, iso).replace(/^(\S+) (\d{1,2}), (\d{4})$/, '$2 $1 $3')
const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

/** Bloque de identificación al pie. El documento y el teléfono solo aparecen si se rellenan. */
const firma = (d: Datos) =>
  [
    o(d.nombre, 'ainm agus sloinne'),
    d.documento.trim() && `Doiciméad aitheantais: ${d.documento.trim()}`,
    o(d.correo, 'seoladh ríomhphoist'),
    d.telefono.trim() && `Teileafón: ${d.telefono.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

/** El nombre de la entidad va tras una coma, para no tener que mutarlo ni ponerlo en genitivo. */
const destinatario = (d: Datos) => `Chuig an Oifigeach Cosanta Sonraí, ${o(d.entidad, 'ainm na heagraíochta')}:`

const contexto = (d: Datos) =>
  d.fechaAviso
    ? `maidir leis an sárú ar shonraí pearsanta a fógraíodh ar an ${fecha(d.fechaAviso)}`
    : 'maidir leis an sárú ar shonraí pearsanta a bhaineann le bhur n-eagraíocht'

/**
 * Plantillas en irlandés para cualquier país de la UE: citan solo el RGPD (RGCS), sin leyes nacionales.
 * Terminología de la versión irlandesa del Reglamento (UE) 2016/679.
 * Pendientes de revisión por una persona nativa con conocimientos de protección de datos.
 */
const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: 'Gearán faoi shárú sonraí',
    descripcion: 'Cé na sonraí de do chuid a ndearnadh difear dóibh agus cad a rinne an eagraíocht faoi.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `Gearán maidir le sárú ar shonraí pearsanta - ${o(d.nombre, 'ainm')}`,
    cuerpo: (d) => `${destinatario(d)}

Táim ag scríobh chugaibh mar ábhar sonraí a bhféadfadh tionchar a bheith air ${contexto(d)}.

Faoi Airteagail 15, 33 agus 34 de Rialachán (AE) 2016/679 (RGCS), iarraim oraibh an méid seo a leanas a chur in iúl dom i scríbhinn laistigh de mhí amháin:

1. Cathain a tharla an sárú, cad a bhí i gceist leis agus cathain a fuair sibh amach faoi.
2. Ar imir an sárú tionchar ar mo shonraí pearsanta agus, más amhlaidh, cé na sonraí go beacht a cuireadh i mbaol.
3. An bhfuil dintiúir logála isteach ina measc agus, más amhlaidh, conas a cosnaíodh na pasfhocail.
4. An dáta ar thug sibh fógra faoin sárú chuig an údarás maoirseachta agus uimhir thagartha an fhógra, más ann di.
5. Na hiarmhairtí is dóichí domsa agus cad a mholann sibh dom a dhéanamh chun mé féin a chosaint.
6. Na bearta a glacadh chun an sárú a shrianadh agus chun an baol goid aitheantais, calaoise nó fioscaireachta (phishing) a laghdú.
7. Ar cuireadh bac ar na dintiúir nó na sainaitheantóirí lena mbaineann, nó ar athnuadh iad.
8. Cóip de na sonraí pearsanta atá agaibh fúm, de réir Airteagal 15(3) den RGCS.

Forchoimeádaim an ceart gearán a thaisceadh leis an údarás maoirseachta agus aon chúiteamh is dlite dom faoi Airteagal 82 den RGCS a éileamh.

Is féidir libh mé a aithint leis an seoladh ríomhphoist seo, arb é an seoladh atá nasctha le mo chaidreamh libh. Má theastaíonn aon fhaisnéis bhreise uaibh chun mo shonraí a aimsiú, iarraim oraibh a chur in iúl dom cén fhaisnéis atá uaibh.

Is mise, le meas,
${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: 'Ceart rochtana',
    descripcion: 'Cóip de do shonraí, cén úsáid a bhaintear astu agus cé leis a roinntear iad.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Iarratas ar rochtain ag ábhar sonraí (Airteagal 15 den RGCS) - ${o(d.nombre, 'ainm')}`,
    cuerpo: (d) => `${destinatario(d)}

Faoi Airteagal 15 de Rialachán (AE) 2016/679 (RGCS), iarraim oraibh an méid seo a leanas a sholáthar dom, saor in aisce agus laistigh de mhí amháin:

1. Deimhniú i dtaobh an bhfuil sonraí pearsanta a bhaineann liom á bpróiseáil agaibh.
2. Cóip de na sonraí sin.
3. Críocha na próiseála agus catagóirí na sonraí a phróiseáiltear.
4. Na faighteoirí ar nochtadh na sonraí dóibh nó a nochtfar dóibh iad, go háirithe lasmuigh den Aontas Eorpach.
5. An tréimhse a mheastar a stórálfar na sonraí nó, mura féidir sin, na critéir a úsáidtear chun an tréimhse sin a chinneadh.
6. Foinse na sonraí, murar uaimse a bailíodh iad.
7. Cé acu a dhéantar cinnteoireacht uathoibrithe, lena n-áirítear próifíliú, nó nach ndéantar, agus an loighic atá i gceist.

Is féidir libh mé a aithint leis an seoladh ríomhphoist seo. Má theastaíonn aon fhaisnéis bhreise uaibh, iarraim oraibh a chur in iúl dom cén fhaisnéis atá uaibh.

Is mise, le meas,
${firma(d)}`,
  },
  {
    tipo: 'supresion',
    grupo: 'inicial',
    titulo: 'Ceart chun léirscriosta',
    descripcion: 'Go scriosfaidh siad do shonraí mura bhfuil cúis acu iad a choinneáil a thuilleadh.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Iarratas ar léirscriosadh (Airteagal 17 den RGCS) - ${o(d.nombre, 'ainm')}`,
    cuerpo: (d) => `${destinatario(d)}

Faoi Airteagal 17 de Rialachán (AE) 2016/679 (RGCS), iarraim go ndéanfaí na sonraí pearsanta atá agaibh fúm a léirscriosadh, seachas aon sonraí a cheanglaítear oraibh faoin dlí a choinneáil. Sa chás sin, iarraim oraibh a chur in iúl dom cé na sonraí a choinníonn sibh, an fhoráil dlí a cheanglaíonn é sin agus cá fhad a choinneofar iad.

Iarraim oraibh freisin an léirscriosadh a chur in iúl d’aon fhaighteoirí ar nocht sibh mo shonraí dóibh, de réir Airteagal 19 den RGCS, agus a dhearbhú dom i scríbhinn laistigh de mhí amháin go bhfuil sé déanta.

Is mise, le meas,
${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    grupo: 'seguimiento',
    titulo: 'Meabhrúchán',
    descripcion: 'Tá mí caite ó chuir tú d’iarratas isteach agus níl freagra faighte agat.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `Iarratas nár freagraíodh laistigh den teorainn ama - ${o(d.nombre, 'ainm')}`,
    cuerpo: (d) => `${destinatario(d)}

Ar an ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[dáta d’iarratais]'} chuir mé iarratas chugaibh maidir le mo shonraí pearsanta, agus níl freagra faighte agam air.

Ceanglaítear le hAirteagal 12(3) de Rialachán (AE) 2016/679 (RGCS) oraibh freagra a thabhairt laistigh de mhí amháin. Ní féidir an tréimhse sin a shíneadh dhá mhí eile ach amháin má thugann sibh údar leis agus má chuireann sibh é sin in iúl dom laistigh den chéad mhí.

Iarraim oraibh freagra a thabhairt chomh luath agus is féidir. Mura dtugann, taiscfidh mé gearán leis an údarás maoirseachta.

Is mise, le meas,
${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    grupo: 'seguimiento',
    titulo: 'Gearán chuig an údarás',
    descripcion: 'Téacs don údarás maoirseachta mura bhfreagraíonn siad fós nó mura leor an freagra.',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => 'Gearán: iarratas maidir le cosaint sonraí nár freagraíodh',
    cuerpo: (d) => `Taiscim gearán faoi Airteagal 77 de Rialachán (AE) 2016/679 (RGCS) i gcoinne na heagraíochta seo a leanas: ${o(d.entidad, 'ainm na heagraíochta')}.

Fíorais:

${numerar([
  d.brecha && `${d.fechaAviso ? `Ar an ${fecha(d.fechaAviso)} d’fhógair an eagraíocht` : 'D’fhulaing an eagraíocht'} sárú slándála a d’fhéadfadh tionchar a bheith aige ar mo shonraí pearsanta.`,
  `Ar an ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[dáta d’iarratais]'} chuir mé iarratas chuig a hOifigeach Cosanta Sonraí chun mo chearta a fheidhmiú faoi Airteagail 15 go 22 den RGCS.`,
  !d.plazoVigente && `Tá an tréimhse míosa a leagtar síos in Airteagal 12(3) den RGCS caite gan freagra iomlán a fháil.`,
])}

${d.brecha ? `Iarraim go gceanglófaí ar an eagraíocht freagra a thabhairt ar m’iarratas agus go ndéanfaí imscrúdú i dtaobh ar chomhlíon sí a hoibleagáidí slándála agus fógartha (Airteagail 32, 33 agus 34 den RGCS).` : `Iarraim go gceanglófaí ar an eagraíocht freagra a thabhairt ar m’iarratas.`}

Tá cóip de m’iarratas ceangailte agam agus, más infheidhme, cóip den fhreagra a fuarthas.

${o(d.nombre, 'ainm agus sloinne')}`,
  },
]

export default plantillas
