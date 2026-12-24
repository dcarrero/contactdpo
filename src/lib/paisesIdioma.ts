import { definiciones, type Idioma } from '../i18n'
import { nombrePais } from './estadisticas'

/** Idiomas que son oficiales en más de un país con las leyes que cita la web (UE, EEE y Reino Unido). El primero es el principal. */
const VARIOS: Partial<Record<Idioma, string[]>> = {
  en: ['GB', 'IE'],
  fr: ['FR', 'BE', 'LU'],
  de: ['DE', 'AT'],
  nl: ['NL', 'BE'],
  el: ['GR', 'CY'],
}
/** Nombres de los países de cada idioma, para que quien busca desde ellos sepa que la web le sirve. */
export const paisesDe = (lang: Idioma) => (VARIOS[lang] ?? [definiciones[lang].residencia]).map((p) => nombrePais(lang, p))
