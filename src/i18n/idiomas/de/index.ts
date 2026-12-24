import type { DefinicionIdioma } from '../../tipos'
import casos from './casos'
import cifras from './cifras'
import guias from './guias'
import interfaz from './interfaz'
import legal from './legal'
import paginas from './paginas'

const idioma: DefinicionIdioma = {
  codigo: 'de',
  /** original: texto de partida · revisado: revisado por una persona nativa · ia: traducido con IA, sin revisar */
  estado: 'ia',
  /** País de residencia que se propone en el formulario (vacío si el idioma se habla en muchos). */
  residencia: 'DE',
  /** Rutas de las páginas en este idioma: sin acentos, en minúsculas y con guiones. */
  rutas: {
    escribir: 'schreiben',
    como: 'so-funktioniert-es',
    privacidad: 'datenschutz',
    brecha: 'datenpanne',
    manifiesto: 'manifest',
    criterios: 'kriterien',
    colaborar: 'mitmachen',
    recientes: 'neueste',
    proveedores: 'dienstleister',
    queHacer: 'was-tun',
    avisar: 'wo-melden',
    estadisticas: 'statistik',
    empresas: 'organisationen',
    guias: 'ratgeber',
  },
  textos: { ...interfaz, ...paginas, ...casos, ...cifras, ...guias },
  legal,
}

export default idioma
