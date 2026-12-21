import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'
import { formatoFecha } from '../../comun'

export const locale = 'mt-MT'
export const fecha = (iso: string) => formatoFecha(locale, iso)
const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

/** Bloque de identificación al pie. El documento y el teléfono solo aparecen si se rellenan. */
const firma = (d: Datos) =>
  [
    o(d.nombre, 'isem u kunjom'),
    d.documento.trim() && `Numru tal-karta tal-identità: ${d.documento.trim()}`,
    o(d.correo, 'l-indirizz elettroniku tiegħek'),
    d.telefono.trim() && `Telefon: ${d.telefono.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

const destinatario = (d: Datos) =>
  `Lill-Uffiċjal tal-Protezzjoni tad-Data ta’ ${o(d.entidad, 'entità')}:`

const contexto = (d: Datos) =>
  d.fechaAviso
    ? `dwar il-ksur ta’ data personali li ġie kkomunikat nhar ${fecha(d.fechaAviso)}`
    : 'dwar il-ksur ta’ data personali li jolqot l-entità tagħkom'

/**
 * Plantillas en maltés para cualquier país de la UE: citan solo el RGPD, sin leyes nacionales.
 * Terminología de la versión maltesa del Regolament (UE) 2016/679 (uffiċjal tal-protezzjoni tad-data, kontrollur,
 * awtorità superviżorja, ksur ta’ data personali, suġġett tad-data). Pendientes de revisión por una persona nativa.
 */
const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: 'Ilment dwar ksur ta’ data',
    descripcion: 'Liema data tiegħek intlaqtet u x’għamlet l-entità.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `Talba dwar ksur ta’ data personali - ${o(d.nombre, 'isem')}`,
    cuerpo: (d) => `${destinatario(d)}

Qed nikteb lilkom bħala suġġett tad-data li jista’ jkun milqut ${contexto(d)}.

Skont l-Artikoli 15, 33 u 34 tar-Regolament (UE) 2016/679 (GDPR), nitlob li fi żmien xahar tinfurmawni bil-miktub dwar:

1. Meta seħħ il-ksur, x’kien jikkonsisti fih u meta sirtu tafu bih.
2. Jekk il-ksur affettwax id-data personali tiegħi u, jekk iva, liema data speċifika ġiet kompromessa.
3. Jekk fosthom hemmx kredenzjali tal-aċċess u, jekk iva, kif kienu protetti l-passwords.
4. Il-jum li fih innotifikajtu l-ksur lill-awtorità superviżorja u n-numru ta’ referenza, jekk jeżisti.
5. Il-konsegwenzi probabbli għalija u x’tirrakkomandawli nagħmel biex nipproteġi lili nnifsi.
6. Il-miżuri meħuda biex jitrażżan il-ksur u jitnaqqsu r-riskji ta’ serq tal-identità, frodi jew phishing.
7. Jekk il-kredenzjali jew l-identifikaturi milquta ġewx imblukkati jew imġedda.
8. Kopja tad-data personali li tipproċessaw dwari, skont l-Artikolu 15(3) tal-GDPR.

Inżomm id-dritt li nressaq ilment quddiem l-awtorità superviżorja u li nitlob il-kumpens li jista’ jkun dovut lili skont l-Artikolu 82 tal-GDPR.

Tistgħu tidentifikawni permezz ta’ dan l-indirizz elettroniku, li huwa dak marbut mar-relazzjoni tiegħi magħkom. Jekk għandkom bżonn xi informazzjoni addizzjonali biex issibuni, nitolbkom tgħiduli liema.

Dejjem tagħkom,
${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: 'Dritt ta’ aċċess',
    descripcion: 'Kopja tad-data tiegħek, għal xiex jużawha u ma’ min jaqsmuha.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Eżerċizzju tad-dritt ta’ aċċess (Artikolu 15 GDPR) - ${o(d.nombre, 'isem')}`,
    cuerpo: (d) => `${destinatario(d)}

Skont l-Artikolu 15 tar-Regolament (UE) 2016/679 (GDPR), nitlob li, mingħajr ħlas u fi żmien xahar, tipprovduli:

1. Konferma dwar jekk tipproċessawx data personali li tikkonċernani.
2. Kopja ta’ dik id-data.
3. L-għanijiet tal-ipproċessar u l-kategoriji tad-data pproċessata.
4. Ir-riċevituri li lilhom id-data ġiet jew se tiġi żvelata, b’mod partikolari dawk barra mill-Unjoni Ewropea.
5. Il-perjodu previst taż-żamma jew, jekk dan ma jkunx possibbli, il-kriterji użati biex jiġi ddeterminat.
6. Is-sors tad-data, jekk ma nġabritx mingħandi.
7. Jekk jeżistix teħid ta’ deċiżjonijiet awtomatizzat, inkluż it-tfassil ta’ profili, u l-loġika involuta.

Tistgħu tidentifikawni permezz ta’ dan l-indirizz elettroniku. Jekk għandkom bżonn xi informazzjoni addizzjonali, nitolbkom tgħiduli liema.

Dejjem tagħkom,
${firma(d)}`,
  },
  {
    tipo: 'supresion',
    grupo: 'inicial',
    titulo: 'Dritt għal tħassir',
    descripcion: 'Li jħassru d-data tiegħek jekk m’għandhomx raġuni iżjed biex iżommuha.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Eżerċizzju tad-dritt għal tħassir (Artikolu 17 GDPR) - ${o(d.nombre, 'isem')}`,
    cuerpo: (d) => `${destinatario(d)}

Skont l-Artikolu 17 tar-Regolament (UE) 2016/679 (GDPR), nitlob it-tħassir tad-data personali li tipproċessaw dwari, ħlief dik li intom obbligati żżommu bil-liġi. F’dak il-każ, nitolbkom tgħiduli liema data qed iżżommu, liema dispożizzjoni legali teħtieġ dan u għal kemm żmien.

Nitolbkom ukoll li tikkomunikaw it-tħassir lir-riċevituri li lilhom żvelajtu d-data tiegħi, skont l-Artikolu 19 tal-GDPR, u li tikkonfermawli bil-miktub, fi żmien xahar, li t-tħassir sar.

Dejjem tagħkom,
${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    grupo: 'seguimiento',
    titulo: 'Tfakkira',
    descripcion: 'Għadda xahar mit-talba tiegħek u ma rċevejt l-ebda tweġiba.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `Talba mingħajr tweġiba fiż-żmien stipulat - ${o(d.nombre, 'isem')}`,
    cuerpo: (d) => `${destinatario(d)}

Nhar ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[id-data tat-talba tiegħek]'} bgħattilkom talba dwar id-data personali tiegħi, u ma rċevejt l-ebda tweġiba.

L-Artikolu 12(3) tar-Regolament (UE) 2016/679 (GDPR) jistabbilixxi li għandkom twieġbu fi żmien xahar. Dan il-perjodu jista’ jiġi estiż b’xahrejn oħra biss jekk tiġġustifikawh u tinfurmawni b’dan fl-ewwel xahar.

Nitolbkom twieġbu mill-aktar fis possibbli. Jekk le, se nressaq ilment quddiem l-awtorità superviżorja.

Dejjem tagħkom,
${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    grupo: 'seguimiento',
    titulo: 'Ilment quddiem l-awtorità',
    descripcion: 'Test għall-awtorità superviżorja jekk għadhom ma wieġbux jew jekk it-tweġiba ma tkunx biżżejjed.',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => 'Ilment: talba dwar il-protezzjoni tad-data mingħajr tweġiba',
    cuerpo: (d) => `Qed nressaq ilment kontra ${o(d.entidad, 'entità')} skont l-Artikolu 77 tar-Regolament (UE) 2016/679 (GDPR).

Fatti:

${numerar([
  d.brecha && `${d.fechaAviso ? `Nhar ${fecha(d.fechaAviso)} l-entità kkomunikat` : 'L-entità sofriet'} ksur tas-sigurtà li jista’ jolqot id-data personali tiegħi.`,
  `Nhar ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[id-data tat-talba tiegħek]'} bgħatt lill-Uffiċjal tal-Protezzjoni tad-Data tagħha talba biex neżerċita d-drittijiet tiegħi skont l-Artikoli 15 sa 22 tal-GDPR.`,
  !d.plazoVigente && `Għadda l-perjodu ta’ xahar stabbilit fl-Artikolu 12(3) tal-GDPR mingħajr tweġiba sħiħa.`,
])}

${d.brecha ? `Nitlob li l-entità tkun meħtieġa twieġeb għat-talba tiegħi u li jiġi investigat jekk ikkonformatx mal-obbligi tagħha ta’ sigurtà u ta’ notifika (l-Artikoli 32, 33 u 34 tal-GDPR).` : `Nitlob li l-entità tkun meħtieġa twieġeb għat-talba tiegħi.`}

Qed nehmeż kopja tat-talba tiegħi u, fejn applikabbli, tat-tweġiba li rċevejt.

${o(d.nombre, 'isem u kunjom')}`,
  },
]

export default plantillas
