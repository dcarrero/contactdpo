import type { DefinicionIdioma } from '../../tipos'
import interfaz from './interfaz'
import legal from './legal'
import paginas from './paginas'

const idioma: DefinicionIdioma = {
  codigo: 'cs',
  /** original: texto de partida · revisado: revisado por una persona nativa · ia: traducido con IA, sin revisar */
  estado: 'ia',
  /** País de residencia que se propone en el formulario (vacío si el idioma se habla en muchos). */
  residencia: 'CZ',
  /** Rutas de las páginas en este idioma: sin acentos, en minúsculas y con guiones. */
  rutas: {
    escribir: 'napsat',
    como: 'jak-to-funguje',
    privacidad: 'soukromi',
    brecha: 'unik-dat',
    manifiesto: 'manifest',
    criterios: 'zasady',
    colaborar: 'zapojte-se',
    recientes: 'nejnovejsi',
  },
  textos: { ...interfaz, ...paginas },
  legal,
}

export default idioma
