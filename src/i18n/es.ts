import type { Datos, Plantilla } from '../lib/plantillas'
import { formatoFecha } from './comun'

const locale = 'es-ES'
const fecha = (iso: string) => formatoFecha(locale, iso)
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

1. ${d.fechaAviso ? `El ${fecha(d.fechaAviso)} la entidad comunicó` : 'La entidad ha sufrido'} una brecha de seguridad que puede afectar a mis datos personales.
2. El ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[fecha de tu solicitud]'} solicité a su Delegado de Protección de Datos información sobre los datos afectados y una copia de mis datos, conforme al artículo 15 del RGPD.
3. Ha transcurrido el plazo de un mes del artículo 12.3 del RGPD sin una respuesta completa.

Solicito que se requiera a la entidad para que atienda mi solicitud y que se investigue si ha cumplido sus obligaciones de seguridad y de notificación (artículos 32, 33 y 34 del RGPD).

Adjunto copia de mi solicitud y, en su caso, de la respuesta recibida.

${o(d.nombre, 'nombre y apellidos')}`,
  },
]

const es = {
  codigo: 'es',
  nombre: 'Español',
  locale,
  fecha,
  fechaCorta: (iso: string) => formatoFecha(locale, iso, 'corta'),
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  sitio: 'Reclamaciones al DPD',
  saltar: 'Saltar al contenido',
  inicio: 'inicio',
  idioma: 'Idioma',
  nav: { escribir: 'Escribir a un DPD', como: 'Cómo funciona', privacidad: 'Privacidad' },
  pie: {
    lema: 'Gratis, sin registro y sin guardar lo que escribes.',
    fuentes: 'Fuentes de las brechas',
    aviso: 'Estas plantillas son orientativas y no sustituyen el asesoramiento de un profesional del derecho.',
  },

  portada: {
    titulo: 'Reclamaciones al DPD: pide explicaciones por tus datos filtrados',
    antetitulo: 'Gratis · Sin registro · Sin guardar tus datos',
    lema: 'Pregunta a quien ha filtrado tus datos qué ha pasado con ellos.',
    entradilla:
      'Busca la entidad, rellena tus datos y te preparamos el escrito a su Delegado de Protección de Datos con la ley citada. Lo envías tú, desde tu correo.',
    buscar: 'Empresa u organismo',
    buscarAyuda: (total: string) =>
      `Entre ${total} brechas de brechas.es y Have I Been Pwned. Lo que escribes no sale de tu navegador.`,
    sinResultados: 'No encontramos esa entidad. Puedes escribir igualmente a su DPD con la plantilla general.',
    escribirSinBrecha: 'Escribir a cualquier entidad',
    resultados: (n: number) => (n ? `${n} ${n === 1 ? 'resultado' : 'resultados'}` : 'Sin resultados'),
    conDpd: 'Con correo del DPD',
    recientes: 'Brechas recientes',
    noEsta: '¿No está la tuya? Escribe a cualquier entidad →',
  },

  pasos: {
    titulo: 'Cómo funciona',
    lista: [
      { t: 'Busca la entidad', d: 'La empresa u organismo que ha sufrido la brecha o que tiene tus datos.' },
      { t: 'Elige y rellena', d: 'Reclamación, acceso, supresión o recordatorio. Ves el escrito mientras escribes.' },
      { t: 'Envíalo tú', d: 'Se abre en tu correo, ya dirigido al DPD. Tienen un mes para responder.' },
    ],
  },

  ficha: {
    titulo: (entidad: string) => `Brecha de ${entidad}: reclama a su DPD`,
    descripcion: (entidad: string, f: string) =>
      `Qué se sabe de la brecha de ${entidad} del ${fecha(f)} y cómo pedir a su Delegado de Protección de Datos si te afecta.`,
    volver: 'Buscar otra entidad',
    antetitulo: 'Brecha de datos',
    aviso: 'Aviso',
    publicada: 'Publicada',
    incidente: 'Incidente',
    cuentas: 'Cuentas afectadas',
    riesgo: 'Riesgo',
    riesgos: { 'muy-alto': 'Muy alto', alto: 'Alto', medio: 'Medio', bajo: 'Bajo' } as Record<string, string>,
    dpd: 'DPD',
    dpdOk: 'Correo comprobado',
    dpdFuente: 'Correo indicado por brechas.es',
    dpdNo: 'Correo por localizar',
    pendiente: 'Alcance por confirmar: la entidad aún no ha aclarado qué datos se vieron afectados.',
    noVerificada: 'Have I Been Pwned no ha podido verificar esta brecha.',
    quePaso: 'Qué pasó',
    datos: 'Qué datos se vieron afectados',
    respuesta: 'Qué ha hecho la entidad',
    consejo: 'Qué puedes hacer',
    fuentes: 'Fuentes',
    fichaDe: 'Ficha de',
    original: (idiomaTexto: string): string =>
      idiomaTexto === 'en' ? 'Texto original en inglés.' : 'Texto original en castellano.',
    datosHibp: {
      'Email addresses': 'Correos electrónicos',
      Passwords: 'Contraseñas',
      Names: 'Nombres',
      Usernames: 'Nombres de usuario',
      'Phone numbers': 'Teléfonos',
      'IP addresses': 'Direcciones IP',
      'Dates of birth': 'Fechas de nacimiento',
      'Physical addresses': 'Direcciones postales',
      Genders: 'Sexo',
      'Geographic locations': 'Ubicaciones',
      Employers: 'Empresas donde trabaja',
      'Job titles': 'Puestos de trabajo',
      'Credit cards': 'Tarjetas de crédito',
      'Partial credit card data': 'Datos parciales de tarjeta',
      'Bank account numbers': 'Cuentas bancarias',
      'Government issued IDs': 'Documentos de identidad',
      'Passport numbers': 'Números de pasaporte',
      'Social media profiles': 'Perfiles en redes sociales',
      'Website activity': 'Actividad en la web',
      Purchases: 'Compras',
      'Payment histories': 'Historial de pagos',
      'Security questions and answers': 'Preguntas de seguridad',
      'Password hints': 'Pistas de contraseña',
      'Health insurance information': 'Datos del seguro médico',
      'Device information': 'Información del dispositivo',
      'Auth tokens': 'Tokens de acceso',
      'Education levels': 'Nivel de estudios',
      Ages: 'Edades',
      'Spoken languages': 'Idiomas',
      'Time zones': 'Zonas horarias',
      'Private messages': 'Mensajes privados',
      Photos: 'Fotos',
      'Biometric data': 'Datos biométricos',
      Salutations: 'Tratamientos',
      'Marital statuses': 'Estado civil',
      'Income levels': 'Ingresos',
      Nationalities: 'Nacionalidades',
      'Social security numbers': 'Números de la Seguridad Social',
      'Vehicle details': 'Datos del vehículo',
      'Account balances': 'Saldos de cuentas',
      'Credit card CVV': 'CVV de tarjetas',
    } as Record<string, string>,
  },

  escribir: {
    titulo: 'Escribe al DPD de cualquier entidad',
    descripcion:
      'Plantillas para ejercer tus derechos de protección de datos ante cualquier empresa u organismo, aunque no figure en nuestro registro de brechas.',
    antetitulo: 'Tus derechos',
    entradilla:
      'Aunque no conste una brecha, tienes derecho a saber qué datos tuyos guarda una empresa u organismo, para qué los usa y a pedir que los borre.',
  },

  generador: {
    titulo: 'Prepara tu escrito',
    privacidad: 'Lo que escribes no sale de tu navegador: el mensaje se abre en tu programa de correo.',
    paso1: '¿Qué quieres pedir?',
    grupos: { inicial: 'Primera solicitud', seguimiento: 'Si no te han respondido' },
    paso2: '¿A quién va?',
    paso2Autoridad: '¿Contra quién reclamas?',
    paso3: 'Tus datos',
    paso3Ayuda: 'Con ellos la entidad te identifica. No se guardan en ningún sitio.',
    paso4: 'Revisa y envía',
    obligatorio: 'obligatorio',
    paraEnviar: 'para enviarlo por correo',
    campos: {
      nombre: 'Nombre y apellidos',
      correo: 'Tu correo',
      documento: 'DNI o NIE',
      telefono: 'Teléfono',
      entidad: 'Entidad',
      fechaAviso: 'Fecha del aviso de la brecha',
      fechaSolicitud: 'Cuándo enviaste tu solicitud',
    } satisfies Record<keyof Datos, string>,
    ejemplos: { nombre: 'Nombre Apellido Apellido', correo: 'tu@correo.es', dpd: 'dpd@empresa.es', documento: '12345678Z', telefono: '600 000 000' },
    cambiarEntidad: 'Cambiar la entidad',
    correoDpd: 'Correo del DPD',
    dpdComprobado: (enlace: string) => `Comprobado en ${enlace}. Revisa que siga siendo este.`,
    dpdPolitica: 'su política de privacidad',
    dpdDeBrechas: 'Lo indica la ficha de brechas.es. Compruébalo en su política de privacidad.',
    dpdAyuda: 'Está en la política de privacidad de su web. Suele empezar por «dpd», «dpo», «privacidad» o «protecciondatos».',
    buscarDpd: 'Buscar su política de privacidad',
    buscarDpdConsulta: (entidad: string) => `${entidad} política de privacidad delegado de protección de datos`,
    otraPestana: '(se abre en otra pestaña)',
    errorCorreo: 'No parece un correo válido. Revisa que tenga @ y dominio.',
    errorDocumento: 'La letra no corresponde al número. Revísalo.',
    ayudaCorreo: 'El mismo con el que te conoce la entidad: así pueden localizarte sin pedirte el DNI.',
    ayudaDocumento: 'Solo si la entidad no puede identificarte de otra forma. No envíes copia del documento si no te la piden con un motivo.',
    opcionales: 'Añadir DNI/NIE o teléfono',
    opcional: '(opcional)',
    para: 'Para',
    asunto: 'Asunto',
    mensaje: 'Mensaje',
    sinDpd: '[correo del DPD]',
    abrirCorreo: 'Abrir en mi correo',
    copiar: 'Copiar',
    copiarDpd: 'Copiar el correo del DPD',
    copiarAsunto: 'Copiar el asunto',
    copiarMensaje: 'Copiar mensaje',
    copiado: 'Copiado',
    largo: 'El mensaje es largo y algunos programas de correo lo cortan. Si pasa, usa «Copiar mensaje».',
    falta: (cosas: string[]) => `Falta ${cosas.join(', ').replace(/, ([^,]*)$/, ' y $1')}.`,
    faltas: {
      entidad: 'el nombre de la entidad',
      dpd: 'el correo del DPD',
      nombre: 'tu nombre',
      correo: 'tu correo',
      fechaSolicitud: 'la fecha de tu solicitud',
    },
    listoEnviar: 'Listo para enviar.',
    listoCopiar: 'Listo para copiar.',
    autoridad: (enlace: string) => `Cópialo y pégalo en la reclamación de la ${enlace}. Adjunta tu solicitud y la prueba de que la enviaste.`,
    autoridadGenerica: 'Cópialo y preséntalo ante la autoridad de protección de datos de tu país.',
    autoridadesUe: 'Lista de autoridades de la UE',
    plazo: 'Tienen un mes para responder.',
    plazoTexto: 'Guarda una copia del correo enviado: la necesitarás si tienes que reclamar ante la autoridad.',
    imprimir: 'Imprimir o guardar en PDF',
    recordar: 'Recordármelo en un mes',
    recordarAyuda: 'Descarga un evento para tu calendario. Solo lleva el nombre de la entidad.',
    recordarTitulo: (entidad: string) => `Comprobar si ${entidad || 'la entidad'} ha respondido a mi solicitud`,
    recordarTexto: 'Si no han contestado, envía el recordatorio o presenta una reclamación ante la autoridad de control:',
    recordarArchivo: 'recordatorio-dpd.ics',
    impresoFecha: 'Fecha',
    textoEscrito: 'Texto del escrito',
  },

  privacidad: {
    titulo: 'Privacidad',
    descripcion: 'Qué datos trata esta web: ninguno de los que escribes.',
    h1: 'No guardamos lo que escribes',
    entradilla:
      'Esta web es un conjunto de páginas estáticas. Las plantillas se rellenan en tu navegador y no se envían a ningún servidor nuestro.',
    h2a: 'Qué pasa con tus datos',
    puntos: [
      'El botón «Abrir en mi correo» pasa el texto a tu propio programa de correo. Tú decides si lo envías.',
      'No hay cuentas, formularios que se envíen ni base de datos.',
      'No usamos cookies ni guardamos nada en tu navegador.',
      'No hay analítica ni scripts de terceros. Las tipografías se sirven desde esta misma web.',
      'El buscador descarga un índice de brechas y lo filtra en tu equipo: lo que escribes no sale de él.',
      'El recordatorio de calendario se genera en tu navegador y solo lleva el nombre de la entidad.',
    ],
    h2b: 'Lo que sí queda registrado',
    parrafos: [
      'El proveedor de alojamiento puede registrar datos técnicos de las peticiones, como la dirección IP, para servir las páginas y protegerlas de ataques.',
      'Tu navegador puede ofrecerte autocompletar tu nombre o tu correo: es una función suya, y esos datos se quedan en tu equipo.',
    ],
  },

  como: {
    titulo: 'Cómo reclamar al DPD tras una brecha de datos',
    descripcion:
      'Qué es el Delegado de Protección de Datos, qué puedes pedirle tras una brecha, cuánto tiene para responder y qué hacer si no contesta.',
    h1: 'Cómo reclamar al DPD tras una brecha',
    entradilla:
      'Si una entidad ha perdido el control de tus datos, tienes derecho a saber qué ha pasado con ellos. El Reglamento General de Protección de Datos (RGPD) se aplica igual en toda la Unión Europea.',
    quien: '¿Quién es el DPD?',
    quienTexto:
      'El Delegado de Protección de Datos (DPD) supervisa cómo trata la entidad los datos personales y atiende a quienes ejercen sus derechos. Los organismos públicos y muchas empresas están obligados a tener uno y a publicar cómo contactarlo (artículos 37 a 39 del RGPD). Suele figurar en la política de privacidad.',
    que: 'Qué puedes pedir',
    queLista: [
      ['Acceso', ' (art. 15): una copia de tus datos, para qué los usan y con quién los comparten.'],
      ['Información sobre la brecha', ': si te afecta, qué datos y qué medidas han tomado. Si la brecha supone un riesgo alto, deben comunicártelo (art. 34).'],
      ['Supresión', ' (art. 17): que borren tus datos si ya no tienen motivo para conservarlos.'],
    ] as [string, string][],
    plazos: 'Plazos',
    plazosTexto:
      'La entidad debe responder en un mes. Puede ampliarlo dos meses más si lo justifica y te lo comunica dentro del primer mes (art. 12.3). Responder es gratis.',
    noContesta: 'Si no contesta',
    noContestaTexto:
      'Envía un recordatorio y, si sigue sin responder, presenta una reclamación ante la autoridad de control de tu país (art. 77). Adjunta tu solicitud y la prueba de que la enviaste.',
    autoridadPais: 'En España es la',
    boton: 'Buscar una entidad',
  },

  noEncontrada: { titulo: 'Página no encontrada', h1: 'Esta página no existe', volver: 'Volver al buscador' },
}

export type Diccionario = typeof es
export default es
