import type { DefinicionIdioma } from '../../tipos'
import casos from './casos'
import cifras from './cifras'
import guias from './guias'
import interfaz from './interfaz'
import legal from './legal'
import paginas from './paginas'

const idioma: DefinicionIdioma = {
  codigo: 'bg',
  /** original: texto de partida · revisado: revisado por una persona nativa · ia: traducido con IA, sin revisar */
  estado: 'ia',
  /** País de residencia que se propone en el formulario (vacío si el idioma se habla en muchos). */
  residencia: 'BG',
  /** Rutas de las páginas en este idioma: sin acentos, en minúsculas y con guiones. */
  rutas: {
    escribir: 'pishete',
    como: 'kak-raboti',
    privacidad: 'poveritelnost',
    brecha: 'narushenie',
    manifiesto: 'manifest',
    criterios: 'kriterii',
    colaborar: 'uchastvayte',
    recientes: 'posledni',
    proveedores: 'dostavchitsi',
    queHacer: 'kakvo-da-napravite',
    avisar: 'kade-da-signalizirate',
    estadisticas: 'statistika',
    empresas: 'organizatsii',
    guias: 'rakovodstva',
  },
  textos: { ...interfaz, ...paginas, ...casos, ...cifras, ...guias },
  legal,
}

export default idioma
