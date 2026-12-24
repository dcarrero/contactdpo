import type { Guias } from '../es/guias'

const guias: Guias = {
  guias: {
    titulo: 'Guias',
    lema: 'Respostas curtas ao que mais preocupa depois de uma violação de dados.',
    todas: 'Todos os guias',
    otras: 'Outros guias',
    fuentes: 'Em que nos baseamos',
    lista: {
      documento: {
        ruta: 'o-meu-documento-de-identificacao-foi-exposto',
        titulo: 'O meu documento de identificação foi exposto: o que faço',
        lema: 'Com uma cópia do documento é mais fácil fazerem-se passar por si do que só com o número. Eis o que convém vigiar.',
        partes: [
          { t: 'Saiba o que foi exposto', p: ['Pergunte à entidade se saiu só o número ou também uma fotografia ou cópia do documento.'] },
          { t: 'Vigie o que é feito em seu nome', p: ['Verifique as suas contas e desconfie de cartas, faturas ou avisos de dívida que não reconheça.', 'Peça às centrais de crédito e aos registos de devedores do seu país os dados que têm sobre si. A primeira cópia é gratuita.'] },
          { t: 'Se alguém já usou a sua identidade', p: ['Apresente queixa à polícia e guarde uma cópia.', 'Envie-a à empresa onde contrataram algo em seu nome e peça que anule o contrato e apague a dívida.'] },
          { t: 'Quando o renovar', p: ['Se saiu uma cópia, pergunte à polícia ou ao serviço que o emite se o deve renovar. Em alguns países, o número não muda com a renovação.'] },
        ],
      },
      banco: {
        ruta: 'tem-o-meu-numero-de-conta',
        titulo: 'Têm o meu número de conta: o que podem fazer',
        lema: 'Podem tentar cobrar-lhe débitos diretos ou fazer-se passar pelo seu banco.',
        partes: [
          { t: 'Primeiros passos', p: ['Avise o seu banco e veja os movimentos com frequência, também os pequenos.', 'Pergunte se pode limitar as empresas que lhe fazem débitos diretos.'] },
          { t: 'Se vir um débito que não autorizou', p: ['Reclame junto do banco assim que o vir: o prazo máximo é de treze meses.', 'O banco deve devolver-lhe o dinheiro, o mais tardar, até ao fim do dia útil seguinte. Só pode atrasar se tiver motivos para suspeitar que a fraude foi cometida por si.', 'Um débito direto em euros que tinha autorizado pode ser devolvido durante oito semanas. Noutras moedas, pergunte ao banco.'] },
          { t: 'Cuidado com a chamada do «banco»', p: ['Quem tem o seu nome e número de conta pode fingir que liga do seu banco. Não dê códigos nem palavras-passe e não mova dinheiro para uma «conta segura».', 'Desligue e ligue para o número que está no seu cartão.'] },
        ],
      },
      clave: {
        ruta: 'a-minha-palavra-passe-foi-exposta',
        titulo: 'A minha palavra-passe foi exposta: quais mudar primeiro',
        lema: 'O perigo não é só a conta afetada, mas todas as que tenham a mesma palavra-passe.',
        partes: [
          { t: 'Mude primeiro estas', p: ['A do serviço afetado e a do seu e-mail, porque é com ele que se recuperam as outras.', 'Depois, o banco, as lojas com o seu cartão guardado e as redes sociais, se usava a mesma palavra-passe ou uma parecida.'] },
          { t: 'Afaste quem já tenha entrado', p: ['Termine as sessões abertas noutros dispositivos. No e-mail, confirme que ninguém mudou os dados de recuperação nem criou um reencaminhamento.'] },
          { t: 'Mesmo que estivesse cifrada', p: ['As palavras-passe cifradas podem por vezes ser decifradas, sobretudo se forem curtas ou comuns. Mude-a na mesma.'] },
          { t: 'Ative a verificação em dois passos', p: ['Assim, a quem tiver a sua palavra-passe faltará o segundo passo. Costuma estar nas definições de segurança de cada conta.'] },
          { t: 'Uma diferente para cada site', p: ['Um gestor de palavras-passe cria-as e recorda-as por si.'] },
        ],
      },
      mensajes: {
        ruta: 'reconhecer-uma-mensagem-falsa',
        titulo: 'Como reconhecer uma mensagem falsa depois de uma violação',
        lema: 'Com os seus dados reais, uma burla parece muito mais credível.',
        partes: [
          { t: 'Sinais de alarme', p: ['Cria pressa ou medo.', 'Pede uma palavra-passe, um código ou um pagamento.', 'Quer que abra uma ligação ou instale algo.', 'Usa os seus dados para parecer de confiança. Conhecê-los não prova quem é.'] },
          { t: 'Como confirmar', p: ['Não responda nem use a ligação. Vá ao site oficial ou ligue para um número que já conheça.', 'A entidade pode mesmo avisá-lo por e-mail, mas não precisa da sua palavra-passe para isso.'] },
          { t: 'Se já clicou ou deu dados', p: ['Se instalou algo, desligue o equipamento da internet, não o use para entrar nas suas contas e peça ajuda.', 'Se deu os dados do cartão ou um código, ligue ao banco quanto antes.', 'Se escreveu uma palavra-passe, mude-a em todos os sites onde a usa, a partir de um equipamento de confiança.', 'Guarde a mensagem e denuncie-a.'] },
        ],
      },
      preguntar: {
        ruta: 'perguntar-a-uma-empresa-pelos-seus-dados',
        titulo: 'Como perguntar a uma empresa pelos seus dados',
        lema: 'Tem direito a saber que dados seus ela tem, e deve avisá-lo se uma violação implicar um risco elevado para si. Perguntar é gratuito.',
        partes: [
          { t: 'A quem escrever', p: ['Ao encarregado da proteção de dados, se a entidade o tiver. O e-mail costuma estar na política de privacidade. Se não o encontrar, escreva ao apoio ao cliente.'] },
          { t: 'O que pedir', p: ['Se os seus dados foram afetados e quais.', 'O que aconteceu, desde quando e o que fizeram para o resolver.', 'Uma cópia dos dados que têm sobre si e com quem os partilharam.'] },
          { t: 'Como fazer', p: ['Escreva a partir do e-mail que a entidade conhece e guarde uma cópia. Não envie o documento de identificação se não lho pedirem com um motivo.'] },
          { t: 'Quanto tempo têm', p: ['Um mês. Podem prolongá-lo por mais dois se o caso for complexo, mas devem avisá-lo no primeiro mês.', 'Se não responderem ou a resposta não o convencer, pode apresentar queixa à autoridade de proteção de dados.'] },
        ],
      },
      dinero: {
        ruta: 'pedem-me-dinheiro-ou-oferecem-me-uma-indemnizacao',
        titulo: 'Pedem-me dinheiro ou oferecem-me uma indemnização',
        lema: 'Depois de uma violação de dados podem acontecer as duas coisas. Desconfie: muitas vezes é uma burla.',
        partes: [
          { t: 'Se ameaçam publicar os seus dados', p: ['Não pague nem responda: pagar não garante que os apaguem e pode trazer mais exigências.', 'Guarde as mensagens e apresente queixa à polícia.'] },
          { t: 'Se lhe oferecem uma compensação', p: ['Desconfie se não a pediu, se vier com uma ligação ou se lhe pedirem uma palavra-passe ou um pagamento adiantado.', 'Confirme no site oficial da entidade, sem usar a ligação da mensagem.'] },
          { t: 'Quando se pode mesmo reclamar', p: ['A lei de proteção de dados dá-lhe direito a uma indemnização se a entidade a violou e isso lhe causou um dano, material ou moral.', 'A violação de dados, só por si, não basta: tem de provar o dano. O receio fundado de que usem os seus dados pode contar.', 'Pede-se à entidade ou em tribunal. A autoridade de proteção de dados pode aplicar sanções, mas normalmente não concede indemnizações. Guarde faturas, queixas e mensagens, e consulte antes um advogado ou uma associação de consumidores.'] },
        ],
      },
    },
  },
  meses: {
    titulo: 'O mês em dados',
    lema: 'Um resumo de cada mês, feito com os casos que recolhemos.',
    casos: 'Casos do mês',
    anterior: 'Mês anterior: {x}',
    destacados: 'Casos de maior risco',
    nota: 'Os números podem mudar um pouco se mais tarde se conhecerem casos desse mês.',
    base: 'Casos deste mês em que se conhece o tipo de dado: {x}.',
    otros: 'Outros meses',
  },
}

export default guias
