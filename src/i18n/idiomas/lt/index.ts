import type { DefinicionIdioma } from '../../tipos'
import casos from './casos'
import cifras from './cifras'
import guias from './guias'
import interfaz from './interfaz'
import legal from './legal'
import paginas from './paginas'

const idioma: DefinicionIdioma = {
  codigo: 'lt',
  /** original: texto de partida · revisado: revisado por una persona nativa · ia: traducido con IA, sin revisar */
  estado: 'ia',
  /** País de residencia que se propone en el formulario (vacío si el idioma se habla en muchos). */
  residencia: 'LT',
  /** Rutas de las páginas en este idioma: sin acentos, en minúsculas y con guiones. */
  rutas: {
    escribir: 'rasyti',
    como: 'kaip-tai-veikia',
    privacidad: 'privatumas',
    brecha: 'pazeidimas',
    manifiesto: 'manifestas',
    criterios: 'kriterijai',
    colaborar: 'prisideti',
    recientes: 'naujausi',
    proveedores: 'tiekejai',
    queHacer: 'ka-daryti',
    avisar: 'kur-pranesti',
    estadisticas: 'statistika',
    empresas: 'organizacijos',
    guias: 'gidai',
  },
  textos: { ...interfaz, ...paginas, ...casos, ...cifras, ...guias },
  legal,
}

export default idioma
