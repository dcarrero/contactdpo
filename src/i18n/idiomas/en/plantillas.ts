import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'
import { formatoFecha } from '../../comun'

export const locale = 'en-GB'
export const fecha = (iso: string) => formatoFecha(locale, iso)
const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

const firma = (d: Datos) =>
  [
    o(d.nombre, 'full name'),
    d.documento.trim() && `ID document: ${d.documento.trim()}`,
    o(d.correo, 'your email'),
    d.telefono.trim() && `Phone: ${d.telefono.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

const destinatario = (d: Datos) => `To the Data Protection Officer of ${o(d.entidad, 'organisation')}:`

const contexto = (d: Datos) =>
  d.fechaAviso
    ? `regarding the personal data breach notified on ${fecha(d.fechaAviso)}`
    : 'regarding the personal data breach affecting your organisation'

/**
 * Plantillas en inglés para cualquier país de la UE: citan solo el RGPD, sin leyes nacionales.
 * Pendientes de revisión por una persona nativa con conocimientos de protección de datos.
 */
const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: 'Data breach complaint',
    descripcion: 'Which of your data were affected and what the organisation has done about it.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `Request regarding a personal data breach - ${o(d.nombre, 'name')}`,
    cuerpo: (d) => `${destinatario(d)}

I am writing to you as a potentially affected data subject ${contexto(d)}.

Under Articles 15, 33 and 34 of Regulation (EU) 2016/679 (GDPR), I request that you inform me in writing, within one month, of:

1. When the breach happened, what it consisted of and when you became aware of it.
2. Whether the breach has affected my personal data and, if so, exactly which data have been compromised.
3. Whether those data include login credentials and, if so, how the passwords were protected.
4. The date on which you notified the breach to the supervisory authority and its reference, if any.
5. The likely consequences for me and what you recommend I do to protect myself.
6. The measures taken to contain the breach and to reduce the risk of identity theft, fraud or phishing.
7. Whether the affected credentials or identifiers have been blocked or renewed.
8. A copy of the personal data you hold about me, in accordance with Article 15(3) GDPR.

I reserve the right to lodge a complaint with the supervisory authority and to claim any compensation that may be due under Article 82 GDPR.

You can identify me by this email address, which is the one linked to my relationship with you. If you need any further information to locate my data, please tell me what it is.

Yours faithfully,
${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: 'Right of access',
    descripcion: 'A copy of your data, what they use it for and who they share it with.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Subject access request (Article 15 GDPR) - ${o(d.nombre, 'name')}`,
    cuerpo: (d) => `${destinatario(d)}

Under Article 15 of Regulation (EU) 2016/679 (GDPR), I request that you provide me, free of charge and within one month, with:

1. Confirmation of whether you process personal data concerning me.
2. A copy of those data.
3. The purposes of the processing and the categories of data processed.
4. The recipients to whom the data have been or will be disclosed, in particular outside the European Union.
5. The envisaged retention period or, if not possible, the criteria used to determine it.
6. The source of the data, if they were not collected from me.
7. Whether automated decision-making, including profiling, takes place, and the logic involved.

You can identify me by this email address. If you need any further information, please tell me what it is.

Yours faithfully,
${firma(d)}`,
  },
  {
    tipo: 'supresion',
    grupo: 'inicial',
    titulo: 'Right to erasure',
    descripcion: 'Ask them to delete your data if they no longer have a reason to keep it.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Erasure request (Article 17 GDPR) - ${o(d.nombre, 'name')}`,
    cuerpo: (d) => `${destinatario(d)}

Under Article 17 of Regulation (EU) 2016/679 (GDPR), I request the erasure of the personal data you hold about me, except for any data you are required by law to keep. In that case, please tell me which data you keep, the legal provision that requires it and for how long.

I also ask you to communicate the erasure to any recipients to whom you have disclosed my data, in accordance with Article 19 GDPR, and to confirm in writing within one month that it has been carried out.

Yours faithfully,
${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    grupo: 'seguimiento',
    titulo: 'Reminder',
    descripcion: 'A month has passed since your request and you have had no reply.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `Request not answered within the deadline - ${o(d.nombre, 'name')}`,
    cuerpo: (d) => `${destinatario(d)}

On ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[date of your request]'} I sent you a request about my personal data, to which I have not received a reply.

Article 12(3) of Regulation (EU) 2016/679 (GDPR) requires you to respond within one month. This period may be extended by two further months only if you justify it and inform me within the first month.

Please reply as soon as possible. Otherwise, I will lodge a complaint with the supervisory authority.

Yours faithfully,
${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    grupo: 'seguimiento',
    titulo: 'Complain to the authority',
    descripcion: 'Text for the supervisory authority if they still do not reply or the reply is not enough.',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => 'Complaint: data protection request not answered',
    cuerpo: (d) => `I lodge a complaint against ${o(d.entidad, 'organisation')} under Article 77 of Regulation (EU) 2016/679 (GDPR).

Facts:

${numerar([
  d.brecha && `${d.fechaAviso ? `On ${fecha(d.fechaAviso)} the organisation disclosed` : 'The organisation has suffered'} a security breach that may affect my personal data.`,
  `On ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[date of your request]'} I sent its Data Protection Officer a request to exercise my rights under Articles 15 to 22 GDPR.`,
  !d.plazoVigente && `The one-month period set by Article 12(3) GDPR has passed without a complete reply.`,
])}

${d.brecha ? `I request that the organisation be required to answer my request and that it be investigated whether it has complied with its security and notification obligations (Articles 32, 33 and 34 GDPR).` : `I request that the organisation be required to answer my request.`}

I attach a copy of my request and, where applicable, of the reply received.

${o(d.nombre, 'full name')}`,
  },
]

export default plantillas
