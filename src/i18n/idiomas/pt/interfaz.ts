/** Textos de la interfaz: menús, portada, ficha, formulario… */
import { formatoFecha } from '../../comun'
import type { Interfaz } from '../es/interfaz'
import plantillas, { fecha, locale } from './plantillas'

const pt: Interfaz = {
  codigo: 'pt',
  nombre: 'Português',
  locale,
  fecha,
  fechaCorta: (iso: string) => formatoFecha(locale, iso, 'corta'),
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  /** Qué hace la web, en este idioma; la marca (ContactDPO) es la misma en todos. */
  descriptor: 'Reclamações ao EPD',
  saltar: 'Saltar para o conteúdo',
  inicio: 'início',
  idioma: 'Idioma',
  nav: { escribir: 'Escrever a um EPD', como: 'Como funciona', privacidad: 'Privacidade' },
  pie: {
    lema: 'Gratuito, sem registo e sem guardar o que escreve.',
    fuentes: 'Fontes das violações de dados',
    aviso: 'Antes de enviar uma reclamação, certifique-se de que a pode apresentar no seu caso. Este site não presta aconselhamento jurídico nem recomenda qualquer envio: apenas sugere o que poderia fazer se for aplicável ao seu caso.',
  },

  portada: {
    titulo: 'ContactDPO: peça explicações sobre os seus dados divulgados',
    antetitulo: 'Gratuito · Sem registo · Sem guardar os seus dados',
    lema: 'Pergunte a quem deixou escapar os seus dados o que aconteceu com eles.',
    entradilla:
      'Procure a entidade, preencha os seus dados e preparamos a carta para o seu Encarregado da Proteção de Dados, com a lei citada. É o próprio a enviá-la, a partir do seu e-mail.',
    buscar: 'Empresa ou organismo',
    buscarAyuda: (total: string, conBrechasEs: boolean, conBonjour: boolean) =>
      `Entre ${total} violações de dados de fontes próprias, empresas e meios de comunicação, do ${conBrechasEs ? 'brechas.es, do ' : ''}${conBonjour ? 'Bonjour la fuite, do ' : ''}Have I Been Pwned e do ICO britânico. O que escreve não sai do seu navegador.`,
    sinResultados: 'Não encontrámos essa entidade. Pode escrever na mesma ao seu EPD com o modelo geral.',
    escribirSinBrecha: 'Escrever a qualquer entidade',
    resultados: (n: number) => (n ? `${n} ${n === 1 ? 'resultado' : 'resultados'}` : 'Sem resultados'),
    conDpd: 'Com e-mail do EPD',
    recientes: 'Violações de dados recentes',
    noEsta: 'Não encontra a sua? Escreva a qualquer entidade →',
  },

  pasos: {
    titulo: 'Como funciona',
    lista: [
      { t: 'Procure a entidade', d: 'A empresa ou organismo que sofreu a violação de dados ou que tem os seus dados.' },
      { t: 'Escolha e preencha', d: 'Reclamação, acesso, apagamento ou lembrete. Vê a carta enquanto escreve.' },
      { t: 'Envie-a', d: 'Abre-se no seu e-mail, já dirigida ao EPD. Têm um mês para responder.' },
    ],
  },

  ficha: {
    titulo: (entidad: string) => `Violação de dados de ${entidad}: reclame junto do seu EPD`,
    descripcion: (entidad: string, f: string) =>
      `O que se sabe sobre a violação de dados de ${entidad} de ${fecha(f)} e como perguntar ao seu Encarregado da Proteção de Dados se é afetado.`,
    volver: 'Procurar outra entidade',
    antetitulo: 'Violação de dados',
    aviso: 'Aviso',
    publicada: 'Publicada',
    incidente: 'Incidente',
    cuentas: 'Contas afetadas',
    riesgo: 'Risco',
    riesgos: { 'muy-alto': 'Muito elevado', alto: 'Elevado', medio: 'Médio', bajo: 'Baixo' },
    dpd: 'EPD',
    dpdOk: 'E-mail verificado',
    dpdFuente: 'E-mail indicado pelo brechas.es',
    dpdNo: 'E-mail por localizar',
    dpdDerechos: 'E-mail para exercer direitos',
    dpdPostal: 'Apenas por correio postal',
    pendiente: 'Alcance por confirmar: a entidade ainda não esclareceu que dados foram afetados.',
    esperar: 'Por agora não faz sentido enviar a reclamação por violação de dados: a entidade pode ainda não saber se é afetado. Espere que o esclareça ou que o avise.',
    noVerificada: 'O Have I Been Pwned não conseguiu verificar esta violação de dados.',
    quePaso: 'O que aconteceu',
    datos: 'Que dados foram afetados',
    respuesta: 'O que fez a entidade',
    consejo: 'O que pode fazer',
    fuentes: 'Fontes',
    fichaDe: 'Ficha de',
    textoEn: (idioma: string) => `Texto em ${idioma}, tal como é publicado pela fonte.`,
    /** Fichas escritas por nosotros. */
    textoPropio: (idioma: string, revisado: string) => `Texto em ${idioma}, escrito pela ContactDPO a partir das fontes citadas. Última revisão: ${revisado}.`,
    textoGenerado: (idioma: string, fuente: string) => `Texto em ${idioma}, gerado pela ContactDPO a partir dos factos registados por ${fuente}.`,
  },

  escribir: {
    titulo: 'Escreva ao EPD de qualquer entidade',
    descripcion:
      'Modelos para exercer os seus direitos de proteção de dados junto de qualquer empresa ou organismo, mesmo que não conste do nosso registo de violações de dados.',
    antetitulo: 'Os seus direitos',
    entradilla:
      'Mesmo que não haja uma violação de dados, tem o direito de saber que dados seus uma empresa ou organismo guarda, para que os usa, e de pedir que os apague.',
  },

  generador: {
    titulo: 'Prepare a sua carta',
    privacidad: 'O que escreve não sai do seu navegador: a mensagem abre-se no seu programa de e-mail.',
    paso1: 'O que quer pedir?',
    grupos: { inicial: 'Primeiro pedido', seguimiento: 'Se não lhe responderam' },
    paso2: 'A quem se dirige?',
    paso2Autoridad: 'Contra quem reclama?',
    paso3: 'Os seus dados',
    paso3Ayuda: 'Servem para a entidade o identificar. Não são guardados em lado nenhum.',
    paso4: 'Reveja e envie',
    obligatorio: 'obrigatório',
    paraEnviar: 'para a enviar por e-mail',
    campos: {
      nombre: 'Nome completo',
      correo: 'O seu e-mail',
      documento: 'N.º do documento de identificação',
      telefono: 'Telefone',
      entidad: 'Entidade',
      fechaAviso: 'Data do aviso da violação de dados',
      fechaSolicitud: 'Quando enviou o seu pedido',
    },
    ejemplos: { nombre: 'Nome Apelido', correo: 'o.seu@email.pt', dpd: 'epd@empresa.pt', documento: '', telefono: '' },
    cambiarEntidad: 'Mudar de entidade',
    correoDpd: 'E-mail do EPD',
    dpdComprobado: (enlace: string) => `Verificado em ${enlace}. Confirme que continua a ser este.`,
    dpdPolitica: 'a sua política de privacidade',
    dpdDeBrechas: 'Indicado na ficha do brechas.es. Confirme-o na política de privacidade da entidade.',
    dpdAyuda: 'Encontra-o na política de privacidade do site da entidade. Costuma começar por «epd», «dpo», «privacidade» ou «protecaodados».',
    derechosAyuda: 'É o endereço que a entidade indica para exercer direitos, não o do seu EPD.',
    postalTitulo: 'Endereço postal do EPD',
    postalAyuda: 'Não encontrámos um e-mail do EPD. Imprima a carta, assine-a e envie-a por correio registado. Guarde o comprovativo.',
    buscarDpd: 'Procurar a política de privacidade',
    buscarDpdConsulta: (entidad: string) => `${entidad} política de privacidade encarregado da proteção de dados`,
    otraPestana: '(abre-se noutro separador)',
    errorCorreo: 'Não parece um e-mail válido. Confirme que tem @ e um domínio.',
    errorDocumento: 'A letra não corresponde ao número. Verifique-o.',
    ayudaCorreo: 'O mesmo com que a entidade o conhece: assim podem localizá-lo sem lhe pedir um documento de identificação.',
    ayudaDocumento: 'Só se a entidade não o puder identificar de outra forma. Não envie cópia do documento, a menos que lha peçam com um motivo.',
    opcionales: 'Acrescentar documento de identificação ou telefone',
    opcional: '(opcional)',
    para: 'Para',
    asunto: 'Assunto',
    mensaje: 'Mensagem',
    sinDpd: '[e-mail do EPD]',
    abrirCorreo: 'Abrir no meu e-mail',
    copiar: 'Copiar',
    copiarDpd: 'Copiar o e-mail do EPD',
    copiarAsunto: 'Copiar o assunto',
    copiarMensaje: 'Copiar mensagem',
    copiado: 'Copiado',
    largo: 'A mensagem é demasiado longa para o seu programa de e-mail. Ao abri-lo, copiamos o texto: cole-o no corpo da mensagem.',
    sinCorreo: 'O e-mail não abre ou o texto aparece cortado? Copie o destinatário, o assunto e a mensagem e cole-os num novo e-mail.',
    sinJs: 'A pesquisa e o formulário precisam de JavaScript, porque a carta é preparada no seu navegador.',
    falta: (cosas: string[]) => `Falta ${cosas.join(', ').replace(/, ([^,]*)$/, ' e $1')}.`,
    faltas: {
      entidad: 'o nome da entidade',
      dpd: 'o e-mail do EPD',
      nombre: 'o seu nome',
      correo: 'o seu e-mail',
      fechaSolicitud: 'a data do seu pedido',
    },
    plazoVigente: (hasta: string) => `Ainda não passou um mês desde o seu pedido. Espere pelo fim do prazo, a não ser que já tenha recebido uma resposta insuficiente. Data-limite: ${hasta}.`,
    listoEnviar: 'Pronto para enviar.',
    listoCopiar: 'Pronto para copiar.',
    listoImprimir: 'Pronta para imprimir e enviar por correio postal.',
    autoridad: (enlace: string) => `Copie-o e cole-o na reclamação da ${enlace}. Anexe o seu pedido e a prova de que o enviou.`,
    autoridadGenerica: 'Copie-o e apresente-o à autoridade de proteção de dados do seu país.',
    autoridadesUe: 'Lista das autoridades da UE',
    plazo: 'Têm um mês para responder.',
    plazoTexto: 'Guarde uma cópia do e-mail enviado: vai precisar dela se tiver de reclamar junto da autoridade.',
    imprimir: 'Imprimir ou guardar em PDF',
    recordar: 'Lembrar-me daqui a um mês',
    recordarAyuda: 'Descarrega um evento para o seu calendário. Contém apenas o nome da entidade e a ligação para esta página.',
    recordarTitulo: (entidad: string) => `Verificar se ${entidad || 'a entidade'} respondeu ao meu pedido`,
    recordarTexto: 'Se não tiverem respondido, envie o lembrete ou apresente uma reclamação junto da autoridade de controlo:',
    recordarArchivo: 'lembrete-epd.ics',
    impresoFecha: 'Data',
    textoEscrito: 'Texto da carta',
  },

  privacidad: {
    titulo: 'Privacidade',
    descripcion: 'Que dados trata este site: nenhum dos que escreve.',
    h1: 'Não guardamos o que escreve',
    entradilla:
      'Este site é um conjunto de páginas estáticas. Os modelos são preenchidos no seu navegador e não são enviados para nenhum servidor nosso.',
    h2a: 'O que acontece aos seus dados',
    puntos: [
      'O botão «Abrir no meu e-mail» passa o texto para o seu próprio programa de e-mail. É o próprio que decide se o envia.',
      'Não há contas, formulários que sejam enviados nem base de dados.',
      'Não usamos cookies nem guardamos nada no seu navegador.',
      'Não há analítica nem scripts de terceiros. Os tipos de letra são servidos a partir deste mesmo site.',
      'A pesquisa descarrega um índice de violações de dados e filtra-o no seu equipamento: o que escreve não sai dele.',
      'O lembrete de calendário é criado no seu navegador e contém apenas o nome da entidade e a ligação para a página.',
    ],
    h2b: 'O que fica registado',
    parrafos: [
      'Para lhe entregar as páginas e protegê-las de ataques, o seu endereço IP e outros dados técnicos do pedido passam pela Cloudflare, que distribui o site, e pelo nosso servidor. O nosso servidor está alojado na Stackscale. No nosso servidor não guardamos um registo de visitas. A Cloudflare pode conservar esses dados durante um período limitado, de acordo com a sua política de privacidade.',
      'O seu navegador pode oferecer-se para preencher automaticamente o seu nome ou o seu e-mail: é uma função dele, e esses dados ficam no seu equipamento.',
    ],
    h2c: 'Responsável e direitos',
    responsable: 'Responsável por este site:',
    derechos: [
      'A base jurídica é o interesse legítimo em disponibilizar o site e mantê-lo seguro (artigo 6.º, n.º 1, alínea f), do RGPD). A Cloudflare é uma empresa dos Estados Unidos, pelo que esses dados podem ser tratados fora do Espaço Económico Europeu, com as garantias exigidas pelo RGPD.',
      'Pode exercer os seus direitos de acesso, apagamento, oposição e os restantes direitos previstos no RGPD escrevendo ao responsável, e também reclamar junto da sua autoridade de proteção de dados. Como não guardamos o que escreve, normalmente não temos dados que o identifiquem.',
      'As fichas contêm informação pública sobre entidades. Se alguma mostrar um dado pessoal seu, escreva-nos e analisaremos o caso.',
      'Se nos escrever, usamos o seu e-mail e o que nos contar apenas para lhe responder e tratar do seu pedido.',
    ],
  },

  como: {
    titulo: 'Como reclamar junto do EPD após uma violação de dados',
    descripcion:
      'O que é o Encarregado da Proteção de Dados, o que lhe pode pedir após uma violação de dados, quanto tempo tem para responder e o que fazer se não responder.',
    h1: 'Como reclamar junto do EPD após uma violação de dados',
    entradilla:
      'Se uma entidade perdeu o controlo dos seus dados, tem o direito de saber o que aconteceu com eles. O Regulamento Geral sobre a Proteção de Dados (RGPD) aplica-se da mesma forma em toda a União Europeia.',
    quien: 'Quem é o EPD?',
    quienTexto:
      'O Encarregado da Proteção de Dados (EPD) controla a forma como a entidade trata os dados pessoais e atende quem exerce os seus direitos. Os organismos públicos e muitas empresas são obrigados a designar um e a publicar os seus contactos (artigos 37.º a 39.º do RGPD). Costuma constar da política de privacidade.',
    que: 'O que pode pedir',
    queLista: [
      ['Acesso', ' (art. 15.º): uma cópia dos seus dados, para que são usados e com quem são partilhados.'],
      ['Informação sobre a violação de dados', ': se o afeta, que dados e que medidas foram tomadas. Se a violação implicar um elevado risco, devem comunicá-la a si (art. 34.º).'],
      ['Apagamento', ' (art. 17.º): que apaguem os seus dados se já não tiverem motivo para os conservar.'],
    ],
    plazos: 'Prazos',
    plazosTexto:
      'A entidade deve responder no prazo de um mês. Pode prorrogá-lo por mais dois meses se o justificar e lho comunicar dentro do primeiro mês (art. 12.º, n.º 3). A resposta é gratuita.',
    noContesta: 'Se não responder',
    noContestaTexto:
      'Envie um lembrete e, se continuar sem resposta, apresente uma reclamação junto da autoridade de controlo do seu país (art. 77.º). Anexe o seu pedido e a prova de que o enviou.',
    autoridadPais: 'Em Espanha, é a',
    boton: 'Procurar uma entidade',
  },

  noEncontrada: { titulo: 'Página não encontrada', h1: 'Esta página não existe', volver: 'Voltar à pesquisa' },
}

export default pt
