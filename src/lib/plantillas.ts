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
