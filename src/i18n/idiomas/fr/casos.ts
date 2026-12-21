import type { Casos } from '../es/casos'

const casos: Casos = {
  proveedores: {
    titulo: 'Prestataires attaqués',
    lema: 'Parfois, l’attaque ne vise pas l’entreprise que vous connaissez, mais une autre qui travaille pour elle.',
    de: 'Organismes touchés via {x}',
    texto: 'Si vous avez eu affaire à l’un de ces organismes, vos données ont pu sortir des systèmes de {x}, même si ce nom ne vous dit rien. Il peut s’agir de plusieurs attaques.',
    quien: 'À qui écrire ? En général, à l’organisme avec lequel vous avez traité : c’est lui qui a choisi ce prestataire et qui doit vous répondre.',
    ficha: 'Fiche de {x}',
    otros: 'Autres prestataires',
  },
  estados: {
    estado: 'Statut',
    confirmada: 'Confirmée',
    pendiente: 'À confirmer',
    anunciada: 'Annoncée par l’attaquant',
    todos: 'Tous les statuts',
    nota: '« Confirmée » signifie que l’organisme, une autorité, la presse ou le registre d’origine en fait état. « Annoncée par l’attaquant », que l’organisme ne l’a pas confirmée.',
  },
  consulta: {
    titulo: 'Est-il utile d’écrire dès maintenant ?',
    ayuda: 'Trois questions pour vous orienter. Vos réponses ne sont pas conservées.',
    p1: 'Êtes-vous ou avez-vous été client, utilisateur ou salarié de cet organisme ?',
    p2: 'Vous a-t-il prévenu ou a-t-il confirmé quelles données sont touchées ?',
    p3: 'Lui avez-vous déjà écrit ?',
    si: 'Oui',
    no: 'Non',
    inicio: 'Répondez et nous vous suggérons l’étape suivante. La décision vous appartient.',
    ajeno: 'Si vous n’avez jamais eu de lien avec cet organisme, vous n’êtes peut-être pas concerné. Si vous avez reçu un avis, vérifiez d’abord qu’il est authentique.',
    puedes: 'Vous pouvez lui demander si vous êtes concerné et pour quelles données. Relisez bien la lettre avant de l’envoyer.',
    escrito: 'Si un mois s’est écoulé sans réponse, vous pouvez envoyer une relance ou saisir l’autorité de protection des données.',
  },
}

export default casos
