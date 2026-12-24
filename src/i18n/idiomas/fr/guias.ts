import type { Guias } from '../es/guias'

const guias: Guias = {
  guias: {
    titulo: 'Guides',
    lema: 'Des réponses courtes à ce qui inquiète le plus après une fuite de données.',
    todas: 'Tous les guides',
    otras: 'Autres guides',
    fuentes: 'Sur quoi nous nous appuyons',
    lista: {
      documento: {
        ruta: 'ma-piece-d-identite-a-fuite',
        titulo: 'Ma pièce d’identité a fuité : que faire ?',
        lema: 'Il est plus facile d’usurper votre identité avec une copie du document qu’avec le seul numéro. Voici ce qu’il faut surveiller.',
        partes: [
          { t: 'Sachez ce qui a fuité', p: ['Demandez à l’organisme si seul le numéro a fuité, ou aussi une photo ou une copie du document.'] },
          { t: 'Surveillez ce qui est fait en votre nom', p: ['Vérifiez vos comptes et méfiez-vous des courriers, factures ou avis de dette que vous ne reconnaissez pas.', 'Demandez aux fichiers de crédits et d’incidents de paiement de votre pays les données qu’ils ont sur vous. La première copie est gratuite.'] },
          { t: 'Si quelqu’un a déjà utilisé votre identité', p: ['Portez plainte et gardez une copie de la plainte.', 'Envoyez-la à l’entreprise auprès de laquelle un contrat a été souscrit en votre nom, et demandez-lui de l’annuler et d’effacer la dette.'] },
          { t: 'Quand renouveler le document', p: ['Si une copie a fuité, demandez à la police ou au service qui délivre le document s’il faut le renouveler. Dans certains pays, le numéro ne change pas.'] },
        ],
      },
      banco: {
        ruta: 'ils-ont-mon-numero-de-compte',
        titulo: 'Ils ont mon numéro de compte : que peuvent-ils faire ?',
        lema: 'Ils peuvent tenter des prélèvements ou se faire passer pour votre banque.',
        partes: [
          { t: 'Les premiers réflexes', p: ['Prévenez votre banque et vérifiez souvent vos opérations, même les petites.', 'Demandez si vous pouvez limiter les entreprises autorisées à effectuer des prélèvements.'] },
          { t: 'Si vous voyez une opération que vous n’avez pas autorisée', p: ['Contestez-la auprès de votre banque dès que vous la voyez : le délai maximal est de treize mois.', 'La banque doit vous rembourser au plus tard à la fin du jour ouvrable suivant. Elle ne peut attendre que si elle a des raisons de soupçonner que vous êtes l’auteur de la fraude.', 'Un prélèvement en euros que vous aviez autorisé peut être remboursé pendant huit semaines. Pour les autres monnaies, demandez à votre banque.'] },
          { t: 'Attention à l’appel de la « banque »', p: ['Une personne qui a votre nom et votre numéro de compte peut se faire passer pour votre banque. Ne donnez ni code ni mot de passe, et ne transférez pas d’argent vers un « compte sécurisé ».', 'Raccrochez et appelez vous-même le numéro inscrit sur votre carte.'] },
        ],
      },
      clave: {
        ruta: 'mon-mot-de-passe-a-fuite',
        titulo: 'Mon mot de passe a fuité : lesquels changer en premier',
        lema: 'Le danger ne concerne pas seulement le compte touché, mais tous ceux qui ont le même mot de passe.',
        partes: [
          { t: 'Changez d’abord ceux-ci', p: ['Celui du service touché et celui de votre messagerie, car elle permet de récupérer les autres.', 'Ensuite, la banque, les boutiques où votre carte est enregistrée et les réseaux sociaux, si vous utilisiez le même mot de passe ou un mot de passe proche.'] },
          { t: 'Écartez toute personne déjà entrée', p: ['Fermez les sessions ouvertes sur d’autres appareils. Dans votre messagerie, vérifiez que personne n’a changé les données de récupération ni ajouté un transfert automatique.'] },
          { t: 'Même s’il était chiffré', p: ['Les mots de passe chiffrés peuvent parfois être retrouvés, surtout s’ils sont courts ou courants. Changez-le quand même.'] },
          { t: 'Activez la validation en deux étapes', p: ['Il manquera alors la seconde étape à celui qui a votre mot de passe. Elle se trouve en général dans les réglages de sécurité de chaque compte.'] },
          { t: 'Un mot de passe différent par site', p: ['Un gestionnaire de mots de passe les crée et les retient pour vous.'] },
        ],
      },
      mensajes: {
        ruta: 'reconnaitre-un-faux-message',
        titulo: 'Reconnaître un faux message après une fuite',
        lema: 'Avec vos vraies données, une arnaque semble bien plus crédible.',
        partes: [
          { t: 'Signes d’alerte', p: ['Il vous presse ou vous fait peur.', 'Il demande un mot de passe, un code ou un paiement.', 'Il veut vous faire suivre un lien ou installer quelque chose.', 'Il utilise vos données pour inspirer confiance. Les connaître ne prouve pas qui il est.'] },
          { t: 'Comment vérifier', p: ['Ne répondez pas et n’utilisez pas le lien. Allez vous-même sur le site officiel ou appelez un numéro que vous connaissez déjà.', 'L’organisme peut vraiment vous prévenir par e-mail, mais il n’a pas besoin de votre mot de passe pour cela.'] },
          { t: 'Si vous avez déjà cliqué ou donné des données', p: ['Si vous avez installé quelque chose, déconnectez l’appareil d’internet, ne l’utilisez pas pour ouvrir vos comptes et demandez de l’aide.', 'Si vous avez donné les données de votre carte ou un code, appelez votre banque au plus vite.', 'Si vous avez saisi un mot de passe, changez-le partout où vous l’utilisez, depuis un appareil de confiance.', 'Gardez le message et signalez-le.'] },
        ],
      },
      preguntar: {
        ruta: 'interroger-une-entreprise-sur-vos-donnees',
        titulo: 'Comment interroger une entreprise sur vos données',
        lema: 'Vous avez le droit de savoir quelles données elle a sur vous, et elle doit vous prévenir si une fuite présente un risque élevé pour vous. La demande est gratuite.',
        partes: [
          { t: 'À qui écrire', p: ['Au délégué à la protection des données, si l’organisme en a un. Son e-mail figure en général dans la politique de confidentialité. Si vous ne le trouvez pas, écrivez au service client.'] },
          { t: 'Que demander', p: ['Si vos données sont touchées, et lesquelles.', 'Ce qui s’est passé, depuis quand, et ce qui a été fait pour y remédier.', 'Une copie des données qu’il a sur vous et avec qui il les a partagées.'] },
          { t: 'Comment faire', p: ['Écrivez depuis l’adresse e-mail qu’il connaît et gardez une copie. N’envoyez pas votre pièce d’identité si on ne vous la demande pas avec un motif.'] },
          { t: 'De combien de temps il dispose', p: ['Un mois. Il peut le prolonger de deux mois si le cas est complexe, mais il doit vous prévenir pendant le premier mois.', 'S’il ne répond pas ou si la réponse ne vous convient pas, vous pouvez saisir l’autorité de protection des données.'] },
        ],
      },
      dinero: {
        ruta: 'on-me-demande-de-l-argent-ou-on-me-propose-une-indemnisation',
        titulo: 'On me demande de l’argent ou on me propose une indemnisation',
        lema: 'Après une fuite, les deux peuvent arriver. Méfiez-vous : c’est souvent une arnaque.',
        partes: [
          { t: 'Si on menace de publier vos données', p: ['Ne payez pas et ne répondez pas : payer ne garantit pas leur suppression et peut entraîner d’autres demandes.', 'Gardez les messages et portez plainte.'] },
          { t: 'Si on vous propose une indemnisation', p: ['Méfiez-vous si vous n’avez rien demandé, si le message contient un lien, ou si on vous réclame un mot de passe ou un paiement d’avance.', 'Vérifiez sur le site officiel de l’organisme, sans utiliser le lien du message.'] },
          { t: 'Quand vous pouvez vraiment réclamer', p: ['La loi sur la protection des données vous donne droit à une indemnisation si l’organisme ne l’a pas respectée et que cela vous a causé un préjudice, matériel ou moral.', 'La fuite seule ne suffit pas : vous devez prouver le préjudice. La crainte fondée d’une mauvaise utilisation de vos données peut compter.', 'La demande se fait auprès de l’organisme ou devant un tribunal. L’autorité de protection des données peut sanctionner, mais n’accorde en général pas d’indemnisation. Gardez factures, plaintes et messages, et consultez d’abord un avocat ou une association de consommateurs.'] },
        ],
      },
    },
  },
  meses: {
    titulo: 'Le mois en données',
    lema: 'Un résumé de chaque mois, établi à partir des cas que nous recensons.',
    casos: 'Cas du mois',
    anterior: 'Mois précédent : {x}',
    destacados: 'Cas les plus à risque',
    nota: 'Les chiffres peuvent changer un peu si des cas de ce mois sont connus plus tard.',
    base: 'Cas de ce mois dont le type de données est connu : {x}.',
    otros: 'Autres mois',
  },
}

export default guias
