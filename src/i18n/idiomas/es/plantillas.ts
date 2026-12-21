import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'
import { formatoFecha } from '../../comun'

export const locale = 'es-ES'
export const fecha = (iso: string) => formatoFecha(locale, iso)
const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

/** Bloque de identificación al pie. El documento y el teléfono solo aparecen si se rellenan. */
const firma = (d: Datos) =>
  [
    o(d.nombre, 'nombre y apellidos'),
    d.documento.trim() && `DNI/NIE: ${d.documento.trim()}`,
    o(d.correo, 'tu correo'),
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

const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: 'Reclamación por una brecha',
    descripcion: 'Qué datos tuyos se han visto afectados y qué ha hecho la entidad.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `Reclamación por brecha de seguridad de datos personales - ${o(d.nombre, 'nombre')}`,
    cuerpo: (d) => `${destinatario(d)}

Me dirijo a ustedes como posible persona afectada ${contexto(d)}.

Al amparo de los artículos 15, 33 y 34 del Reglamento (UE) 2016/679 (RGPD) y de la Ley Orgánica 3/2018 (LOPDGDD), solicito que en el plazo de un mes me informen por escrito de:

1. Cuándo se produjo la brecha, en qué consistió y cuándo tuvieron constancia de ella.
2. Si la brecha ha afectado a mis datos personales y, en ese caso, qué datos concretos se han visto comprometidos.
3. Si entre ellos hay credenciales de acceso y, en ese caso, cómo estaban protegidas las contraseñas.
4. La fecha en que notificaron la brecha a la autoridad de control y su referencia, si existe.
5. Las posibles consecuencias que puede tener para mí y qué me recomiendan hacer para protegerme.
6. Las medidas adoptadas para contener la brecha y reducir los riesgos de suplantación de identidad, fraude o phishing.
7. Si se han bloqueado o renovado las credenciales o identificadores afectados.
8. Una copia de los datos personales que tratan sobre mí, conforme al artículo 15.3 del RGPD.

Me reservo el derecho a presentar una reclamación ante la autoridad de control y a reclamar la indemnización que pudiera corresponder conforme al artículo 82 del RGPD.

Pueden identificarme por este correo, que es el que consta en su relación conmigo. Si necesitan algún dato adicional para localizarme, les ruego que me indiquen cuál.

Atentamente,
${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: 'Derecho de acceso',
    descripcion: 'Una copia de tus datos, para qué los usan y con quién los comparten.',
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
    grupo: 'inicial',
    titulo: 'Derecho de supresión',
    descripcion: 'Que borren tus datos si ya no tienen motivo para conservarlos.',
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
    grupo: 'seguimiento',
    titulo: 'Recordatorio',
    descripcion: 'Ha pasado un mes desde tu solicitud y no has recibido respuesta.',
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
    grupo: 'seguimiento',
    titulo: 'Reclamar ante la autoridad',
    descripcion: 'Texto para la autoridad de control si siguen sin responder o la respuesta no basta.',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => 'Reclamación por falta de atención de derechos',
    cuerpo: (d) => `Presento reclamación contra ${o(d.entidad, 'entidad')} conforme al artículo 77 del Reglamento (UE) 2016/679 (RGPD).

Hechos:

${numerar([
  d.brecha && `${d.fechaAviso ? `El ${fecha(d.fechaAviso)} la entidad comunicó` : 'La entidad ha sufrido'} una brecha de seguridad que puede afectar a mis datos personales.`,
  `El ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[fecha de tu solicitud]'} presenté a su Delegado de Protección de Datos una solicitud para ejercer mis derechos, conforme a los artículos 15 a 22 del RGPD.`,
  !d.plazoVigente && `Ha transcurrido el plazo de un mes del artículo 12.3 del RGPD sin una respuesta completa.`,
])}

${d.brecha ? `Solicito que se requiera a la entidad para que atienda mi solicitud y que se investigue si ha cumplido sus obligaciones de seguridad y de notificación (artículos 32, 33 y 34 del RGPD).` : `Solicito que se requiera a la entidad para que atienda mi solicitud.`}

Adjunto copia de mi solicitud y, en su caso, de la respuesta recibida.

${o(d.nombre, 'nombre y apellidos')}`,
  },
]

export default plantillas
