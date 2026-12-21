/** Textos de la interfaz: menús, portada, ficha, formulario… */
import { formatoFecha } from '../../comun'
import type { Interfaz } from '../es/interfaz'
import plantillas, { fecha, locale } from './plantillas'

const ga: Interfaz = {
  codigo: 'ga',
  nombre: 'Gaeilge',
  locale,
  fecha,
  fechaCorta: (iso: string) => formatoFecha(locale, iso, 'corta'),
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  /** Qué hace la web, en este idioma; la marca (ContactDPO) es la misma en todos. */
  descriptor: 'Gearáin chuig an OCS',
  saltar: 'Téigh chuig an ábhar',
  inicio: 'baile',
  idioma: 'Teanga',
  nav: { escribir: 'Scríobh chuig OCS', como: 'Conas a oibríonn sé', privacidad: 'Príobháideachas' },
  pie: {
    lema: 'Saor in aisce, gan chlárú, agus ní stóráiltear an méid a scríobhann tú.',
    fuentes: 'Foinsí na sáruithe',
    aviso: 'Sula seolann tú gearán, déan cinnte gur féidir leat é a dhéanamh i do chás féin. Ní thugann an suíomh seo comhairle dlí ná ní mholann sé aon rud a sheoladh: ní dhéanann sé ach a léiriú cad a d’fhéadfá a dhéanamh má bhaineann sé leat.',
  },

  portada: {
    titulo: 'ContactDPO: faigh amach cad a tharla do do shonraí a sceitheadh',
    antetitulo: 'Saor in aisce · Gan chlárú · Ní stóráiltear do shonraí',
    lema: 'Fiafraigh díobh siúd a sceith do shonraí cad a tharla dóibh.',
    entradilla:
      'Aimsigh an eagraíocht, líon isteach do shonraí agus ullmhóimid an litir chuig a hOifigeach Cosanta Sonraí (OCS), agus an dlí luaite inti. Seolann tú féin í, ó do ríomhphost féin.',
    buscar: 'Cuideachta nó eagraíocht',
    buscarAyuda: (total: string, conBrechasEs: boolean, conBonjour: boolean) =>
      `Cuardaigh i measc ${total} sárú ónár bhfoinsí féin, ó chuideachtaí agus ó na meáin, ó ${conBrechasEs ? 'brechas.es, ' : ''}${conBonjour ? 'Bonjour la fuite, ' : ''}Have I Been Pwned agus an ICO sa Ríocht Aontaithe. Ní fhágann an méid a scríobhann tú do bhrabhsálaí.`,
    sinResultados: 'Níor aimsíomar an eagraíocht sin. Is féidir leat scríobh chuig a OCS fós leis an teimpléad ginearálta.',
    escribirSinBrecha: 'Scríobh chuig aon eagraíocht',
    resultados: (n: number) => (n ? `Torthaí: ${n}` : 'Gan torthaí'),
    conDpd: 'Ríomhphost OCS ar fáil',
    recientes: 'Sáruithe le déanaí',
    noEsta: 'Níl d’eagraíocht ann? Scríobh chuig aon eagraíocht →',
  },

  pasos: {
    titulo: 'Conas a oibríonn sé',
    lista: [
      { t: 'Aimsigh an eagraíocht', d: 'An chuideachta nó an comhlacht poiblí inar tharla an sárú nó a bhfuil do shonraí aige.' },
      { t: 'Roghnaigh agus líon isteach', d: 'Gearán, rochtain, léirscriosadh nó meabhrúchán. Feiceann tú an litir agus tú ag scríobh.' },
      { t: 'Seol í tú féin', d: 'Osclaítear í i do ríomhphost, seolta chuig an OCS cheana féin. Tá mí acu chun freagra a thabhairt.' },
    ],
  },

  ficha: {
    titulo: (entidad: string) => `Sárú sonraí: ${entidad}. Scríobh chuig an OCS`,
    descripcion: (entidad: string, f: string) =>
      `An méid atá ar eolas faoin sárú (${entidad}) ar an ${fecha(f)} agus conas a fhiafraí den Oifigeach Cosanta Sonraí an mbaineann sé leat.`,
    volver: 'Cuardaigh eagraíocht eile',
    antetitulo: 'Sárú sonraí',
    aviso: 'Fógra',
    publicada: 'Foilsithe',
    incidente: 'Dáta an tsáraithe',
    cuentas: 'Cuntais a ndearnadh difear dóibh',
    riesgo: 'Riosca',
    riesgos: { 'muy-alto': 'An-ard', alto: 'Ard', medio: 'Meánach', bajo: 'Íseal' },
    dpd: 'OCS',
    dpdOk: 'Ríomhphost fíoraithe',
    dpdFuente: 'Ríomhphost a thugann brechas.es',
    dpdNo: 'Ríomhphost gan aimsiú fós',
    dpdDerechos: 'Ríomhphost chun cearta a fheidhmiú',
    dpdPostal: 'Tríd an bpost amháin',
    pendiente: 'Raon le deimhniú: níor shoiléirigh an eagraíocht fós cé na sonraí a ndearnadh difear dóibh.',
    esperar: 'Níl aon chiall leis an litir faoin sárú a sheoladh faoi láthair: b’fhéidir nach bhfuil a fhios ag an eagraíocht fós an ndearnadh difear duit. Fan go soiléireoidh sí é nó go gcuirfidh sí ar an eolas thú.',
    noVerificada: 'Níor éirigh le Have I Been Pwned an sárú seo a fhíorú.',
    quePaso: 'Cad a tharla',
    datos: 'Na sonraí a ndearnadh difear dóibh',
    respuesta: 'Cad a rinne an eagraíocht',
    consejo: 'Cad is féidir leat a dhéanamh',
    fuentes: 'Foinsí',
    fichaDe: 'Fógra ó',
    textoEn: (idioma: string) => `Téacs i dteanga eile (${idioma}), mar a d’fhoilsigh an fhoinse é.`,
    /** Fichas escritas por nosotros. */
    textoPropio: (idioma: string, revisado: string) => `Téacs i dteanga eile (${idioma}), scríofa ag ContactDPO bunaithe ar na foinsí a luaitear. Athbhreithnithe an uair dheireanach: ${revisado}.`,
    textoGenerado: (idioma: string, fuente: string) => `Téacs i dteanga eile (${idioma}), ginte ag ContactDPO ó na fíricí atá taifeadta ag ${fuente}.`,
  },

  escribir: {
    titulo: 'Scríobh chuig OCS aon eagraíochta',
    descripcion:
      'Teimpléid chun do chearta cosanta sonraí a fheidhmiú le haon chuideachta nó comhlacht poiblí, fiú mura bhfuil sé inár gclár sáruithe.',
    antetitulo: 'Do chearta',
    entradilla:
      'Fiú mura raibh sárú ann, tá sé de cheart agat a fháil amach cé na sonraí fút atá ag cuideachta nó ag comhlacht poiblí, cén úsáid a bhaintear astu, agus iarraidh go scriosfaí iad.',
  },

  generador: {
    titulo: 'Ullmhaigh do litir',
    privacidad: 'Ní fhágann an méid a scríobhann tú do bhrabhsálaí: osclaítear an teachtaireacht i d’aip ríomhphoist féin.',
    paso1: 'Cad ba mhaith leat a iarraidh?',
    grupos: { inicial: 'An chéad iarratas', seguimiento: 'Mura bhfuair tú freagra' },
    paso2: 'Cé chuige í?',
    paso2Autoridad: 'Cé ina choinne a bhfuil an gearán?',
    paso3: 'Do shonraí',
    paso3Ayuda: 'Aithníonn an eagraíocht thú leo. Ní stóráiltear áit ar bith iad.',
    paso4: 'Athbhreithnigh agus seol',
    obligatorio: 'riachtanach',
    paraEnviar: 'chun í a sheoladh ar ríomhphost',
    campos: {
      nombre: 'Ainm agus sloinne',
      correo: 'Do ríomhphost',
      documento: 'Uimhir doiciméid aitheantais',
      telefono: 'Teileafón',
      entidad: 'Eagraíocht',
      fechaAviso: 'Dáta an fhógra faoin sárú',
      fechaSolicitud: 'Cathain a sheol tú d’iarratas',
    },
    ejemplos: { nombre: 'Ainm Sloinne', correo: 'tusa@riomhphost.ie', dpd: 'ocs@comhlacht.ie', documento: '', telefono: '+353 85 000 0000' },
    cambiarEntidad: 'Athraigh an eagraíocht',
    correoDpd: 'Ríomhphost an OCS',
    dpdComprobado: (enlace: string) => `Seiceáilte ar ${enlace}. Deimhnigh go bhfuil sé fós i bhfeidhm.`,
    dpdPolitica: 'a beartas príobháideachais',
    dpdDeBrechas: 'Tugtha san fhógra ar brechas.es. Seiceáil é ina beartas príobháideachais.',
    dpdAyuda: 'Gheobhaidh tú é sa bheartas príobháideachais ar a suíomh gréasáin. Is minic a thosaíonn sé le “dpo”, “privacy”, “dataprotection” nó “cosaintsonrai”.',
    derechosAyuda: 'Is é seo an seoladh a thugann an eagraíocht chun cearta a fheidhmiú, ní seoladh a OCS.',
    postalTitulo: 'Seoladh poist an OCS',
    postalAyuda: 'Níor aimsíomar ríomhphost don OCS. Priontáil an litir, sínigh í agus seol le post cláraithe í. Coinnigh an admháil.',
    buscarDpd: 'Cuardaigh a beartas príobháideachais',
    buscarDpdConsulta: (entidad: string) => `${entidad} beartas príobháideachais oifigeach cosanta sonraí`,
    otraPestana: '(osclaítear i gcluaisín nua é)',
    errorCorreo: 'Ní cosúil gur seoladh ríomhphoist bailí é seo. Seiceáil go bhfuil @ agus fearann ann.',
    errorDocumento: 'Ní hionann an litir agus an uimhir. Seiceáil í.',
    ayudaCorreo: 'An ceann lena n-aithníonn an eagraíocht thú, ionas gur féidir leo thú a aimsiú gan doiciméad aitheantais a iarraidh.',
    ayudaDocumento: 'Ach amháin mura féidir leis an eagraíocht thú a aithint ar shlí eile. Ná seol cóip de do dhoiciméad mura n-iarrann siad é agus cúis acu.',
    opcionales: 'Cuir uimhir aitheantais nó teileafón leis',
    opcional: '(roghnach)',
    para: 'Chuig',
    asunto: 'Ábhar',
    mensaje: 'Teachtaireacht',
    sinDpd: '[ríomhphost an OCS]',
    abrirCorreo: 'Oscail i mo ríomhphost',
    copiar: 'Cóipeáil',
    copiarDpd: 'Cóipeáil ríomhphost an OCS',
    copiarAsunto: 'Cóipeáil an t-ábhar',
    copiarMensaje: 'Cóipeáil an teachtaireacht',
    copiado: 'Cóipeáilte',
    largo: 'Tá an teachtaireacht rófhada do d’aip ríomhphoist. Cóipeálaimid an téacs nuair a osclaíonn tú í: greamaigh sa ríomhphost é.',
    sinCorreo: 'Nach n-osclaíonn do ríomhphost nó an bhfuil an téacs gearrtha? Cóipeáil an faighteoir, an t-ábhar agus an teachtaireacht agus greamaigh i ríomhphost nua iad.',
    sinJs: 'Tá JavaScript ag teastáil ón gcuardach agus ón bhfoirm, mar ullmhaítear an litir i do bhrabhsálaí.',
    falta: (cosas: string[]) => `Fós in easnamh: ${cosas.join(', ').replace(/, ([^,]*)$/, ' agus $1')}.`,
    faltas: {
      entidad: 'ainm na heagraíochta',
      dpd: 'ríomhphost an OCS',
      nombre: 'd’ainm',
      correo: 'do ríomhphost',
      fechaSolicitud: 'dáta d’iarratais',
    },
    plazoVigente: (hasta: string) => `Níl mí caite fós ó d’iarratas. Fan go deireadh na tréimhse, ach amháin má tá freagra neamhleor faighte agat cheana. Spriocdháta: ${hasta}.`,
    listoEnviar: 'Réidh le seoladh.',
    listoCopiar: 'Réidh le cóipeáil.',
    listoImprimir: 'Réidh le priontáil agus le seoladh tríd an bpost.',
    autoridad: (enlace: string) => `Cóipeáil isteach é i do ghearán chuig ${enlace}. Cuir d’iarratas agus cruthúnas gur sheol tú é i gceangal leis.`,
    autoridadGenerica: 'Cóipeáil é agus cuir faoi bhráid údarás cosanta sonraí do thíre é.',
    autoridadesUe: 'Liosta d’údaráis cosanta sonraí an AE',
    plazo: 'Tá mí acu chun freagra a thabhairt.',
    plazoTexto: 'Coinnigh cóip den ríomhphost a sheolann tú: beidh sí uait má bhíonn ort gearán a dhéanamh leis an údarás.',
    imprimir: 'Priontáil nó sábháil mar PDF',
    recordar: 'Cuir i gcuimhne dom i gceann míosa',
    recordarAyuda: 'Íoslódálann sé imeacht do d’fhéilire. Níl ann ach ainm na heagraíochta agus an nasc chuig an leathanach seo.',
    recordarTitulo: (entidad: string) => `Seiceáil ar fhreagair an eagraíocht m’iarratas: ${entidad || 'an eagraíocht'}`,
    recordarTexto: 'Mura bhfuil freagra tugtha acu, seol an meabhrúchán nó déan gearán leis an údarás maoirseachta:',
    recordarArchivo: 'meabhruchan-ocs.ics',
    impresoFecha: 'Dáta',
    textoEscrito: 'Téacs na litreach',
  },

  privacidad: {
    titulo: 'Príobháideachas',
    descripcion: 'Na sonraí a phróiseálann an suíomh seo: ní phróiseálann sé aon cheann díobh siúd a scríobhann tú.',
    h1: 'Ní stórálaimid an méid a scríobhann tú',
    entradilla:
      'Is sraith leathanach statach é an suíomh gréasáin seo. Líontar na teimpléid isteach i do bhrabhsálaí agus ní sheoltar chuig aon fhreastalaí dár gcuid iad.',
    h2a: 'Cad a tharlaíonn do do shonraí',
    puntos: [
      'Cuireann an cnaipe “Oscail i mo ríomhphost” an téacs chuig d’aip ríomhphoist féin. Is tusa a shocraíonn an seolfaidh tú é.',
      'Níl cuntais, foirmeacha a sheoltar ná bunachar sonraí ann.',
      'Ní úsáidimid fianáin agus ní stórálaimid aon rud i do bhrabhsálaí.',
      'Níl anailísíocht ná scripteanna tríú páirtí ann. Freastalaítear na clónna ón suíomh seo féin.',
      'Íoslódálann an cuardach innéacs sáruithe agus scagann sé ar do ghléas é: ní fhágann an méid a scríobhann tú é.',
      'Cruthaítear meabhrúchán an fhéilire i do bhrabhsálaí agus níl ann ach ainm na heagraíochta agus an nasc chuig an leathanach.',
    ],
    h2b: 'Cad a chláraítear',
    parrafos: [
      'Chun na leathanaigh a sheachadadh agus a chosaint ar ionsaithe, téann do sheoladh IP agus sonraí teicniúla eile an iarratais trí Cloudflare, a dháileann an suíomh, agus tríd ár bhfreastalaí. Tá ár bhfreastalaí á óstáil ag Stackscale. Ní choinnímid loga cuairteanna ar ár bhfreastalaí. Féadfaidh Cloudflare na sonraí sin a choinneáil ar feadh tréimhse theoranta, de réir a bheartais phríobháideachais.',
      'Féadfaidh do bhrabhsálaí d’ainm nó do ríomhphost a líonadh isteach go huathoibríoch: is gné den bhrabhsálaí é sin, agus fanann na sonraí sin ar do ghléas.',
    ],
    h2c: 'Rialaitheoir agus do chearta',
    responsable: 'Rialaitheoir an tsuímh seo:',
    derechos: [
      'Is é an bunús dlí ná an leas dlisteanach atá ann an suíomh a sholáthar agus a choinneáil slán (Airteagal 6(1)(f) den RGCS). Cuideachta de chuid na Stát Aontaithe is ea Cloudflare, mar sin féadfar na sonraí sin a phróiseáil lasmuigh den Limistéar Eorpach Eacnamaíoch, leis na coimircí a éilíonn an RGCS.',
      'Is féidir leat do chearta rochtana, léirscriosta, agóide agus na cearta eile faoin RGCS a fheidhmiú trí scríobh chuig an rialaitheoir, agus gearán a dhéanamh le d’údarás cosanta sonraí freisin. Ós rud é nach stórálaimid an méid a scríobhann tú, de ghnáth ní bhíonn sonraí againn a aithníonn tú.',
      'Tá faisnéis phoiblí faoi eagraíochtaí ar na leathanaigh sáruithe. Má tá sonraí pearsanta fút ar cheann acu, scríobh chugainn agus déanfaimid athbhreithniú air.',
      'Má scríobhann tú chugainn, ní úsáidimid do sheoladh ríomhphoist agus an méid a insíonn tú dúinn ach chun freagra a thabhairt ort agus déileáil le d’iarratas.',
    ],
  },

  como: {
    titulo: 'Conas scríobh chuig an OCS tar éis sárú sonraí',
    descripcion:
      'Cad is Oifigeach Cosanta Sonraí ann, cad is féidir leat a iarraidh tar éis sáraithe, cá fhad atá acu le freagra a thabhairt agus cad atá le déanamh mura dtugann.',
    h1: 'Conas scríobh chuig an OCS tar éis sáraithe',
    entradilla:
      'Má chaill eagraíocht smacht ar do shonraí, tá sé de cheart agat a fháil amach cad a tharla dóibh. Tá feidhm ag an Rialachán Ginearálta maidir le Cosaint Sonraí (RGCS) ar an mbealach céanna ar fud an Aontais Eorpaigh.',
    quien: 'Cé hé an OCS?',
    quienTexto:
      'Déanann an tOifigeach Cosanta Sonraí (OCS) maoirsiú ar an gcaoi a bpróiseálann an eagraíocht sonraí pearsanta agus déileálann sé le hiarratais ó dhaoine atá ag feidhmiú a gcearta. Ní mór do chomhlachtaí poiblí agus do go leor cuideachtaí oifigeach a ainmniú agus a shonraí teagmhála a fhoilsiú (Airteagail 37 go 39 den RGCS). De ghnáth bíonn siad sa bheartas príobháideachais.',
    que: 'Cad is féidir leat a iarraidh',
    queLista: [
      ['Rochtain', ' (Airt. 15): cóip de do shonraí, cén úsáid a bhaintear astu agus cé leis a roinntear iad.'],
      ['Faisnéis faoin sárú', ': an mbaineann sé leat, cé na sonraí agus cé na bearta a glacadh. Má bhaineann ardriosca leis an sárú, ní mór dóibh é a chur in iúl duit (Airt. 34).'],
      ['Léirscriosadh', ' (Airt. 17): go scriosfaí do shonraí mura bhfuil cúis acu iad a choinneáil a thuilleadh.'],
    ],
    plazos: 'Teorainneacha ama',
    plazosTexto:
      'Ní mór don eagraíocht freagra a thabhairt laistigh de mhí. Féadfaidh sí an tréimhse sin a shíneadh dhá mhí eile má thugann sí údar leis agus má chuireann sí in iúl duit é laistigh den chéad mhí (Airt. 12(3)). Tá an freagra saor in aisce.',
    noContesta: 'Mura dtugann siad freagra',
    noContestaTexto:
      'Seol meabhrúchán agus, mura dtugann siad freagra fós, taisc gearán le húdarás maoirseachta do thíre (Airt. 77). Cuir d’iarratas agus cruthúnas gur sheol tú é i gceangal leis.',
    autoridadPais: 'Sa Spáinn, is é an t-údarás:',
    boton: 'Aimsigh eagraíocht',
  },

  noEncontrada: { titulo: 'Níor aimsíodh an leathanach', h1: 'Níl an leathanach seo ann', volver: 'Ar ais chuig an gcuardach' },
}

export default ga
