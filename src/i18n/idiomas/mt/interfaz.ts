/** Textos de la interfaz: menús, portada, ficha, formulario… */
import { formatoFecha } from '../../comun'
import type { Interfaz } from '../es/interfaz'
import plantillas, { fecha, locale } from './plantillas'

const mt: Interfaz = {
  codigo: 'mt',
  nombre: 'Malti',
  locale,
  fecha,
  fechaCorta: (iso: string) => formatoFecha(locale, iso, 'corta'),
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  /** Qué hace la web, en este idioma; la marca (ContactDPO) es la misma en todos. */
  descriptor: 'Ilmenti lid-DPO',
  saltar: 'Aqbeż għall-kontenut',
  inicio: 'paġna ewlenija',
  idioma: 'Lingwa',
  nav: { escribir: 'Ikteb lil DPO', como: 'Kif jaħdem', privacidad: 'Privatezza' },
  pie: {
    lema: 'B’xejn, mingħajr reġistrazzjoni u mingħajr ma nżommu dak li tikteb.',
    fuentes: 'Sorsi tal-ksur',
    aviso: 'Qabel ma tibgħat ilment, kun żgur li tista’ tressqu fil-każ tiegħek. Dan is-sit ma jagħtix parir legali u ma jirrakkomandax li tibgħat xejn: jissuġġerixxi biss x’tista’ tagħmel jekk japplika għalik.',
  },

  portada: {
    titulo: 'ContactDPO: itlob spjegazzjonijiet dwar id-data tiegħek li nxterdet',
    antetitulo: 'B’xejn · Mingħajr reġistrazzjoni · Mingħajr ma nżommu d-data tiegħek',
    lema: 'Staqsi lil min xerred id-data tiegħek x’ġara minnha.',
    entradilla:
      'Fittex l-entità, imla d-dettalji tiegħek u aħna nħejjulek l-ittra lill-Uffiċjal tal-Protezzjoni tad-Data tagħha, bil-liġi kkwotata. Tibgħatha int, mill-email tiegħek.',
    buscar: 'Kumpanija jew organizzazzjoni',
    buscarAyuda: (total: string, conBrechasEs: boolean, conBonjour: boolean) =>
      `Fost ${total} ksur minn sorsi tagħna stess, kumpaniji u l-midja, ${conBrechasEs ? 'brechas.es, ' : ''}${conBonjour ? 'Bonjour la fuite, ' : ''}Have I Been Pwned u l-ICO Brittaniku. Dak li tikteb ma joħroġx mill-browser tiegħek.`,
    sinResultados: 'Ma sibniex din l-entità. Xorta tista’ tikteb lid-DPO tagħha bil-mudell ġenerali.',
    escribirSinBrecha: 'Ikteb lil kwalunkwe entità',
    resultados: (n: number) => (n ? `${n} ${n === 1 ? 'riżultat' : 'riżultati'}` : 'L-ebda riżultat'),
    conDpd: 'Bl-email tad-DPO',
    recientes: 'Ksur riċenti',
    noEsta: 'Tiegħek mhix hawn? Ikteb lil kwalunkwe entità →',
  },

  pasos: {
    titulo: 'Kif jaħdem',
    lista: [
      { t: 'Fittex l-entità', d: 'Il-kumpanija jew l-organizzazzjoni li sofriet il-ksur jew li għandha d-data tiegħek.' },
      { t: 'Agħżel u imla', d: 'Ilment, aċċess, tħassir jew tfakkira. Tara l-ittra waqt li tikteb.' },
      { t: 'Ibgħatha int', d: 'Tiftaħ fl-email tiegħek, diġà indirizzata lid-DPO. Għandhom xahar biex iwieġbu.' },
    ],
  },

  ficha: {
    titulo: (entidad: string) => `Ksur ta’ data ta’ ${entidad}: staqsi lid-DPO tagħha`,
    descripcion: (entidad: string, f: string) =>
      `X’inhu magħruf dwar il-ksur ta’ data ta’ ${entidad} (${fecha(f)}) u kif tistaqsi lill-Uffiċjal tal-Protezzjoni tad-Data tagħha jekk jolqtokx.`,
    volver: 'Fittex entità oħra',
    antetitulo: 'Ksur ta’ data',
    aviso: 'Avviż',
    publicada: 'Ippubblikat',
    incidente: 'Inċident',
    cuentas: 'Kontijiet milquta',
    riesgo: 'Riskju',
    riesgos: { 'muy-alto': 'Għoli ħafna', alto: 'Għoli', medio: 'Medju', bajo: 'Baxx' },
    dpd: 'DPO',
    dpdOk: 'Email ivverifikata',
    dpdFuente: 'Email indikata minn brechas.es',
    dpdNo: 'Email għadha ma nstabitx',
    dpdDerechos: 'Email biex teżerċita d-drittijiet',
    dpdPostal: 'Bil-posta biss',
    pendiente: 'Il-portata għadha trid tiġi kkonfermata: l-entità għadha ma ċċaraticx liema data intlaqtet.',
    esperar: 'Għalissa ma jagħmilx sens li tibgħat l-ittra dwar il-ksur: l-entità forsi għadha ma tafx jekk intlaqattx. Stenna sakemm tiċċara dan jew tavżak.',
    noVerificada: 'Have I Been Pwned ma setax jivverifika dan il-ksur.',
    quePaso: 'X’ġara',
    datos: 'Liema data intlaqtet',
    respuesta: 'X’għamlet l-entità',
    consejo: 'X’tista’ tagħmel',
    fuentes: 'Sorsi',
    fichaDe: 'Skeda minn',
    textoEn: (idioma: string) => `Test bil-lingwa: ${idioma}, kif ippubblikat mis-sors.`,
    /** Fichas escritas por nosotros. */
    textoPropio: (idioma: string, revisado: string) => `Test bil-lingwa: ${idioma}, miktub minn ContactDPO abbażi tas-sorsi ċċitati. L-aħħar reviżjoni: ${revisado}.`,
    textoGenerado: (idioma: string, fuente: string) => `Test bil-lingwa: ${idioma}, iġġenerat minn ContactDPO mill-fatti rreġistrati minn ${fuente}.`,
  },

  escribir: {
    titulo: 'Ikteb lid-DPO ta’ kwalunkwe entità',
    descripcion:
      'Mudelli biex teżerċita d-drittijiet tiegħek dwar il-protezzjoni tad-data ma’ kwalunkwe kumpanija jew organizzazzjoni, anki jekk ma tkunx fir-reġistru tagħna tal-ksur.',
    antetitulo: 'Id-drittijiet tiegħek',
    entradilla:
      'Anki mingħajr ksur, għandek id-dritt tkun taf liema data tiegħek għandha kumpanija jew organizzazzjoni, għal xiex tużaha, u li titlob li titħassar.',
  },

  generador: {
    titulo: 'Ħejji l-ittra tiegħek',
    privacidad: 'Dak li tikteb ma joħroġx mill-browser tiegħek: il-messaġġ jinfetaħ fil-programm tal-email tiegħek.',
    paso1: 'X’trid titlob?',
    grupos: { inicial: 'L-ewwel talba', seguimiento: 'Jekk ma wieġbukx' },
    paso2: 'Lil min hi indirizzata?',
    paso2Autoridad: 'Kontra min qed tressaq l-ilment?',
    paso3: 'Id-dettalji tiegħek',
    paso3Ayuda: 'Bihom l-entità tidentifikak. Ma jinżammu mkien.',
    paso4: 'Iċċekkja u ibgħat',
    obligatorio: 'obbligatorju',
    paraEnviar: 'biex tibgħatha bl-email',
    campos: {
      nombre: 'Isem u kunjom',
      correo: 'L-email tiegħek',
      documento: 'Numru tal-karta tal-identità',
      telefono: 'Telefon',
      entidad: 'Entità',
      fechaAviso: 'Id-data tal-avviż tal-ksur',
      fechaSolicitud: 'Meta bgħatt it-talba tiegħek',
    },
    ejemplos: { nombre: 'Isem Kunjom', correo: 'int@ezempju.mt', dpd: 'dpo@kumpanija.mt', documento: '', telefono: '' },
    cambiarEntidad: 'Biddel l-entità',
    correoDpd: 'Email tad-DPO',
    dpdComprobado: (enlace: string) => `Ivverifikata hawn: ${enlace}. Iċċekkja li għadha l-istess.`,
    dpdPolitica: 'il-politika tal-privatezza tagħha',
    dpdDeBrechas: 'Indikata fl-iskeda ta’ brechas.es. Iċċekkjaha fil-politika tal-privatezza tagħha.',
    dpdAyuda: 'Issibha fil-politika tal-privatezza fuq is-sit web tagħhom. Ħafna drabi tibda b’“dpo”, “privacy” jew “dataprotection”.',
    derechosAyuda: 'Dan hu l-indirizz li tagħti l-entità biex teżerċita d-drittijiet, mhux dak tad-DPO tagħha.',
    postalTitulo: 'Indirizz postali tad-DPO',
    postalAyuda: 'Ma sibniex email tad-DPO. Ipprintja l-ittra, iffirmaha u ibgħatha b’posta rreġistrata. Żomm l-irċevuta.',
    buscarDpd: 'Fittex il-politika tal-privatezza tagħhom',
    buscarDpdConsulta: (entidad: string) => `${entidad} politika tal-privatezza uffiċjal tal-protezzjoni tad-data`,
    otraPestana: '(tinfetaħ f’tab ġdida)',
    errorCorreo: 'Ma tidhirx email valida. Iċċekkja li fiha @ u dominju.',
    errorDocumento: 'L-ittra ma taqbilx man-numru. Iċċekkjah.',
    ayudaCorreo: 'Dik li biha tafek l-entità: hekk jistgħu jsibuk mingħajr ma jitolbuk dokument tal-identità.',
    ayudaDocumento: 'Biss jekk l-entità ma tistax tidentifikak mod ieħor. Tibgħatx kopja tad-dokument jekk ma jitolbuhiex b’raġuni.',
    opcionales: 'Żid in-numru tal-identità jew it-telefon',
    opcional: '(mhux obbligatorju)',
    para: 'Lil',
    asunto: 'Suġġett',
    mensaje: 'Messaġġ',
    sinDpd: '[email tad-DPO]',
    abrirCorreo: 'Iftaħ fl-email tiegħi',
    copiar: 'Ikkopja',
    copiarDpd: 'Ikkopja l-email tad-DPO',
    copiarAsunto: 'Ikkopja s-suġġett',
    copiarMensaje: 'Ikkopja l-messaġġ',
    copiado: 'Ikkupjat',
    largo: 'Il-messaġġ huwa twil wisq għall-programm tal-email tiegħek. Meta tiftħu nikkopjaw it-test: waħħlu fil-messaġġ.',
    sinCorreo: 'L-email ma tinfetaħx jew it-test maqtugħ? Ikkopja d-destinatarju, is-suġġett u l-messaġġ u waħħalhom f’email ġdida.',
    sinJs: 'It-tiftix u l-formola jeħtieġu JavaScript, għax l-ittra titħejja fil-browser tiegħek.',
    falta: (cosas: string[]) => `Għad irid jimtela: ${cosas.join(', ').replace(/, ([^,]*)$/, ' u $1')}.`,
    faltas: {
      entidad: 'l-isem tal-entità',
      dpd: 'l-email tad-DPO',
      nombre: 'ismek',
      correo: 'l-email tiegħek',
      fechaSolicitud: 'id-data tat-talba tiegħek',
    },
    plazoVigente: (hasta: string) => `Għadu ma għaddiex xahar mit-talba tiegħek. Stenna sa tmiem il-perjodu, sakemm ma tkunx diġà rċivejt risposta mhux biżżejjed. Data tal-għeluq: ${hasta}.`,
    listoEnviar: 'Lest biex jintbagħat.',
    listoCopiar: 'Lest biex jiġi kkupjat.',
    listoImprimir: 'Lesta biex tiġi pprintjata u tintbagħat bil-posta.',
    autoridad: (enlace: string) => `Ikkopjah u waħħlu fl-ilment quddiem ${enlace}. Ehmeż it-talba tiegħek u l-prova li bgħattha.`,
    autoridadGenerica: 'Ikkopjah u ressqu quddiem l-awtorità tal-protezzjoni tad-data ta’ pajjiżek.',
    autoridadesUe: 'Lista tal-awtoritajiet tal-UE',
    plazo: 'Għandhom xahar biex iwieġbu.',
    plazoTexto: 'Żomm kopja tal-email li bgħatt: ser ikollok bżonnha jekk ikollok tressaq ilment quddiem l-awtorità.',
    imprimir: 'Ipprintja jew issejvja bħala PDF',
    recordar: 'Fakkarni f’xahar',
    recordarAyuda: 'Iniżżel avveniment għall-kalendarju tiegħek. Fih biss l-isem tal-entità u l-link għal din il-paġna.',
    recordarTitulo: (entidad: string) => `Iċċekkja jekk ${entidad || 'l-entità'} wieġbitx għat-talba tiegħi`,
    recordarTexto: 'Jekk ma wieġbux, ibgħat it-tfakkira jew ressaq ilment quddiem l-awtorità superviżorja:',
    recordarArchivo: 'tfakkira-dpo.ics',
    impresoFecha: 'Data',
    textoEscrito: 'Test tal-ittra',
  },

  privacidad: {
    titulo: 'Privatezza',
    descripcion: 'Liema data tipproċessa din il-websajt: xejn minn dak li tikteb.',
    h1: 'Ma nżommux dak li tikteb',
    entradilla:
      'Din il-websajt hija sett ta’ paġni statiċi. Il-mudelli jimtlew fil-browser tiegħek u ma jintbagħtu lil ebda server tagħna.',
    h2a: 'X’jiġri mid-data tiegħek',
    puntos: [
      'Il-buttuna “Iftaħ fl-email tiegħi” tgħaddi t-test lill-programm tal-email tiegħek. Int tiddeċiedi jekk tibagħtux.',
      'M’hemmx kontijiet, formoli li jintbagħtu jew database.',
      'Ma nużawx cookies u ma nżommu xejn fil-browser tiegħek.',
      'M’hemmx analitika jew skripts ta’ partijiet terzi. It-tipi tal-ittri jiġu servuti minn din l-istess websajt.',
      'It-tfittxija tniżżel indiċi tal-ksur u tiffiltrah fuq l-apparat tiegħek: dak li tikteb ma joħroġx minnu.',
      'It-tfakkira tal-kalendarju tinħoloq fil-browser tiegħek u fiha biss l-isem tal-entità u l-link għall-paġna.',
    ],
    h2b: 'X’jiġi rreġistrat',
    parrafos: [
      'Biex nibagħtulek il-paġni u nipproteġuhom minn attakki, l-indirizz IP tiegħek u data teknika oħra tat-talba jgħaddu minn Cloudflare, li jqassam is-sit, u mis-server tagħna. Is-server tagħna huwa ospitat għand Stackscale. Fis-server tagħna ma nżommux reġistru taż-żjarat. Cloudflare jista’ jżomm din id-data għal żmien limitat, skont il-politika tal-privatezza tiegħu.',
      'Il-browser tiegħek jista’ joffrilek li jimla awtomatikament ismek jew l-email tiegħek: din hija funzjoni tiegħu, u dik id-data tibqa’ fuq l-apparat tiegħek.',
    ],
    h2c: 'Kontrollur u drittijiet',
    responsable: 'Kontrollur ta’ dan is-sit:',
    derechos: [
      'Il-bażi ġuridika hija l-interess leġittimu li nipprovdu s-sit u nżommuh sigur (l-Artikolu 6(1)(f) tal-GDPR). Cloudflare hija kumpanija tal-Istati Uniti, għalhekk din id-data tista’ tiġi pproċessata barra ż-Żona Ekonomika Ewropea, bis-salvagwardji li jeħtieġ il-GDPR.',
      'Tista’ teżerċita d-drittijiet ta’ aċċess, tħassir, oġġezzjoni u d-drittijiet l-oħra tal-GDPR billi tikteb lill-kontrollur, u tista’ wkoll tressaq ilment quddiem l-awtorità tal-protezzjoni tad-data tiegħek. Peress li ma naħżnux dak li tikteb, normalment ma jkollniex data li tidentifikak.',
      'Il-paġni tal-ksur fihom informazzjoni pubblika dwar entitajiet. Jekk f’xi waħda tidher data personali tiegħek, iktbilna u neżaminawha.',
      'Jekk tiktbilna, nużaw l-indirizz tal-email tiegħek u dak li tgħidilna biss biex nirrispondulek u nittrattaw it-talba tiegħek.',
    ],
  },

  como: {
    titulo: 'Kif tagħmel ilment lid-DPO wara ksur ta’ data',
    descripcion:
      'X’inhu l-Uffiċjal tal-Protezzjoni tad-Data, x’tista’ titolbu wara ksur, kemm għandu żmien biex iwieġeb u x’tagħmel jekk ma jwiġibx.',
    h1: 'Kif tagħmel ilment lid-DPO wara ksur',
    entradilla:
      'Jekk entità tilfet il-kontroll tad-data tiegħek, għandek id-dritt tkun taf x’ġara minnha. Ir-Regolament Ġenerali dwar il-Protezzjoni tad-Data (GDPR) japplika bl-istess mod fl-Unjoni Ewropea kollha.',
    quien: 'Min hu d-DPO?',
    quienTexto:
      'L-Uffiċjal tal-Protezzjoni tad-Data (DPO) jissorvelja kif l-entità tipproċessa d-data personali u jieħu ħsieb lil min jeżerċita d-drittijiet tiegħu. L-awtoritajiet pubbliċi u ħafna kumpaniji huma obbligati jaħtru wieħed u jippubblikaw id-dettalji ta’ kuntatt tiegħu (l-Artikoli 37 sa 39 tal-GDPR). Normalment jidhru fil-politika tal-privatezza.',
    que: 'X’tista’ titlob',
    queLista: [
      ['Aċċess', ' (Art. 15): kopja tad-data tiegħek, għal xiex jużawha u ma’ min jaqsmuha.'],
      ['Informazzjoni dwar il-ksur', ': jekk jolqtokx, liema data u x’miżuri ttieħdu. Jekk il-ksur jippreżenta riskju għoli, għandhom jgħarrfuk (Art. 34).'],
      ['Tħassir', ' (Art. 17): li jħassru d-data tiegħek jekk m’għandhomx raġuni iżjed biex iżommuha.'],
    ],
    plazos: 'Skadenzi',
    plazosTexto:
      'L-entità għandha twieġeb fi żmien xahar. Tista’ testendi dan b’xahrejn oħra jekk tiġġustifikah u tgħarrfek fl-ewwel xahar (Art. 12(3)). It-tweġiba hija b’xejn.',
    noContesta: 'Jekk ma twiġibx',
    noContestaTexto:
      'Ibgħat tfakkira u, jekk xorta ma twiġibx, ressaq ilment quddiem l-awtorità superviżorja ta’ pajjiżek (Art. 77). Ehmeż it-talba tiegħek u l-prova li bgħattha.',
    autoridadPais: 'Fi Spanja hija',
    boton: 'Fittex entità',
  },

  noEncontrada: { titulo: 'Il-paġna ma nstabitx', h1: 'Din il-paġna ma teżistix', volver: 'Lura għat-tfittxija' },
}

export default mt
