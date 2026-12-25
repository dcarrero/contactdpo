import type { Legal } from '../../tipos'
import japon from './japon'

/** Reglas legales de las cartas que citan el RGPD (ver src/lib/marcos.ts). Las de la ley japonesa están en japon.ts. */
const legal: Legal = {
  reglasUk: [
    [/規則（EU）2016\/679（GDPR）/g, '英国一般データ保護規則（UK GDPR）'],
    [/(?<!UK )GDPR/g, 'UK GDPR'],
    [/監督機関/g, '英国情報コミッショナー事務局（ICO）'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\n敬具/,
    ukDesdeEee: (pais, ue) =>
      `私は${ue ? '欧州連合（EU）' : '欧州経済領域（EEA）'}内の${pais}に居住しています。貴組織が同地域にいる私に商品またはサービスを提供している場合、規則（EU）2016/679も適用されます（第3条第2項）。EU域内の代理人を選任している場合は（第27条）、本請求を代理人にも転送してください。`,
    fueraDeEuropa:
      '貴組織がEU域内に拠点を持たない場合でも、EU域内にいる人に商品またはサービスを提供しているときは、規則（EU）2016/679が適用されます（第3条第2項）。EU域内の代理人を選任している場合は（第27条）、本請求を代理人にも転送してください。',
  },
  japon,
}

export default legal
