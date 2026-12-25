/** Textos de la interfaz: menús, portada, ficha, formulario… */
import type { Datos } from '../../../lib/plantillas'
import { formatoFecha } from '../../comun'
import plantillas, { fecha, locale } from './plantillas'

const es = {
  codigo: 'es',
  nombre: 'Español',
  locale,
  fecha,
  fechaCorta: (iso: string) => formatoFecha(locale, iso, 'corta'),
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  /** Qué hace la web, en este idioma; la marca (ContactDPO) es la misma en todos. */
  descriptor: 'Reclamaciones al DPD',
  saltar: 'Saltar al contenido',
  inicio: 'inicio',
  idioma: 'Idioma',
  nav: { menu: 'Menú', ayuda: 'Ayuda', escribir: 'Escribir a un DPD', como: 'Cómo funciona', avisar: 'Dónde avisar', privacidad: 'Privacidad' },
  pie: {
    lema: 'Gratis, sin registro y sin guardar lo que escribes.',
    fuentes: 'Fuentes de las brechas',
    aviso: 'Antes de enviar una reclamación, asegúrate bien de que puedes presentarla en tu caso. Esta web no da asesoramiento legal ni te recomienda enviarla: solo sugiere qué podrías hacer si te corresponde.',
  },

  portada: {
    titulo: 'ContactDPO: pide explicaciones por tus datos filtrados',
    antetitulo: 'Gratis · Sin registro · Sin guardar tus datos',
    lema: 'Pregunta a quien ha filtrado tus datos qué ha pasado con ellos.',
    entradilla:
      'Busca la entidad, rellena tus datos y te preparamos el escrito a su Delegado de Protección de Datos con la ley citada. Lo envías tú, desde tu correo.',
    buscar: 'Empresa u organismo',
    buscarAyuda: (total: string, conBrechasEs: boolean, conBonjour: boolean) =>
      `Entre ${total} brechas de fuentes propias, empresas y medios, ${conBrechasEs ? 'brechas.es, ' : ''}${conBonjour ? 'Bonjour la fuite, ' : ''}Have I Been Pwned y el ICO británico. Lo que escribes no sale de tu navegador.`,
    sinResultados: 'No encontramos esa entidad. Puedes escribir igualmente a su DPD con la plantilla general.',
    escribirSinBrecha: 'Escribir a cualquier entidad',
    resultados: (n: number) => (n ? `${n} ${n === 1 ? 'resultado' : 'resultados'}` : 'Sin resultados'),
    conDpd: 'Con correo del DPD',
    recientes: 'Últimas filtraciones de datos',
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
    dpdDerechos: 'Correo para ejercer derechos',
    dpdPostal: 'Solo por correo postal',
    pendiente: 'Alcance por confirmar: la entidad aún no ha aclarado qué datos se vieron afectados.',
    esperar: 'Por ahora no tiene sentido enviar la reclamación por brecha: puede que la entidad aún no sepa si te afecta. Espera a que lo aclare o te avise.',
    noVerificada: 'Have I Been Pwned no ha podido verificar esta brecha.',
    quePaso: 'Qué pasó',
    cronologia: 'Cronología',
    datos: 'Qué datos se vieron afectados',
    respuesta: 'Qué ha hecho la entidad',
    consejo: 'Qué puedes hacer',
    fuentes: 'Fuentes',
    fichaDe: 'Ficha de',
    avisoEntidad: 'Aviso de la entidad a los afectados, sin enlace público, citado por',
    /** Los datos de la brecha se muestran tal cual, en su idioma: solo se dice cuál es. */
    textoEn: (idioma: string): string => `Texto en ${idioma}, tal como lo publica la fuente.`,
    /** Fichas escritas por nosotros. */
    textoPropio: (idioma: string, revisado: string) => `Texto en ${idioma}, escrito por ContactDPO a partir de las fuentes citadas. Última revisión: ${revisado}.`,
    /** Fichas con hechos de otra fuente y texto generado por nosotros (scripts/redactar.mjs). */
    textoGenerado: (idioma: string, fuente: string) => `Texto en ${idioma}, generado por ContactDPO a partir de los hechos que recoge ${fuente}.`,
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
    } satisfies Record<Exclude<keyof Datos, 'brecha' | 'plazoVigente'>, string>,
    ejemplos: { nombre: 'Nombre Apellido Apellido', correo: 'tu@correo.es', dpd: 'dpd@empresa.es', documento: '12345678Z', telefono: '600 000 000' },
    cambiarEntidad: 'Cambiar la entidad',
    correoDpd: 'Correo del DPD',
    dpdComprobado: (enlace: string) => `Comprobado en ${enlace}. Revisa que siga siendo este.`,
    dpdPolitica: 'su política de privacidad',
    dpdDeBrechas: 'Lo indica la ficha de brechas.es. Compruébalo en su política de privacidad.',
    dpdAyuda: 'Está en la política de privacidad de su web. Suele empezar por «dpd», «dpo», «privacidad» o «protecciondatos».',
    derechosAyuda: 'Es el buzón que da la entidad para ejercer derechos, no el de su DPD.',
    postalTitulo: 'Dirección postal del DPD',
    postalAyuda: 'No hemos encontrado un correo de su DPD. Imprime la carta, fírmala y envíala certificada. Guarda el resguardo.',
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
    largo: 'El mensaje es largo para tu programa de correo. Al abrirlo copiamos el texto: pégalo en el cuerpo del mensaje.',
    sinCorreo: '¿No se abre tu correo o el texto sale cortado? Copia el destinatario, el asunto y el mensaje y pégalos en un correo nuevo.',
    sinJs: 'El buscador y el formulario necesitan JavaScript, porque la carta se prepara en tu navegador.',
    falta: (cosas: string[]) => `Falta ${cosas.join(', ').replace(/, ([^,]*)$/, ' y $1')}.`,
    faltas: {
      entidad: 'el nombre de la entidad',
      dpd: 'el correo del DPD',
      nombre: 'tu nombre',
      correo: 'tu correo',
      fechaSolicitud: 'la fecha de tu solicitud',
    },
    plazoVigente: (hasta: string) => `Aún no ha pasado un mes desde tu solicitud. Espera a que termine el plazo, salvo que ya te hayan contestado y la respuesta no baste. Fecha límite: ${hasta}.`,
    listoEnviar: 'Listo para enviar.',
    listoCopiar: 'Listo para copiar.',
    listoImprimir: 'Lista para imprimir y enviar por correo postal.',
    autoridad: (enlace: string) => `Cópialo y pégalo en la reclamación de la ${enlace}. Adjunta tu solicitud y la prueba de que la enviaste.`,
    autoridadGenerica: 'Cópialo y preséntalo ante la autoridad de protección de datos de tu país.',
    autoridadesUe: 'Lista de autoridades de la UE',
    plazo: 'Tienen un mes para responder.',
    plazoTexto: 'Guarda una copia del correo enviado: la necesitarás si tienes que reclamar ante la autoridad.',
    imprimir: 'Imprimir o guardar en PDF',
    recordar: 'Recordármelo en un mes',
    recordarAyuda: 'Descarga un evento para tu calendario. Solo lleva el nombre de la entidad y el enlace a esta página.',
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
      'Contamos las visitas con Cloudflare Web Analytics, sin cookies ni perfiles. Es el único script de terceros. Las tipografías se sirven desde esta misma web.',
      'El buscador descarga un índice de brechas y lo filtra en tu equipo: lo que escribes no sale de él.',
      'El recordatorio de calendario se genera en tu navegador y solo lleva el nombre de la entidad y el enlace a la página.',
    ],
    h2b: 'Lo que sí queda registrado',
    parrafos: [
      'Para entregarte las páginas y protegerlas de ataques, tu dirección IP y otros datos técnicos de la petición pasan por Cloudflare, que aloja y distribuye la web. No guardamos quién visita la web. Cloudflare puede conservar esos datos durante un tiempo limitado, según su política de privacidad.',
      'Para saber qué páginas se visitan usamos Cloudflare Web Analytics: un script que envía la página vista, la web desde la que llegas y datos técnicos, como el navegador y el tiempo de carga. No usa cookies, no guarda nada en tu navegador y no envía lo que escribes. Cloudflare indica que no conserva la dirección IP. Si lo bloqueas, la web funciona igual. La base jurídica es el interés legítimo en saber qué páginas son útiles (artículo 6.1.f del RGPD).',
      'Tu navegador puede ofrecerte autocompletar tu nombre o tu correo: es una función suya, y esos datos se quedan en tu equipo.',
      'Los enlaces a las fuentes de cada ficha pueden llevar «?ref=contactdpo.com»: le dice al medio que la visita viene de esta web, no qué página mirabas ni quién eres.',
    ],
    h2c: 'Responsable y derechos',
    responsable: 'Responsable de esta web:',
    derechos: [
      'La base jurídica es el interés legítimo en servir la web y mantenerla segura (artículo 6.1.f del RGPD). Cloudflare es una empresa de Estados Unidos, así que esos datos pueden tratarse fuera del Espacio Económico Europeo, con las garantías que exige el RGPD.',
      'Puedes ejercer tus derechos de acceso, supresión, oposición y los demás que reconoce el RGPD escribiendo al responsable, y también reclamar ante tu autoridad de protección de datos. Como no guardamos lo que escribes, lo normal es que no tengamos datos que te identifiquen.',
      'Las fichas recogen información pública sobre entidades. Si en alguna aparece un dato personal tuyo, escríbenos y lo revisamos.',
      'Si nos escribes, usamos tu correo y lo que nos cuentes solo para contestarte y atender lo que pidas.',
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

export type Interfaz = typeof es
export default es
