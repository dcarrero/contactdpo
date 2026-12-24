import type { DefinicionIdioma } from '../../tipos'
import casos from './casos'
import cifras from './cifras'
import guias from './guias'
import interfaz from './interfaz'
import legal from './legal'
import paginas from './paginas'

const idioma: DefinicionIdioma = {
  codigo: 'nl',
  /** original: texto de partida · revisado: revisado por una persona nativa · ia: traducido con IA, sin revisar */
  estado: 'ia',
  /** País de residencia que se propone en el formulario (vacío si el idioma se habla en muchos). */
  residencia: 'NL',
  /** Rutas de las páginas en este idioma: sin acentos, en minúsculas y con guiones. */
  rutas: {
    escribir: 'schrijven',
    como: 'hoe-het-werkt',
    privacidad: 'privacy',
    brecha: 'datalek',
    manifiesto: 'manifest',
    criterios: 'criteria',
    colaborar: 'meedoen',
    recientes: 'recent',
    proveedores: 'leveranciers',
    queHacer: 'wat-te-doen',
    avisar: 'waar-melden',
    estadisticas: 'statistieken',
    empresas: 'organisaties',
    guias: 'gidsen',
  },
  textos: { ...interfaz, ...paginas, ...casos, ...cifras, ...guias },
  legal,
}

export default idioma
