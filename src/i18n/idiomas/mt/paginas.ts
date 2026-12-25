import type { Paginas } from '../es/paginas'

const paginas: Paginas = {
  piePagina: {
    lema: 'Itlob spjegazzjonijiet lil min xerred id-data personali tiegħek, fi kwalunkwe pajjiż tal-Unjoni Ewropea.',
    navegacion: 'Qiegħ il-paġna',
    proyecto: 'Il-proġett',
    fuentes: 'Sorsi',
    participa: 'Ipparteċipa',
    idioma: 'Lingwa',
    autoridades: 'Awtoritajiet tal-UE',
    codigo: 'Kodiċi sors',
    codigoPronto: 'Kodiċi sors (dalwaqt)',
    proponerDpd: 'Ipproponi email ta’ DPO',
    creado: 'Maħluq minn',
    y: 'u',
    alojamiento: 'Kollaborazzjoni fl-hosting privat fil-cloud ma’ Stackscale.',
    cookies: 'Din il-websajt ma tużax cookies, ħlief dawk tekniċi strettament meħtieġa',
    cookiesEnlace: 'li jista’ jpoġġi l-fornitur tal-hosting',
    cookiesTitulo: 'Cookies',
    cookiesTexto:
      'Din il-websajt ma tpoġġix cookies tagħha jew ta’ partijiet terzi, la għar-reklamar u lanqas għall-analitika. In-network li jqassam u jipproteġi s-sit biss (Cloudflare) jista’, f’każijiet partikolari, juża cookie teknika strettament meħtieġa biex jipproteġi s-sit minn attakki awtomatizzati. Ma sservix biex tidentifikak jew issegwik, u għalhekk ma nitolbukx il-kunsens.',
  },

  manifiesto: {
    titulo: 'Manifest',
    descripcion: 'Għaliex teżisti din il-websajt: li tistaqsi dwar id-data tiegħek huwa dritt u m’għandux ikun jeħtieġ avukat.',
    h1: 'Id-data tiegħek, it-tweġibiet tiegħek',
    entradilla:
      'Meta kumpanija titlef id-data tiegħek, normalment tirċievi email ġenerika, jew lanqas biss. Għandek dritt għal aktar: li tkun taf liema data, x’ġara u x’se jagħmlu. Din il-websajt teżisti biex l-eżerċizzju ta’ dan id-dritt jiħdlok ħames minuti.',
    principios: [
      ['Li tistaqsi huwa dritt', 'Ir-Regolament Ġenerali dwar il-Protezzjoni tad-Data jobbliga tweġiba fi żmien xahar u b’xejn. Mhuwiex pjaċir u lanqas ilment: hija l-liġi.'],
      ['Mingħajr avukati jew formoli bla tmiem', 'Mudelli ċari, bl-artikoli kkwotati, li tista’ taqra u tbiddel qabel tibgħathom.'],
      ['Id-data tiegħek mhix in-negozju tagħna', 'Mingħajr reġistrazzjoni, mingħajr reklami u mingħajr profili: ngħoddu ż-żjarat, mhux in-nies. Dak li tikteb ma joħroġx mill-browser tiegħek.'],
      ['Sorsi miftuħa u kkwotati', 'Kull ksur jorbot mas-sors oriġinali tiegħu u jintwera bil-lingwa li fiha ġie ppubblikat.'],
      ['L-Ewropa kollha', 'L-istess regolament fil-pajjiżi kollha tal-Unjoni. Il-websajt titkellem diversi lingwi u trid titkellem aktar.'],
      ['Kodiċi miftuħ', 'Kulħadd jista’ jiċċekkja kif taħdem, jikkopjaha jew itejjibha.'],
    ],
    cierre: 'Iktar ma jkunu n-nies li jistaqsu, iktar ikun jiswielhom għali lill-entitajiet li ma jipproteġux id-data.',
  },

  criterios: {
    titulo: 'Kriterji',
    descripcion: 'Minn fejn ġejjin il-ksur u l-emails tad-DPOs, kif jintwerew u min hemm wara din il-websajt.',
    h1: 'Kriterji',
    entradilla: 'X’nippubblikaw, minn fejn ġej u b’liema limiti.',
    secciones: [
      {
        id: 'fuentes',
        h2: 'Minn fejn ġej il-ksur',
        parrafos: [
          'ContactDPO: deskrizzjonijiet tagħna ta’ każijiet, l-aktar minn Spanja u Franza, miktuba abbażi ta’ stqarrijiet uffiċjali u l-istampa, b’link għal kull sors. Qatt ma nużaw il-listi ta’ vittmi ppubblikati mill-kriminali. Meta jkun hemm, l-ewwel jidhru l-artikli ta’ opensecurity.es, revistacloud.com u cloudnews.tech, mezzi tal-midja tal-istess responsabbli bħal dan is-sit.',
          'brechas.es: reġistru editorjali ta’ ksur li jolqot persuni fi Spanja. Nieħdu biss fatti (entità, data, tipi ta’ data u email għall-protezzjoni tad-data) u links; it-test huwa tagħna u dejjem niċċitaw l-iskeda oriġinali.',
          'Bonjour la fuite: reġistru kollaborattiv ta’ ksur li jolqot persuni fi Franza, b’liċenzja MIT. Nieħdu d-data u l-links tiegħu; it-test huwa tagħna u dejjem niċċitaw l-iskeda oriġinali.',
          'Have I Been Pwned: lista pubblika ta’ żvelar ta’ data mid-dinja kollha, b’liċenzja CC BY 4.0. Neskludu dawk li jimmarka bħala sensittivi, il-listi tal-ispam, dawk ivvintati u dawk irtirati.',
          'Is-sorsi jiġu aġġornati kull darba li tiġi ppubblikata verżjoni ġdida tal-websajt.',
          'La dawn il-proġetti u lanqas ContactDPO m’huma mezz uffiċjali biex jiġi nnotifikat ksur: dan isir mal-awtorità tal-protezzjoni tad-data.',
        ],
      },
      {
        id: 'idioma',
        h2: 'Il-lingwa tat-testi',
        parrafos: [
          'It-testi ta’ Have I Been Pwned jintwerew kif ġew ippubblikati. L-oħrajn jinkitbu minn ContactDPO jew jiġu ġġenerati awtomatikament mill-fatti ta’ kull każ. Ma jiġux tradotti, u tiġi indikata l-lingwa tagħhom. Il-paġni u l-mudelli huma tradotti.',
        ],
      },
      {
        id: 'dpd',
        h2: 'L-emails tad-DPOs',
        parrafos: [
          'Email tkun “ivverifikata” meta nkunu rajnieha fuq is-sit web tal-entità stess, normalment fil-politika tal-privatezza tagħha. Inżommu l-link u d-data.',
          'Jekk ma vverifikajniehiex, iżda l-iskeda ta’ brechas.es tikkwotaha, nurruha u ngħidu hekk. Jekk ma jkunx hemm, il-qasam jibqa’ vojt biex timlih int.',
          'L-emails jinbidlu: iċċekkja l-politika tal-privatezza tal-entità qabel tibgħat.',
        ],
      },
      {
        id: 'plantillas',
        h2: 'Mudelli',
        parrafos: [
          'Huma bbażati fuq ir-Regolament (UE) 2016/679 u, bl-Ispanjol, fuq il-Liġi Organika Spanjola 3/2018. Huma ta’ gwida biss u ma jissostitwixxux il-parir ta’ professjonist legali.',
          'Tista’ teditja t-test qabel tibagħtu. Inti responsabbli għal dak li tibgħat.',
        ],
      },
      {
        id: 'errores',
        h2: 'Żbalji',
        parrafos: [
          'Jekk tara data skorretta, email li ma għadhiex taħdem jew mudell li jista’ jitjieb, għidilna mill-paġna Ikkontribwixxi.',
        ],
      },
      {
        id: 'responsable',
        h2: 'Min hemm warajha',
        parrafos: [
          'Huwa proġett personali u b’xejn, mingħajr sponsors jew reklami. M’għandu l-ebda rabta mal-entitajiet li jidhru jew mal-awtoritajiet tal-protezzjoni tad-data.',
        ],
      },
    ],
  },

  colaborar: {
    titulo: 'Ikkontribwixxi',
    descripcion: 'Kif tista’ tgħin: emails tad-DPOs, traduzzjonijiet, sorsi tal-ksur, korrezzjonijiet u kodiċi.',
    h1: 'Ikkontribwixxi',
    entradilla: 'Il-websajt titjieb ma’ kull email ivverifikata, kull traduzzjoni riveduta u kull żball ikkoreġut.',
    secciones: [
      {
        id: 'dpd',
        h2: 'Ipproponi email ta’ DPO',
        parrafos: [
          'Indika l-entità, l-email u l-indirizz tal-paġna tal-entità stess fejn tidher, normalment il-politika tal-privatezza tagħha. Mingħajr dik il-paġna ma nistgħux nimmarkawha bħala ivverifikata.',
        ],
      },
      {
        id: 'traducir',
        h2: 'Ittraduċi jew irrevedi lingwa',
        parrafos: [
          'Ħlief għall-Ispanjol, il-websajt ġiet tradotta bl-IA. L-ittri jeħtieġu fuq kollox ir-reviżjoni ta’ kelliema nattivi b’għarfien tal-protezzjoni tad-data: huma testi li n-nies jibagħtu lil kumpaniji u awtoritajiet. Kull lingwa tinsab f’folder tal-kodiċi, u l-gwida TRANSLATING.md tispjega kif tirrevediha jew iżżid waħda ġdida.',
        ],
      },
      {
        id: 'fuentes',
        h2: 'Issuġġerixxi sors ta’ ksur',
        parrafos: [
          'Qed infittxu reġistri pubbliċi ta’ ksur skont l-entità, b’liċenzja li tippermetti l-użu mill-ġdid u f’format li jista’ jinqara awtomatikament.',
        ],
      },
      {
        id: 'errores',
        h2: 'Ikkoreġi żball',
        parrafos: [
          'Email li tirritorna lura, data żbaljata, sentenza konfuża: kollox jgħodd. Inkludi s-sors li jipprovah.',
        ],
      },
      {
        id: 'codigo',
        h2: 'Kodiċi sors',
        parrafos: ['Il-websajt hija open source b’liċenzja MIT.'],
      },
    ],
    acceso: 'Għalissa r-repożitorju huwa privat. Nagħtu aċċess lil persuni kkwalifikati li jridu jgħinu fit-traduzzjonijiet, fit-testi legali jew fil-kodiċi, wara li nivverifikaw li l-kuntatt huwa ġenwin. Iktbilna min int, f’xiex trid tgħin u l-isem tal-utent tiegħek fuq GitHub.',
    contacto: 'Ikteb lill-awtur',
    repositorio: 'Ara r-repożitorju',
  },

  avisoCompleto: {
    h2: 'L-avviż li bagħtulek huwa komplut?',
    intro: 'Jekk il-ksur x’aktarx iġib riskju għoli għalik, l-organizzazzjoni trid tgħarrfek mingħajr dewmien żejjed u b’lingwaġġ ċar (l-Artikolu 34 tal-GDPR). Qabbel il-messaġġ ma’ din il-lista.',
    debe: 'Il-GDPR jobbliga li jingħad',
    obligatorio: [
      'X’ġara: in-natura tal-ksur.',
      'Lil min tistaqsi: id-dettalji ta’ kuntatt tad-DPO jew ta’ punt ta’ kuntatt ieħor.',
      'X’inhuma l-konsegwenzi probabbli.',
      'X’miżuri ħadu jew se jieħdu biex jindirizzawh u jnaqqsu l-ħsara.',
    ],
    ademas: 'L-awtorità Spanjola titlob ukoll',
    recomendado: [
      'Meta ġara.',
      'Liema data personali hija affettwata.',
      'X’tista’ tagħmel biex tipproteġi lilek innifsek.',
    ],
    cierre: 'Jekk jonqos xi ħaġa, itlobha: l-ittra dwar ksur f’dan is-sit tistaqsi dwar kważi dawn il-punti kollha. Skont l-awtorità Spanjola, avviż mhux komplut jista’ jitqies bħallikieku ma ngħatax, għalhekk żommu f’każ li jkollok tressaq ilment. Jekk ma jkunx hemm riskju għoli, jistgħu ma jkunux obbligati jgħarrfuk, iżda xorta tista’ tistaqsi.',
    enlace: 'Għarrfuk? Iċċekkja jekk il-messaġġ huwiex komplut',
  },

  filtro: {
    nav: 'Iffiltra skont il-pajjiż',
    todos: 'Il-pajjiżi kollha',
    buscar: 'Fittex pajjiż',
    ninguno: 'Ebda pajjiż ma jaqbel',
    brechas: 'Ksur',
    empresas: 'Organizzazzjonijiet',
    anios: 'Is-snin kollha',
    riesgos: 'Il-livelli kollha ta’ riskju',
    notaRiesgo: 'Ir-riskju huwa indikattiv u jiddependi mill-aktar data delikata f’kull każ: għoli ħafna għal data dwar is-saħħa jew data oħra protetta b’mod speċjali, jew dettalji sħaħ tal-karta; għoli għal numri tal-identità, kontijiet bankarji jew passwords; medju għal dettalji ta’ kuntatt; baxx jekk ikun biss l-indirizz tal-email. Jekk is-sors jagħti l-livell tar-riskju tiegħu, nuru dak. Ma jgħidx kemm-il persuna hija affettwata.',
    mas: 'Uri aktar',
    filtros: 'Filtri',
    limpiar: 'Neħħi l-filtri',
    nada: 'Xejn ma jaqbel ma’ dawn il-filtri.',
    nota: 'Il-pajjiż jittieħed mir-rekord jew mill-indirizz web tal-entità. Il-ksur mingħajr pajjiż ċar jinsab taħt “Il-pajjiżi kollha”.',
  },

  paginacion: {
    anterior: 'Ta’ qabel',
    siguiente: 'Li jmiss',
    pagina: (n: number, total: number) => `Paġna ${n} minn ${total}`,
    titulo: (n: number) => `Ksur riċenti, paġna ${n}`,
    nav: 'Paġnazzjoni',
  },

  ico: {
    nombre: 'ICO (Renju Unit)',
    titulo: 'Notifiki lill-ICO',
    texto: (n: number) => `Din l-entità nnotifikat ${n === 1 ? 'inċident taċ-ċibersigurtà' : `${n} inċidenti taċ-ċibersigurtà`} b’data personali lill-ICO, l-awtorità tal-protezzjoni tad-data tar-Renju Unit.`,
    aviso: 'L-ICO jippubblika biss l-entità, is-settur u d-dati: ma jgħidx liema data ntlaqtet jew kemm persuni. Li ġie nnotifikat ma jfissirx li kien serju; staqsi lid-DPO jekk jolqtokx.',
    uk: 'Fir-Renju Unit japplika l-UK GDPR, bl-istess drittijiet tal-GDPR. Jekk ma jwieġbux, l-ilment jitressaq quddiem l-ICO.',
    recibida: 'Innotifikat',
    cerrada: 'Magħluq mill-ICO',
    decision: 'Riżultat',
    ref: 'Każ',
    sector: 'Settur',
    licencia: 'Fih informazzjoni tas-settur pubbliku b’liċenzja Open Government Licence v3.0.',
    noEncontrada: 'Ma sibniex din l-entità fid-data tal-ICO.',
    criterio: 'ICO (Renju Unit): każijiet ta’ ksur li l-organizzazzjonijiet jinnotifikaw lill-awtorità Brittanika, ippubblikati kull tliet xhur b’liċenzja Open Government Licence v3.0. Nużaw biss dawk immarkati bħala inċidenti taċ-ċibersigurtà u ngħaqqduhom skont l-entità. Ma jinkludux deskrizzjoni jew tipi ta’ data.',
  },

  marco: {
    avisoSuspendida: 'Avviż: meta ċċekkjajna, din l-awtorità kienet issospendiet temporanjament il-preżentazzjoni tal-ilmenti. Iċċekkja l-paġna tagħha.',
    avisoLander: (enlace: string) => `Fil-Ġermanja, il-kumpaniji privati huma taħt l-awtorità ta’ kull stat federali: ${enlace}.`,
    listaLander: 'lista tal-awtoritajiet tal-Länder',
    idioma: 'Lingwa tal-ittra',
    idiomaAyuda: 'Awtomatikament, dik tal-websajt. Biddilha jekk l-entità tinsab f’pajjiż ieħor.',
    entidad: 'Fejn tinsab l-entità?',
    entidadAyuda: 'Jiddeċiedi liema liġi tikkwota l-ittra. Jekk ma tafx, tiġi kkwotata biss il-GDPR, li tgħodd fl-UE kollha.',
    residencia: 'Fejn tgħix?',
    residenciaAyuda: 'Jiddeċiedi quddiem liema awtorità tista’ tressaq ilment jekk ma jwiġbukx: dejjem tista’ tagħmel dan f’pajjiżek, anki jekk l-entità tinsab f’pajjiż ieħor.',
    noSe: 'Ma nafx',
    elige: 'Agħżel pajjiżek',
    ue: 'Unjoni Ewropea',
    eee: 'Żona Ekonomika Ewropea',
    otros: 'Oħrajn',
    fuera: 'Barra mill-Ewropa',
    autoridadDe: (enlace: string) => `Ikkopjah fl-ilment tiegħek quddiem l-awtorità tal-protezzjoni tad-data tiegħek: ${enlace}. Ehmeż it-talba tiegħek u l-prova li bgħattha.`,
    tambienIco: (enlace: string) => `Peress li l-entità tinsab fir-Renju Unit, tista’ tressaq ilment ukoll quddiem ${enlace}.`,
    autonomicas: (lista: string) => `Ilmenti kontra korp pubbliku reġjonali jew lokali fl-Andalusija, fil-Katalonja jew fil-Pajjiż Bask jitressqu quddiem l-awtorità ta’ dak ir-reġjun, mhux quddiem l-AEPD: ${lista}.`,
    fueraAyuda: 'Jekk tgħix barra mill-Ewropa, tista’ tressaq ilment quddiem l-awtorità tal-pajjiż fejn tinsab l-entità jew tal-pajjiż fejn seħħ il-ksur allegat.',
  },

  blf: {
    volumen: 'Milquta',
    subcontratista: 'Permezz ta’',
    reivindicada: 'Iddikjarat minn dawk li jgħidu li għandhom id-data; l-entità ma kkonfermatux.',
    sensibles: 'Jinkludi kategoriji speċjali ta’ data (Art. 9 GDPR): saħħa, opinjonijiet, oriġini…',
  },

  requisitos: {
    h2: 'Rekwiżiti ta’ xi awtoritajiet',
    intro:
      'Kull awtorità għandha l-proċedura tagħha. Iċċekkjajna dawn id-differenzi fl-20 ta’ Diċembru 2026; dejjem iċċekkja l-paġna tal-awtorità tiegħek qabel tressaq ilment.',
    lista: [
      ['L-Ungerija, il-Polonja u l-Bulgarija', 'biex tressaq ilment online jitolbu identifikazzjoni jew firma elettronika ta’ pajjiżhom. Mingħajrha, trid tuża mezz ieħor, bħall-posta: iċċekkja l-paġna tagħhom.'],
      ['Il-Latvja, is-Slovenja, ir-Rumanija u l-Ġermanja', 'm’għandhomx formola online. L-ilment jitressaq b’dokument li jitniżżel, bl-email jew bil-posta, jew b’PDF.'],
      ['Il-Ġermanja', 'il-kumpaniji privati huma taħt l-awtorità ta’ kull stat federali (Land), mhux dik federali.'],
      ['L-Iżvezja', 'teħtieġ li l-ewwel tkun tlabt lill-entità u stennejt xahar, kif tagħmel din il-websajt.'],
      ['Il-Belġju', 'meta ċċekkjajna, kien issospenda temporanjament il-preżentazzjoni tal-ilmenti.'],
    ],
  },

  traduccion: {
    aviso: 'Din it-traduzzjoni saret bl-IA u għadha qed tistenna r-reviżjoni ta’ kelliem nattiv.',
    revisar: 'Għin biex tiġi riveduta',
    todos: 'Il-lingwi kollha',
  },
}

export default paginas
