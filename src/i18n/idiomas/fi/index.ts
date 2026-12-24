import type { DefinicionIdioma } from '../../tipos'
import casos from './casos'
import cifras from './cifras'
import guias from './guias'
import interfaz from './interfaz'
import legal from './legal'
import paginas from './paginas'

const idioma: DefinicionIdioma = {
  codigo: 'fi',
  /** original: texto de partida · revisado: revisado por una persona nativa · ia: traducido con IA, sin revisar */
  estado: 'ia',
  /** País de residencia que se propone en el formulario (vacío si el idioma se habla en muchos). */
  residencia: 'FI',
  /** Rutas de las páginas en este idioma: sin acentos, en minúsculas y con guiones. */
  rutas: {
    escribir: 'kirjoita',
    como: 'nain-se-toimii',
    privacidad: 'tietosuoja',
    brecha: 'tietoturvaloukkaus',
    manifiesto: 'manifesti',
    criterios: 'periaatteet',
    colaborar: 'osallistu',
    recientes: 'uusimmat',
    proveedores: 'toimittajat',
    queHacer: 'mita-tehda',
    avisar: 'mihin-ilmoittaa',
    estadisticas: 'tilastot',
    empresas: 'organisaatiot',
    guias: 'oppaat',
  },
  textos: { ...interfaz, ...paginas, ...casos, ...cifras, ...guias },
  legal,
}

export default idioma
