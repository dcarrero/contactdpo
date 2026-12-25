import type { APIContext } from 'astro'
import { idiomasConFichas } from '../../lib/datos'
import { listadoJson } from '../../lib/listadoJson'

// Un listado propio solo para los idiomas con fichas traducidas.
export const getStaticPaths = () => idiomasConFichas.map((idioma) => ({ params: { idioma } }))
export const GET = ({ params }: APIContext) => listadoJson(params.idioma)
