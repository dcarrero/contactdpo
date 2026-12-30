import type { Brecha } from './datos'
import { tiposDe } from './tiposDato'

/** Lo que la ficha no puede responder todavía, en el orden en que se pregunta. */
export const HUECOS = ['cuantas', 'datos', 'cuando', 'como'] as const
export type Hueco = (typeof HUECOS)[number]
/** Pasos que este caso no exige. */
export const INNECESARIOS = ['clave', 'tarjeta'] as const
export type Innecesario = (typeof INNECESARIOS)[number]

const frases = (...textos: (string | undefined)[]) => textos.flatMap((x) => (x ?? '').split(/(?<=[.;])\s+/)).filter(Boolean)

/** Las fichas propias lo dicen con palabras: «No ha dicho a cuántas personas afecta ni cómo entraron». */
const CALLA = /(^|[^\p{L}])(no|tampoco|sin)(?!\p{L})[^.;]{0,40}?(dich|dice|decir|sabe|conoce|consta|aclar|precis|indic|public|detall|determin|revel|explic|concret|confirm|facilit|inform|hay (una )?cifra|dar (la|una) cifra|especific)/iu
const PREGUNTAS: Record<Exclude<Hueco, 'datos'>, RegExp> = {
  cuantas: /cuánt[oa]s(?! (registros|archivos|documentos|datos|restaurantes|empresas))|número (exacto |total )?de (personas|afectad|clientes|usuarios|pacientes)|cifra/i,
  cuando: /cuándo|fecha (exacta )?del (ataque|acceso|incidente|robo)/i,
  como: /cómo (se )?(produj|entr|acced|ocurri|consigui|lleg|logr|fue)|vía de entrada|origen del (ataque|acceso|incidente)/i,
}

export function huecosDe(b: Brecha): Hueco[] {
  // Lo de Have I Been Pwned es una copia ya examinada: trae la cifra y los datos.
  if (b.fuente === 'hibp') return []
  const calla = b.fuente === 'contactdpo' ? frases(b.quePaso, b.datosTexto, b.respuesta).filter((x) => CALLA.test(x)) : []
  const falta: Record<Hueco, boolean> = {
    cuantas: b.fuente === 'contactdpo' ? calla.some((x) => PREGUNTAS.cuantas.test(x)) : !b.afectados && !b.volumen,
    datos: b.pendiente || (b.fuente !== 'contactdpo' && !b.datos.length && !tiposDe(b).length),
    cuando: !b.fechaIncidente && calla.some((x) => PREGUNTAS.cuando.test(x)),
    como: calla.some((x) => PREGUNTAS.como.test(x)),
  }
  return HUECOS.filter((x) => falta[x])
}

const NOMBRA: Record<Innecesario, RegExp> = {
  clave: /contraseñ|credencial|\bclaves?\b|mots? de passe|password|passcode|\bpins?\b|identifiants?|\blogin|security question|auth tokens?|connexion/i,
  tarjeta: /tarjeta|bancari|financier|(datos|información|medios|métodos) de pago|\bcuentas? corriente|\biban\b/i,
}
const NIEGA = /(^|[^\p{L}])(no|tampoco|sin|descart\p{L}+)(?!\p{L})/iu
/** Con cualquiera de estas palabras la negación es parcial o dudosa, y no se dice nada. */
const DUDA = /(^|[^\p{L}])(si|algun[oa]s?|salvo|excepto|aunque|pero|todavía|aún|cree|completos?|completas?|últim[oa]s|código|caducidad|parcial\p{L}*|cifrad[oa]s?|hash|huella|protegid[oa]s?|legibles?|directamente|autorización|sab\p{L}+|aclar\p{L}+|precis\p{L}+|dicho|determin\p{L}+|descarta que no|no descarta|sin descartar|impide|mencion\p{L}+|detectado|operaciones|movimientos|cargos|impacto)(?!\p{L})/iu

/** Solo si consta que ese dato no ha salido: tranquilizar por error es peor que callar. */
export function innecesariosDe(b: Brecha): Innecesario[] {
  const tipos = tiposDe(b)
  if (b.pendiente || !tipos.length) return []
  return INNECESARIOS.filter((x) => {
    if (tipos.includes(x) || (x === 'tarjeta' && tipos.includes('banco'))) return false
    // Las listas de datos enumeran lo que salió. De las tarjetas no se habla si nadie las ha mencionado.
    if (b.fuente !== 'contactdpo') return x === 'clave' && b.datos.length > 0 && !b.datos.some((y) => NOMBRA.clave.test(y))
    if (/cambi|cámbi|renuev|restable|cancel|anul|avisa a tu banco/i.test(frases(b.consejo).filter((y) => NOMBRA[x].test(y)).join(' '))) return false
    const citas = frases(b.titulo, b.resumen, b.quePaso, b.datosTexto, b.respuesta).filter((y) => NOMBRA[x].test(y))
    return citas.length > 0 && citas.every((y) => NIEGA.test(y.slice(0, y.search(NOMBRA[x]))) && !DUDA.test(y))
  })
}
