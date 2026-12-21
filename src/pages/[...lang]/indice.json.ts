import { brechas } from '../../lib/datos'
import { entidadesIco } from '../../lib/ico'

// Un solo índice, en /indice.json: es igual en todos los idiomas.
export const getStaticPaths = () => [{ params: { lang: undefined } }]

// Índice ligero del buscador: [id, entidad, dominio, fecha, fuente, tiene DPD]. Igual en todos los idiomas.
// Las entidades del ICO no tienen ficha propia: se abren en la página de escribir con sus datos.
export const GET = () =>
  new Response(
    JSON.stringify([
      ...brechas.map((b) => [b.id, b.entidad, b.dominio ?? '', b.fecha, b.fuente, b.dpd?.tipo === 'dpd' ? 1 : 0]),
      ...entidadesIco.map((e) => [e.id, e.entidad, '', e.fecha, 'ico', 0]),
    ]),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  )
