import type { Datos, Plantilla } from '../lib/plantillas'

const meses = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
]

export const fecha = (iso: string) => {
  const [a, m, d] = iso.split('-').map(Number)
  return a && m && d ? `${d} de ${meses[m - 1]} de ${a}` : ''
}

const mesesCortos = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic']

export const fechaCorta = (iso: string) => {
  const [a, m, d] = iso.split('-').map(Number)
  return a && m && d ? `${d} ${mesesCortos[m - 1]} ${a}` : ''
}

const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

/** Bloque de identificación al pie. El documento y el teléfono solo aparecen si se rellenan. */
const firma = (d: Datos) =>
  [
    o(d.nombre, 'nombre y apellidos'),
    d.documento.trim() && `DNI/NIE: ${d.documento.trim()}`,
    o(d.correo, 'correo con el que te conoce la entidad'),
    d.telefono.trim() && `Teléfono: ${d.telefono.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

const destinatario = (d: Datos) =>
  `A la atención del Delegado de Protección de Datos de ${o(d.entidad, 'entidad')}:`

const contexto = (d: Datos) =>
  d.fechaAviso
    ? `en relación con la brecha de seguridad de datos personales comunicada el ${fecha(d.fechaAviso)}`
    : 'en relación con la brecha de seguridad de datos personales que les afecta'

export const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    titulo: 'Reclamación por una brecha',
    descripcion:
      'Pide qué datos tuyos se han visto afectados, qué ha hecho la entidad y si lo ha notificado a la autoridad.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `Reclamación por brecha de seguridad de datos personales - ${o(d.nombre, 'nombre')}`,
    cuerpo: (d) => `${destinatario(d)}

Me dirijo a ustedes como posible persona afectada ${contexto(d)}.

Al amparo de los artículos 15, 33 y 34 del Reglamento (UE) 2016/679 (RGPD) y de la Ley Orgánica 3/2018 (LOPDGDD), solicito que en el plazo de un mes me informen por escrito de:

1. Si la brecha ha afectado a mis datos personales y, en ese caso, qué datos concretos se han visto comprometidos.
2. Si entre ellos hay credenciales de acceso y, en ese caso, cómo estaban protegidas las contraseñas.
3. La fecha en que notificaron la brecha a la autoridad de control y su referencia, si existe.
4. Las medidas adoptadas para contener la brecha y reducir los riesgos de suplantación de identidad, fraude o phishing.
5. Si se han bloqueado o renovado las credenciales o identificadores afectados.
6. Una copia de los datos personales que tratan sobre mí, conforme al artículo 15.3 del RGPD.

Me reservo el derecho a presentar una reclamación ante la autoridad de control y a reclamar la indemnización que pudiera corresponder conforme al artículo 82 del RGPD.

Pueden identificarme por este correo, que es el que consta en su relación conmigo. Si necesitan algún dato adicional para localizarme, les ruego que me indiquen cuál.

Atentamente,
${firma(d)}`,
  },
  {
    tipo: 'acceso',
    titulo: 'Derecho de acceso',
    descripcion: 'Pide una copia de todos los datos que la entidad tiene sobre ti, para qué los usa y con quién los comparte.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Ejercicio del derecho de acceso (art. 15 RGPD) - ${o(d.nombre, 'nombre')}`,
    cuerpo: (d) => `${destinatario(d)}

Conforme al artículo 15 del Reglamento (UE) 2016/679 (RGPD), solicito que, de forma gratuita y en el plazo de un mes, me faciliten:

1. Confirmación de si tratan datos personales que me conciernen.
2. Una copia de esos datos.
3. Los fines del tratamiento y las categorías de datos tratados.
4. Los destinatarios a los que se han comunicado o se comunicarán, en particular fuera de la Unión Europea.
5. El plazo previsto de conservación o, si no es posible, los criterios para determinarlo.
6. El origen de los datos, si no los obtuvieron de mí.
7. Si existen decisiones automatizadas, incluida la elaboración de perfiles, y la lógica aplicada.

Pueden identificarme por este correo. Si necesitan algún dato adicional, les ruego que me indiquen cuál.

Atentamente,
${firma(d)}`,
  },
  {
    tipo: 'supresion',
    titulo: 'Derecho de supresión',
    descripcion: 'Pide que borren tus datos si ya no tienen motivo para conservarlos.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Ejercicio del derecho de supresión (art. 17 RGPD) - ${o(d.nombre, 'nombre')}`,
    cuerpo: (d) => `${destinatario(d)}

Conforme al artículo 17 del Reglamento (UE) 2016/679 (RGPD), solicito la supresión de los datos personales que tratan sobre mí, salvo aquellos que estén obligados a conservar por ley. En ese caso, les ruego que me indiquen qué datos conservan, la norma que lo exige y durante cuánto tiempo.

Les pido también que comuniquen la supresión a los destinatarios a los que hayan cedido mis datos, conforme al artículo 19 del RGPD, y que me confirmen por escrito que se ha llevado a cabo en el plazo de un mes.

Atentamente,
${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    titulo: 'Recordatorio: no han contestado',
    descripcion: 'Para cuando ha pasado un mes desde tu solicitud y no has recibido respuesta.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `Solicitud sin respuesta en plazo - ${o(d.nombre, 'nombre')}`,
    cuerpo: (d) => `${destinatario(d)}

El ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[fecha de tu solicitud]'} les envié una solicitud sobre mis datos personales a la que no he recibido respuesta.

El artículo 12.3 del Reglamento (UE) 2016/679 (RGPD) establece que deben responder en el plazo de un mes, prorrogable otros dos meses si lo justifican y me informan de ello dentro del primer mes.

Les ruego que respondan a la mayor brevedad. Si no lo hacen, presentaré una reclamación ante la autoridad de control.

Atentamente,
${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    titulo: 'Reclamación ante la autoridad',
    descripcion:
      'Texto para pegar en la sede electrónica de la autoridad de control si la entidad no responde o la respuesta no es suficiente.',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => 'Reclamación por falta de atención de derechos',
    cuerpo: (d) => `Presento reclamación contra ${o(d.entidad, 'entidad')} conforme al artículo 77 del Reglamento (UE) 2016/679 (RGPD).

Hechos:

1. ${d.fechaAviso ? `El ${fecha(d.fechaAviso)} la entidad comunicó` : 'La entidad ha sufrido'} una brecha de seguridad que puede afectar a mis datos personales.
2. El ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[fecha de tu solicitud]'} solicité a su Delegado de Protección de Datos información sobre los datos afectados y una copia de mis datos, conforme al artículo 15 del RGPD.
3. Ha transcurrido el plazo de un mes del artículo 12.3 del RGPD sin una respuesta completa.

Solicito que se requiera a la entidad para que atienda mi solicitud y que se investigue si ha cumplido sus obligaciones de seguridad y de notificación (artículos 32, 33 y 34 del RGPD).

Adjunto copia de mi solicitud y, en su caso, de la respuesta recibida.

${o(d.nombre, 'nombre y apellidos')}`,
  },
]

export const textos = {
  sitio: 'Reclamaciones al DPD',
  lema: 'Pregunta a quien ha filtrado tus datos qué ha pasado con ellos.',
  buscar: 'Empresa u organismo',
  buscarAyuda: 'Por nombre o dominio. Incluye las brechas de brechas.es y Have I Been Pwned.',
  sinResultados: 'No encontramos esa entidad. Puedes escribir igualmente a su DPD con la plantilla general.',
  escribirSinBrecha: 'Escribir a cualquier entidad',
  privacidadCorta: 'Lo que escribes no sale de tu navegador: el mensaje se abre en tu programa de correo.',
  noAsesoria:
    'Estas plantillas son orientativas y no sustituyen el asesoramiento de un profesional del derecho.',
  campos: {
    nombre: 'Nombre y apellidos',
    correo: 'Correo con el que te conoce la entidad',
    documento: 'DNI o NIE (opcional)',
    telefono: 'Teléfono (opcional)',
    entidad: 'Entidad',
    fechaAviso: 'Fecha del aviso de la brecha',
    fechaSolicitud: 'Fecha de tu primera solicitud',
  } satisfies Record<keyof Datos, string>,
  ayudaDocumento:
    'Solo si la entidad no puede identificarte de otra forma. No envíes copia del documento si no te la piden con un motivo.',
  correoDpd: 'Correo del DPD',
  correoDpdAyuda:
    'Lo encontrarás en la política de privacidad de su web. Suele empezar por «dpd», «dpo», «privacidad» o «protecciondatos».',
  abrirCorreo: 'Abrir en mi correo',
  copiar: 'Copiar el texto',
  copiado: 'Copiado',
  largo: 'El mensaje es largo y algunos programas de correo lo cortan: si pasa, usa «Copiar el texto».',
  fuente: 'Fuente',
  fuenteIngles: 'Descripción original en inglés.',
  afectados: 'cuentas afectadas',
  pendiente: 'Alcance por confirmar',
  plazo:
    'La entidad debe responder en un mes. Guarda una copia del correo enviado: la necesitarás si tienes que reclamar ante la autoridad.',
  reclamarEn: 'Presentar la reclamación en',
  recordar: 'Recordármelo en un mes',
  recordarAyuda: 'Descarga un evento para tu calendario. Solo lleva el nombre de la entidad.',
  recordarTitulo: (entidad: string) => `Comprobar si ${entidad || 'la entidad'} ha respondido a mi solicitud`,
  recordarTexto:
    'Si no han contestado, envía el recordatorio o presenta una reclamación ante la autoridad de control:',
  imprimir: 'Imprimir o guardar en PDF',
  impresoPara: 'Para',
  impresoFecha: 'Fecha',
}
