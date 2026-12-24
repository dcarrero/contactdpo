import type { DefinicionIdioma } from '../../tipos'
import casos from './casos'
import cifras from './cifras'
import guias from './guias'
import interfaz from './interfaz'
import legal from './legal'
import paginas from './paginas'

const idioma: DefinicionIdioma = {
  codigo: 'pt',
  /** original: texto de partida · revisado: revisado por una persona nativa · ia: traducido con IA, sin revisar */
  estado: 'ia',
  /** País de residencia que se propone en el formulario (vacío si el idioma se habla en muchos). */
  residencia: 'PT',
  /** Rutas de las páginas en este idioma: sin acentos, en minúsculas y con guiones. */
  rutas: {
    escribir: 'escrever',
    como: 'como-funciona',
    privacidad: 'privacidade',
    brecha: 'violacao',
    manifiesto: 'manifesto',
    criterios: 'criterios',
    colaborar: 'colaborar',
    recientes: 'recentes',
    proveedores: 'fornecedores',
    queHacer: 'o-que-fazer',
    avisar: 'onde-comunicar',
    estadisticas: 'estatisticas',
    empresas: 'entidades',
    guias: 'guias',
  },
  textos: { ...interfaz, ...paginas, ...casos, ...cifras, ...guias },
  legal,
}

export default idioma
