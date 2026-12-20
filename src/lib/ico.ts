import fuente from '../data/ico.json'

/** [expediente, notificada, cerrada, resolución] */
export type CasoIco = [string, string, string | null, string]
export interface EntidadIco {
  id: string
  entidad: string
  sector: string | null
  subsector: string | null
  fecha: string
  casos: CasoIco[]
}

export const entidadesIco = fuente.entidades as EntidadIco[]
export const webIco = 'https://ico.org.uk/action-weve-taken/complaints-and-concerns-data-sets/self-reported-personal-data-breach-cases/'
export const reclamarIco = 'https://ico.org.uk/make-a-complaint/data-protection-complaints/'

/** Los datos se sirven en trozos por la primera letra, para no descargar 2 MB al abrir una entidad. */
export const trozoIco = (id: string) => {
  const c = id.slice(4, 5)
  return /[a-z]/.test(c) ? c : '0'
}
