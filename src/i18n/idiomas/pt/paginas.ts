import type { Paginas } from '../es/paginas'

const paginas: Paginas = {
  piePagina: {
    lema: 'Peça explicações a quem deixou escapar os seus dados pessoais, em qualquer país da União Europeia.',
    navegacion: 'Rodapé',
    proyecto: 'O projeto',
    fuentes: 'Fontes',
    participa: 'Participe',
    idioma: 'Idioma',
    autoridades: 'Autoridades da UE',
    codigo: 'Código-fonte',
    codigoPronto: 'Código-fonte (brevemente)',
    proponerDpd: 'Propor um e-mail de EPD',
    creado: 'Criado por',
    y: 'e',
    alojamiento: 'Colaboração em alojamento cloud privado com a Stackscale.',
    cookies: 'Este site não usa cookies, exceto os cookies técnicos estritamente necessários',
    cookiesEnlace: 'que o alojamento possa colocar',
    cookiesTitulo: 'Cookies',
    cookiesTexto:
      'Este site não coloca cookies próprios nem de terceiros, nem de publicidade nem de analítica. Só a rede que distribui e protege o site (Cloudflare) pode usar, em casos pontuais, um cookie técnico estritamente necessário para proteger o site contra ataques automatizados. Não serve para o identificar nem para o seguir, e por isso não lhe pedimos consentimento.',
  },

  manifiesto: {
    titulo: 'Manifesto',
    descripcion: 'Porque existe este site: perguntar pelos seus dados é um direito e não deveria exigir um advogado.',
    h1: 'Os seus dados, as suas respostas',
    entradilla:
      'Quando uma empresa perde os seus dados, o habitual é receber um e-mail genérico, ou nem isso. Tem direito a mais: a saber que dados, o que aconteceu e o que vão fazer. Este site existe para que exercer esse direito lhe leve cinco minutos.',
    principios: [
      ['Perguntar é um direito', 'O Regulamento Geral sobre a Proteção de Dados obriga a responder no prazo de um mês e gratuitamente. Não é um favor nem uma queixa: é a lei.'],
      ['Sem advogados nem formulários intermináveis', 'Modelos claros, com os artigos citados, que pode ler e alterar antes de enviar.'],
      ['Os seus dados não são o nosso negócio', 'Sem registo, sem publicidade e sem perfis: contamos visitas, não pessoas. O que escreve não sai do seu navegador.'],
      ['Fontes abertas e citadas', 'Cada violação de dados tem uma ligação para a sua fonte original e é apresentada no idioma em que foi publicada.'],
      ['Toda a Europa', 'O mesmo regulamento em todos os países da União. O site fala vários idiomas e quer falar mais.'],
      ['Código aberto', 'Qualquer pessoa pode verificar como funciona, copiá-lo ou melhorá-lo.'],
    ],
    cierre: 'Quantas mais pessoas perguntarem, mais caro sairá às entidades não proteger os dados.',
  },

  criterios: {
    titulo: 'Critérios',
    descripcion: 'De onde vêm as violações de dados e os e-mails dos EPD, como são apresentados e quem está por trás deste site.',
    h1: 'Critérios',
    entradilla: 'O que publicamos, de onde vem e com que limites.',
    secciones: [
      {
        id: 'fuentes',
        h2: 'De onde vêm as violações de dados',
        parrafos: [
          'ContactDPO: fichas próprias sobre casos, sobretudo em Espanha e França, escritas por nós a partir de comunicados oficiais e da imprensa, com ligação a cada fonte. Nunca usamos as listas de vítimas publicadas por criminosos. Quando existem, aparecem primeiro os artigos de opensecurity.es, revistacloud.com e cloudnews.tech, meios do mesmo responsável que este site.',
          'brechas.es: registo editorial de violações de dados que afetam pessoas em Espanha. Usamos apenas factos (entidade, data, tipos de dados e e-mail de proteção de dados) e ligações; o texto é nosso e citamos sempre a ficha original.',
          'Bonjour la fuite: registo colaborativo de violações de dados que afetam pessoas em França, com licença MIT. Usamos os seus dados e ligações; o texto é nosso e citamos sempre a ficha original.',
          'Have I Been Pwned: lista pública de fugas de dados de todo o mundo, com licença CC BY 4.0. Excluímos as que assinala como sensíveis, as listas de spam, as inventadas e as retiradas.',
          'As fontes são atualizadas sempre que é publicada uma nova versão do site.',
          'Nem estes projetos nem a ContactDPO são um canal oficial para notificar violações de dados: isso faz-se junto da autoridade de proteção de dados.',
        ],
      },
      {
        id: 'idioma',
        h2: 'Idioma dos textos',
        parrafos: [
          'Os textos do Have I Been Pwned são apresentados tal como publicados. Os restantes são escritos pela ContactDPO ou gerados automaticamente a partir dos factos de cada caso. Não são traduzidos e indica-se em que idioma estão. As páginas e os modelos estão traduzidos.',
        ],
      },
      {
        id: 'dpd',
        h2: 'E-mails dos EPD',
        parrafos: [
          'Um e-mail está «verificado» quando o vimos no site da própria entidade, normalmente na sua política de privacidade. Guardamos a ligação e a data.',
          'Se não o verificámos, mas a ficha do brechas.es o cita, apresentamo-lo indicando-o. Se não existir, o campo fica vazio para que o preencha.',
          'Os e-mails mudam: consulte a política de privacidade da entidade antes de enviar.',
        ],
      },
      {
        id: 'plantillas',
        h2: 'Modelos',
        parrafos: [
          'Baseiam-se no Regulamento (UE) 2016/679 e, em castelhano, na Lei Orgânica espanhola 3/2018. São meramente orientativos e não substituem o aconselhamento de um profissional do direito.',
          'Pode editar o texto antes de o enviar. A responsabilidade pelo que envia é sua.',
        ],
      },
      {
        id: 'errores',
        h2: 'Erros',
        parrafos: [
          'Se vir um dado incorreto, um e-mail que já não funciona ou um modelo que possa ser melhorado, diga-nos através da página Colaborar.',
        ],
      },
      {
        id: 'responsable',
        h2: 'Quem está por trás',
        parrafos: [
          'É um projeto pessoal e gratuito, sem patrocinadores nem publicidade. Não tem qualquer relação com as entidades que aparecem nem com as autoridades de proteção de dados.',
        ],
      },
    ],
  },

  colaborar: {
    titulo: 'Colaborar',
    descripcion: 'Como ajudar: e-mails de EPD, traduções, fontes de violações de dados, correções e código.',
    h1: 'Colabore',
    entradilla: 'O site melhora com cada e-mail verificado, cada tradução revista e cada erro corrigido.',
    secciones: [
      {
        id: 'dpd',
        h2: 'Proponha um e-mail de EPD',
        parrafos: [
          'Indique a entidade, o e-mail e o endereço da página da própria entidade onde aparece, normalmente a sua política de privacidade. Sem essa página não o podemos marcar como verificado.',
        ],
      },
      {
        id: 'traducir',
        h2: 'Traduza ou reveja um idioma',
        parrafos: [
          'Exceto o castelhano, o site foi traduzido com IA. As cartas precisam sobretudo da revisão de falantes nativos com conhecimentos de proteção de dados: são textos que as pessoas enviam a empresas e autoridades. Cada idioma está numa pasta do código, e o guia TRANSLATING.md explica como revê-lo ou acrescentar um novo.',
        ],
      },
      {
        id: 'fuentes',
        h2: 'Sugira uma fonte de violações de dados',
        parrafos: [
          'Procuramos registos públicos de violações de dados por entidade, com uma licença que permita reutilizá-los e um formato que possa ser lido de forma automática.',
        ],
      },
      {
        id: 'errores',
        h2: 'Corrija um erro',
        parrafos: [
          'Um e-mail que é devolvido, uma data errada, uma frase confusa: tudo conta. Inclua a fonte que o demonstra.',
        ],
      },
      {
        id: 'codigo',
        h2: 'Código-fonte',
        parrafos: ['O site é de código aberto, com licença MIT.'],
      },
    ],
    acceso: 'Por agora, o repositório é privado. Damos acesso a pessoas qualificadas que queiram colaborar em traduções, textos jurídicos ou código, depois de verificarmos que o contacto é real. Escreva-nos e diga-nos quem é, em que quer ajudar e o seu nome de utilizador do GitHub.',
    contacto: 'Escrever ao autor',
    repositorio: 'Ver o repositório',
  },

  avisoCompleto: {
    h2: 'O aviso que lhe enviaram está completo?',
    intro: 'Se a violação implicar um risco elevado para si, a entidade deve avisá-lo sem demora injustificada e em linguagem clara (artigo 34.º do RGPD). Compare a mensagem com esta lista.',
    debe: 'O RGPD obriga a dizer',
    obligatorio: [
      'O que aconteceu: a natureza da violação.',
      'A quem perguntar: o contacto do EPD ou de outro ponto de contacto.',
      'Quais são as consequências prováveis.',
      'Que medidas tomaram ou vão tomar para a resolver e reduzir os danos.',
    ],
    ademas: 'A autoridade espanhola pede ainda',
    recomendado: [
      'Quando aconteceu.',
      'Que dados pessoais foram afetados.',
      'O que pode fazer para se proteger.',
    ],
    cierre: 'Se faltar alguma coisa, peça-a: a carta sobre uma violação deste site pergunta por quase todos estes pontos. Segundo a autoridade espanhola, um aviso incompleto pode ser considerado como não realizado, por isso guarde-o caso precise de reclamar. Se não houver um risco elevado, podem não ser obrigados a avisá-lo, mas pode perguntar na mesma.',
    enlace: 'Foi avisado? Verifique se a mensagem está completa',
  },

  filtro: {
    nav: 'Filtrar por país',
    todos: 'Todos os países',
    buscar: 'Procurar país',
    ninguno: 'Nenhum país corresponde',
    brechas: 'Violações',
    empresas: 'Organizações',
    anios: 'Todos os anos',
    riesgos: 'Todos os níveis de risco',
    notaRiesgo: 'O risco é indicativo e depende do dado mais delicado de cada caso: muito alto com dados de saúde ou outros especialmente protegidos, ou cartões completos; alto com números de identificação, contas bancárias ou palavras-passe; médio com dados de contacto; baixo se for só o e-mail. Se a fonte já indicar um risco, mostramos o dela. Não diz quantas pessoas são afetadas.',
    mas: 'Mostrar mais',
    filtros: 'Filtros',
    limpiar: 'Limpar filtros',
    nada: 'Nada corresponde a estes filtros.',
    nota: 'O país vem da ficha ou do endereço web da entidade. As violações sem um país claro estão em «Todos os países».',
  },

  paginacion: {
    anterior: 'Anterior',
    siguiente: 'Seguinte',
    pagina: (n: number, total: number) => `Página ${n} de ${total}`,
    titulo: (n: number) => `Violações de dados recentes, página ${n}`,
    nav: 'Paginação',
  },

  ico: {
    nombre: 'ICO (Reino Unido)',
    titulo: 'Notificações ao ICO',
    texto: (n: number) => `Esta entidade notificou ${n === 1 ? 'um incidente de cibersegurança' : `${n} incidentes de cibersegurança`} com dados pessoais ao ICO, a autoridade de proteção de dados do Reino Unido.`,
    aviso: 'O ICO só publica a entidade, o setor e as datas: não diz que dados foram afetados nem quantas pessoas. O facto de ter sido notificado não significa que tenha sido grave; pergunte ao EPD se o afeta.',
    uk: 'No Reino Unido aplica-se o UK GDPR, com os mesmos direitos que o RGPD. Se não responderem, a reclamação é apresentada junto do ICO.',
    recibida: 'Notificado',
    cerrada: 'Encerrado pelo ICO',
    decision: 'Decisão',
    ref: 'Processo',
    sector: 'Setor',
    licencia: 'Contém informação do setor público licenciada ao abrigo da Open Government Licence v3.0.',
    noEncontrada: 'Não encontrámos esta entidade nos dados do ICO.',
    criterio: 'ICO (Reino Unido): casos de violações de dados que as organizações notificam à autoridade britânica, publicados trimestralmente com licença Open Government Licence v3.0. Só usamos os assinalados como incidente de cibersegurança e agrupamo-los por entidade. Não incluem descrição nem tipos de dados.',
  },

  marco: {
    avisoSuspendida: 'Aviso: quando verificámos, esta autoridade tinha suspendido temporariamente a apresentação de reclamações. Consulte a sua página.',
    avisoLander: (enlace: string) => `Na Alemanha, as empresas privadas são da competência da autoridade de cada estado federado: ${enlace}.`,
    listaLander: 'lista das autoridades dos Länder',
    idioma: 'Idioma da carta',
    idiomaAyuda: 'Por predefinição, o do site. Altere-o se a entidade estiver noutro país.',
    entidad: 'Onde está a entidade?',
    entidadAyuda: 'Determina que lei a carta cita. Se não souber, cita-se apenas o RGPD, que é válido em toda a UE.',
    residencia: 'Onde vive?',
    residenciaAyuda: 'Determina junto de que autoridade pode reclamar se não lhe responderem: pode sempre fazê-lo no seu país, mesmo que a entidade esteja noutro.',
    noSe: 'Não sei',
    elige: 'Escolha o seu país',
    ue: 'União Europeia',
    eee: 'Espaço Económico Europeu',
    otros: 'Outros',
    fuera: 'Fora da Europa',
    autoridadDe: (enlace: string) => `Copie-o para a sua reclamação junto da sua autoridade de proteção de dados: ${enlace}. Anexe o seu pedido e a prova de que o enviou.`,
    tambienIco: (enlace: string) => `Como a entidade está no Reino Unido, também pode reclamar junto do ${enlace}.`,
    autonomicas: (lista: string) => `Contra um organismo público regional ou local da Andaluzia, da Catalunha ou do País Basco, a reclamação é apresentada à autoridade dessa região e não à AEPD: ${lista}.`,
    fueraAyuda: 'Se vive fora da Europa, pode reclamar junto da autoridade do país onde está a entidade ou do país onde ocorreu a infração.',
  },

  blf: {
    volumen: 'Afetados',
    subcontratista: 'Através de',
    reivindicada: 'Reivindicada por quem diz ter os dados; a entidade não a confirmou.',
    sensibles: 'Inclui categorias especiais de dados (art. 9.º do RGPD): saúde, opiniões, origem…',
  },

  requisitos: {
    h2: 'Requisitos de algumas autoridades',
    intro:
      'Cada autoridade tem o seu próprio procedimento. Verificámos estas diferenças em 20 de dezembro de 2026; consulte sempre a página da sua antes de reclamar.',
    lista: [
      ['Hungria, Polónia e Bulgária', 'para reclamar pela Internet, exigem identificação ou assinatura eletrónica do respetivo país. Sem ela, é preciso usar outra via, como o correio postal: consulte a sua página.'],
      ['Letónia, Eslovénia, Roménia e Alemanha', 'não têm formulário web. Reclama-se com um documento descarregável, por correio eletrónico ou postal, ou com um PDF.'],
      ['Alemanha', 'as empresas privadas são da competência da autoridade de cada estado federado (Land), não da federal.'],
      ['Suécia', 'exige que se tenha pedido primeiro à entidade e esperado um mês, como faz este site.'],
      ['Bélgica', 'quando verificámos, tinha suspendido temporariamente a apresentação de queixas.'],
    ],
  },

  traduccion: {
    aviso: 'Esta tradução foi feita com IA e aguarda revisão por um falante nativo.',
    revisar: 'Ajude a revê-la',
    todos: 'Todos os idiomas',
  },
}

export default paginas
