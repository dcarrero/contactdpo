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
  queHacer: {
    titulo: 'Que faire pour chaque type de données',
    lema: 'Cochez les données citées dans l’avis et voyez par quoi commencer. Vos choix ne sont pas conservés.',
    pregunta: 'Quelles données vous concernant ont fuité ?',
    despues: 'Vous voulez interroger l’organisme ? Cherchez-le et voyez s’il est utile d’écrire dès maintenant.',
    datos: {
      clave: { nombre: 'Mot de passe', primero: 'Changez-le sur ce service et partout où vous l’utilisez.', luego: 'Activez ensuite la double authentification.' },
      tarjeta: { nombre: 'Carte bancaire', primero: 'Prévenez votre banque et demandez s’il faut faire opposition.', luego: 'Vérifiez les débits et contestez au plus vite ceux que vous ne reconnaissez pas.' },
      banco: { nombre: 'Compte bancaire', primero: 'Prévenez votre banque que votre IBAN a fuité et surveillez les opérations.', luego: 'Contestez auprès de votre banque ceux que vous n’avez pas autorisés.' },
      documento: { nombre: 'Pièce d’identité ou sécurité sociale', primero: 'Surveillez les contrats ou crédits à votre nom que vous n’avez pas demandés.', luego: 'Si une copie a fuité, demandez à la police s’il faut le signaler et renouveler le document. Si quelqu’un utilise votre identité, portez plainte.' },
      salud: { nombre: 'Données de santé', primero: 'Méfiez-vous de toute personne qui les évoque pour demander de l’argent ou d’autres données.', luego: 'Même si elle connaît des détails réels, il peut s’agir d’une arnaque.' },
      contacto: { nombre: 'Téléphone, e-mail ou adresse', primero: 'Méfiez-vous des appels et messages qui citent cette fuite pour obtenir des codes ou un paiement.', luego: 'Allez vous-même sur le site officiel, sans passer par le lien reçu.' },
    },
  },
  baja: {
    titulo: 'Vous n’êtes plus client ?',
    texto: 'Vous pouvez demander l’effacement des données vous concernant dont l’organisme n’a plus besoin. Il y aura moins à perdre si cela se reproduit.',
    retener: 'Il peut garder ce que la loi l’oblige à conserver, comme les factures, mais il doit vous dire quoi et pourquoi.',
    bloqueo: 'En Espagne, ce qui doit être conservé par la loi, comme les factures, doit être bloqué pour ne pas servir à d’autres fins.',
    cliente: 'Si vous êtes encore client, vous devrez d’abord résilier votre compte ou votre contrat.',
    consejo: 'Écrivez depuis l’adresse e-mail qu’il connaît et ne joignez pas votre pièce d’identité s’il ne la demande pas avec un motif.',
    modelo: '{x} : modèle officiel',
    web: '{x} : site officiel',
  },
  correccion: {
    titulo: 'Une erreur sur cette fiche ?',
    texto: 'Vous pouvez nous écrire, mais nous mettons à jour les fiches avec ce que publie l’organisme concerné, les sites qui suivent les fuites et les médias. Si nous procédons autrement à l’avenir, nous l’indiquerons ici.',
    entidad: 'Si vous représentez l’organisme, le plus utile est de publier un communiqué : nous le citerons avec les autres sources.',
    escribir: 'Écrire à ContactDPO',
    asunto: 'Fiche de {x}',
  },
}

export default casos
