import type { DefinicionIdioma } from '../../tipos'
import casos from './casos'
import cifras from './cifras'
import guias from './guias'
import interfaz from './interfaz'
import legal from './legal'
import paginas from './paginas'

const idioma: DefinicionIdioma = {
  codigo: 'pl',
  /** original: texto de partida · revisado: revisado por una persona nativa · ia: traducido con IA, sin revisar */
  estado: 'ia',
  /** País de residencia que se propone en el formulario (vacío si el idioma se habla en muchos). */
  residencia: 'PL',
  /** Rutas de las páginas en este idioma: sin acentos, en minúsculas y con guiones. */
  rutas: {
    escribir: 'napisz',
    como: 'jak-to-dziala',
    privacidad: 'prywatnosc',
    brecha: 'naruszenie',
    manifiesto: 'manifest',
    criterios: 'zasady',
    colaborar: 'wspolpraca',
    recientes: 'najnowsze',
    proveedores: 'dostawcy',
    queHacer: 'co-robic',
    avisar: 'gdzie-zglosic',
    estadisticas: 'statystyki',
    empresas: 'organizacje',
    guias: 'poradniki',
  },
  textos: { ...interfaz, ...paginas, ...casos, ...cifras, ...guias },
  legal,
}

export default idioma
