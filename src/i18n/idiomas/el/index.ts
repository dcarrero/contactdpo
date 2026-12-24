import type { DefinicionIdioma } from '../../tipos'
import casos from './casos'
import cifras from './cifras'
import guias from './guias'
import interfaz from './interfaz'
import legal from './legal'
import paginas from './paginas'

const idioma: DefinicionIdioma = {
  codigo: 'el',
  /** original: texto de partida · revisado: revisado por una persona nativa · ia: traducido con IA, sin revisar */
  estado: 'ia',
  /** País de residencia que se propone en el formulario (vacío si el idioma se habla en muchos). */
  residencia: 'GR',
  /** Rutas de las páginas en este idioma: sin acentos, en minúsculas y con guiones (transliteración ELOT 743). */
  rutas: {
    escribir: 'grapste',
    como: 'pos-leitourgei',
    privacidad: 'aporrito',
    brecha: 'paraviasi',
    manifiesto: 'manifesto',
    criterios: 'kritiria',
    colaborar: 'symmetochi',
    recientes: 'prosfata',
    proveedores: 'promitheftes',
    queHacer: 'ti-na-kanete',
    avisar: 'pou-na-anaferete',
    estadisticas: 'statistika',
    empresas: 'organismoi',
    guias: 'odigoi',
  },
  textos: { ...interfaz, ...paginas, ...casos, ...cifras, ...guias },
  legal,
}

export default idioma
