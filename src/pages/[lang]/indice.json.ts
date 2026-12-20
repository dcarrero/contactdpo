import { idiomas } from '../../i18n'
import { brechas } from '../../lib/datos'
import { entidadesIco } from '../../lib/ico'

export const getStaticPaths = () => idiomas.map((lang) => ({ params: { lang } }))

// Índice ligero del buscador: [id, entidad, dominio, fecha, fuente, tiene DPD]. Igual en todos los idiomas.
// Las entidades del ICO no tienen ficha propia: se abren en la página de escribir con sus datos.
export const GET = () =>
  new Response(
    JSON.stringify([
      ...brechas.map((b) => [b.id, b.entidad, b.dominio ?? '', b.fecha, b.fuente, b.dpd ? 1 : 0]),
      ...entidadesIco.map((e) => [e.id, e.entidad, '', e.fecha, 'ico', 0]),
    ]),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  )
