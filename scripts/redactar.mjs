// Textos propios de las fichas de brechas.es y Bonjour la fuite. De esas fuentes solo se toman hechos (entidad, fecha,
// tipos de datos, volumen y enlaces): sus títulos, resúmenes, explicaciones y consejos no se copian ni se guardan.
// Los casos importantes merecen una ficha escrita a mano (pnpm bd fichas), que sustituye a estas con «repite».

/** Tipos de dato, del más delicado al menos. */
const TIPOS = ['salud', 'tarjeta', 'documento', 'segsocial', 'banco', 'clave', 'nacimiento', 'contacto']
const RIESGO = { salud: 'muy-alto', tarjeta: 'muy-alto', documento: 'alto', segsocial: 'alto', banco: 'alto', clave: 'alto', nacimiento: 'medio', contacto: 'medio' }
/** Letras con las que brechas.es marca los datos de cada caso (src/data/cruce.ts de su repositorio). */
const LETRAS = {
  s: 'salud', t: 'tarjeta', d: 'documento', q: 'segsocial', i: 'banco', c: 'clave', f: 'nacimiento',
  o: 'contacto', e: 'contacto', a: 'contacto', m: 'contacto',
  // La «g» es la copia del DNI. En fichas antiguas marcaba también simples fotos: si es del DNI, va con la «d».
  g: null,
  // Sin tipo propio: nombre, fotografía, sexo o nacionalidad, trabajo, contratos, compras, viajes y vehículo.
  n: null, h: null, x: null, l: null, k: null, p: null, r: null, v: null,
}
const FRANCES = {
  salud: /données? (de santé|médicale)|médica(l|ux)\b|dossiers? (médica|patient)|handicap|pathologie|diagnostic|ordonnance/,
  tarjeta: /cartes? (bancaires?|bleues?)|numéros? de cb\b|\bcvv\b/,
  documento: /(cartes?|pièces?|documents?|titres?) (nationales? )?d['’]identité|passeport|permis de conduire|titre de séjour/,
  segsocial: /sécurité sociale|\bnir\b/,
  banco: /\biban\b|\brib\b|coordonnées bancaires|comptes? bancaires?/,
  clave: /mots? de passe/,
  nacimiento: /naissance/,
  contacto: /e-?mail|\bmail\b|téléphone|adresse (postale|électronique)|^adresse$|coordonnées(?! bancaires)|^contacts?$/,
}
const ordenar = (tipos) => TIPOS.filter((t) => tipos.includes(t))
export const tiposBrechasEs = (letras) => ordenar([...(letras ?? '')].map((l) => LETRAS[l]))
/** Letras que no conocemos: si aparecen muchas, su registro ha cambiado de formato. */
export const letrasNuevas = (letras) => [...(letras ?? '')].filter((l) => !(l in LETRAS))
export const tiposFrances = (datos) => ordenar(TIPOS.filter((t) => datos.some((d) => FRANCES[t].test(d.toLowerCase()))))
export const riesgoDeTipos = (tipos) => (tipos.length ? RIESGO[tipos[0]] : null)

/** La lista francesa mezcla datos con comentarios de su autor: solo pasan los nombres de dato. */
export const limpiarDatos = (datos) => [
  ...new Set(
    datos
      .map((d) => d.replace(/\s*\([^)]*\p{Extended_Pictographic}[^)]*\)/gu, '').replace(/\p{Extended_Pictographic}/gu, '').trim())
      .filter((d) => d && d.length <= 70 && !/(^|[^\p{L}])(pas|sans|sauf|ment|ouf|non|ransomware)(?!\p{L})/iu.test(d)),
  ),
]
/** Volumen: solo si es una cifra corta, no una explicación. */
export const limpiarVolumen = (v) => (v && String(v).length <= 60 && /\d{2}|\d.*(million|milliard|[TG]o)/i.test(String(v)) ? String(v) : undefined)

const ORGANISMOS = /(^|\.)(incibe\.es|aepd\.es|apdcat\.cat|apdcat\.gencat\.cat|ctpdandalucia\.es|cnil\.fr)$/
const llano = (s) => (s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '')
/** Si entre los enlaces hay una página de la propia entidad o de un organismo de protección de datos. Una portada no cuenta. */
export const hayOficial = ({ entidad, clave, fuentes }) =>
  fuentes.some(({ titulo, url }) => {
    if (!url || !URL.canParse(url)) return false
    const { hostname, pathname } = new URL(url)
    if (ORGANISMOS.test(hostname)) return true
    if (/^\/([a-z]{2}(-[a-z]{2})?\/?)?$/i.test(pathname)) return false
    return llano(titulo) === llano(entidad) || hostname.split('.').some((x) => llano(x) === llano(clave))
  })

const IDIOMAS = {
  es: {
    lista: new Intl.ListFormat('es', { type: 'conjunction' }),
    fecha: new Intl.DateTimeFormat('es', { dateStyle: 'long', timeZone: 'UTC' }),
    tipos: {
      salud: 'datos de salud', tarjeta: 'datos de tarjetas', documento: 'documentos de identidad', segsocial: 'números de la Seguridad Social',
      banco: 'datos bancarios', clave: 'contraseñas', nacimiento: 'fechas de nacimiento', contacto: 'datos de contacto',
    },
    sinTipos: 'Datos por precisar',
    titulo: (e, dudosa) => `${dudosa ? 'Posible incidente' : 'Incidente'} con datos personales: ${e}`,
    quePaso: ({ entidad, fecha, dudosa, enlaces, oficial }) =>
      [
        `${entidad} ${oficial ? 'consta como afectada' : 'figura en brechas.es'} por un incidente con datos de personas en España. La fecha de aviso que consta es el ${fecha}.`,
        dudosa && 'El alcance está por confirmar.',
        `Aquí solo resumimos los hechos básicos. Los detalles están en ${oficial ? 'las fuentes enlazadas' : `la ficha de brechas.es${enlaces ? ' y en las demás fuentes enlazadas' : ''}`}.`,
      ],
    datos: (l, dudosa, oficial) =>
      l
        ? `Según ${oficial ? 'las fuentes enlazadas' : 'la clasificación de brechas.es'}, el caso incluye ${l}. Puede haber otros: la entidad debe decirte cuáles son los tuyos.`
        : 'No consta que haya documentos de identidad, contraseñas ni datos bancarios, de tarjetas, de salud o de contacto, o aún no se ha confirmado.' + (dudosa ? '' : ' Pregunta a la entidad qué datos tuyos están afectados.'),
    consejos: {
      salud: 'Desconfía de quien mencione tu salud para pedirte dinero o más datos, aunque conozca detalles reales.',
      tarjeta: 'Revisa los cargos de tu tarjeta y pregunta a tu banco si conviene cambiarla.',
      documento: 'Estate atento a contratos o créditos a tu nombre que no hayas pedido. Si aparece alguno, denúncialo.',
      segsocial: 'Desconfía de mensajes que citen tu número de la Seguridad Social en nombre de un organismo público o de tu mutua.',
      banco: 'Revisa los recibos de tu cuenta y reclama a tu banco los que no hayas autorizado.',
      clave: 'Cambia la contraseña en ese servicio y en todos los demás donde la uses, y activa la verificación en dos pasos.',
      contacto: 'Desconfía de llamadas, mensajes o correos que citen este caso o datos tuyos para pedirte claves o pagos.',
    },
    final: 'Puedes preguntar a su DPD si te afecta con el escrito de esta página.',
    finalDudosa: 'Espera a que la entidad aclare qué ha pasado o te avise antes de reclamar.',
  },
  fr: {
    lista: new Intl.ListFormat('fr', { type: 'conjunction' }),
    fecha: new Intl.DateTimeFormat('fr', { dateStyle: 'long', timeZone: 'UTC' }),
    tipos: {
      salud: 'données de santé', tarjeta: 'données de carte bancaire', documento: 'pièces d’identité', segsocial: 'numéros de sécurité sociale',
      banco: 'coordonnées bancaires', clave: 'mots de passe', nacimiento: 'dates de naissance', contacto: 'coordonnées',
    },
    sinTipos: 'Données à préciser',
    titulo: (e, dudosa) => `${dudosa ? 'Fuite de données revendiquée' : 'Fuite de données'} : ${e}`,
    quePaso: ({ entidad, fecha, dudosa, enlaces, encargado, nota }) =>
      [
        `${entidad} figure dans le registre Bonjour la fuite pour une fuite de données${dudosa ? ' revendiquée' : ''} touchant des personnes en France. Date indiquée : ${fecha}.`,
        dudosa && 'D’après ce registre, elle n’est pas confirmée.',
        encargado && `Prestataire mentionné : ${encargado}.`,
        nota && 'Le registre a ajouté une précision à ce cas : consultez sa fiche, car l’organisme peut contester les faits.',
        `Nous ne résumons ici que les faits essentiels. ${enlaces ? 'Pour en savoir plus, consultez la fiche d’origine et les autres sources citées.' : 'Pour en savoir plus, consultez la fiche d’origine.'}`,
      ],
    consejos: {
      salud: 'Méfiez-vous de toute personne qui évoque votre santé pour vous demander de l’argent ou d’autres données, même si elle connaît des détails réels.',
      tarjeta: 'Surveillez les débits de votre carte et demandez à votre banque s’il faut la remplacer.',
      documento: 'Restez attentif aux contrats ou crédits à votre nom que vous n’avez pas demandés. Si vous en découvrez un, portez plainte.',
      segsocial: 'Méfiez-vous des messages qui citent votre numéro de sécurité sociale au nom de l’Assurance maladie ou de votre mutuelle.',
      banco: 'Surveillez les prélèvements sur votre compte et contestez auprès de votre banque ceux que vous n’avez pas autorisés.',
      clave: 'Changez le mot de passe sur ce service et partout où vous l’utilisez, puis activez la double authentification.',
      contacto: 'Méfiez-vous des appels, SMS ou e-mails qui citent cette fuite ou vos données pour obtenir des codes ou un paiement.',
    },
    final: 'Vous pouvez demander à son DPO si vous êtes concerné avec la lettre de cette page.',
    finalDudosa: 'Attendez que l’organisme précise ce qui s’est passé ou vous prévienne avant de réclamer.',
  },
}

const mayuscula = (s) => s[0].toUpperCase() + s.slice(1)

/** Devuelve los textos de una ficha a partir de sus hechos. */
export function redactar(idioma, { entidad, fecha, tipos, datos = [], dudosa = false, enlaces = 0, encargado, nota = false, oficial = false }) {
  const t = IDIOMAS[idioma]
  const nombres = tipos.map((x) => t.tipos[x])
  const consejos = tipos.map((x) => t.consejos[x]).filter(Boolean).slice(0, 3)
  return {
    generado: true,
    titulo: t.titulo(entidad, dudosa),
    resumen: nombres.length ? mayuscula(t.lista.format(nombres.slice(0, 3))) : datos.slice(0, 3).join(', ') || t.sinTipos,
    quePaso: t.quePaso({ entidad, fecha: t.fecha.format(new Date(fecha)), dudosa, enlaces, encargado, nota, oficial }).filter(Boolean).join(' '),
    // En las francesas la lista de datos ya sale en su propio bloque.
    ...(t.datos && { datosTexto: t.datos(nombres.length ? t.lista.format(nombres) : '', dudosa, oficial) }),
    consejo: [...(consejos.length ? consejos : [t.consejos.contacto]), dudosa ? t.finalDudosa : t.final].join(' '),
  }
}
