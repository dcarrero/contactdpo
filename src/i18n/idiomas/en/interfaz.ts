/** Textos de la interfaz: menús, portada, ficha, formulario… */
import { formatoFecha } from '../../comun'
import type { Interfaz } from '../es/interfaz'
import plantillas, { fecha, locale } from './plantillas'

const en: Interfaz = {
  codigo: 'en',
  nombre: 'English',
  locale,
  fecha,
  fechaCorta: (iso: string) => formatoFecha(locale, iso, 'corta'),
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  /** Qué hace la web, en este idioma; la marca (ContactDPO) es la misma en todos. */
  descriptor: 'Ask the DPO',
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
    titulo: 'ContactDPO: find out what happened to your leaked data',
    antetitulo: 'Free · No sign-up · Your data stays with you',
    lema: 'Ask whoever leaked your data what happened to it.',
    entradilla:
      'Find the organisation, fill in your details and we draft the letter to its Data Protection Officer, citing the law. You send it yourself, from your own email.',
    buscar: 'Company or organisation',
    buscarAyuda: (total: string, conBrechasEs: boolean, conBonjour: boolean) =>
      `Search ${total} breaches from our own sources, companies and the media, ${conBrechasEs ? 'brechas.es, ' : ''}${conBonjour ? 'Bonjour la fuite, ' : ''}Have I Been Pwned and the ICO. What you type never leaves your browser.`,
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
    dpdDerechos: 'Email for data rights requests',
    dpdPostal: 'By post only',
    pendiente: 'Scope pending: the organisation has not yet clarified which data were affected.',
    noVerificada: 'Have I Been Pwned has not been able to verify this breach.',
    quePaso: 'What happened',
    datos: 'Data affected',
    respuesta: 'What the organisation did',
    consejo: 'What you can do',
    fuentes: 'Sources',
    fichaDe: 'Notice from',
    textoEn: (idioma: string) => `Text in ${idioma}, as published by the source.`,
    /** Fichas escritas por nosotros. */
    textoPropio: (idioma: string, revisado: string) => `Text in ${idioma}, written by ContactDPO from the sources cited. Last reviewed: ${revisado}.`,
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
    derechosAyuda: 'This is the address the organisation gives for data rights requests, not its DPO’s.',
    postalTitulo: 'Postal address of the DPO',
    postalAyuda: 'We have not found an email for its DPO. Print the letter, sign it and send it by recorded delivery. Keep the receipt.',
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
    largo: 'The message is too long for your email app. We copy the text when you open it: paste it into the body of the email.',
    sinCorreo: 'Email app not opening, or text cut off? Copy the recipient, the subject and the message and paste them into a new email.',
    sinJs: 'The search and the form need JavaScript, because the letter is prepared in your browser.',
    falta: (cosas: string[]) => `Still missing: ${cosas.join(', ').replace(/, ([^,]*)$/, ' and $1')}.`,
    faltas: {
      entidad: 'the organisation name',
      dpd: 'the DPO email',
      nombre: 'your name',
      correo: 'your email',
      fechaSolicitud: 'the date of your request',
    },
    plazoVigente: (hasta: string) => `A month has not yet passed since your request. Wait until the deadline, unless they have already replied and the answer is not enough. Deadline: ${hasta}.`,
    listoEnviar: 'Ready to send.',
    listoCopiar: 'Ready to copy.',
    listoImprimir: 'Ready to print and post.',
    autoridad: (enlace: string) => `Copy it into your complaint to the ${enlace}. Attach your request and proof that you sent it.`,
    autoridadGenerica: 'Copy it and submit it to the data protection authority of your country.',
    autoridadesUe: 'List of EU data protection authorities',
    plazo: 'They have one month to reply.',
    plazoTexto: 'Keep a copy of the email you send: you will need it if you have to complain to the authority.',
    imprimir: 'Print or save as PDF',
    recordar: 'Remind me in a month',
    recordarAyuda: 'Downloads an event for your calendar. It only contains the organisation name and the link to this page.',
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
      'The calendar reminder is created in your browser and only contains the organisation name and the link to the page.',
    ],
    h2b: 'What is logged',
    parrafos: [
      'To deliver the pages and protect them from attacks, your IP address and other technical request data pass through Cloudflare, which distributes the website, and through our server. Our server is hosted at Stackscale. We keep no visitor log on our server. Cloudflare may keep those data for a limited time, as set out in its privacy policy.',
      'Your browser may offer to autofill your name or email: that is a browser feature, and the data stay on your device.',
    ],
    h2c: 'Controller and your rights',
    responsable: 'Controller of this website:',
    derechos: [
      'The legal basis is our legitimate interest in serving the website and keeping it secure (Article 6(1)(f) GDPR). Cloudflare is a United States company, so those data may be processed outside the European Economic Area, with the safeguards the GDPR requires.',
      'You can exercise your rights of access, erasure, objection and the others recognised by the GDPR by writing to the controller, and you can also complain to your data protection authority. As we do not store what you type, we will normally hold no data that identify you.',
      'The breach pages contain public information about organisations. If one of them shows personal data about you, write to us and we will review it.',
      'If you write to us, we use your email address and what you tell us only to reply and deal with your request.',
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
