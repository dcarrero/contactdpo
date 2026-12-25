/** Lo que rellena quien escribe. Nunca sale del navegador salvo en el correo que envía esa persona. */
export interface Datos {
  nombre: string
  correo: string
  documento: string
  telefono: string
  entidad: string
  /** Fecha del aviso de la brecha, AAAA-MM-DD. */
  fechaAviso: string
  /** Fecha en que se envió la primera solicitud, para el recordatorio. */
  fechaSolicitud: string
  /** Si consta o se afirma una brecha; si no, la reclamación ante la autoridad no la menciona. */
  brecha?: boolean
  /** Aún no ha pasado el mes del art. 12.3: la carta no puede afirmar que el plazo ha vencido. */
  plazoVigente?: boolean
}

export type TipoPlantilla = 'brecha' | 'acceso' | 'supresion' | 'recordatorio' | 'autoridad'

export interface Plantilla {
  tipo: TipoPlantilla
  /** «inicial» para la primera solicitud; «seguimiento» si no han respondido. */
  grupo: 'inicial' | 'seguimiento'
  titulo: string
  descripcion: string
  /** Si va al DPD por correo; la de la autoridad se pega en su sede electrónica. */
  porCorreo: boolean
  campos: (keyof Datos)[]
  asunto: (d: Datos) => string
  cuerpo: (d: Datos) => string
}

/** Último día del plazo de un mes (AAAA-MM-DD); si ese mes no tiene el día, el último que tenga. */
export const finDePlazo = (iso: string) => {
  const [a, m, d] = iso.split('-').map(Number)
  if (!a || !m || !d) return ''
  const ultimo = new Date(Date.UTC(a, m + 1, 0)).getUTCDate()
  return new Date(Date.UTC(a, m, Math.min(d, ultimo))).toISOString().slice(0, 10)
}

/** Dos semanas después (AAAA-MM-DD): lo que hay que esperar en Japón antes de demandar (art. 39 de su ley). */
export const dosSemanas = (iso: string) => {
  const f = Date.parse(`${iso}T00:00:00Z`)
  return Number.isNaN(f) ? '' : new Date(f + 14 * 864e5).toISOString().slice(0, 10)
}

/** Lista numerada; omite los puntos que no procedan. */
export const numerar = (puntos: (string | false | undefined)[]) =>
  puntos.filter(Boolean).map((p, i) => `${i + 1}. ${p}`).join('\n')
