import type { DefinicionIdioma } from '../../tipos'
import casos from './casos'
import cifras from './cifras'
import guias from './guias'
import interfaz from './interfaz'
import legal from './legal'
import paginas from './paginas'

const idioma: DefinicionIdioma = {
  codigo: 'es',
  /** original: texto de partida · revisado: revisado por una persona nativa · ia: traducido con IA, sin revisar */
  estado: 'original',
  /** País de residencia que se propone en el formulario (vacío si el idioma se habla en muchos). */
  residencia: 'ES',
  /** Rutas de las páginas en este idioma: sin acentos, en minúsculas y con guiones. */
  rutas: {
    escribir: 'escribir',
    como: 'como-funciona',
    privacidad: 'privacidad',
    brecha: 'brecha',
    manifiesto: 'manifiesto',
    criterios: 'criterios',
    colaborar: 'colaborar',
    recientes: 'recientes',
    proveedores: 'proveedores',
    queHacer: 'que-hacer',
    avisar: 'donde-avisar',
    estadisticas: 'estadisticas',
    empresas: 'empresas',
    guias: 'guias',
  },
  textos: { ...interfaz, ...paginas, ...casos, ...cifras, ...guias },
  legal,
}

export default idioma
