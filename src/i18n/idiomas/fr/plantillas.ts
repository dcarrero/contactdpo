import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'
import { formatoFecha } from '../../comun'

export const locale = 'fr-FR'
export const fecha = (iso: string) => formatoFecha(locale, iso)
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

1. Quand la violation s’est produite, en quoi elle a consisté et quand vous en avez eu connaissance.
2. Si la violation a touché mes données personnelles et, le cas échéant, quelles données précises ont été compromises.
3. Si ces données comprennent des identifiants de connexion et, le cas échéant, comment les mots de passe étaient protégés.
4. La date à laquelle vous avez notifié la violation à l'autorité de contrôle et sa référence, le cas échéant.
5. Les conséquences probables pour moi et ce que vous me recommandez de faire pour me protéger.
6. Les mesures prises pour contenir la violation et réduire les risques d'usurpation d'identité, de fraude ou d'hameçonnage.
7. Si les identifiants concernés ont été bloqués ou renouvelés.
8. Une copie des données personnelles que vous détenez à mon sujet, conformément à l'article 15, paragraphe 3, du RGPD.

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

${numerar([
  d.brecha && `${d.fechaAviso ? `Le ${fecha(d.fechaAviso)}, l'organisme a annoncé` : "L'organisme a subi"} une violation de sécurité susceptible de concerner mes données personnelles.`,
  `Le ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[date de votre demande]'}, j'ai adressé à son délégué à la protection des données une demande d'exercice de mes droits, en application des articles 15 à 22 du RGPD.`,
  !d.plazoVigente && `Le délai d'un mois prévu à l'article 12, paragraphe 3, du RGPD a expiré sans réponse complète.`,
])}

${d.brecha ? `Je demande que l'organisme soit mis en demeure de répondre à ma demande et que soit examiné le respect de ses obligations de sécurité et de notification (articles 32, 33 et 34 du RGPD).` : `Je demande que l'organisme soit mis en demeure de répondre à ma demande.`}

Je joins une copie de ma demande et, le cas échéant, de la réponse reçue.

${o(d.nombre, 'prénom et nom')}`,
  },
]

export default plantillas
