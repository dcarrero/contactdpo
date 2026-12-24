import type { DefinicionIdioma } from '../../tipos'
import casos from './casos'
import cifras from './cifras'
import guias from './guias'
import interfaz from './interfaz'
import legal from './legal'
import paginas from './paginas'

const idioma: DefinicionIdioma = {
  codigo: 'et',
  /** original: texto de partida · revisado: revisado por una persona nativa · ia: traducido con IA, sin revisar */
  estado: 'ia',
  /** País de residencia que se propone en el formulario (vacío si el idioma se habla en muchos). */
  residencia: 'EE',
  /** Rutas de las páginas en este idioma: sin acentos, en minúsculas y con guiones. */
  rutas: {
    escribir: 'kirjuta',
    como: 'kuidas-see-toimib',
    privacidad: 'privaatsus',
    brecha: 'rikkumine',
    manifiesto: 'manifest',
    criterios: 'pohimotted',
    colaborar: 'osale',
    recientes: 'uusimad',
    proveedores: 'teenusepakkujad',
    queHacer: 'mida-teha',
    avisar: 'kuhu-teatada',
    estadisticas: 'statistika',
    empresas: 'organisatsioonid',
    guias: 'juhendid',
  },
  textos: { ...interfaz, ...paginas, ...casos, ...cifras, ...guias },
  legal,
}

export default idioma
