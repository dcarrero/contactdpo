import type { DefinicionIdioma } from '../../tipos'
import casos from './casos'
import cifras from './cifras'
import guias from './guias'
import interfaz from './interfaz'
import legal from './legal'
import paginas from './paginas'

const idioma: DefinicionIdioma = {
  codigo: 'sv',
  /** original: texto de partida · revisado: revisado por una persona nativa · ia: traducido con IA, sin revisar */
  estado: 'ia',
  /** País de residencia que se propone en el formulario (vacío si el idioma se habla en muchos). */
  residencia: 'SE',
  /** Rutas de las páginas en este idioma: sin acentos, en minúsculas y con guiones. */
  rutas: {
    escribir: 'skriv',
    como: 'sa-fungerar-det',
    privacidad: 'integritet',
    brecha: 'datalacka',
    manifiesto: 'manifest',
    criterios: 'kriterier',
    colaborar: 'bidra',
    recientes: 'senaste',
    proveedores: 'leverantorer',
    queHacer: 'vad-gora',
    avisar: 'var-anmala',
    estadisticas: 'statistik',
    empresas: 'organisationer',
    guias: 'guider',
  },
  textos: { ...interfaz, ...paginas, ...casos, ...cifras, ...guias },
  legal,
}

export default idioma
