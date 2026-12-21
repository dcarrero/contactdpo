import type { Casos } from '../es/casos'

const casos: Casos = {
  proveedores: {
    titulo: 'Suppliers attacked',
    lema: 'Sometimes the attack is not on the company you know, but on another one that works for it.',
    de: 'Affected through {x}',
    texto: 'If you have dealt with any of these organisations, your data may have been taken from the systems of {x}, even if that name means nothing to you. More than one attack may be involved.',
    quien: 'Who should you write to? Usually the organisation you dealt with: it hired the service and it is the one that should answer you.',
    ficha: 'Page on {x}',
    otros: 'Other suppliers',
  },
  estados: {
    estado: 'Status',
    confirmada: 'Confirmed',
    pendiente: 'To be confirmed',
    anunciada: 'Claimed by the attacker',
    todos: 'All statuses',
    nota: '“Confirmed” means it is reported by the organisation, an authority, the press or the original register. “Claimed by the attacker” means the organisation has not confirmed it.',
  },
  consulta: {
    titulo: 'Does it make sense to write now?',
    ayuda: 'Three questions to guide you. We do not store your answers.',
    p1: 'Are you, or have you been, a customer, user or employee of this organisation?',
    p2: 'Has it notified you or confirmed which data are affected?',
    p3: 'Have you already written to it?',
    si: 'Yes',
    no: 'No',
    inicio: 'Answer and we will suggest the next step. The decision is yours.',
    ajeno: 'If you have never had any relationship with the organisation, you may not be affected. If you have received a notice, first check that it is genuine.',
    puedes: 'You can ask whether you are affected and which data are involved. Read the letter carefully before sending it.',
    escrito: 'If a month has passed without a reply, you can send a reminder or go to the data protection authority.',
  },
  queHacer: {
    titulo: 'What to do for each type of data',
    lema: 'Tick the data mentioned in the notice and you will see what to do first. We do not store what you tick.',
    pregunta: 'Which of your data were exposed?',
    despues: 'Want to ask the organisation? Find it and see whether it makes sense to write now.',
    datos: {
      clave: { nombre: 'Password', primero: 'Change it on that service and everywhere else you use it.', luego: 'Then turn on two-step verification.' },
      tarjeta: { nombre: 'Bank card', primero: 'Tell your bank and ask whether the card should be cancelled.', luego: 'Check your charges and dispute any you do not recognise as soon as possible.' },
      banco: { nombre: 'Bank account', primero: 'Tell your bank that your account number was exposed and check your transactions.', luego: 'Dispute with your bank any you did not authorise.' },
      documento: { nombre: 'Identity document or social security number', primero: 'Watch out for contracts or loans in your name that you did not request.', luego: 'If a copy was exposed, ask the police whether to report it and renew the document. If someone uses your identity, report it.' },
      salud: { nombre: 'Health data', primero: 'Be wary of anyone who mentions them to ask you for money or more data.', luego: 'Even if they know real details, it may be a scam.' },
      contacto: { nombre: 'Phone, email or address', primero: 'Be wary of calls and messages that mention the case to ask for passwords or payments.', luego: 'Go to the official website yourself, not through a link you are sent.' },
    },
  },
  baja: {
    titulo: 'No longer a customer?',
    texto: 'You can ask them to delete the data about you that they no longer need. That way there is less to lose if it happens again.',
    retener: 'They may keep what the law requires them to retain, such as invoices, but they must tell you what they keep and why.',
    bloqueo: 'In Spain, whatever they must keep by law, such as invoices, has to be blocked so that it is not used for other purposes.',
    cliente: 'If you are still a customer, you will need to close your account first.',
    consejo: 'Write from the email address they know you by, and do not attach your identity document unless they ask for it with a reason.',
    modelo: '{x}: official template',
    web: '{x}: official website',
  },
  correccion: {
    titulo: 'Is something wrong on this page?',
    texto: 'You can write to us, although we update these pages with what the affected organisation publishes, sites that track data leaks and the news media. If we handle this differently in the future, we will say so here.',
    entidad: 'If you represent the organisation, the most useful step is to publish a statement: we will link to it alongside the other sources.',
    escribir: 'Write to ContactDPO',
    asunto: 'Page on {x}',
  },
}

export default casos
