import type { DefinicionIdioma } from '../../tipos'
import casos from './casos'
import cifras from './cifras'
import guias from './guias'
import interfaz from './interfaz'
import legal from './legal'
import paginas from './paginas'

const idioma: DefinicionIdioma = {
  codigo: 'mt',
  /** original: texto de partida · revisado: revisado por una persona nativa · ia: traducido con IA, sin revisar */
  estado: 'ia',
  /** País de residencia que se propone en el formulario (vacío si el idioma se habla en muchos). */
  residencia: 'MT',
  /** Rutas de las páginas en este idioma: sin acentos, en minúsculas y con guiones. */
  rutas: {
    escribir: 'ikteb',
    como: 'kif-jahdem',
    privacidad: 'privatezza',
    brecha: 'ksur',
    manifiesto: 'manifest',
    criterios: 'kriterji',
    colaborar: 'ikkontribwixxi',
    recientes: 'ricenti',
    proveedores: 'fornituri',
    queHacer: 'x-taghmel',
    avisar: 'fejn-tirrapporta',
    estadisticas: 'statistika',
    empresas: 'organizzazzjonijiet',
    guias: 'gwidi',
  },
  textos: { ...interfaz, ...paginas, ...casos, ...cifras, ...guias },
  legal,
}

export default idioma
