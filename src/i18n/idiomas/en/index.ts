import type { DefinicionIdioma } from '../../tipos'
import casos from './casos'
import cifras from './cifras'
import guias from './guias'
import interfaz from './interfaz'
import legal from './legal'
import paginas from './paginas'

const idioma: DefinicionIdioma = {
  codigo: 'en',
  /** original: texto de partida · revisado: revisado por una persona nativa · ia: traducido con IA, sin revisar */
  estado: 'ia',
  /** País de residencia que se propone en el formulario (vacío si el idioma se habla en muchos). */
  residencia: '',
  /** Rutas de las páginas en este idioma: sin acentos, en minúsculas y con guiones. */
  rutas: {
    escribir: 'write',
    como: 'how-it-works',
    privacidad: 'privacy',
    brecha: 'breach',
    manifiesto: 'manifesto',
    criterios: 'criteria',
    colaborar: 'contribute',
    recientes: 'latest',
    proveedores: 'suppliers',
    queHacer: 'what-to-do',
    avisar: 'where-to-report',
    estadisticas: 'statistics',
    empresas: 'organisations',
    guias: 'guides',
  },
  textos: { ...interfaz, ...paginas, ...casos, ...cifras, ...guias },
  legal,
}

export default idioma
