/** Proveedores atacados, estado de cada caso y preguntas para saber si conviene escribir ya. {x} es el proveedor. */
const casos = {
  proveedores: {
    titulo: 'Proveedores atacados',
    lema: 'A veces el ataque no es a la empresa que conoces, sino a otra que trabaja para ella.',
    de: 'Afectadas a través de {x}',
    texto: 'Si has tratado con alguna de estas entidades, tus datos pueden haber salido de los sistemas de {x}, aunque ese nombre no te suene. Puede tratarse de más de un ataque.',
    quien: '¿A quién escribir? Normalmente, a la entidad con la que trataste: es quien encargó el servicio y quien debe responderte.',
    ficha: 'Ficha de {x}',
    otros: 'Otros proveedores',
  },
  estados: {
    estado: 'Estado',
    confirmada: 'Confirmada',
    pendiente: 'Por confirmar',
    anunciada: 'Anunciada por el atacante',
    todos: 'Todos los estados',
    nota: '«Confirmada» significa que lo recoge la entidad, una autoridad, la prensa o el registro de origen. «Anunciada por el atacante», que la entidad no la ha confirmado.',
  },
  consulta: {
    titulo: '¿Tiene sentido escribir ya?',
    ayuda: 'Tres preguntas para orientarte. No guardamos tus respuestas.',
    p1: '¿Eres o has sido cliente, usuario o empleado de esta entidad?',
    p2: '¿Te ha avisado o ha confirmado qué datos hay afectados?',
    p3: '¿Ya le has escrito?',
    si: 'Sí',
    no: 'No',
    inicio: 'Responde y te sugerimos el siguiente paso. La decisión es tuya.',
    ajeno: 'Si nunca has tenido relación con la entidad, puede que no te afecte. Si has recibido un aviso, comprueba antes que es auténtico.',
    puedes: 'Puedes preguntarle si te afecta y con qué datos. Revisa bien la carta antes de enviarla.',
    escrito: 'Si ha pasado un mes sin respuesta, puedes enviar un recordatorio o acudir a la autoridad de protección de datos.',
  },
}

export type Casos = typeof casos
export default casos
