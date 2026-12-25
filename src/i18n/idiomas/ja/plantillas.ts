import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'
import { formatoFecha } from '../../comun'

export const locale = 'ja-JP'
export const fecha = (iso: string) => formatoFecha(locale, iso)
export const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

export const firma = (d: Datos) =>
  [
    o(d.nombre, '氏名'),
    d.documento.trim() && `本人確認書類の番号：${d.documento.trim()}`,
    o(d.correo, 'メールアドレス'),
    d.telefono.trim() && `電話番号：${d.telefono.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

const destinatario = (d: Datos) => `${o(d.entidad, '組織名')}\nデータ保護責任者（DPO） 御中`

const contexto = (d: Datos) => (d.fechaAviso ? `${fecha(d.fechaAviso)}に通知された個人データ侵害` : '貴組織で発生した個人データ侵害')

/**
 * Cartas en japonés para entidades a las que se aplica el RGPD. Las de entidades japonesas están en japon.ts.
 * Pendientes de revisión por una persona nativa con conocimientos de protección de datos.
 */
const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: '漏えいについての請求',
    descripcion: '自分のどのデータが影響を受け、組織がどう対応したかを尋ねます。',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `個人データ侵害に関する請求（${o(d.nombre, '氏名')}）`,
    cuerpo: (d) => `${destinatario(d)}

拝啓

${contexto(d)}について、影響を受けた可能性のあるデータ主体としてご連絡いたします。

規則（EU）2016/679（GDPR）第15条、第33条および第34条に基づき、次の事項を1か月以内に書面で回答するよう請求します。

1. 侵害の発生日時、内容、および貴組織がそれを認識した日。
2. 私の個人データが影響を受けたかどうか。受けた場合は、具体的にどのデータか。
3. そのデータにログイン情報が含まれるか。含まれる場合、パスワードはどのように保護されていたか。
4. 監督機関に侵害を通知した日と、受付番号があればその番号。
5. 私に生じうる影響と、自分を守るために推奨される対応。
6. 侵害の拡大を防ぎ、なりすまし、詐欺、フィッシングの危険を減らすために講じた措置。
7. 影響を受けた認証情報や識別子を、無効化または更新したかどうか。
8. GDPR第15条第3項に基づく、貴組織が保有する私の個人データの写し。

なお、監督機関に苦情を申し立てる権利、およびGDPR第82条に基づいて損害賠償を請求する権利を留保します。

本メールの送信元は、貴組織とのやり取りで使用しているアドレスです。私のデータを特定するために追加の情報が必要な場合は、必要な項目をお知らせください。

敬具

${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: '自分のデータの開示',
    descripcion: '保有されているデータの写しと、利用目的や提供先の説明を求めます。',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `個人データへのアクセス請求（GDPR第15条、${o(d.nombre, '氏名')}）`,
    cuerpo: (d) => `${destinatario(d)}

拝啓

規則（EU）2016/679（GDPR）第15条に基づき、次の事項を無償で、1か月以内に提供するよう請求します。

1. 私に関する個人データを取り扱っているかどうかの確認。
2. そのデータの写し。
3. 取扱いの目的と、取り扱っているデータの種類。
4. データの開示先または開示予定先。特にEU域外の開示先。
5. 予定している保存期間。示せない場合は、期間を決める基準。
6. 私から直接取得していないデータの入手元。
7. プロファイリングを含む自動化された意思決定の有無と、その仕組み。

本メールアドレスにより私を特定できるはずです。追加の情報が必要な場合は、必要な項目をお知らせください。

敬具

${firma(d)}`,
  },
  {
    tipo: 'supresion',
    grupo: 'inicial',
    titulo: '自分のデータの消去',
    descripcion: '保有する理由がなくなったデータを消すよう求めます。',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `個人データの消去請求（GDPR第17条、${o(d.nombre, '氏名')}）`,
    cuerpo: (d) => `${destinatario(d)}

拝啓

規則（EU）2016/679（GDPR）第17条に基づき、貴組織が保有する私の個人データの消去を請求します。法令により保存が義務づけられているデータがある場合は、そのデータの内容、根拠となる規定、および保存期間をお知らせください。

また、GDPR第19条に基づき、私のデータを開示した相手方にも消去を通知し、消去が完了したことを1か月以内に書面でお知らせください。

敬具

${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    grupo: 'seguimiento',
    titulo: '催促',
    descripcion: '請求から期限を過ぎても返事がないときに送ります。',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `期限までに回答のない請求について（${o(d.nombre, '氏名')}）`,
    cuerpo: (d) => `${destinatario(d)}

拝啓

${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[請求した日]'}に、私の個人データについて請求をお送りしましたが、まだ回答をいただいておりません。

規則（EU）2016/679（GDPR）第12条第3項は、1か月以内に回答することを義務づけています。この期間をさらに2か月延長できるのは、延長が必要な理由を最初の1か月以内に本人へ通知した場合に限られます。

速やかにご回答ください。ご回答がない場合は、監督機関に苦情を申し立てます。

敬具

${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    grupo: 'seguimiento',
    titulo: '監督機関への申立て',
    descripcion: '返事がない、または回答が不十分なときに、監督機関に提出する文章です。',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => '苦情申立て：データ保護に関する請求への未回答',
    cuerpo: (d) => `規則（EU）2016/679（GDPR）第77条に基づき、${o(d.entidad, '組織名')}に対する苦情を申し立てます。

事実関係

${numerar([
  d.brecha && `${d.fechaAviso ? `${fecha(d.fechaAviso)}、同組織は` : '同組織では、'}私の個人データに影響する可能性のある個人データ侵害${d.fechaAviso ? 'を公表しました' : 'が発生しました'}。`,
  `${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[請求した日]'}、同組織のデータ保護責任者に対し、GDPR第15条から第22条までの権利を行使する請求を送付しました。`,
  !d.plazoVigente && `GDPR第12条第3項が定める1か月の期間が過ぎましたが、十分な回答を受けていません。`,
])}

${d.brecha ? `同組織に対して私の請求に回答するよう求めるとともに、安全管理および通知に関する義務（GDPR第32条、第33条および第34条）を守っていたかどうかを調査するよう求めます。` : `同組織に対して、私の請求に回答するよう求めます。`}

請求の写しと、回答を受けている場合はその写しを添付します。

${o(d.nombre, '氏名')}`,
  },
]

export default plantillas
