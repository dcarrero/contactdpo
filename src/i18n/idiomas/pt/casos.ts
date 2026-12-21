import type { Casos } from '../es/casos'

const casos: Casos = {
  proveedores: {
    titulo: 'Fornecedores atacados',
    lema: 'Por vezes, o ataque não é à empresa que conhece, mas a outra que trabalha para ela.',
    de: 'Afetadas através de {x}',
    texto: 'Se lidou com alguma destas entidades, os seus dados podem ter saído dos sistemas de {x}, mesmo que esse nome não lhe diga nada. Pode tratar-se de mais do que um ataque.',
    quien: 'A quem escrever? Normalmente, à entidade com quem lidou: foi ela que contratou o serviço e é ela que lhe deve responder.',
    ficha: 'Ficha de {x}',
    otros: 'Outros fornecedores',
  },
  estados: {
    estado: 'Estado',
    confirmada: 'Confirmada',
    pendiente: 'Por confirmar',
    anunciada: 'Anunciada pelo atacante',
    todos: 'Todos os estados',
    nota: '«Confirmada» significa que foi referida pela entidade, por uma autoridade, pela imprensa ou pelo registo de origem. «Anunciada pelo atacante», que a entidade não a confirmou.',
  },
  consulta: {
    titulo: 'Faz sentido escrever já?',
    ayuda: 'Três perguntas para o orientar. Não guardamos as suas respostas.',
    p1: 'É ou foi cliente, utilizador ou trabalhador desta entidade?',
    p2: 'A entidade avisou-o ou confirmou que dados foram afetados?',
    p3: 'Já lhe escreveu?',
    si: 'Sim',
    no: 'Não',
    inicio: 'Responda e sugerimos o passo seguinte. A decisão é sua.',
    ajeno: 'Se nunca teve relação com a entidade, pode não ser afetado. Se recebeu um aviso, verifique primeiro se é autêntico.',
    puedes: 'Pode perguntar-lhe se é afetado e com que dados. Reveja bem a carta antes de a enviar.',
    escrito: 'Se passou um mês sem resposta, pode enviar um lembrete ou recorrer à autoridade de proteção de dados.',
  },
  queHacer: {
    titulo: 'O que fazer com cada tipo de dados',
    lema: 'Assinale os dados indicados no aviso e veja o que fazer primeiro. Não guardamos o que assinala.',
    pregunta: 'Que dados seus foram expostos?',
    despues: 'Quer perguntar à entidade? Procure-a e veja se faz sentido escrever já.',
    datos: {
      clave: { nombre: 'Palavra-passe', primero: 'Altere-a nesse serviço e em todos os outros onde a usa.', luego: 'Depois, ative a verificação em dois passos.' },
      tarjeta: { nombre: 'Cartão bancário', primero: 'Avise o seu banco e pergunte se deve cancelá-lo.', luego: 'Verifique os movimentos e conteste logo que possível os que não reconhece.' },
      banco: { nombre: 'Conta bancária', primero: 'Avise o seu banco de que o seu número de conta foi exposto e verifique os movimentos.', luego: 'Conteste junto do seu banco os que não autorizou.' },
      documento: { nombre: 'Documento de identificação ou Segurança Social', primero: 'Esteja atento a contratos ou créditos em seu nome que não pediu.', luego: 'Se foi exposta uma cópia, pergunte à polícia se deve comunicá-lo e renovar o documento. Se alguém usar a sua identidade, apresente queixa.' },
      salud: { nombre: 'Dados de saúde', primero: 'Desconfie de quem os mencione para lhe pedir dinheiro ou mais dados.', luego: 'Mesmo que conheça pormenores reais, pode ser uma burla.' },
      contacto: { nombre: 'Telefone, e-mail ou morada', primero: 'Desconfie de chamadas e mensagens que citem o caso para lhe pedir palavras-passe ou pagamentos.', luego: 'Aceda diretamente ao site oficial, não pela ligação que lhe enviarem.' },
    },
  },
  baja: {
    titulo: 'Já não é cliente?',
    texto: 'Pode pedir que apaguem os dados sobre si de que já não precisam. Assim haverá menos a perder se voltar a acontecer.',
    retener: 'Podem guardar o que a lei os obriga a conservar, como as faturas, mas têm de lhe dizer o quê e porquê.',
    bloqueo: 'Em Espanha, o que tenham de guardar por lei, como as faturas, tem de ficar bloqueado para não ser usado para outros fins.',
    cliente: 'Se ainda for cliente, terá primeiro de cancelar a conta ou o contrato.',
    consejo: 'Escreva a partir do e-mail com que o conhecem e não anexe o documento de identificação se não lho pedirem com um motivo.',
    modelo: '{x}: modelo oficial',
    web: '{x}: site oficial',
  },
  correccion: {
    titulo: 'Há algo errado nesta ficha?',
    texto: 'Pode escrever-nos, embora atualizemos as fichas com o que publica a entidade afetada, os sites que acompanham as fugas de dados e a comunicação social. Se no futuro fizermos de outra forma, avisaremos aqui.',
    entidad: 'Se representa a entidade, o mais útil é publicar um comunicado: incluiremos a ligação junto das outras fontes.',
    escribir: 'Escrever à ContactDPO',
    asunto: 'Ficha de {x}',
  },
}

export default casos
