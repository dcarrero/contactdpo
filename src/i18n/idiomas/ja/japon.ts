import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'
import type { Legal } from '../../tipos'
import { fecha, firma, o } from './plantillas'

/**
 * Cartas según la ley japonesa de protección de datos (個人情報の保護に関する法律, APPI), para empresas y demás
 * «個人情報取扱事業者». Artículos leídos en e-Gov (laws.e-gov.go.jp, ley 57 de 2003) el 25-12-2026:
 * 26 (aviso de fugas), 33 (acceso), 35.5 (cese de uso o borrado), 37 (procedimiento), 38 (tasa), 39 (dos semanas antes
 * de demandar), 40 (quejas) y 171 (entidades de fuera de Japón). No valen para organismos públicos: sus artículos son
 * otros (68, 76 y 98) y piden un impreso con prueba de identidad; lo dice `avisoCarta`.
 * La ley no fija un plazo de respuesta en días: dice «遅滞なく» (sin demora).
 * Pendientes de revisión por una persona nativa con conocimientos de derecho japonés.
 */
const destinatario = (d: Datos) => `${o(d.entidad, '事業者名')}\n個人情報お問い合わせ窓口 御中`
const tramite = `所定の請求方法（法第37条）や手数料（法第38条）がある場合は、その内容をご案内ください。本人確認のために追加の情報が必要な場合も、必要な項目をお知らせください。`

const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: '漏えいについての請求',
    descripcion: '自分のどのデータが影響を受け、事業者がどう対応したかを尋ねます。',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `個人データの漏えい等に関する照会および開示請求（${o(d.nombre, '氏名')}）`,
    cuerpo: (d) => `${destinatario(d)}

拝啓

${d.fechaAviso ? `貴社が${fecha(d.fechaAviso)}に公表した個人データの漏えい等` : '貴社で発生した個人データの漏えい等'}について、影響を受けた可能性のある本人としてご連絡いたします。

個人情報の保護に関する法律（以下「法」といいます）第26条第2項は、一定の漏えい等が生じた場合に、本人へ通知することを事業者に義務づけています。つきましては、次の事項を遅滞なくご回答ください。

1. 漏えい等の概要、発生した日時、および貴社がそれを知った日。
2. 私の個人データが漏えい等の対象か、またはそのおそれがあるか。該当する場合は、その項目。
3. パスワードなどの認証情報が含まれるか。含まれる場合は、どのように保護されていたか。
4. 漏えい等の原因。
5. 二次被害またはそのおそれの有無と、その内容。
6. 被害の拡大と再発を防ぐために講じた措置、および私がとるべき対応。
7. 法第26条第1項に基づく個人情報保護委員会への報告の有無。

あわせて、法第33条第1項に基づき、貴社が保有する私の保有個人データを、電磁的記録の提供により開示するよう請求します。

${tramite}

本件は、法第40条第1項の苦情としても適切かつ迅速にご対応ください。なお、法第35条第5項に基づいて利用の停止または消去を請求する権利は留保します。

敬具

${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: '自分のデータの開示',
    descripcion: '保有されているデータと利用目的、第三者への提供の記録を求めます。',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `保有個人データの開示請求（個人情報保護法第33条、${o(d.nombre, '氏名')}）`,
    cuerpo: (d) => `${destinatario(d)}

拝啓

個人情報の保護に関する法律（以下「法」といいます）に基づき、次のとおり請求します。遅滞なくご対応ください。

1. 貴社が保有する私の保有個人データの、電磁的記録の提供による開示（法第33条第1項）。
2. 私の個人データに係る第三者提供記録の開示（法第33条第5項）。
3. 私の保有個人データの利用目的の通知（法第32条第2項）。

全部または一部を開示しない場合や、該当するデータがない場合は、その旨を通知してください（法第33条第3項）。

${tramite}

敬具

${firma(d)}`,
  },
  {
    tipo: 'supresion',
    grupo: 'inicial',
    titulo: '利用停止・消去',
    descripcion: '不要になったデータや、漏えいの対象になったデータの利用停止や消去を求めます。',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `保有個人データの利用停止等の請求（個人情報保護法第35条、${o(d.nombre, '氏名')}）`,
    cuerpo: (d) => `${destinatario(d)}

拝啓

個人情報の保護に関する法律（以下「法」といいます）第35条第5項に基づき、貴社が保有する私の保有個人データについて、利用の停止または消去を請求します。

請求の理由は、次のうち該当するものです。

1. 貴社が私の保有個人データを利用する必要がなくなったこと。
2. 私の保有個人データについて、法第26条第1項本文に規定する漏えい等の事態が生じたこと。
3. その取扱いにより、私の権利または正当な利益が害されるおそれがあること。

法令により保存が必要なデータがある場合は、そのデータの項目、根拠となる法令、および保存期間をお知らせください。対応の結果は、法第35条第7項に基づき遅滞なく通知してください。

${tramite}

敬具

${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    grupo: 'seguimiento',
    titulo: '催促',
    descripcion: '請求から2週間を過ぎても返事がないときに送ります。',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `回答のない請求について（${o(d.nombre, '氏名')}）`,
    cuerpo: (d) => `${destinatario(d)}

拝啓

${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[請求した日]'}に、私の個人データについて請求をお送りしましたが、まだ回答をいただいておりません。

個人情報の保護に関する法律（以下「法」といいます）は、開示や利用停止等の請求に遅滞なく対応することを事業者に義務づけています（法第33条および第35条）。また、開示や利用停止等の請求が到達した日から2週間を経過した後は、その請求に係る訴えを提起することができます（法第39条第1項）。

対応の状況と回答の予定日を、速やかにお知らせください。ご回答がない場合は、個人情報保護委員会の相談窓口などに相談します。

敬具

${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    grupo: 'seguimiento',
    titulo: '個人情報保護委員会への相談',
    descripcion: '返事がない、または回答が不十分なときに、相談の前に経緯をまとめる文章です。',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => '相談：個人情報に関する請求への未回答',
    cuerpo: (d) => `${o(d.entidad, '事業者名')}による個人情報の取扱いについて相談します。

経緯

${numerar([
  d.brecha && `${d.fechaAviso ? `${fecha(d.fechaAviso)}、同事業者は` : '同事業者で、'}私の個人データに影響する可能性のある漏えい等${d.fechaAviso ? 'を公表しました' : 'が発生しました'}。`,
  `${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[請求した日]'}、同事業者に対し、個人情報の保護に関する法律（以下「法」といいます）に基づく請求を送付しました。`,
  !d.plazoVigente && '請求から2週間を過ぎましたが、十分な回答を受けていません。',
])}

相談したいこと

${numerar([
  '同事業者に回答を求めるために、私がとれる方法。',
  d.brecha && '同事業者が、安全管理（法第23条）と、漏えい等の報告および本人への通知（法第26条）の義務を守っているかどうか。',
])}

手元に、請求の写しと、回答を受けている場合はその写しがあります。

${o(d.nombre, '氏名')}`,
  },
]

const japon: NonNullable<Legal['japon']> = {
  plantillas,
  cierre: /\n\n敬具/,
  desdeJapon:
    '貴社が外国にある事業者であっても、日本国内にいる人への商品またはサービスの提供に関連して、その人の個人情報を外国で取り扱う場合には、法が適用されます（法第171条）。',
  plazoVigente: (hasta) => `請求から2週間がたっていません。すでに届いた回答が不十分な場合を除き、もう少し待ってください。目安の日：${hasta}。`,
  avisoCarta:
    'この文章は日本の個人情報保護法に基づきます。AIで作成し、専門家の確認はまだ受けていません。民間の事業者向けなので、国の行政機関や自治体には使えません。行政機関などへの開示請求は、所定の書面と本人確認書類で行います。',
  avisoAutoridad: '個人情報保護委員会の相談窓口は、電話で受け付けています。この文章は、話す内容をまとめるために使ってください。',
  autoridad: { n: '個人情報保護委員会', s: 'PPC', r: 'https://www.ppc.go.jp/personalinfo/pipldial/' },
}

export default japon
