import type { Guias } from '../es/guias'

const guias: Guias = {
  guias: {
    titulo: 'Treoracha',
    lema: 'Freagraí gearra ar na rudaí is mó a chuireann imní ar dhaoine tar éis sceitheadh sonraí.',
    todas: 'Gach treoir',
    otras: 'Treoracha eile',
    fuentes: 'Cad air a bhfuilimid ag brath',
    lista: {
      documento: {
        ruta: 'sceitheadh-mo-dhoicimead-aitheantais',
        titulo: 'Sceitheadh mo dhoiciméad aitheantais: cad a dhéanfaidh mé?',
        lema: 'Is fusa do dhuine ligean air gur tusa é le cóip den doiciméad ná leis an uimhir amháin. Seo na rudaí ba cheart a fhaire.',
        partes: [
          { t: 'Faigh amach cad a sceitheadh', p: ['Fiafraigh den eagraíocht ar sceitheadh an uimhir amháin nó grianghraf nó cóip den doiciméad freisin.'] },
          { t: 'Coinnigh súil ar a ndéantar i d’ainm', p: ['Seiceáil do chuntais agus bí san airdeall ar litreacha, billí nó fógraí fiachais nach n-aithníonn tú.', 'Iarr ar na cláir chreidmheasa i do thír na sonraí atá acu fút. Tá an chéad chóip saor in aisce.'] },
          { t: 'Má d’úsáid duine éigin d’aitheantas cheana', p: ['Tuairiscigh do na póilíní é agus coinnigh cóip den tuairisc.', 'Seol í chuig an gcuideachta inar socraíodh rud éigin i d’ainm, agus iarr orthu é a chealú agus an fiach a scriosadh.'] },
          { t: 'Cathain ba cheart é a athnuachan', p: ['Má sceitheadh cóip, fiafraigh de na póilíní nó den oifig a eisíonn é ar cheart duit é a athnuachan. I roinnt tíortha ní athraíonn an uimhir.'] },
        ],
      },
      banco: {
        ruta: 'ta-uimhir-mo-chuntais-acu',
        titulo: 'Tá uimhir mo chuntais acu: cad is féidir leo a dhéanamh?',
        lema: 'D’fhéadfaidís iarracht a dhéanamh airgead a thógáil le dochar díreach nó ligean orthu gurb iad do bhanc iad.',
        partes: [
          { t: 'Ar dtús', p: ['Cuir do bhanc ar an eolas agus seiceáil na hidirbhearta go minic, na cinn bheaga san áireamh.', 'Fiafraigh an féidir leat teorainn a chur leis na cuideachtaí a thógann airgead le dochar díreach.'] },
          { t: 'Má fheiceann tú íocaíocht nár údaraigh tú', p: ['Cuir in iúl don bhanc í a luaithe a fheiceann tú í: trí mhí dhéag an teorainn ama is faide.', 'Ní mór don bhanc an t-airgead a aisíoc faoi dheireadh an chéad lá gnó eile ar a dhéanaí. Ní féidir leis moill a chur air ach amháin má tá cúis aige a cheapadh gur tusa a rinne an chalaois.', 'Is féidir dochar díreach in euro a d’údaraigh tú a aisíoc ar feadh ocht seachtaine. Maidir le hairgeadraí eile, fiafraigh de do bhanc.'] },
          { t: 'Seachain an glao ón “mbanc”', p: ['Duine a bhfuil d’ainm agus uimhir do chuntais aige, féadann sé ligean air go bhfuil sé ag glaoch ó do bhanc. Ná tabhair cóid ná pasfhocail agus ná haistrigh airgead go “cuntas slán”.', 'Croch suas agus glaoigh féin ar an uimhir atá ar do chárta.'] },
        ],
      },
      clave: {
        ruta: 'sceitheadh-mo-phasfhocal',
        titulo: 'Sceitheadh mo phasfhocal: cé na cinn a athróidh mé ar dtús?',
        lema: 'Ní hamháin an cuntas a sceitheadh atá i mbaol, ach gach cuntas a bhfuil an pasfhocal céanna air.',
        partes: [
          { t: 'Athraigh iad seo ar dtús', p: ['Pasfhocal na seirbhíse lena mbaineann agus pasfhocal do ríomhphoist, mar is tríd sin a athshocraítear na cinn eile.', 'Ansin an banc, siopaí a bhfuil do chárta sábháilte iontu agus na meáin shóisialta, má bhí an pasfhocal céanna nó ceann cosúil leis agat.'] },
          { t: 'Cuir amach aon duine atá istigh cheana', p: ['Logáil amach ar ghléasanna eile. I do ríomhphost, seiceáil nár athraigh aon duine na sonraí athshlánaithe agus nár chuir siad atreorú leis.'] },
          { t: 'Fiú má bhí sé criptithe', p: ['Is féidir pasfhocail chriptithe a bhriseadh uaireanta, go háirithe cinn ghearra nó choitianta. Athraigh é mar sin féin.'] },
          { t: 'Cuir fíorú dhá chéim ar siúl', p: ['Ansin beidh an dara céim in easnamh ar an té a bhfuil do phasfhocal aige. Bíonn sé i socruithe slándála an chuntais de ghnáth.'] },
          { t: 'Ceann difriúil do gach suíomh', p: ['Cruthaíonn bainisteoir pasfhocal iad agus cuimhníonn sé orthu ar do shon.'] },
        ],
      },
      mensajes: {
        ruta: 'conas-teachtaireacht-bhreige-a-aithint',
        titulo: 'Conas teachtaireacht bhréige a aithint tar éis sceitheadh',
        lema: 'Le do shonraí fíora, bíonn cuma i bhfad níos inchreidte ar chamscéim.',
        partes: [
          { t: 'Comharthaí rabhaidh', p: ['Cuireann sí brú nó eagla ort.', 'Iarrann sí pasfhocal, cód nó íocaíocht.', 'Teastaíonn uaithi go n-osclófá nasc nó go suiteálfá rud éigin.', 'Úsáideann sí do shonraí chun cuma iontaofa a chur uirthi féin. Ní chruthaíonn eolas ar do shonraí cé hé an duine.'] },
          { t: 'Conas é a sheiceáil', p: ['Ná freagair agus ná húsáid an nasc. Téigh féin chuig an suíomh oifigiúil nó glaoigh ar uimhir atá ar eolas agat cheana.', 'D’fhéadfadh an eagraíocht ríomhphost fíor a chur chugat, ach níl do phasfhocal ag teastáil uaithi chuige sin.'] },
          { t: 'Má chliceáil tú nó má thug tú sonraí cheana', p: ['Má shuiteáil tú rud éigin, dícheangail an gléas ón idirlíon, ná logáil isteach i do chuntais air agus iarr cabhair.', 'Má thug tú sonraí cárta nó cód, glaoigh ar do bhanc láithreach.', 'Má chlóscríobh tú pasfhocal, athraigh é gach áit a n-úsáideann tú é, ó ghléas a bhfuil muinín agat as.', 'Coinnigh an teachtaireacht agus tuairiscigh í.'] },
        ],
      },
      preguntar: {
        ruta: 'conas-ceist-a-chur-ar-chuideachta-faoi-do-shonrai',
        titulo: 'Conas ceist a chur ar chuideachta faoi do shonraí',
        lema: 'Tá sé de cheart agat a fháil amach cé na sonraí atá aici fút, agus ní mór di tú a chur ar an eolas má tá riosca ard ann duit de bharr sáraithe. Tá sé saor in aisce ceist a chur.',
        partes: [
          { t: 'Cé dó a scríobhfaidh tú', p: ['Don oifigeach cosanta sonraí, má tá ceann ag an eagraíocht. Bíonn an ríomhphost sa pholasaí príobháideachais de ghnáth. Mura n-aimsíonn tú é, scríobh chuig an tseirbhís do chustaiméirí.'] },
          { t: 'Cad a iarrfaidh tú', p: ['An bhfuil do shonraí i gceist, agus cé acu.', 'Cad a tharla, cén uair a thosaigh sé agus cad a rinne siad chun é a réiteach.', 'Cóip de na sonraí atá acu fút agus cé leis ar roinn siad iad.'] },
          { t: 'Conas é a dhéanamh', p: ['Scríobh ón ríomhphost a bhfuil aithne acu ort leis agus coinnigh cóip. Ná seol do dhoiciméad aitheantais mura n-iarrann siad é agus cúis a thabhairt.'] },
          { t: 'Cé mhéad ama atá acu', p: ['Mí amháin. Is féidir leo dhá mhí eile a chur leis má tá an cás casta, ach ní mór dóibh é sin a rá leat laistigh den chéad mhí.', 'Mura bhfreagraíonn siad nó mura bhfuil tú sásta leis an bhfreagra, is féidir leat gearán a dhéanamh leis an údarás cosanta sonraí.'] },
        ],
      },
      dinero: {
        ruta: 'ta-airgead-a-lorg-no-cuiteamh-a-thairiscint',
        titulo: 'Tá airgead á lorg orm nó cúiteamh á thairiscint dom',
        lema: 'Tar éis sceitheadh sonraí d’fhéadfadh ceachtar acu tarlú. Bí san airdeall: is minic gur camscéim é.',
        partes: [
          { t: 'Má bhagraíonn siad do shonraí a fhoilsiú', p: ['Ná híoc agus ná freagair: ní ráthaíonn íocaíocht go scriosfar iad agus d’fhéadfadh tuilleadh éileamh teacht dá barr.', 'Coinnigh na teachtaireachtaí agus tuairiscigh do na póilíní é.'] },
          { t: 'Má thairgeann siad cúiteamh duit', p: ['Bí san airdeall mura ndearna tú iarratas air, má thagann sé le nasc, nó má iarrtar pasfhocal nó réamhíocaíocht ort.', 'Seiceáil é ar shuíomh oifigiúil na heagraíochta, gan nasc na teachtaireachta a úsáid.'] },
          { t: 'Cathain is féidir éileamh a dhéanamh i ndáiríre', p: ['Tugann an dlí cosanta sonraí ceart duit ar chúiteamh má sháraigh an eagraíocht é agus má rinne sé sin dochar duit, ábhartha nó neamhábhartha.', 'Ní leor an sceitheadh féin: ní mór duit an dochar a chruthú. Féadfar eagla a bhfuil bunús léi roimh mhí-úsáid do shonraí a chur san áireamh.', 'Éilítear é ar an eagraíocht nó sa chúirt. Féadann an t-údarás cosanta sonraí pionóis a ghearradh, ach ní bhronnann sé cúiteamh de ghnáth. Coinnigh billí, tuairiscí agus teachtaireachtaí, agus téigh i gcomhairle ar dtús le dlíodóir nó le heagraíocht tomhaltóirí.'] },
        ],
      },
    },
  },
  meses: {
    titulo: 'An mhí i bhfigiúirí',
    lema: 'Achoimre ar gach mí, bunaithe ar na cásanna a bhailímid.',
    casos: 'Cásanna na míosa',
    anterior: 'An mhí roimhe: {x}',
    destacados: 'Na cásanna is mó riosca',
    nota: 'D’fhéadfadh na figiúirí athrú beagán má thagann cásanna ón mí sin chun solais níos déanaí.',
    base: 'Cásanna na míosa seo ina bhfuil cineál na sonraí ar eolas: {x}.',
    otros: 'Míonna eile',
  },
}

export default guias
