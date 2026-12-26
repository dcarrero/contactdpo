import type { APIContext } from 'astro'
import { idiomas, type Idioma } from '../../i18n'
import { listadoJson } from '../../lib/listadoJson'

export const getStaticPaths = () => idiomas.map((idioma) => ({ params: { idioma } }))
export const GET = ({ params }: APIContext) => listadoJson(params.idioma as Idioma)
