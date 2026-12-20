import type { DefinicionIdioma } from '../../tipos'
import interfaz from './interfaz'
import legal from './legal'
import paginas from './paginas'

const idioma: DefinicionIdioma = {
  codigo: 'hr',
  /** original: texto de partida · revisado: revisado por una persona nativa · ia: traducido con IA, sin revisar */
  estado: 'ia',
  /** País de residencia que se propone en el formulario (vacío si el idioma se habla en muchos). */
  residencia: 'HR',
  /** Rutas de las páginas en este idioma: sin acentos, en minúsculas y con guiones. */
  rutas: {
    escribir: 'pisite',
    como: 'kako-funkcionira',
    privacidad: 'privatnost',
    brecha: 'povreda',
    manifiesto: 'manifest',
    criterios: 'kriteriji',
    colaborar: 'sudjelujte',
    recientes: 'najnovije',
  },
  textos: { ...interfaz, ...paginas },
  legal,
}

export default idioma
