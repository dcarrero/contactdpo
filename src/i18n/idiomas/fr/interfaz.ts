/** Textos de la interfaz: menús, portada, ficha, formulario… */
import { formatoFecha } from '../../comun'
import type { Interfaz } from '../es/interfaz'
import plantillas, { fecha, locale } from './plantillas'

const fr: Interfaz = {
  codigo: 'fr',
  nombre: 'Français',
  locale,
  fecha,
  fechaCorta: (iso: string) => formatoFecha(locale, iso, 'corta'),
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  /** Qué hace la web, en este idioma; la marca (ContactDPO) es la misma en todos. */
  descriptor: 'Écrire au DPD',
  saltar: 'Aller au contenu',
  inicio: 'accueil',
  idioma: 'Langue',
  nav: { escribir: 'Écrire à un DPD', como: 'Comment ça marche', privacidad: 'Confidentialité' },
  pie: {
    lema: 'Gratuit, sans inscription, et rien de ce que vous écrivez n’est conservé.',
    fuentes: 'Sources des fuites',
    aviso: 'Avant d’envoyer une réclamation, assurez-vous que vous pouvez le faire dans votre cas. Ce site ne donne pas de conseil juridique et ne vous recommande aucun envoi : il suggère seulement ce que vous pourriez faire si cela s’applique à vous.',
  },

  portada: {
    titulo: 'ContactDPO : demandez ce que sont devenues vos données divulguées',
    antetitulo: 'Gratuit · Sans inscription · Vos données restent chez vous',
    lema: 'Demandez à qui a laissé fuiter vos données ce qu’il en est advenu.',
    entradilla:
      'Trouvez l’organisme, saisissez vos informations et nous rédigeons le courrier à son délégué à la protection des données, avec les articles de loi. Vous l’envoyez vous-même, depuis votre messagerie.',
    buscar: 'Entreprise ou organisme',
    buscarAyuda: (total: string, conBrechasEs: boolean, conBonjour: boolean) =>
      `Parmi ${total} fuites issues de nos propres sources, d’entreprises et de médias, de ${conBrechasEs ? 'brechas.es, de ' : ''}${conBonjour ? 'Bonjour la fuite, de ' : ''}Have I Been Pwned et de l’ICO. Ce que vous tapez ne quitte pas votre navigateur.`,
    sinResultados: 'Nous n’avons pas trouvé cet organisme. Vous pouvez quand même écrire à son DPD avec le modèle général.',
    escribirSinBrecha: 'Écrire à n’importe quel organisme',
    resultados: (n: number) => (n ? `${n} ${n === 1 ? 'résultat' : 'résultats'}` : 'Aucun résultat'),
    conDpd: 'E-mail du DPD connu',
    recientes: 'Fuites récentes',
    noEsta: 'Pas dans la liste ? Écrivez à n’importe quel organisme →',
  },

  pasos: {
    titulo: 'Comment ça marche',
    lista: [
      { t: 'Trouvez l’organisme', d: 'L’entreprise ou l’organisme public qui a subi la fuite ou qui détient vos données.' },
      { t: 'Choisissez et complétez', d: 'Réclamation, accès, effacement ou relance. Le courrier s’affiche pendant que vous écrivez.' },
      { t: 'Envoyez-le vous-même', d: 'Il s’ouvre dans votre messagerie, adressé au DPD. Il a un mois pour répondre.' },
    ],
  },

  ficha: {
    titulo: (entidad: string) => `Fuite de données chez ${entidad} : écrivez à son DPD`,
    descripcion: (entidad: string, f: string) =>
      `Ce que l’on sait de la fuite chez ${entidad} du ${fecha(f)} et comment demander à son délégué à la protection des données si elle vous concerne.`,
    volver: 'Chercher un autre organisme',
    antetitulo: 'Fuite de données',
    aviso: 'Annonce',
    publicada: 'Publiée',
    incidente: 'Incident',
    cuentas: 'Comptes touchés',
    riesgo: 'Risque',
    riesgos: { 'muy-alto': 'Très élevé', alto: 'Élevé', medio: 'Moyen', bajo: 'Faible' },
    dpd: 'DPD',
    dpdOk: 'E-mail vérifié',
    dpdFuente: 'E-mail indiqué par brechas.es',
    dpdNo: 'E-mail à trouver',
    dpdDerechos: 'E-mail pour exercer vos droits',
    dpdPostal: 'Uniquement par courrier postal',
    pendiente: 'Portée à confirmer : l’organisme n’a pas encore précisé quelles données sont touchées.',
    esperar: 'Pour l’instant, il ne sert à rien d’envoyer la lettre sur la fuite : l’organisme ne sait peut-être pas encore si vous êtes concerné. Attendez qu’il le précise ou qu’il vous prévienne.',
    noVerificada: 'Have I Been Pwned n’a pas pu vérifier cette fuite.',
    quePaso: 'Ce qui s’est passé',
    datos: 'Données touchées',
    respuesta: 'Ce qu’a fait l’organisme',
    consejo: 'Ce que vous pouvez faire',
    fuentes: 'Sources',
    fichaDe: 'Fiche de',
    textoEn: (idioma: string) => `Texte en ${idioma}, tel que publié par la source.`,
    /** Fichas escritas por nosotros. */
    textoPropio: (idioma: string, revisado: string) => `Texte en ${idioma}, rédigé par ContactDPO à partir des sources citées. Dernière vérification : ${revisado}.`,
    textoGenerado: (idioma: string, fuente: string) => `Texte en ${idioma}, généré par ContactDPO à partir des faits recensés par ${fuente}.`,
  },

  escribir: {
    titulo: 'Écrivez au DPD de n’importe quel organisme',
    descripcion:
      'Modèles pour exercer vos droits sur vos données auprès de toute entreprise ou de tout organisme public, même absent de notre registre.',
    antetitulo: 'Vos droits',
    entradilla:
      'Même sans fuite, vous avez le droit de savoir quelles données une entreprise ou un organisme détient sur vous, ce qu’il en fait, et d’en demander l’effacement.',
  },

  generador: {
    titulo: 'Préparez votre courrier',
    privacidad: 'Ce que vous écrivez ne quitte pas votre navigateur : le message s’ouvre dans votre messagerie.',
    paso1: 'Que voulez-vous demander ?',
    grupos: { inicial: 'Première demande', seguimiento: 'S’ils n’ont pas répondu' },
    paso2: 'À qui ?',
    paso2Autoridad: 'Contre qui ?',
    paso3: 'Vos informations',
    paso3Ayuda: 'Elles permettent à l’organisme de vous identifier. Elles ne sont conservées nulle part.',
    paso4: 'Relisez et envoyez',
    obligatorio: 'obligatoire',
    paraEnviar: 'pour l’envoyer par e-mail',
    campos: {
      nombre: 'Prénom et nom',
      correo: 'Votre e-mail',
      documento: 'N° de pièce d’identité',
      telefono: 'Téléphone',
      entidad: 'Organisme',
      fechaAviso: 'Date de l’annonce de la fuite',
      fechaSolicitud: 'Date d’envoi de votre demande',
    },
    ejemplos: { nombre: 'Prénom Nom', correo: 'vous@exemple.fr', dpd: 'dpo@entreprise.fr', documento: '', telefono: '' },
    cambiarEntidad: 'Changer d’organisme',
    correoDpd: 'E-mail du DPD',
    dpdComprobado: (enlace: string) => `Vérifié sur ${enlace}. Assurez-vous qu’il est toujours valable.`,
    dpdPolitica: 'sa politique de confidentialité',
    dpdDeBrechas: 'Indiqué dans la fiche de brechas.es. Vérifiez-le dans sa politique de confidentialité.',
    dpdAyuda: 'Il figure dans la politique de confidentialité de son site. Il commence souvent par « dpo », « dpd », « privacy » ou « donneespersonnelles ».',
    derechosAyuda: 'C’est l’adresse que l’organisme indique pour exercer vos droits, pas celle de son DPD.',
    postalTitulo: 'Adresse postale du DPD',
    postalAyuda: 'Nous n’avons pas trouvé d’e-mail pour son DPD. Imprimez la lettre, signez-la et envoyez-la en recommandé. Conservez le justificatif.',
    buscarDpd: 'Chercher sa politique de confidentialité',
    buscarDpdConsulta: (entidad: string) => `${entidad} politique de confidentialité délégué à la protection des données`,
    otraPestana: '(s’ouvre dans un nouvel onglet)',
    errorCorreo: 'Cette adresse ne semble pas valide. Vérifiez le @ et le domaine.',
    errorDocumento: 'La lettre ne correspond pas au numéro. Vérifiez-le.',
    ayudaCorreo: 'Celui sous lequel l’organisme vous connaît : il pourra vous retrouver sans demander de pièce d’identité.',
    ayudaDocumento: 'Seulement si l’organisme ne peut pas vous identifier autrement. N’envoyez pas de copie de votre pièce d’identité sans demande motivée.',
    opcionales: 'Ajouter une pièce d’identité ou un téléphone',
    opcional: '(facultatif)',
    para: 'À',
    asunto: 'Objet',
    mensaje: 'Message',
    sinDpd: '[e-mail du DPD]',
    abrirCorreo: 'Ouvrir dans ma messagerie',
    copiar: 'Copier',
    copiarDpd: 'Copier l’e-mail du DPD',
    copiarAsunto: 'Copier l’objet',
    copiarMensaje: 'Copier le message',
    copiado: 'Copié',
    largo: 'Le message est trop long pour votre messagerie. Nous copions le texte à l’ouverture : collez-le dans le corps du message.',
    sinCorreo: 'Votre messagerie ne s’ouvre pas ou le texte est coupé ? Copiez le destinataire, l’objet et le message, puis collez-les dans un nouveau message.',
    sinJs: 'La recherche et le formulaire nécessitent JavaScript, car la lettre est préparée dans votre navigateur.',
    falta: (cosas: string[]) => `Il manque ${cosas.join(', ').replace(/, ([^,]*)$/, ' et $1')}.`,
    faltas: {
      entidad: 'le nom de l’organisme',
      dpd: 'l’e-mail du DPD',
      nombre: 'votre nom',
      correo: 'votre e-mail',
      fechaSolicitud: 'la date de votre demande',
    },
    plazoVigente: (hasta: string) => `Un mois ne s’est pas encore écoulé depuis votre demande. Attendez la fin du délai, sauf si vous avez déjà reçu une réponse insuffisante. Date limite : ${hasta}.`,
    listoEnviar: 'Prêt à envoyer.',
    listoCopiar: 'Prêt à copier.',
    listoImprimir: 'Prête à imprimer et à envoyer par courrier postal.',
    autoridad: (enlace: string) => `Copiez-le dans votre réclamation auprès de l’${enlace}. Joignez votre demande et la preuve de son envoi.`,
    autoridadGenerica: 'Copiez-le et adressez-le à l’autorité de protection des données de votre pays.',
    autoridadesUe: 'Liste des autorités de l’UE',
    plazo: 'Ils ont un mois pour répondre.',
    plazoTexto: 'Gardez une copie de l’e-mail envoyé : elle vous sera utile pour saisir l’autorité.',
    imprimir: 'Imprimer ou enregistrer en PDF',
    recordar: 'Me le rappeler dans un mois',
    recordarAyuda: 'Télécharge un événement pour votre calendrier. Il ne contient que le nom de l’organisme et le lien vers cette page.',
    recordarTitulo: (entidad: string) => `Vérifier si ${entidad || 'l’organisme'} a répondu à ma demande`,
    recordarTexto: 'Sans réponse, envoyez la relance ou saisissez l’autorité de contrôle :',
    recordarArchivo: 'rappel-dpd.ics',
    impresoFecha: 'Date',
    textoEscrito: 'Texte du courrier',
  },

  privacidad: {
    titulo: 'Confidentialité',
    descripcion: 'Les données traitées par ce site : aucune de celles que vous saisissez.',
    h1: 'Nous ne conservons pas ce que vous écrivez',
    entradilla:
      'Ce site est composé de pages statiques. Les modèles sont complétés dans votre navigateur et ne sont envoyés à aucun de nos serveurs.',
    h2a: 'Ce que deviennent vos données',
    puntos: [
      'Le bouton « Ouvrir dans ma messagerie » transmet le texte à votre propre messagerie. C’est vous qui décidez de l’envoyer.',
      'Il n’y a ni compte, ni formulaire envoyé, ni base de données.',
      'Nous n’utilisons pas de cookies et ne stockons rien dans votre navigateur.',
      'Pas de statistiques de visite ni de scripts tiers. Les polices sont servies par ce site.',
      'La recherche télécharge un index des fuites et le filtre sur votre appareil : ce que vous tapez n’en sort pas.',
      'Le rappel de calendrier est créé dans votre navigateur et ne contient que le nom de l’organisme et le lien vers la page.',
    ],
    h2b: 'Ce qui est enregistré',
    parrafos: [
      'Pour vous transmettre les pages et les protéger des attaques, votre adresse IP et d’autres données techniques de la requête passent par Cloudflare, qui distribue le site, et par notre serveur. Notre serveur est hébergé chez Stackscale. Nous ne conservons aucun journal des visites sur notre serveur. Cloudflare peut conserver ces données pendant une durée limitée, selon sa politique de confidentialité.',
      'Votre navigateur peut proposer de remplir votre nom ou votre e-mail : c’est une fonction du navigateur, et ces données restent sur votre appareil.',
    ],
    h2c: 'Responsable et droits',
    responsable: 'Responsable de ce site :',
    derechos: [
      'La base juridique est l’intérêt légitime à fournir le site et à en assurer la sécurité (article 6, paragraphe 1, point f), du RGPD). Cloudflare est une entreprise des États-Unis : ces données peuvent donc être traitées hors de l’Espace économique européen, avec les garanties exigées par le RGPD.',
      'Vous pouvez exercer vos droits d’accès, d’effacement, d’opposition et les autres droits prévus par le RGPD en écrivant au responsable, et aussi introduire une réclamation auprès de votre autorité de protection des données. Comme nous ne conservons pas ce que vous écrivez, nous n’avons normalement aucune donnée permettant de vous identifier.',
      'Les fiches contiennent des informations publiques sur des organismes. Si l’une d’elles contient une donnée personnelle vous concernant, écrivez-nous et nous l’examinerons.',
      'Si vous nous écrivez, nous utilisons votre adresse e-mail et ce que vous nous indiquez uniquement pour vous répondre et traiter votre demande.',
    ],
  },

  como: {
    titulo: 'Comment écrire au DPD après une fuite de données',
    descripcion:
      'Ce qu’est le délégué à la protection des données, ce que vous pouvez lui demander après une fuite, son délai de réponse et que faire s’il ne répond pas.',
    h1: 'Comment écrire au DPD après une fuite',
    entradilla:
      'Si un organisme a perdu le contrôle de vos données, vous avez le droit de savoir ce qu’il en est advenu. Le règlement général sur la protection des données (RGPD) s’applique de la même façon dans toute l’Union européenne.',
    quien: 'Qui est le DPD ?',
    quienTexto:
      'Le délégué à la protection des données (DPD) contrôle la façon dont l’organisme traite les données personnelles et répond aux personnes qui exercent leurs droits. Les organismes publics et de nombreuses entreprises doivent en désigner un et publier ses coordonnées (articles 37 à 39 du RGPD). Elles figurent en général dans la politique de confidentialité.',
    que: 'Ce que vous pouvez demander',
    queLista: [
      ['L’accès', ' (art. 15) : une copie de vos données, leur usage et leurs destinataires.'],
      ['Des informations sur la fuite', ' : si elle vous concerne, quelles données et quelles mesures ont été prises. Si la fuite présente un risque élevé, ils doivent vous en informer (art. 34).'],
      ['L’effacement', ' (art. 17) : la suppression de vos données s’ils n’ont plus de raison de les conserver.'],
    ],
    plazos: 'Délais',
    plazosTexto:
      'L’organisme doit répondre dans un délai d’un mois. Il peut le prolonger de deux mois s’il le justifie et vous en informe au cours du premier mois (art. 12, paragraphe 3). La réponse est gratuite.',
    noContesta: 'S’il ne répond pas',
    noContestaTexto:
      'Envoyez une relance et, sans réponse, introduisez une réclamation auprès de l’autorité de contrôle de votre pays (art. 77). Joignez votre demande et la preuve de son envoi.',
    autoridadPais: 'En Espagne, il s’agit de l’',
    boton: 'Trouver un organisme',
  },

  noEncontrada: { titulo: 'Page introuvable', h1: 'Cette page n’existe pas', volver: 'Retour à la recherche' },
}

export default fr
