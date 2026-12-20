import type { Datos, Plantilla } from '../lib/plantillas'
import { formatoFecha } from './comun'
import type { Diccionario } from './es'

const locale = 'fr-FR'
const fecha = (iso: string) => formatoFecha(locale, iso)
const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

const firma = (d: Datos) =>
  [
    o(d.nombre, 'prénom et nom'),
    d.documento.trim() && `Pièce d'identité : ${d.documento.trim()}`,
    o(d.correo, 'votre e-mail'),
    d.telefono.trim() && `Téléphone : ${d.telefono.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

const destinatario = (d: Datos) => `À l'attention du délégué à la protection des données de ${o(d.entidad, 'organisme')},`

const contexto = (d: Datos) =>
  d.fechaAviso
    ? `concernant la violation de données à caractère personnel notifiée le ${fecha(d.fechaAviso)}`
    : 'concernant la violation de données à caractère personnel qui touche votre organisme'

/**
 * Plantillas en francés para cualquier país de la UE: citan solo el RGPD.
 * Pendientes de revisión por una persona nativa con conocimientos de protección de datos.
 */
const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: 'Réclamation après une fuite',
    descripcion: 'Quelles données vous concernant sont touchées et ce que l’organisme a fait.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `Demande relative à une violation de données personnelles - ${o(d.nombre, 'nom')}`,
    cuerpo: (d) => `${destinatario(d)}

Je m'adresse à vous en tant que personne potentiellement concernée ${contexto(d)}.

En application des articles 15, 33 et 34 du règlement (UE) 2016/679 (RGPD), je vous demande de m'indiquer par écrit, dans un délai d'un mois :

1. Si la violation a touché mes données personnelles et, le cas échéant, quelles données précises ont été compromises.
2. Si ces données comprennent des identifiants de connexion et, le cas échéant, comment les mots de passe étaient protégés.
3. La date à laquelle vous avez notifié la violation à l'autorité de contrôle et sa référence, le cas échéant.
4. Les mesures prises pour contenir la violation et réduire les risques d'usurpation d'identité, de fraude ou d'hameçonnage.
5. Si les identifiants concernés ont été bloqués ou renouvelés.
6. Une copie des données personnelles que vous détenez à mon sujet, conformément à l'article 15, paragraphe 3, du RGPD.

Je me réserve le droit d'introduire une réclamation auprès de l'autorité de contrôle et de demander la réparation qui pourrait m'être due en vertu de l'article 82 du RGPD.

Vous pouvez m'identifier grâce à cette adresse e-mail, qui est celle liée à notre relation. Si vous avez besoin d'une information complémentaire pour retrouver mes données, merci de me préciser laquelle.

Veuillez agréer mes salutations distinguées.
${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: 'Droit d’accès',
    descripcion: 'Une copie de vos données, leur usage et les destinataires.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Demande de droit d'accès (article 15 du RGPD) - ${o(d.nombre, 'nom')}`,
    cuerpo: (d) => `${destinatario(d)}

En application de l'article 15 du règlement (UE) 2016/679 (RGPD), je vous demande de me communiquer, gratuitement et dans un délai d'un mois :

1. La confirmation que des données personnelles me concernant sont ou ne sont pas traitées.
2. Une copie de ces données.
3. Les finalités du traitement et les catégories de données traitées.
4. Les destinataires auxquels les données ont été ou seront communiquées, en particulier en dehors de l'Union européenne.
5. La durée de conservation envisagée ou, à défaut, les critères utilisés pour la déterminer.
6. La source des données, si elles n'ont pas été collectées auprès de moi.
7. L'existence d'une prise de décision automatisée, y compris un profilage, et la logique sous-jacente.

Vous pouvez m'identifier grâce à cette adresse e-mail. Si vous avez besoin d'une information complémentaire, merci de me préciser laquelle.

Veuillez agréer mes salutations distinguées.
${firma(d)}`,
  },
  {
    tipo: 'supresion',
    grupo: 'inicial',
    titulo: 'Droit à l’effacement',
    descripcion: 'Demander la suppression de vos données s’il n’y a plus de raison de les garder.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Demande d'effacement (article 17 du RGPD) - ${o(d.nombre, 'nom')}`,
    cuerpo: (d) => `${destinatario(d)}

En application de l'article 17 du règlement (UE) 2016/679 (RGPD), je vous demande d'effacer les données personnelles que vous détenez à mon sujet, à l'exception de celles que la loi vous oblige à conserver. Dans ce cas, merci de m'indiquer quelles données vous conservez, la disposition légale qui l'impose et pour quelle durée.

Je vous demande également de notifier cet effacement aux destinataires auxquels vous avez communiqué mes données, conformément à l'article 19 du RGPD, et de me confirmer par écrit, dans un délai d'un mois, qu'il a été effectué.

Veuillez agréer mes salutations distinguées.
${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    grupo: 'seguimiento',
    titulo: 'Relance',
    descripcion: 'Un mois s’est écoulé depuis votre demande, sans réponse.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `Demande restée sans réponse dans le délai légal - ${o(d.nombre, 'nom')}`,
    cuerpo: (d) => `${destinatario(d)}

Le ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[date de votre demande]'}, je vous ai adressé une demande concernant mes données personnelles, restée sans réponse.

L'article 12, paragraphe 3, du règlement (UE) 2016/679 (RGPD) vous impose de répondre dans un délai d'un mois. Ce délai ne peut être prolongé de deux mois que si vous le justifiez et m'en informez au cours du premier mois.

Je vous remercie de me répondre dans les meilleurs délais. À défaut, j'introduirai une réclamation auprès de l'autorité de contrôle.

Veuillez agréer mes salutations distinguées.
${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    grupo: 'seguimiento',
    titulo: 'Saisir l’autorité',
    descripcion: 'Texte pour l’autorité de contrôle si l’organisme ne répond toujours pas ou répond mal.',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => 'Réclamation : demande relative à mes données restée sans réponse',
    cuerpo: (d) => `J'introduis une réclamation contre ${o(d.entidad, 'organisme')} en application de l'article 77 du règlement (UE) 2016/679 (RGPD).

Faits :

1. ${d.fechaAviso ? `Le ${fecha(d.fechaAviso)}, l'organisme a annoncé` : "L'organisme a subi"} une violation de sécurité susceptible de concerner mes données personnelles.
2. Le ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[date de votre demande]'}, j'ai demandé à son délégué à la protection des données des informations sur les données concernées et une copie de mes données, en application de l'article 15 du RGPD.
3. Le délai d'un mois prévu à l'article 12, paragraphe 3, du RGPD a expiré sans réponse complète.

Je demande que l'organisme soit mis en demeure de répondre à ma demande et que soit examiné le respect de ses obligations de sécurité et de notification (articles 32, 33 et 34 du RGPD).

Je joins une copie de ma demande et, le cas échéant, de la réponse reçue.

${o(d.nombre, 'prénom et nom')}`,
  },
]

const fr: Diccionario = {
  codigo: 'fr',
  nombre: 'Français',
  locale,
  fecha,
  fechaCorta: (iso: string) => formatoFecha(locale, iso, 'corta'),
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  sitio: 'Écrire au DPD',
  saltar: 'Aller au contenu',
  inicio: 'accueil',
  idioma: 'Langue',
  nav: { escribir: 'Écrire à un DPD', como: 'Comment ça marche', privacidad: 'Confidentialité' },
  pie: {
    lema: 'Gratuit, sans inscription, et rien de ce que vous écrivez n’est conservé.',
    fuentes: 'Sources des fuites',
    aviso: 'Ces modèles sont fournis à titre indicatif et ne remplacent pas l’avis d’un professionnel du droit.',
  },

  portada: {
    titulo: 'Écrire au DPD : demandez ce que sont devenues vos données divulguées',
    antetitulo: 'Gratuit · Sans inscription · Vos données restent chez vous',
    lema: 'Demandez à qui a laissé fuiter vos données ce qu’il en est advenu.',
    entradilla:
      'Trouvez l’organisme, saisissez vos informations et nous rédigeons le courrier à son délégué à la protection des données, avec les articles de loi. Vous l’envoyez vous-même, depuis votre messagerie.',
    buscar: 'Entreprise ou organisme',
    buscarAyuda: (total: string) =>
      `Parmi ${total} fuites issues de brechas.es, de Have I Been Pwned et de l’ICO. Ce que vous tapez ne quitte pas votre navigateur.`,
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
    pendiente: 'Portée à confirmer : l’organisme n’a pas encore précisé quelles données sont touchées.',
    noVerificada: 'Have I Been Pwned n’a pas pu vérifier cette fuite.',
    quePaso: 'Ce qui s’est passé',
    datos: 'Données touchées',
    respuesta: 'Ce qu’a fait l’organisme',
    consejo: 'Ce que vous pouvez faire',
    fuentes: 'Sources',
    fichaDe: 'Fiche de',
    idiomasTexto: { es: 'espagnol', en: 'anglais', fr: 'français', de: 'allemand' },
    textoEn: (idioma: string) => `Texte en ${idioma}, tel que publié par la source.`,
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
    largo: 'Le message est long et certaines messageries le coupent. Dans ce cas, utilisez « Copier le message ».',
    falta: (cosas: string[]) => `Il manque ${cosas.join(', ').replace(/, ([^,]*)$/, ' et $1')}.`,
    faltas: {
      entidad: 'le nom de l’organisme',
      dpd: 'l’e-mail du DPD',
      nombre: 'votre nom',
      correo: 'votre e-mail',
      fechaSolicitud: 'la date de votre demande',
    },
    listoEnviar: 'Prêt à envoyer.',
    listoCopiar: 'Prêt à copier.',
    autoridad: (enlace: string) => `Copiez-le dans votre réclamation auprès de l’${enlace}. Joignez votre demande et la preuve de son envoi.`,
    autoridadGenerica: 'Copiez-le et adressez-le à l’autorité de protection des données de votre pays.',
    autoridadesUe: 'Liste des autorités de l’UE',
    plazo: 'Ils ont un mois pour répondre.',
    plazoTexto: 'Gardez une copie de l’e-mail envoyé : elle vous sera utile pour saisir l’autorité.',
    imprimir: 'Imprimer ou enregistrer en PDF',
    recordar: 'Me le rappeler dans un mois',
    recordarAyuda: 'Télécharge un événement d’agenda. Il ne contient que le nom de l’organisme.',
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
      'Le rappel d’agenda est créé dans votre navigateur et ne contient que le nom de l’organisme.',
    ],
    h2b: 'Ce qui est enregistré',
    parrafos: [
      'L’hébergeur peut enregistrer des données techniques des requêtes, comme l’adresse IP, pour servir les pages et les protéger des attaques.',
      'Votre navigateur peut proposer de remplir votre nom ou votre e-mail : c’est une fonction du navigateur, et ces données restent sur votre appareil.',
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
