import type { Datos, Plantilla } from '../lib/plantillas'
import { formatoFecha } from './comun'
import type { Diccionario } from './es'

const locale = 'en-GB'
const fecha = (iso: string) => formatoFecha(locale, iso)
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

1. Whether the breach has affected my personal data and, if so, exactly which data have been compromised.
2. Whether those data include login credentials and, if so, how the passwords were protected.
3. The date on which you notified the breach to the supervisory authority and its reference, if any.
4. The measures taken to contain the breach and to reduce the risk of identity theft, fraud or phishing.
5. Whether the affected credentials or identifiers have been blocked or renewed.
6. A copy of the personal data you hold about me, in accordance with Article 15(3) GDPR.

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

1. ${d.fechaAviso ? `On ${fecha(d.fechaAviso)} the organisation disclosed` : 'The organisation has suffered'} a security breach that may affect my personal data.
2. On ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[date of your request]'} I asked its Data Protection Officer for information about the affected data and for a copy of my data, under Article 15 GDPR.
3. The one-month period set by Article 12(3) GDPR has passed without a complete reply.

I request that the organisation be required to answer my request and that it be investigated whether it has complied with its security and notification obligations (Articles 32, 33 and 34 GDPR).

I attach a copy of my request and, where applicable, of the reply received.

${o(d.nombre, 'full name')}`,
  },
]

const en: Diccionario = {
  codigo: 'en',
  nombre: 'English',
  locale,
  fecha,
  fechaCorta: (iso: string) => formatoFecha(locale, iso, 'corta'),
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  sitio: 'Ask the DPO',
  saltar: 'Skip to content',
  inicio: 'home',
  idioma: 'Language',
  nav: { escribir: 'Write to a DPO', como: 'How it works', privacidad: 'Privacy' },
  pie: {
    lema: 'Free, no sign-up, and nothing you type is stored.',
    fuentes: 'Breach sources',
    aviso: 'These templates are for guidance only and are not a substitute for legal advice.',
  },

  portada: {
    titulo: 'Ask the DPO: find out what happened to your leaked data',
    antetitulo: 'Free · No sign-up · Your data stays with you',
    lema: 'Ask whoever leaked your data what happened to it.',
    entradilla:
      'Find the organisation, fill in your details and we draft the letter to its Data Protection Officer, citing the law. You send it yourself, from your own email.',
    buscar: 'Company or organisation',
    buscarAyuda: (total: string) =>
      `Search ${total} breaches from brechas.es, Have I Been Pwned and the ICO. What you type never leaves your browser.`,
    sinResultados: 'We could not find that organisation. You can still write to its DPO with the general template.',
    escribirSinBrecha: 'Write to any organisation',
    resultados: (n: number) => (n ? `${n} ${n === 1 ? 'result' : 'results'}` : 'No results'),
    conDpd: 'DPO email available',
    recientes: 'Recent breaches',
    noEsta: 'Not listed? Write to any organisation →',
  },

  pasos: {
    titulo: 'How it works',
    lista: [
      { t: 'Find the organisation', d: 'The company or public body that suffered the breach or holds your data.' },
      { t: 'Choose and fill in', d: 'Complaint, access, erasure or reminder. You see the letter as you type.' },
      { t: 'Send it yourself', d: 'It opens in your email, addressed to the DPO. They have one month to reply.' },
    ],
  },

  ficha: {
    titulo: (entidad: string) => `${entidad} data breach: ask its DPO`,
    descripcion: (entidad: string, f: string) =>
      `What is known about the ${entidad} breach of ${fecha(f)} and how to ask its Data Protection Officer whether it affects you.`,
    volver: 'Search another organisation',
    antetitulo: 'Data breach',
    aviso: 'Notice',
    publicada: 'Published',
    incidente: 'Breach date',
    cuentas: 'Affected accounts',
    riesgo: 'Risk',
    riesgos: { 'muy-alto': 'Very high', alto: 'High', medio: 'Medium', bajo: 'Low' },
    dpd: 'DPO',
    dpdOk: 'Email verified',
    dpdFuente: 'Email given by brechas.es',
    dpdNo: 'Email not found yet',
    pendiente: 'Scope pending: the organisation has not yet clarified which data were affected.',
    noVerificada: 'Have I Been Pwned has not been able to verify this breach.',
    quePaso: 'What happened',
    datos: 'Data affected',
    respuesta: 'What the organisation did',
    consejo: 'What you can do',
    fuentes: 'Sources',
    fichaDe: 'Notice from',
    idiomasTexto: { es: 'Spanish', en: 'English', fr: 'French', de: 'German' },
    textoEn: (idioma: string) => `Text in ${idioma}, as published by the source.`,
  },

  escribir: {
    titulo: 'Write to the DPO of any organisation',
    descripcion:
      'Templates to exercise your data protection rights with any company or public body, even if it is not in our breach register.',
    antetitulo: 'Your rights',
    entradilla:
      'Even without a breach, you have the right to know what data a company or public body holds about you, what it uses it for, and to ask for it to be deleted.',
  },

  generador: {
    titulo: 'Prepare your letter',
    privacidad: 'What you type never leaves your browser: the message opens in your own email app.',
    paso1: 'What do you want to ask?',
    grupos: { inicial: 'First request', seguimiento: 'If they have not replied' },
    paso2: 'Who is it for?',
    paso2Autoridad: 'Who is the complaint against?',
    paso3: 'Your details',
    paso3Ayuda: 'They let the organisation identify you. They are not stored anywhere.',
    paso4: 'Review and send',
    obligatorio: 'required',
    paraEnviar: 'to send it by email',
    campos: {
      nombre: 'Full name',
      correo: 'Your email',
      documento: 'ID document number',
      telefono: 'Phone',
      entidad: 'Organisation',
      fechaAviso: 'Date of the breach notice',
      fechaSolicitud: 'When you sent your request',
    },
    ejemplos: { nombre: 'First name Last name', correo: 'you@email.com', dpd: 'dpo@company.com', documento: '', telefono: '' },
    cambiarEntidad: 'Change organisation',
    correoDpd: 'DPO email',
    dpdComprobado: (enlace: string) => `Checked on ${enlace}. Make sure it is still current.`,
    dpdPolitica: 'its privacy policy',
    dpdDeBrechas: 'Given in the brechas.es notice. Check it against their privacy policy.',
    dpdAyuda: 'You will find it in the privacy policy on their website. It often starts with “dpo”, “privacy” or “dataprotection”.',
    buscarDpd: 'Search for their privacy policy',
    buscarDpdConsulta: (entidad: string) => `${entidad} privacy policy data protection officer`,
    otraPestana: '(opens in a new tab)',
    errorCorreo: 'This does not look like a valid email. Check it has an @ and a domain.',
    errorDocumento: 'The letter does not match the number. Please check it.',
    ayudaCorreo: 'Use the one the organisation knows you by, so they can find you without asking for ID.',
    ayudaDocumento: 'Only if the organisation cannot identify you otherwise. Do not send a copy of your ID unless they ask with a reason.',
    opcionales: 'Add ID number or phone',
    opcional: '(optional)',
    para: 'To',
    asunto: 'Subject',
    mensaje: 'Message',
    sinDpd: '[DPO email]',
    abrirCorreo: 'Open in my email',
    copiar: 'Copy',
    copiarDpd: 'Copy DPO email',
    copiarAsunto: 'Copy subject',
    copiarMensaje: 'Copy message',
    copiado: 'Copied',
    largo: 'The message is long and some email apps cut it off. If that happens, use “Copy message”.',
    falta: (cosas: string[]) => `Still missing: ${cosas.join(', ').replace(/, ([^,]*)$/, ' and $1')}.`,
    faltas: {
      entidad: 'the organisation name',
      dpd: 'the DPO email',
      nombre: 'your name',
      correo: 'your email',
      fechaSolicitud: 'the date of your request',
    },
    listoEnviar: 'Ready to send.',
    listoCopiar: 'Ready to copy.',
    autoridad: (enlace: string) => `Copy it into your complaint to the ${enlace}. Attach your request and proof that you sent it.`,
    autoridadGenerica: 'Copy it and submit it to the data protection authority of your country.',
    autoridadesUe: 'List of EU data protection authorities',
    plazo: 'They have one month to reply.',
    plazoTexto: 'Keep a copy of the email you send: you will need it if you have to complain to the authority.',
    imprimir: 'Print or save as PDF',
    recordar: 'Remind me in a month',
    recordarAyuda: 'Downloads a calendar event. It only contains the organisation name.',
    recordarTitulo: (entidad: string) => `Check whether ${entidad || 'the organisation'} has answered my request`,
    recordarTexto: 'If they have not replied, send the reminder or complain to the supervisory authority:',
    recordarArchivo: 'dpo-reminder.ics',
    impresoFecha: 'Date',
    textoEscrito: 'Letter text',
  },

  privacidad: {
    titulo: 'Privacy',
    descripcion: 'What data this website processes: none of what you type.',
    h1: 'We do not store what you type',
    entradilla:
      'This website is a set of static pages. The templates are filled in in your browser and are never sent to any server of ours.',
    h2a: 'What happens to your data',
    puntos: [
      'The “Open in my email” button passes the text to your own email app. You decide whether to send it.',
      'There are no accounts, no submitted forms and no database.',
      'We use no cookies and store nothing in your browser.',
      'There are no analytics or third-party scripts. Fonts are served from this website.',
      'The search downloads an index of breaches and filters it on your device: what you type never leaves it.',
      'The calendar reminder is created in your browser and only contains the organisation name.',
    ],
    h2b: 'What is logged',
    parrafos: [
      'The hosting provider may log technical request data, such as your IP address, to serve the pages and protect them from attacks.',
      'Your browser may offer to autofill your name or email: that is a browser feature, and the data stay on your device.',
    ],
  },

  como: {
    titulo: 'How to ask a DPO about a data breach',
    descripcion:
      'What a Data Protection Officer is, what you can ask after a breach, how long they have to reply and what to do if they do not.',
    h1: 'How to ask the DPO after a breach',
    entradilla:
      'If an organisation has lost control of your data, you have the right to know what happened to it. The General Data Protection Regulation (GDPR) applies in the same way across the European Union.',
    quien: 'Who is the DPO?',
    quienTexto:
      'The Data Protection Officer (DPO) oversees how the organisation processes personal data and handles requests from people exercising their rights. Public bodies and many companies must appoint one and publish their contact details (Articles 37 to 39 GDPR). You will usually find them in the privacy policy.',
    que: 'What you can ask for',
    queLista: [
      ['Access', ' (Art. 15): a copy of your data, what it is used for and who it is shared with.'],
      ['Information about the breach', ': whether it affects you, which data and what measures have been taken. If the breach poses a high risk, they must tell you (Art. 34).'],
      ['Erasure', ' (Art. 17): deletion of your data if they no longer have a reason to keep it.'],
    ],
    plazos: 'Deadlines',
    plazosTexto:
      'The organisation must reply within one month. It may extend this by two further months if it justifies it and tells you within the first month (Art. 12(3)). Replying is free of charge.',
    noContesta: 'If they do not reply',
    noContestaTexto:
      'Send a reminder and, if they still do not reply, lodge a complaint with the supervisory authority of your country (Art. 77). Attach your request and proof that you sent it.',
    autoridadPais: 'In Spain, it is the',
    boton: 'Find an organisation',
  },

  noEncontrada: { titulo: 'Page not found', h1: 'This page does not exist', volver: 'Back to search' },
}

export default en
