import type { APIContext } from 'astro'
import { fuenteVisible } from '../../lib/listado'
import { brechas, enIdioma, idiomasConFichas } from '../../lib/datos'
import { entidadesIco } from '../../lib/ico'

// Un índice en /indice.json para todos los idiomas, y otro en los que tienen fichas traducidas (/ja/indice.json).
export const getStaticPaths = () => [undefined, ...idiomasConFichas].map((lang) => ({ params: { lang } }))

// Índice ligero del buscador: [id, entidad, dominio, fecha, fuente, tiene DPD]. Con el nombre traducido se busca también
// por el original. Las entidades del ICO no tienen ficha propia: se abren en la página de escribir con sus datos.
export const GET = ({ params }: APIContext) =>
  new Response(
    JSON.stringify([
      ...brechas.map((o) => {
        const b = enIdioma(o, params.lang ?? '')
        return [b.id, b.entidad, [b.dominio, b !== o && o.entidad].filter(Boolean).join(' · '), b.fecha, fuenteVisible(b), b.dpd?.tipo === 'dpd' ? 1 : 0]
      }),
      ...entidadesIco.map((e) => [e.id, e.entidad, '', e.fecha, 'ico', 0]),
    ]),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  )
