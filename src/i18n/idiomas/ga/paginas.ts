import type { Paginas } from '../es/paginas'

const paginas: Paginas = {
  piePagina: {
    lema: 'Iarr míniú ar an té a sceith do shonraí pearsanta, in aon tír de chuid an Aontais Eorpaigh.',
    navegacion: 'Buntásc',
    proyecto: 'An tionscadal',
    fuentes: 'Foinsí',
    participa: 'Glac páirt',
    idioma: 'Teanga',
    autoridades: 'Údaráis an AE',
    codigo: 'Cód foinseach',
    codigoPronto: 'Cód foinseach (go luath)',
    proponerDpd: 'Mol ríomhphost OCS',
    creado: 'Cruthaithe ag',
    y: 'agus',
    alojamiento: 'Comhoibriú ar óstáil scamall phríobháideach le Stackscale.',
    cookies: 'Ní úsáideann an suíomh seo fianáin, seachas na fianáin theicniúla atá fíor-riachtanach',
    cookiesEnlace: 'a d’fhéadfadh an soláthraí óstála a shocrú',
    cookiesTitulo: 'Fianáin',
    cookiesTexto:
      'Ní shocraíonn an suíomh seo fianáin dá chuid féin ná fianáin tríú páirtí, ná fianáin fógraíochta ná anailísíochta. Ní féidir ach leis an líonra a dháileann agus a chosnaíonn an suíomh (Cloudflare), ó am go chéile, fianán teicniúil atá fíor-riachtanach a úsáid chun an suíomh a chosaint ar ionsaithe uathoibrithe. Ní úsáidtear é chun tú a aithint ná a rianú, agus sin é an fáth nach n-iarraimid do thoiliú.',
  },

  manifiesto: {
    titulo: 'Forógra',
    descripcion: 'Cén fáth a bhfuil an suíomh seo ann: is ceart é ceist a chur faoi do shonraí, agus níor cheart go mbeadh dlíodóir de dhíth chuige.',
    h1: 'Do shonraí, do fhreagraí',
    entradilla:
      'Nuair a chailleann cuideachta do shonraí, is gnách go bhfaigheann tú ríomhphost ginearálta, más ea féin. Tá níos mó ná sin tuillte agat: fios a bheith agat cé na sonraí, cad a tharla agus cad a dhéanfaidh siad. Tá an suíomh seo ann ionas nach dtógfaidh sé ach cúig nóiméad ort an ceart sin a fheidhmiú.',
    principios: [
      ['Is ceart é ceist a chur', 'Ceanglaíonn an Rialachán Ginearálta maidir le Cosaint Sonraí freagra a thabhairt laistigh de mhí agus saor in aisce. Ní gar ná gearán é: is é an dlí é.'],
      ['Gan dlíodóirí ná foirmeacha gan deireadh', 'Teimpléid shoiléire, agus na hairteagail luaite iontu, ar féidir leat iad a léamh agus a athrú sula seolann tú iad.'],
      ['Ní gnó dúinn do shonraí', 'Gan chlárú, gan fógraíocht agus gan próifílí: comhairimid cuairteanna, ní daoine. Ní fhágann an méid a scríobhann tú do bhrabhsálaí.'],
      ['Foinsí oscailte agus luaite', 'Tá nasc ó gach sárú chuig a bhunfhoinse agus taispeántar é sa teanga inar foilsíodh é.'],
      ['An Eoraip ar fad', 'An rialachán céanna i ngach tír den Aontas. Labhraíonn an suíomh roinnt teangacha agus ba mhaith leis tuilleadh a labhairt.'],
      ['Foinse oscailte', 'Is féidir le duine ar bith seiceáil conas a oibríonn sé, é a chóipeáil nó é a fheabhsú.'],
    ],
    cierre: 'Dá mhéad daoine a chuireann ceist, is ea is costasaí a bheidh sé d’eagraíochtaí gan sonraí a chosaint.',
  },

  criterios: {
    titulo: 'Critéir',
    descripcion: 'Cad as a dtagann na sáruithe agus ríomhphoist na n-OCSanna, conas a thaispeántar iad agus cé atá taobh thiar den suíomh seo.',
    h1: 'Critéir',
    entradilla: 'An méid a fhoilsímid, cad as a dtagann sé agus a theorainneacha.',
    secciones: [
      {
        id: 'fuentes',
        h2: 'Cad as a dtagann na sáruithe',
        parrafos: [
          'ContactDPO: ár gcuntais féin ar chásanna, sa Spáinn agus sa Fhrainc den chuid is mó, scríofa againn bunaithe ar ráitis oifigiúla agus ar an bpreas, le nasc chuig gach foinse. Ní úsáidimid riamh na liostaí íospartach a fhoilsíonn coirpigh. Nuair atá siad ann, cuirtear ailt ó opensecurity.es, revistacloud.com agus cloudnews.tech ar dtús; is é an duine céanna atá freagrach as na meáin sin agus as an suíomh seo.',
          'brechas.es: clár eagarthóireachta de sháruithe a dhéanann difear do dhaoine sa Spáinn. Ní thógaimid ach fíricí (eagraíocht, dáta, cineálacha sonraí agus ríomhphost cosanta sonraí) agus naisc; is linn féin an téacs agus luaimid an fógra bunaidh i gcónaí.',
          'Bonjour la fuite: clár comhoibríoch de sháruithe a dhéanann difear do dhaoine sa Fhrainc, faoi cheadúnas MIT. Tógaimid a shonraí agus a naisc; is linn féin an téacs agus luaimid an fógra bunaidh i gcónaí.',
          'Have I Been Pwned: liosta poiblí de sceitheanna ar fud an domhain, faoi cheadúnas CC BY 4.0. Fágaimid ar lár na cinn a mharcálann sé mar íogair, liostaí turscair, agus sáruithe cumtha nó aistarraingthe.',
          'Nuashonraítear na foinsí gach uair a fhoilsítear leagan nua den suíomh.',
          'Ní bealach oifigiúil chun sáruithe a thuairisciú iad na tionscadail seo ná ContactDPO: déantar é sin leis an údarás cosanta sonraí.',
        ],
      },
      {
        id: 'idioma',
        h2: 'Teanga na dtéacsanna',
        parrafos: [
          'Taispeántar téacsanna Have I Been Pwned mar a foilsíodh iad. ContactDPO a scríobhann na cinn eile, nó gintear go huathoibríoch iad ó fhíricí gach cáis. Ní aistrítear iad, agus luaitear a dteanga. Tá na leathanaigh agus na teimpléid aistrithe.',
        ],
      },
      {
        id: 'dpd',
        h2: 'Ríomhphoist na n-OCSanna',
        parrafos: [
          'Bíonn ríomhphost “fíoraithe” nuair a chonaiceamar é ar shuíomh gréasáin na heagraíochta féin, ina beartas príobháideachais de ghnáth. Coinnímid an nasc agus an dáta.',
          'Mura bhfuil sé fíoraithe againn ach go luann fógra brechas.es é, taispeánaimid é agus deirimid amhlaidh. Mura bhfuil ceann ann, fágtar an réimse folamh le go líonfaidh tú féin é.',
          'Athraíonn ríomhphoist: seiceáil beartas príobháideachais na heagraíochta sula seolann tú.',
        ],
      },
      {
        id: 'plantillas',
        h2: 'Teimpléid',
        parrafos: [
          'Tá siad bunaithe ar Rialachán (AE) 2016/679. Is treoir amháin iad agus ní comhairle dlí iad.',
          'Is féidir leat an téacs a chur in eagar sula seolann tú é. Is ortsa atá an fhreagracht as an méid a sheolann tú.',
        ],
      },
      {
        id: 'errores',
        h2: 'Earráidí',
        parrafos: [
          'Má fheiceann tú sonraí míchearta, ríomhphost nach n-oibríonn a thuilleadh nó teimpléad a d’fhéadfadh a bheith níos fearr, inis dúinn tríd an leathanach “Glac páirt”.',
        ],
      },
      {
        id: 'responsable',
        h2: 'Cé atá taobh thiar de',
        parrafos: [
          'Is tionscadal pearsanta saor in aisce é, gan urraitheoirí ná fógraíocht. Níl baint aige leis na heagraíochtaí atá liostaithe ná leis na húdaráis cosanta sonraí.',
        ],
      },
    ],
  },

  colaborar: {
    titulo: 'Glac páirt',
    descripcion: 'Conas cabhrú: ríomhphoist OCS, aistriúcháin, foinsí sáruithe, ceartúcháin agus cód.',
    h1: 'Glac páirt',
    entradilla: 'Feabhsaíonn an suíomh le gach ríomhphost a fhíoraítear, gach aistriúchán a athbhreithnítear agus gach earráid a cheartaítear.',
    secciones: [
      {
        id: 'dpd',
        h2: 'Mol ríomhphost OCS',
        parrafos: [
          'Tabhair an eagraíocht, an ríomhphost agus seoladh an leathanaigh ar shuíomh na heagraíochta féin ina bhfuil sé, a beartas príobháideachais de ghnáth. Gan an leathanach sin ní féidir linn é a mharcáil mar fhíoraithe.',
        ],
      },
      {
        id: 'traducir',
        h2: 'Aistrigh nó athbhreithnigh teanga',
        parrafos: [
          'Seachas an Spáinnis, aistríodh an suíomh le hintleacht shaorga. Thar aon rud eile, ní mór do chainteoirí dúchais a bhfuil eolas acu ar chosaint sonraí na litreacha a athbhreithniú: is téacsanna iad a sheolann daoine chuig eagraíochtaí agus chuig údaráis. Tá gach teanga i bhfillteán dá cuid féin sa chód, agus míníonn an treoir TRANSLATING.md conas í a athbhreithniú nó teanga nua a chur leis.',
        ],
      },
      {
        id: 'fuentes',
        h2: 'Mol foinse sáruithe',
        parrafos: [
          'Táimid ag lorg clár poiblí de sháruithe de réir eagraíochta, faoi cheadúnas a cheadaíonn athúsáid agus i bhformáid atá inléite ag meaisín.',
        ],
      },
      {
        id: 'errores',
        h2: 'Ceartaigh earráid',
        parrafos: [
          'Ríomhphost a phreabann, dáta mícheart, abairt mhearbhallach: cuireann gach rud leis. Luaigh an fhoinse a chruthaíonn é.',
        ],
      },
      {
        id: 'codigo',
        h2: 'Cód foinseach',
        parrafos: ['Is foinse oscailte é an suíomh faoin gceadúnas MIT.'],
      },
    ],
    acceso: 'Tá an stór príobháideach faoi láthair. Tugaimid rochtain do dhaoine cáilithe ar mian leo cuidiú le haistriúcháin, téacsanna dlí nó cód, tar éis dúinn a dheimhniú gur teagmháil dhílis í. Scríobh chugainn agus inis dúinn cé tú féin, cad leis ar mhaith leat cuidiú agus d’ainm úsáideora GitHub.',
    contacto: 'Scríobh chuig an údar',
    repositorio: 'Féach ar an stór',
  },

  avisoCompleto: {
    h2: 'An bhfuil an fógra a fuair tú iomlán?',
    intro: 'Más dócha go gcruthóidh an sárú ardriosca duit, ní mór don eagraíocht é sin a chur in iúl duit gan mhoill mhíchuí agus i dteanga shoiléir (Airteagal 34 den RGCS). Cuir a teachtaireacht i gcomparáid leis an liosta seo.',
    debe: 'Ceanglaíonn an RGCS go luafaí',
    obligatorio: [
      'Cad a tharla: cineál an tsáraithe.',
      'Cé air ar cheart ceist a chur: sonraí teagmhála an OCS nó pointe teagmhála eile.',
      'Cad iad na hiarmhairtí is dóichí.',
      'Cad iad na bearta a rinneadh nó a dhéanfar chun déileáil leis agus an dochar a laghdú.',
    ],
    ademas: 'Iarrann údarás na Spáinne freisin',
    recomendado: [
      'Cathain a tharla sé.',
      'Cé na sonraí pearsanta atá i gceist.',
      'Cad is féidir leat a dhéanamh chun tú féin a chosaint.',
    ],
    cierre: 'Má tá aon rud ar iarraidh, iarr é: cuireann an litir faoi shárú ar an suíomh seo ceist faoi bheagnach gach ceann de na pointí seo. Dar le húdarás na Spáinne, féadfar caitheamh le fógra neamhiomlán amhail is nár tugadh é, mar sin coinnigh é ar eagla go mbeadh ort gearán a dhéanamh. Mura bhfuil ardriosca ann, b’fhéidir nach bhfuil dualgas orthu tú a chur ar an eolas, ach is féidir leat ceist a chur mar sin féin.',
    enlace: 'Ar cuireadh ar an eolas thú? Seiceáil an bhfuil an teachtaireacht iomlán',
  },

  filtro: {
    nav: 'Scag de réir tíre',
    todos: 'Gach tír',
    buscar: 'Cuardaigh tír',
    ninguno: 'Níl aon tír ag teacht leis',
    brechas: 'Sáruithe',
    empresas: 'Eagraíochtaí',
    anios: 'Gach bliain',
    riesgos: 'Gach leibhéal riosca',
    notaRiesgo: 'Níl sa riosca ach treoir agus braitheann sé ar na sonraí is íogaire i ngach cás: an-ard do shonraí sláinte nó sonraí eile atá faoi chosaint ar leith, nó sonraí iomlána cárta; ard d’uimhreacha aitheantais, cuntais bhainc nó pasfhocail; meánach do shonraí teagmhála; íseal mura bhfuil i gceist ach an seoladh ríomhphoist. Má thugann an fhoinse a leibhéal riosca féin, taispeánaimid é sin. Ní deir sé cé mhéad duine atá buailte.',
    mas: 'Taispeáin tuilleadh',
    filtros: 'Scagairí',
    limpiar: 'Glan na scagairí',
    nada: 'Níl aon rud ag teacht leis na scagairí seo.',
    nota: 'Tagann an tír ón taifead nó ó sheoladh gréasáin na heagraíochta. Tá sáruithe gan tír shoiléir faoi “Gach tír”.',
  },

  paginacion: {
    anterior: 'Roimhe seo',
    siguiente: 'Ar aghaidh',
    pagina: (n: number, total: number) => `Leathanach ${n} as ${total}`,
    titulo: (n: number) => `Sáruithe le déanaí, leathanach ${n}`,
    nav: 'Uimhriú leathanach',
  },

  ico: {
    nombre: 'ICO (an Ríocht Aontaithe)',
    titulo: 'Fógraí chuig an ICO',
    texto: (n: number) =>
      `Thug an eagraíocht seo fógra don ICO, údarás cosanta sonraí na Ríochta Aontaithe, faoi ${n === 1 ? 'theagmhas cibearshlándála amháin' : `${n} theagmhas cibearshlándála`} a bhain le sonraí pearsanta.`,
    aviso: 'Ní fhoilsíonn an ICO ach an eagraíocht, an earnáil agus na dátaí: ní deir sé cé na sonraí a ndearnadh difear dóibh ná cé mhéad duine. Ní chiallaíonn fógra a bheith tugtha go raibh an teagmhas tromchúiseach; fiafraigh den OCS an mbaineann sé leat.',
    uk: 'Is é an UK GDPR atá i bhfeidhm sa Ríocht Aontaithe, agus na cearta céanna ann agus atá sa RGCS. Mura dtugann siad freagra, déantar an gearán leis an ICO.',
    recibida: 'Fógra tugtha',
    cerrada: 'Dúnta ag an ICO',
    decision: 'Toradh',
    ref: 'Cás',
    sector: 'Earnáil',
    licencia: 'Tá faisnéis earnála poiblí ann atá ceadúnaithe faoin Open Government Licence v3.0.',
    noEncontrada: 'Níor aimsíomar an eagraíocht seo i sonraí an ICO.',
    criterio:
      'ICO (an Ríocht Aontaithe): cásanna sáraithe a dtugann eagraíochtaí fógra fúthu don údarás Briotanach, a fhoilsítear gach ráithe faoin Open Government Licence v3.0. Ní úsáidimid ach na cinn atá marcáilte mar theagmhais chibearshlándála agus grúpálaimid de réir eagraíochta iad. Níl cur síos ná cineálacha sonraí iontu.',
  },

  marco: {
    avisoSuspendida: 'Tabhair faoi deara: nuair a sheiceálamar, bhí glacadh le gearáin curtha ar fionraí go sealadach ag an údarás seo. Seiceáil a leathanach.',
    avisoLander: (enlace: string) => `Sa Ghearmáin, is é údarás gach stáit cónaidhme a dhéanann maoirseacht ar chuideachtaí príobháideacha: ${enlace}.`,
    listaLander: 'liosta d’údaráis na Länder',
    idioma: 'Teanga na litreach',
    idiomaAyuda: 'Teanga an tsuímh de réir réamhshocraithe. Athraigh í má tá an eagraíocht i dtír eile.',
    entidad: 'Cá bhfuil an eagraíocht?',
    entidadAyuda: 'Socraíonn sé seo cén dlí a luann an litir. Mura bhfuil a fhios agat, ní luaitear ach an RGCS, atá i bhfeidhm ar fud an AE.',
    residencia: 'Cá bhfuil cónaí ort?',
    residenciaAyuda: 'Socraíonn sé seo cén t-údarás ar féidir leat gearán a dhéanamh leis mura dtugann siad freagra: is féidir leat é sin a dhéanamh i do thír féin i gcónaí, fiú má tá an eagraíocht i dtír eile.',
    noSe: 'Níl a fhios agam',
    elige: 'Roghnaigh do thír',
    ue: 'An tAontas Eorpach',
    eee: 'An Limistéar Eorpach Eacnamaíoch',
    otros: 'Eile',
    fuera: 'Lasmuigh den Eoraip',
    autoridadDe: (enlace: string) => `Cóipeáil isteach é i do ghearán chuig d’údarás cosanta sonraí: ${enlace}. Cuir d’iarratas agus cruthúnas gur sheol tú é i gceangal leis.`,
    tambienIco: (enlace: string) => `Ós rud é go bhfuil an eagraíocht sa Ríocht Aontaithe, is féidir leat gearán a dhéanamh freisin chuig ${enlace}.`,
    autonomicas: (lista: string) => `Déantar gearán faoi chomhlacht poiblí réigiúnach nó áitiúil san Andalúis, sa Chatalóin nó i dTír na mBascach le húdarás an réigiúin sin, ní leis an AEPD: ${lista}.`,
    fueraAyuda: 'Má tá cónaí ort lasmuigh den Eoraip, is féidir leat gearán a dhéanamh le húdarás na tíre ina bhfuil an eagraíocht nó na tíre inar tharla an sárú.',
  },

  blf: {
    volumen: 'Daoine a ndearnadh difear dóibh',
    subcontratista: 'Trí',
    reivindicada: 'Maíte ag na daoine a deir go bhfuil na sonraí acu; níor dheimhnigh an eagraíocht é.',
    sensibles: 'Tá catagóirí speisialta sonraí ann (Airt. 9 den RGCS): sláinte, tuairimí, bunadh…',
  },

  requisitos: {
    h2: 'Riachtanais roinnt údarás',
    intro:
      'Tá a nós imeachta féin ag gach údarás. Sheiceálamar na difríochtaí seo ar an 20 Nollaig 2026; seiceáil leathanach d’údaráis féin i gcónaí sula ndéanann tú gearán.',
    lista: [
      ['An Ungáir, an Pholainn agus an Bhulgáir', 'chun gearán a dhéanamh ar líne, iarrann siad aitheantas leictreonach nó síniú leictreonach dá dtír féin. Gan é, ní mór bealach eile a úsáid, amhail an post: seiceáil a leathanach.'],
      ['An Laitvia, an tSlóivéin, an Rómáin agus an Ghearmáin', 'níl foirm ghréasáin acu. Déantar an gearán le doiciméad in-íoslódáilte, trí ríomhphost nó tríd an bpost, nó le PDF.'],
      ['An Ghearmáin', 'is é údarás gach stáit cónaidhme (Land) a dhéanann maoirseacht ar chuideachtaí príobháideacha, ní an t-údarás cónaidhme.'],
      ['An tSualainn', 'ní mór duit a bheith tar éis iarratas a dhéanamh ar an eagraíocht ar dtús agus mí a fhanacht, mar a dhéanann an suíomh seo.'],
      ['An Bheilg', 'nuair a sheiceálamar, bhí glacadh le gearáin curtha ar fionraí go sealadach aici.'],
    ],
  },

  traduccion: {
    aviso: 'Rinneadh an t-aistriúchán seo le hintleacht shaorga agus tá sé ag fanacht le hathbhreithniú ó chainteoir dúchais.',
    revisar: 'Cabhraigh lena athbhreithniú',
    todos: 'Gach teanga',
  },
}

export default paginas
