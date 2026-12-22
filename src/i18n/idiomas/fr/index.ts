import type { DefinicionIdioma } from '../../tipos'
import casos from './casos'
import cifras from './cifras'
import interfaz from './interfaz'
import legal from './legal'
import paginas from './paginas'

const idioma: DefinicionIdioma = {
  codigo: 'fr',
  /** original: texto de partida · revisado: revisado por una persona nativa · ia: traducido con IA, sin revisar */
  estado: 'ia',
  /** País de residencia que se propone en el formulario (vacío si el idioma se habla en muchos). */
  residencia: 'FR',
  /** Rutas de las páginas en este idioma: sin acentos, en minúsculas y con guiones. */
  rutas: {
    escribir: 'ecrire',
    como: 'comment-ca-marche',
    privacidad: 'confidentialite',
    brecha: 'fuite',
    manifiesto: 'manifeste',
    criterios: 'criteres',
    colaborar: 'contribuer',
    recientes: 'recentes',
    proveedores: 'prestataires',
    queHacer: 'que-faire',
    avisar: 'ou-signaler',
    estadisticas: 'statistiques',
    empresas: 'organismes',
  },
  textos: { ...interfaz, ...paginas, ...casos, ...cifras },
  legal,
}

export default idioma
