/** Textos del pie y de Manifiesto, Criterios y Colaborar. */
const paginas = {
  piePagina: {
    lema: 'Pide explicaciones a quien ha filtrado tus datos personales, en cualquier país de la Unión Europea.',
    navegacion: 'Pie de página',
    proyecto: 'El proyecto',
    fuentes: 'Fuentes',
    participa: 'Participa',
    idioma: 'Idioma',
    autoridades: 'Autoridades de la UE',
    codigo: 'Código fuente',
    codigoPronto: 'Código fuente (próximamente)',
    proponerDpd: 'Proponer un correo de DPD',
    creado: 'Creado por',
    y: 'y',
    alojamiento: 'Colaboración en alojamiento cloud privado con Stackscale.',
    cookies: 'Esta web no usa cookies, salvo las técnicas imprescindibles',
    cookiesEnlace: 'que pueda poner el alojamiento',
    cookiesTitulo: 'Cookies',
    cookiesTexto:
      'Esta web no pone cookies propias ni de terceros, ni de publicidad ni de analítica. Solo la red que distribuye y protege la web (Cloudflare) puede usar, en casos puntuales, una cookie técnica imprescindible para proteger el sitio frente a ataques automatizados. No sirve para identificarte ni para seguirte, y por eso no te pedimos consentimiento.',
  },

  manifiesto: {
    titulo: 'Manifiesto',
    descripcion: 'Por qué existe esta web: preguntar por tus datos es un derecho y no debería requerir un abogado.',
    h1: 'Tus datos, tus respuestas',
    entradilla:
      'Cuando una empresa pierde tus datos, lo normal es un correo genérico, o ni eso. Tienes derecho a más: a saber qué datos, qué ha pasado y qué van a hacer. Esta web existe para que ejercerlo te lleve cinco minutos.',
    principios: [
      ['Preguntar es un derecho', 'El Reglamento General de Protección de Datos obliga a responder en un mes y gratis. No es un favor ni una queja: es la ley.'],
      ['Sin abogados ni formularios eternos', 'Plantillas claras, con los artículos citados, que puedes leer y cambiar antes de enviar.'],
      ['Tus datos no son nuestro negocio', 'Sin registro, sin publicidad y sin perfiles: contamos visitas, no personas. Lo que escribes no sale de tu navegador.'],
      ['Fuentes abiertas y citadas', 'Cada brecha enlaza a su fuente original y se muestra en el idioma en que se publicó.'],
      ['Toda Europa', 'El mismo reglamento en todos los países de la Unión. La web habla varios idiomas y quiere hablar más.'],
      ['Código abierto', 'Cualquiera puede revisar cómo funciona, copiarlo o mejorarlo.'],
    ] as [string, string][],
    cierre: 'Cuantas más personas pregunten, más caro les saldrá a las entidades no proteger los datos.',
  },

  criterios: {
    titulo: 'Criterios',
    descripcion: 'De dónde salen las brechas y los correos de DPD, cómo se muestran y quién está detrás de esta web.',
    h1: 'Criterios',
    entradilla: 'Qué publicamos, de dónde sale y con qué límites.',
    secciones: [
      {
        id: 'fuentes',
        h2: 'De dónde salen las brechas',
        parrafos: [
          'ContactDPO: fichas propias de casos, sobre todo de España y Francia, escritas por nosotros a partir de comunicados oficiales y de la prensa, con enlace a cada fuente. No usamos nunca las listas de víctimas que publican los delincuentes. Cuando los hay, van primero los artículos de opensecurity.es, revistacloud.com y cloudnews.tech, medios del mismo responsable que esta web.',
          'brechas.es: registro editorial de brechas que afectan a personas en España. Tomamos solo hechos (entidad, fecha, tipos de datos y correo de protección de datos) y enlaces; el texto es nuestro y citamos siempre la ficha original.',
          'Bonjour la fuite: registro colaborativo de filtraciones que afectan a personas en Francia, con licencia MIT. Tomamos sus datos y enlaces; el texto es nuestro y citamos siempre la ficha original.',
          'Have I Been Pwned: lista pública de filtraciones de todo el mundo, con licencia CC BY 4.0. Excluimos las que marca como sensibles, las listas de spam, las inventadas y las retiradas.',
          'Las fuentes se actualizan cada vez que se publica una nueva versión de la web.',
          'Ni estos proyectos ni ContactDPO son un canal oficial para notificar brechas: eso se hace ante la autoridad de protección de datos.',
        ],
      },
      {
        id: 'idioma',
        h2: 'Idioma de los textos',
        parrafos: [
          'Los textos de Have I Been Pwned se muestran tal como los publica. Los demás los escribe ContactDPO o se generan de forma automática a partir de los hechos de cada caso. No se traducen, y se indica en qué idioma están. Las páginas y las plantillas sí están traducidas.',
        ],
      },
      {
        id: 'dpd',
        h2: 'Correos de los DPD',
        parrafos: [
          'Un correo está «comprobado» cuando lo hemos visto en la web de la propia entidad, normalmente en su política de privacidad. Guardamos el enlace y la fecha.',
          'Si no lo hemos comprobado, pero la ficha de brechas.es lo cita, lo mostramos indicándolo. Si no lo hay, el campo queda vacío para que lo rellenes tú.',
          'Los correos cambian: revisa la política de privacidad de la entidad antes de enviar.',
        ],
      },
      {
        id: 'plantillas',
        h2: 'Plantillas',
        parrafos: [
          'Se basan en el Reglamento (UE) 2016/679 y, en castellano, en la Ley Orgánica 3/2018. Son orientativas y no sustituyen el asesoramiento de un profesional del derecho.',
          'Puedes editar el texto antes de enviarlo. La responsabilidad de lo que envías es tuya.',
        ],
      },
      {
        id: 'errores',
        h2: 'Errores',
        parrafos: [
          'Si ves un dato incorrecto, un correo que ya no funciona o una plantilla mejorable, cuéntanoslo desde la página Colaborar.',
        ],
      },
      {
        id: 'responsable',
        h2: 'Quién está detrás',
        parrafos: [
          'Es un proyecto personal y gratuito, sin patrocinadores ni publicidad. No tiene relación con las entidades que aparecen ni con las autoridades de protección de datos.',
        ],
      },
    ],
  },

  colaborar: {
    titulo: 'Colaborar',
    descripcion: 'Cómo ayudar: correos de DPD, traducciones, fuentes de brechas, correcciones y código.',
    h1: 'Colabora',
    entradilla: 'La web mejora con cada correo comprobado, cada traducción revisada y cada error corregido.',
    secciones: [
      {
        id: 'dpd',
        h2: 'Propón un correo de DPD',
        parrafos: [
          'Indica la entidad, el correo y la dirección de la página de la propia entidad donde aparece, normalmente su política de privacidad. Sin esa página no podemos marcarlo como comprobado.',
        ],
      },
      {
        id: 'traducir',
        h2: 'Traduce o revisa un idioma',
        parrafos: [
          'Salvo el castellano, la web está traducida con IA. Las cartas necesitan sobre todo la revisión de personas nativas con conocimientos de protección de datos: son textos que la gente envía a empresas y autoridades. Cada idioma está en una carpeta del código, y la guía TRANSLATING-es.md explica cómo revisarlo o añadir uno.',
        ],
      },
      {
        id: 'fuentes',
        h2: 'Sugiere una fuente de brechas',
        parrafos: [
          'Buscamos registros públicos de brechas por entidad, con una licencia que permita reutilizarlos y un formato que se pueda leer de forma automática.',
        ],
      },
      {
        id: 'errores',
        h2: 'Corrige un error',
        parrafos: [
          'Un correo que rebota, una fecha equivocada, una frase confusa: todo cuenta. Incluye la fuente que lo demuestra.',
        ],
      },
      {
        id: 'codigo',
        h2: 'Código fuente',
        parrafos: ['La web es de código abierto con licencia MIT.'],
      },
    ],
    acceso: 'El repositorio es privado por ahora. Damos acceso a personas cualificadas que quieran colaborar en traducciones, textos legales o código, después de comprobar que el contacto es real. Escríbenos y cuéntanos quién eres, en qué quieres ayudar y tu usuario de GitHub.',
    contacto: 'Escribir al autor',
    repositorio: 'Ver el repositorio',
  },

  avisoCompleto: {
    h2: '¿Está completo el aviso que te han enviado?',
    intro: 'Si la brecha supone un alto riesgo para ti, la entidad debe avisarte sin dilación indebida y con un lenguaje claro (artículo 34 del RGPD). Compara su mensaje con esta lista.',
    debe: 'El RGPD obliga a decir',
    obligatorio: [
      'Qué ha pasado: en qué consiste la brecha.',
      'A quién preguntar: el contacto del DPD o de otra persona que pueda informarte.',
      'Qué consecuencias puede tener para ti.',
      'Qué medidas han tomado o van a tomar para resolverla y reducir los daños.',
    ],
    ademas: 'La autoridad española pide además',
    recomendado: [
      'Cuándo ocurrió.',
      'Qué datos personales están afectados.',
      'Qué puedes hacer tú para protegerte.',
    ],
    cierre: 'Si falta algo, pídelo: la carta por una brecha de esta web pregunta por casi todos estos puntos. Según la autoridad española, un aviso incompleto puede llegar a considerarse no realizado, así que guárdalo por si tienes que reclamar. Si no hay un alto riesgo, puede que no estén obligados a avisarte, pero puedes preguntar igualmente.',
    enlace: '¿Te han avisado? Comprueba si el mensaje está completo',
  },

  filtro: {
    nav: 'Filtrar por país',
    todos: 'Todos los países',
    buscar: 'Buscar país',
    ninguno: 'Ningún país coincide',
    brechas: 'Filtraciones',
    empresas: 'Empresas',
    anios: 'Todos los años',
    riesgos: 'Todos los riesgos',
    notaRiesgo: 'El riesgo es orientativo y depende del dato más delicado de cada caso: muy alto con datos de salud u otros especialmente protegidos, o tarjetas completas; alto con DNI, cuenta bancaria o contraseñas; medio con datos de contacto; bajo si solo es el correo. Si la fuente ya indica un riesgo, mostramos el suyo. No dice cuántas personas están afectadas.',
    mas: 'Mostrar más',
    filtros: 'Filtros',
    limpiar: 'Limpiar filtros',
    nada: 'Nada coincide con estos filtros.',
    nota: 'El país sale de la ficha o de la dirección web de la entidad. Las brechas sin un país claro están en «Todos los países».',
  },

  paginacion: {
    anterior: 'Anterior',
    siguiente: 'Siguiente',
    pagina: (n: number, total: number) => `Página ${n} de ${total}`,
    titulo: (n: number) => `Últimas filtraciones de datos, página ${n}`,
    nav: 'Paginación',
  },

  ico: {
    nombre: 'ICO (Reino Unido)',
    titulo: 'Notificaciones al ICO',
    texto: (n: number) => `Esta entidad notificó ${n === 1 ? 'un incidente de ciberseguridad' : `${n} incidentes de ciberseguridad`} con datos personales al ICO, la autoridad de protección de datos del Reino Unido.`,
    aviso: 'El ICO solo publica la entidad, el sector y las fechas: no dice qué datos se vieron afectados ni a cuántas personas. Que se notificara no significa que fuera grave; pregunta al DPD si te afecta.',
    uk: 'En el Reino Unido rige el UK GDPR, con los mismos derechos que el RGPD. Si no contestan, la reclamación se presenta ante el ICO.',
    recibida: 'Notificada',
    cerrada: 'Cerrada por el ICO',
    decision: 'Resolución',
    ref: 'Expediente',
    sector: 'Sector',
    licencia: 'Contiene información del sector público con licencia Open Government Licence v3.0.',
    noEncontrada: 'No hemos encontrado esta entidad en los datos del ICO.',
    criterio: 'ICO (Reino Unido): casos de brechas que las organizaciones notifican a la autoridad británica, publicados cada trimestre con licencia Open Government Licence v3.0. Solo usamos los marcados como incidente de ciberseguridad y los agrupamos por entidad. No incluyen descripción ni tipos de datos.',
  },

  marco: {
    avisoSuspendida: 'Aviso: cuando lo comprobamos, esta autoridad tenía suspendida temporalmente la presentación de reclamaciones. Revisa su página.',
    avisoLander: (enlace: string) => `En Alemania, de las empresas privadas se ocupa la autoridad de cada estado federado: ${enlace}.`,
    listaLander: 'lista de autoridades de los Länder',
    idioma: 'Idioma de la carta',
    idiomaAyuda: 'Por defecto, el de la web. Cámbialo si la entidad está en otro país.',
    entidad: '¿Dónde está la entidad?',
    entidadAyuda: 'Decide qué ley cita la carta. Si no lo sabes, se cita solo el RGPD, que vale en toda la UE.',
    residencia: '¿Dónde vives?',
    residenciaAyuda: 'Decide ante qué autoridad puedes reclamar si no te contestan: siempre puedes hacerlo en tu país, aunque la entidad esté en otro.',
    noSe: 'No lo sé',
    elige: 'Elige tu país',
    ue: 'Unión Europea',
    eee: 'Espacio Económico Europeo',
    otros: 'Otros',
    fuera: 'Fuera de Europa',
    autoridadDe: (enlace: string) => `Cópialo en tu reclamación ante tu autoridad de protección de datos: ${enlace}. Adjunta tu solicitud y la prueba de que la enviaste.`,
    tambienIco: (enlace: string) => `Como la entidad está en el Reino Unido, también puedes reclamar ante el ${enlace}.`,
    autonomicas: (lista: string) => `Contra un organismo público autonómico o local de Andalucía, Cataluña o el País Vasco se reclama ante la autoridad de esa comunidad, no ante la AEPD: ${lista}.`,
    fueraAyuda: 'Si vives fuera de Europa, puedes reclamar ante la autoridad del país donde está la entidad o del país donde ocurrió la infracción.',
  },

  blf: {
    volumen: 'Afectados',
    subcontratista: 'A través de',
    reivindicada: 'Reivindicada por quienes dicen tener los datos; la entidad no la ha confirmado.',
    sensibles: 'Incluye datos sensibles (art. 9 RGPD): salud, opiniones, origen…',
  },

  requisitos: {
    h2: 'Requisitos de algunas autoridades',
    intro:
      'Cada autoridad tiene su propio procedimiento. Estas diferencias las comprobamos el 20 de diciembre de 2026; revisa siempre la página de la tuya antes de reclamar.',
    lista: [
      ['Hungría, Polonia y Bulgaria', 'para reclamar por internet piden identificación o firma electrónica de su país. Sin ella, hay que usar otra vía, como el correo postal: revisa su página.'],
      ['Letonia, Eslovenia, Rumanía y Alemania', 'no tienen formulario web. Se reclama con un documento descargable, por correo electrónico o postal, o con un PDF.'],
      ['Alemania', 'de las empresas privadas se ocupa la autoridad de cada estado federado (Land), no la federal.'],
      ['Suecia', 'exige haber pedido antes a la entidad y haber esperado un mes, como hace esta web.'],
      ['Bélgica', 'cuando lo comprobamos, tenía suspendida temporalmente la presentación de quejas.'],
    ] as [string, string][],
  },

  traduccion: {
    aviso: 'Esta traducción se ha hecho con IA y está pendiente de revisión por una persona nativa.',
    revisar: 'Ayuda a revisarla',
    todos: 'Todos los idiomas',
  },
}

export type Paginas = typeof paginas
export default paginas
