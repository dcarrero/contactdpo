import type { DefinicionIdioma } from '../../tipos'
import casos from './casos'
import cifras from './cifras'
import guias from './guias'
import interfaz from './interfaz'
import legal from './legal'
import paginas from './paginas'

const idioma: DefinicionIdioma = {
  codigo: 'hu',
  /** original: texto de partida · revisado: revisado por una persona nativa · ia: traducido con IA, sin revisar */
  estado: 'ia',
  /** País de residencia que se propone en el formulario (vacío si el idioma se habla en muchos). */
  residencia: 'HU',
  /** Rutas de las páginas en este idioma: sin acentos, en minúsculas y con guiones. */
  rutas: {
    escribir: 'iras',
    como: 'hogyan-mukodik',
    privacidad: 'adatvedelem',
    brecha: 'incidens',
    manifiesto: 'kialtvany',
    criterios: 'szempontok',
    colaborar: 'kozremukodes',
    recientes: 'legujabb',
    proveedores: 'beszallitok',
    queHacer: 'mi-a-teendo',
    avisar: 'hol-jelentse',
    estadisticas: 'statisztika',
    empresas: 'szervezetek',
    guias: 'utmutatok',
  },
  textos: { ...interfaz, ...paginas, ...casos, ...cifras, ...guias },
  legal,
}

export default idioma
