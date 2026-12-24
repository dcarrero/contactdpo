import type { DefinicionIdioma } from '../../tipos'
import casos from './casos'
import cifras from './cifras'
import guias from './guias'
import interfaz from './interfaz'
import legal from './legal'
import paginas from './paginas'

const idioma: DefinicionIdioma = {
  codigo: 'sk',
  /** original: texto de partida · revisado: revisado por una persona nativa · ia: traducido con IA, sin revisar */
  estado: 'ia',
  /** País de residencia que se propone en el formulario (vacío si el idioma se habla en muchos). */
  residencia: 'SK',
  /** Rutas de las páginas en este idioma: sin acentos, en minúsculas y con guiones. */
  rutas: {
    escribir: 'napisat',
    como: 'ako-to-funguje',
    privacidad: 'sukromie',
    brecha: 'unik-dat',
    manifiesto: 'manifest',
    criterios: 'zasady',
    colaborar: 'zapojte-sa',
    recientes: 'najnovsie',
    proveedores: 'dodavatelia',
    queHacer: 'co-robit',
    avisar: 'kde-nahlasit',
    estadisticas: 'statistiky',
    empresas: 'organizacie',
    guias: 'sprievodcovia',
  },
  textos: { ...interfaz, ...paginas, ...casos, ...cifras, ...guias },
  legal,
}

export default idioma
