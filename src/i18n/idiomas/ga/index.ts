import type { DefinicionIdioma } from '../../tipos'
import casos from './casos'
import cifras from './cifras'
import guias from './guias'
import interfaz from './interfaz'
import legal from './legal'
import paginas from './paginas'

const idioma: DefinicionIdioma = {
  codigo: 'ga',
  /** original: texto de partida · revisado: revisado por una persona nativa · ia: traducido con IA, sin revisar */
  estado: 'ia',
  /** País de residencia que se propone en el formulario (vacío si el idioma se habla en muchos). */
  residencia: 'IE',
  /** Rutas de las páginas en este idioma: sin acentos, en minúsculas y con guiones. */
  rutas: {
    escribir: 'scriobh',
    como: 'conas-a-oibrionn-se',
    privacidad: 'priobhaideacht',
    brecha: 'saru',
    manifiesto: 'forogra',
    criterios: 'criteir',
    colaborar: 'glac-pairt',
    recientes: 'is-deanai',
    proveedores: 'solathraithe',
    queHacer: 'cad-is-ceart-a-dheanamh',
    avisar: 'ca-hait-le-tuairisc',
    estadisticas: 'staitistici',
    empresas: 'eagraiochtai',
    guias: 'treoracha',
  },
  textos: { ...interfaz, ...paginas, ...casos, ...cifras, ...guias },
  legal,
}

export default idioma
