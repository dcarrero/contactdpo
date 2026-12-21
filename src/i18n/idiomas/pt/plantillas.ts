import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'
import { formatoFecha } from '../../comun'

export const locale = 'pt-PT'
export const fecha = (iso: string) => formatoFecha(locale, iso)
const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

/** Bloco de identificação no fim. O documento e o telefone só aparecem se forem preenchidos. */
const firma = (d: Datos) =>
  [
    o(d.nombre, 'nome completo'),
    d.documento.trim() && `Documento de identificação: ${d.documento.trim()}`,
    o(d.correo, 'o seu e-mail'),
    d.telefono.trim() && `Telefone: ${d.telefono.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

const destinatario = (d: Datos) =>
  `Ao cuidado do Encarregado da Proteção de Dados de ${o(d.entidad, 'entidade')}:`

const contexto = (d: Datos) =>
  d.fechaAviso
    ? `relativamente à violação de dados pessoais comunicada em ${fecha(d.fechaAviso)}`
    : 'relativamente à violação de dados pessoais que afeta a vossa entidade'

/**
 * Plantillas en portugués (Portugal) para cualquier país de la UE: citan solo el RGPD, sin leyes nacionales.
 * Pendientes de revisión por una persona nativa con conocimientos de protección de datos.
 */
const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: 'Reclamação por uma violação de dados',
    descripcion: 'Que dados seus foram afetados e o que a entidade fez.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `Reclamação por violação de dados pessoais - ${o(d.nombre, 'nome')}`,
    cuerpo: (d) => `${destinatario(d)}

Dirijo-me a V. Ex.as na qualidade de possível pessoa afetada, ${contexto(d)}.

Ao abrigo dos artigos 15.º, 33.º e 34.º do Regulamento (UE) 2016/679 (RGPD), solicito que, no prazo de um mês, me informem por escrito sobre:

1. Quando ocorreu a violação, em que consistiu e quando tiveram conhecimento dela.
2. Se a violação afetou os meus dados pessoais e, em caso afirmativo, que dados concretos foram comprometidos.
3. Se entre eles se encontram credenciais de acesso e, em caso afirmativo, de que forma estavam protegidas as palavras-passe.
4. A data em que notificaram a violação à autoridade de controlo e a respetiva referência, se existir.
5. As consequências prováveis para mim e o que me recomendam fazer para me proteger.
6. As medidas adotadas para conter a violação e reduzir os riscos de usurpação de identidade, fraude ou phishing.
7. Se as credenciais ou os identificadores afetados foram bloqueados ou renovados.
8. Uma cópia dos dados pessoais que tratam a meu respeito, nos termos do artigo 15.º, n.º 3, do RGPD.

Reservo-me o direito de apresentar reclamação junto da autoridade de controlo e de exigir a indemnização que possa ser devida nos termos do artigo 82.º do RGPD.

Podem identificar-me através deste endereço de correio eletrónico, que é o que consta da minha relação convosco. Caso necessitem de algum dado adicional para me localizar, peço que me indiquem qual.

Com os melhores cumprimentos,
${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: 'Direito de acesso',
    descripcion: 'Uma cópia dos seus dados, para que são usados e com quem são partilhados.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Exercício do direito de acesso (artigo 15.º do RGPD) - ${o(d.nombre, 'nome')}`,
    cuerpo: (d) => `${destinatario(d)}

Nos termos do artigo 15.º do Regulamento (UE) 2016/679 (RGPD), solicito que, gratuitamente e no prazo de um mês, me facultem:

1. A confirmação de que tratam ou não dados pessoais que me digam respeito.
2. Uma cópia desses dados.
3. As finalidades do tratamento e as categorias de dados tratados.
4. Os destinatários a quem os dados foram ou serão divulgados, em especial fora da União Europeia.
5. O prazo previsto de conservação ou, se tal não for possível, os critérios usados para fixar esse prazo.
6. A origem dos dados, se não tiverem sido recolhidos junto de mim.
7. A existência de decisões automatizadas, incluindo a definição de perfis, e a lógica subjacente.

Podem identificar-me através deste endereço de correio eletrónico. Caso necessitem de algum dado adicional, peço que me indiquem qual.

Com os melhores cumprimentos,
${firma(d)}`,
  },
  {
    tipo: 'supresion',
    grupo: 'inicial',
    titulo: 'Direito ao apagamento',
    descripcion: 'Que apaguem os seus dados se já não tiverem motivo para os conservar.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Exercício do direito ao apagamento (artigo 17.º do RGPD) - ${o(d.nombre, 'nome')}`,
    cuerpo: (d) => `${destinatario(d)}

Nos termos do artigo 17.º do Regulamento (UE) 2016/679 (RGPD), solicito o apagamento dos dados pessoais que tratam a meu respeito, com exceção daqueles que estejam legalmente obrigados a conservar. Nesse caso, peço que me indiquem que dados conservam, a norma que o exige e durante quanto tempo.

Solicito ainda que comuniquem o apagamento aos destinatários a quem tenham transmitido os meus dados, nos termos do artigo 19.º do RGPD, e que me confirmem por escrito, no prazo de um mês, que o apagamento foi efetuado.

Com os melhores cumprimentos,
${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    grupo: 'seguimiento',
    titulo: 'Lembrete',
    descripcion: 'Passou um mês desde o seu pedido e não recebeu resposta.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `Pedido sem resposta dentro do prazo - ${o(d.nombre, 'nome')}`,
    cuerpo: (d) => `${destinatario(d)}

Em ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[data do seu pedido]'} enviei-vos um pedido relativo aos meus dados pessoais, ao qual não obtive resposta.

O artigo 12.º, n.º 3, do Regulamento (UE) 2016/679 (RGPD) estabelece que devem responder no prazo de um mês, prorrogável por mais dois meses se o justificarem e me informarem disso dentro do primeiro mês.

Peço que respondam com a maior brevidade possível. Caso contrário, apresentarei reclamação junto da autoridade de controlo.

Com os melhores cumprimentos,
${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    grupo: 'seguimiento',
    titulo: 'Reclamar junto da autoridade',
    descripcion: 'Texto para a autoridade de controlo se continuarem sem responder ou a resposta não for suficiente.',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => 'Reclamação por falta de resposta ao exercício de direitos',
    cuerpo: (d) => `Apresento reclamação contra ${o(d.entidad, 'entidade')} nos termos do artigo 77.º do Regulamento (UE) 2016/679 (RGPD).

Factos:

${numerar([
  d.brecha && `${d.fechaAviso ? `Em ${fecha(d.fechaAviso)}, a entidade comunicou` : 'A entidade sofreu'} uma violação de segurança que pode afetar os meus dados pessoais.`,
  `Em ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[data do seu pedido]'}, apresentei ao seu Encarregado da Proteção de Dados um pedido de exercício dos meus direitos, nos termos dos artigos 15.º a 22.º do RGPD.`,
  !d.plazoVigente && `Decorreu o prazo de um mês previsto no artigo 12.º, n.º 3, do RGPD sem que tenha obtido uma resposta completa.`,
])}

${d.brecha ? `Solicito que a entidade seja instada a responder ao meu pedido e que se investigue se cumpriu as suas obrigações de segurança e de notificação (artigos 32.º, 33.º e 34.º do RGPD).` : `Solicito que a entidade seja instada a responder ao meu pedido.`}

Junto cópia do meu pedido e, se for o caso, da resposta recebida.

${o(d.nombre, 'nome completo')}`,
  },
]

export default plantillas
