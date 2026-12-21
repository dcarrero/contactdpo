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
}

export default casos
