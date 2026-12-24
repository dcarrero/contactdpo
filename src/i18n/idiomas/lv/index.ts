import type { DefinicionIdioma } from '../../tipos'
import casos from './casos'
import cifras from './cifras'
import guias from './guias'
import interfaz from './interfaz'
import legal from './legal'
import paginas from './paginas'

const idioma: DefinicionIdioma = {
  codigo: 'lv',
  /** original: texto de partida · revisado: revisado por una persona nativa · ia: traducido con IA, sin revisar */
  estado: 'ia',
  /** País de residencia que se propone en el formulario (vacío si el idioma se habla en muchos). */
  residencia: 'LV',
  /** Rutas de las páginas en este idioma: sin acentos, en minúsculas y con guiones. */
  rutas: {
    escribir: 'rakstit',
    como: 'ka-tas-darbojas',
    privacidad: 'privatums',
    brecha: 'parkapums',
    manifiesto: 'manifests',
    criterios: 'kriteriji',
    colaborar: 'piedalies',
    recientes: 'jaunakie',
    proveedores: 'piegadataji',
    queHacer: 'ko-darit',
    avisar: 'kur-zinot',
    estadisticas: 'statistika',
    empresas: 'organizacijas',
    guias: 'celvezi',
  },
  textos: { ...interfaz, ...paginas, ...casos, ...cifras, ...guias },
  legal,
}

export default idioma
