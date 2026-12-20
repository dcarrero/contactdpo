import type { Legal } from '../../tipos'

/**
 * Reglas legales de las plantillas en este idioma (ver src/lib/marcos.ts):
 * - reglasUk: cambios para una entidad del Reino Unido (UK GDPR, Data Protection Act 2018, ICO).
 *   Deben encajar con el texto exacto de plantillas.ts: si cambias una plantilla, revisa estas reglas.
 * - sinLeyNacional: quita la ley nacional que citen las plantillas cuando la entidad es de otro país.
 * - frases: frases que se añaden antes de la despedida (`cierre`).
 */
const legal: Legal = {
  reglasUk: [
    [/Regulamento \(UE\) 2016\/679 \(RGPD\)/g, 'UK GDPR (Regulamento Geral sobre a Proteção de Dados do Reino Unido)'],
    [/\bRGPD\b/g, 'UK GDPR'],
    [/ à autoridade de controlo\b/g, ' ao ICO (Information Commissioner’s Office)'],
    [/\bda autoridade de controlo\b/g, 'do ICO (Information Commissioner’s Office)'],
    [/\ba autoridade de controlo\b/g, 'o ICO (Information Commissioner’s Office)'],
  ],
  sinLeyNacional: [],
  frases: {
    cierre: /\n\nCom os melhores cumprimentos,/,
    ukDesdeEee: (pais, ue) =>
      `Resido ${ue ? 'na União Europeia' : 'no Espaço Económico Europeu'} (${pais}). Se aí me oferecem os vossos bens ou serviços, o Regulamento (UE) 2016/679 também vos é aplicável (artigo 3.º, n.º 2), e, caso tenham designado um representante na União (artigo 27.º), peço que lhe transmitam este pedido.`,
    fueraDeEuropa:
      'Embora não estejam estabelecidos na União Europeia, o Regulamento (UE) 2016/679 é-vos aplicável se oferecerem bens ou serviços a pessoas que nela residem (artigo 3.º, n.º 2). Caso tenham designado um representante na União (artigo 27.º), peço que lhe transmitam este pedido.',
  },
}

export default legal
