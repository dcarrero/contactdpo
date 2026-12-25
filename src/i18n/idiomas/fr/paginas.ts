import type { Paginas } from '../es/paginas'

const paginas: Paginas = {
  piePagina: {
    lema: 'Demandez des comptes à qui a laissé fuiter vos données personnelles, dans tout pays de l’Union européenne.',
    navegacion: 'Pied de page',
    proyecto: 'Le projet',
    fuentes: 'Sources',
    participa: 'Participer',
    idioma: 'Langue',
    autoridades: 'Autorités de l’UE',
    codigo: 'Code source',
    codigoPronto: 'Code source (bientôt)',
    proponerDpd: 'Proposer l’e-mail d’un DPD',
    creado: 'Créé par',
    y: 'et',
    alojamiento: 'Collaboration pour l’hébergement cloud privé avec Stackscale.',
    cookies: 'Ce site n’utilise aucun cookie, sauf les cookies techniques indispensables',
    cookiesEnlace: 'que l’hébergeur peut déposer',
    cookiesTitulo: 'Cookies',
    cookiesTexto:
      'Ce site ne dépose aucun cookie propre ou tiers, ni publicitaire ni de mesure d’audience. Seul le réseau qui distribue et protège le site (Cloudflare) peut, ponctuellement, utiliser un cookie technique indispensable pour protéger le site contre les attaques automatisées. Il ne sert ni à vous identifier ni à vous suivre : c’est pourquoi nous ne demandons pas de consentement.',
  },

  manifiesto: {
    titulo: 'Manifeste',
    descripcion: 'Pourquoi ce site existe : demander ce que deviennent vos données est un droit et ne devrait pas exiger d’avocat.',
    h1: 'Vos données, vos réponses',
    entradilla:
      'Quand une entreprise perd vos données, vous recevez au mieux un e-mail générique. Vous avez droit à plus : savoir quelles données, ce qui s’est passé et ce qui sera fait. Ce site existe pour que cela vous prenne cinq minutes.',
    principios: [
      ['Demander est un droit', 'Le règlement général sur la protection des données impose une réponse gratuite sous un mois. Ce n’est ni une faveur ni une plainte : c’est la loi.'],
      ['Sans avocat ni formulaire interminable', 'Des modèles clairs, avec les articles cités, que vous pouvez lire et modifier avant l’envoi.'],
      ['Vos données ne sont pas notre affaire', 'Sans inscription, sans publicité et sans profils : nous comptons des visites, pas des personnes. Ce que vous écrivez ne quitte pas votre navigateur.'],
      ['Des sources ouvertes et citées', 'Chaque fuite renvoie à sa source d’origine et s’affiche dans la langue de sa publication.'],
      ['Toute l’Europe', 'Le même règlement dans tous les pays de l’Union. Le site parle plusieurs langues et veut en parler davantage.'],
      ['Code ouvert', 'Chacun peut vérifier son fonctionnement, le copier ou l’améliorer.'],
    ],
    cierre: 'Plus nous serons nombreux à demander, plus il coûtera cher aux organismes de ne pas protéger les données.',
  },

  criterios: {
    titulo: 'Critères',
    descripcion: 'D’où viennent les fuites et les e-mails des DPD, comment ils sont affichés et qui est derrière ce site.',
    h1: 'Critères',
    entradilla: 'Ce que nous publions, d’où cela vient et avec quelles limites.',
    secciones: [
      {
        id: 'fuentes',
        h2: 'D’où viennent les fuites',
        parrafos: [
          'ContactDPO : nos propres fiches sur des cas, surtout en Espagne et en France, rédigées à partir de communiqués officiels et de la presse, avec un lien vers chaque source. Nous n’utilisons jamais les listes de victimes publiées par les criminels. Lorsqu’ils existent, les articles de opensecurity.es, revistacloud.com et cloudnews.tech figurent en premier ; ces médias ont le même responsable que ce site.',
          'brechas.es : registre éditorial des fuites touchant des personnes en Espagne. Nous n’en reprenons que des faits (organisme, date, types de données et adresse e-mail de protection des données) et des liens ; le texte est de nous et nous citons toujours la fiche d’origine.',
          'Bonjour la fuite : registre collaboratif des fuites touchant des personnes en France, sous licence MIT. Nous en reprenons les données et les liens ; le texte est de nous et nous citons toujours la fiche d’origine.',
          'Have I Been Pwned : liste publique de fuites dans le monde entier, sous licence CC BY 4.0. Nous excluons celles qu’il signale comme sensibles, les listes de spam, les fuites inventées et retirées.',
          'Les sources sont mises à jour à chaque publication d’une nouvelle version du site.',
          'Ni ces projets ni ContactDPO ne sont un canal officiel pour notifier une violation : cela se fait auprès de l’autorité de protection des données.',
        ],
      },
      {
        id: 'idioma',
        h2: 'Langue des textes',
        parrafos: [
          'Les textes de Have I Been Pwned sont affichés tels que publiés. Les autres sont rédigés par ContactDPO ou générés automatiquement à partir des faits de chaque cas. Ils ne sont pas traduits et leur langue est indiquée. Les pages et les modèles, eux, sont traduits.',
        ],
      },
      {
        id: 'dpd',
        h2: 'E-mails des DPD',
        parrafos: [
          'Un e-mail est « vérifié » lorsque nous l’avons vu sur le site de l’organisme lui-même, en général dans sa politique de confidentialité. Nous gardons le lien et la date.',
          'S’il n’est pas vérifié mais que la fiche de brechas.es le mentionne, nous l’affichons en le précisant. Sinon, le champ reste vide et vous le complétez.',
          'Les adresses changent : vérifiez la politique de confidentialité de l’organisme avant d’envoyer.',
        ],
      },
      {
        id: 'plantillas',
        h2: 'Modèles',
        parrafos: [
          'Ils reposent sur le règlement (UE) 2016/679. Ils sont indicatifs et ne remplacent pas l’avis d’un professionnel du droit.',
          'Vous pouvez modifier le texte avant de l’envoyer. Vous êtes responsable de ce que vous envoyez.',
        ],
      },
      {
        id: 'errores',
        h2: 'Erreurs',
        parrafos: ['Une donnée erronée, un e-mail qui ne fonctionne plus, un modèle à améliorer : signalez-le depuis la page Participer.'],
      },
      {
        id: 'responsable',
        h2: 'Qui est derrière',
        parrafos: ['C’est un projet personnel et gratuit, sans sponsor ni publicité. Il n’a aucun lien avec les organismes cités ni avec les autorités de protection des données.'],
      },
    ],
  },

  colaborar: {
    titulo: 'Participer',
    descripcion: 'Comment aider : e-mails de DPD, traductions, sources de fuites, corrections et code.',
    h1: 'Participez',
    entradilla: 'Le site s’améliore avec chaque e-mail vérifié, chaque traduction relue et chaque erreur corrigée.',
    secciones: [
      {
        id: 'dpd',
        h2: 'Proposez l’e-mail d’un DPD',
        parrafos: ['Indiquez l’organisme, l’e-mail et l’adresse de la page de l’organisme où il figure, en général sa politique de confidentialité. Sans cette page, nous ne pouvons pas le marquer comme vérifié.'],
      },
      {
        id: 'traducir',
        h2: 'Traduisez ou relisez une langue',
        parrafos: [
          'À l’exception de l’espagnol, le site a été traduit avec une IA. Les courriers ont surtout besoin d’être relus par des personnes de langue maternelle connaissant la protection des données : ce sont des textes envoyés à des organismes et à des autorités. Chaque langue est un dossier du code, et le guide TRANSLATING.md explique comment la relire ou en ajouter une.',
        ],
      },
      {
        id: 'fuentes',
        h2: 'Suggérez une source de fuites',
        parrafos: ['Nous cherchons des registres publics de fuites par organisme, sous une licence permettant la réutilisation et dans un format lisible par machine.'],
      },
      {
        id: 'errores',
        h2: 'Corrigez une erreur',
        parrafos: ['Un e-mail qui rebondit, une date fausse, une phrase confuse : tout compte. Joignez la source qui le prouve.'],
      },
      {
        id: 'codigo',
        h2: 'Code source',
        parrafos: ['Le site est open source sous licence MIT.'],
      },
    ],
    acceso: 'Le dépôt est privé pour le moment. Nous donnons accès aux personnes qualifiées qui souhaitent contribuer aux traductions, aux textes juridiques ou au code, après avoir vérifié que le contact est réel. Écrivez-nous en indiquant qui vous êtes, à quoi vous souhaitez contribuer et votre identifiant GitHub.',
    contacto: 'Écrire à l’auteur',
    repositorio: 'Voir le dépôt',
  },

  avisoCompleto: {
    h2: 'L’avis que vous avez reçu est-il complet ?',
    intro: 'Si la violation présente un risque élevé pour vous, l’organisme doit vous prévenir dans les meilleurs délais et en termes clairs (article 34 du RGPD). Comparez son message avec cette liste.',
    debe: 'Le RGPD oblige à indiquer',
    obligatorio: [
      'Ce qui s’est passé : la nature de la violation.',
      'À qui s’adresser : les coordonnées du DPD ou d’un autre point de contact.',
      'Les conséquences probables.',
      'Les mesures prises ou prévues pour y remédier et limiter les dommages.',
    ],
    ademas: 'L’autorité espagnole demande aussi',
    recomendado: [
      'Quand cela s’est produit.',
      'Quelles données personnelles sont concernées.',
      'Ce que vous pouvez faire pour vous protéger.',
    ],
    cierre: 'S’il manque quelque chose, demandez-le : la lettre relative à une violation proposée sur ce site pose presque toutes ces questions. Selon l’autorité espagnole, un avis incomplet peut être considéré comme non effectué ; conservez-le donc au cas où vous devriez déposer une réclamation. En l’absence de risque élevé, l’organisme n’est peut-être pas tenu de vous prévenir, mais vous pouvez quand même l’interroger.',
    enlace: 'Vous a-t-on prévenu ? Vérifiez si le message est complet',
  },

  filtro: {
    nav: 'Filtrer par pays',
    todos: 'Tous les pays',
    buscar: 'Rechercher un pays',
    ninguno: 'Aucun pays ne correspond',
    brechas: 'Fuites',
    empresas: 'Organismes',
    anios: 'Toutes les années',
    riesgos: 'Tous les niveaux de risque',
    notaRiesgo: 'Le risque est indicatif et dépend de la donnée la plus délicate de chaque cas : très élevé pour des données de santé ou d’autres données particulièrement protégées, ou des cartes bancaires complètes ; élevé pour des numéros d’identité, des comptes bancaires ou des mots de passe ; moyen pour des coordonnées ; faible s’il ne s’agit que de l’e-mail. Si la source indique déjà un risque, nous affichons le sien. Il ne dit pas combien de personnes sont touchées.',
    mas: 'Afficher plus',
    filtros: 'Filtres',
    limpiar: 'Effacer les filtres',
    nada: 'Aucun résultat avec ces filtres.',
    nota: 'Le pays vient de la fiche ou de l’adresse web de l’organisme. Les fuites sans pays clair figurent dans « Tous les pays ».',
  },

  paginacion: {
    anterior: 'Précédent',
    siguiente: 'Suivant',
    pagina: (n: number, total: number) => `Page ${n} sur ${total}`,
    titulo: (n: number) => `Fuites récentes, page ${n}`,
    nav: 'Pagination',
  },

  ico: {
    nombre: 'ICO (Royaume-Uni)',
    titulo: 'Notifications à l’ICO',
    texto: (n: number) => `Cet organisme a notifié ${n === 1 ? 'un incident de cybersécurité' : `${n} incidents de cybersécurité`} impliquant des données personnelles à l’ICO, l’autorité de protection des données du Royaume-Uni.`,
    aviso: 'L’ICO ne publie que l’organisme, le secteur et les dates : ni les données touchées ni le nombre de personnes. Une notification ne signifie pas que la fuite était grave ; demandez au DPD si elle vous concerne.',
    uk: 'Au Royaume-Uni s’applique le UK GDPR, avec les mêmes droits que le RGPD. Sans réponse, la réclamation se fait auprès de l’ICO.',
    recibida: 'Notifiée',
    cerrada: 'Clôturée par l’ICO',
    decision: 'Décision',
    ref: 'Dossier',
    sector: 'Secteur',
    licencia: 'Contient des informations du secteur public sous Open Government Licence v3.0.',
    noEncontrada: 'Nous n’avons pas trouvé cet organisme dans les données de l’ICO.',
    criterio: 'ICO (Royaume-Uni) : violations notifiées par les organisations à l’autorité britannique, publiées chaque trimestre sous Open Government Licence v3.0. Nous ne retenons que les incidents de cybersécurité, regroupés par organisme. Elles ne contiennent ni description ni types de données.',
  },

  marco: {
    avisoSuspendida: 'Attention : lors de notre vérification, cette autorité avait suspendu temporairement le dépôt des plaintes. Consultez sa page.',
    avisoLander: (enlace: string) => `En Allemagne, les entreprises privées relèvent de l’autorité de chaque Land : ${enlace}.`,
    listaLander: 'liste des autorités des Länder',
    idioma: 'Langue du courrier',
    idiomaAyuda: 'Par défaut, celle du site. Changez-la si l’organisme est dans un autre pays.',
    entidad: 'Où se trouve l’organisme ?',
    entidadAyuda: 'Cela détermine la loi citée dans le courrier. Si vous ne savez pas, seul le RGPD est cité, valable dans toute l’UE.',
    residencia: 'Où vivez-vous ?',
    residenciaAyuda: 'Cela détermine l’autorité que vous pouvez saisir sans réponse : vous pouvez toujours le faire dans votre pays, même si l’organisme est ailleurs.',
    noSe: 'Je ne sais pas',
    elige: 'Choisissez votre pays',
    ue: 'Union européenne',
    eee: 'Espace économique européen',
    otros: 'Autres',
    fuera: 'Hors d’Europe',
    autoridadDe: (enlace: string) => `Copiez-le dans votre réclamation auprès de votre autorité de protection des données : ${enlace}. Joignez votre demande et la preuve de son envoi.`,
    tambienIco: (enlace: string) => `L’organisme étant au Royaume-Uni, vous pouvez aussi saisir l’${enlace}.`,
    autonomicas: (lista: string) => `Contre un organisme public régional ou local d’Andalousie, de Catalogne ou du Pays basque, la réclamation s’adresse à l’autorité de cette région, et non à l’AEPD : ${lista}.`,
    fueraAyuda: 'Si vous vivez hors d’Europe, vous pouvez saisir l’autorité du pays de l’organisme ou de celui où la violation a eu lieu.',
  },

  blf: {
    volumen: 'Personnes touchées',
    subcontratista: 'Via',
    reivindicada: 'Revendiquée par ceux qui disent détenir les données ; l’organisme ne l’a pas confirmée.',
    sensibles: 'Comprend des données sensibles (art. 9 RGPD) : santé, opinions, origine…',
  },

  requisitos: {
    h2: 'Exigences de certaines autorités',
    intro:
      'Chaque autorité a sa propre procédure. Nous avons vérifié ces différences le 20 décembre 2026 ; consultez toujours la page de la vôtre avant de la saisir.',
    lista: [
      ['Hongrie, Pologne et Bulgarie', 'la plainte en ligne exige leur identification ou signature électronique nationale. Sinon, il faut passer par une autre voie, comme le courrier : consultez leur page.'],
      ['Lettonie, Slovénie, Roumanie et Allemagne', 'n’ont pas de formulaire web : la plainte se fait avec un document à télécharger, par e-mail ou par courrier, ou avec un PDF.'],
      ['Allemagne', 'les entreprises privées relèvent de l’autorité de chaque Land, et non de l’autorité fédérale.'],
      ['Suède', 'exige d’avoir d’abord saisi l’organisme et attendu un mois, comme le propose ce site.'],
      ['Belgique', 'lors de notre vérification, le dépôt des plaintes était temporairement suspendu.'],
    ] as [string, string][],
  },

  traduccion: {
    aviso: 'Cette traduction a été réalisée avec une IA et attend la relecture d’une personne de langue maternelle française.',
    revisar: 'Aidez à la relire',
    todos: 'Toutes les langues',
  },
}

export default paginas
