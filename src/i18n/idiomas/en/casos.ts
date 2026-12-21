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
}

export default casos
