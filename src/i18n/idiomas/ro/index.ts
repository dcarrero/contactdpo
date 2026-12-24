import type { DefinicionIdioma } from '../../tipos'
import casos from './casos'
import cifras from './cifras'
import guias from './guias'
import interfaz from './interfaz'
import legal from './legal'
import paginas from './paginas'

const idioma: DefinicionIdioma = {
  codigo: 'ro',
  /** original: texto de partida · revisado: revisado por una persona nativa · ia: traducido con IA, sin revisar */
  estado: 'ia',
  /** País de residencia que se propone en el formulario (vacío si el idioma se habla en muchos). */
  residencia: 'RO',
  /** Rutas de las páginas en este idioma: sin acentos, en minúsculas y con guiones. */
  rutas: {
    escribir: 'scrie',
    como: 'cum-functioneaza',
    privacidad: 'confidentialitate',
    brecha: 'incalcare',
    manifiesto: 'manifest',
    criterios: 'criterii',
    colaborar: 'contribuie',
    recientes: 'recente',
    proveedores: 'furnizori',
    queHacer: 'ce-sa-faci',
    avisar: 'unde-raportezi',
    estadisticas: 'statistici',
    empresas: 'organizatii',
    guias: 'ghiduri',
  },
  textos: { ...interfaz, ...paginas, ...casos, ...cifras, ...guias },
  legal,
}

export default idioma
