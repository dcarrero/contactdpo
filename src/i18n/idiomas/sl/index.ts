import type { DefinicionIdioma } from '../../tipos'
import casos from './casos'
import cifras from './cifras'
import guias from './guias'
import interfaz from './interfaz'
import legal from './legal'
import paginas from './paginas'

const idioma: DefinicionIdioma = {
  codigo: 'sl',
  /** original: texto de partida · revisado: revisado por una persona nativa · ia: traducido con IA, sin revisar */
  estado: 'ia',
  /** País de residencia que se propone en el formulario (vacío si el idioma se habla en muchos). */
  residencia: 'SI',
  /** Rutas de las páginas en este idioma: sin acentos, en minúsculas y con guiones. */
  rutas: {
    escribir: 'pisite',
    como: 'kako-deluje',
    privacidad: 'zasebnost',
    brecha: 'krsitev',
    manifiesto: 'manifest',
    criterios: 'merila',
    colaborar: 'sodelujte',
    recientes: 'najnovejse',
    proveedores: 'dobavitelji',
    queHacer: 'kaj-storiti',
    avisar: 'kam-prijaviti',
    estadisticas: 'statistika',
    empresas: 'organizacije',
    guias: 'vodniki',
  },
  textos: { ...interfaz, ...paginas, ...casos, ...cifras, ...guias },
  legal,
}

export default idioma
