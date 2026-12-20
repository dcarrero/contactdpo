import { brechas } from '../../lib/datos'
import { idiomas } from '../../lib/plantillas'

export const getStaticPaths = () => idiomas.map((lang) => ({ params: { lang } }))

// Índice ligero del buscador: [id, entidad, dominio, fecha, fuente, tiene DPD].
export const GET = () =>
  new Response(
    JSON.stringify(
      brechas.map((b) => [b.id, b.entidad, b.dominio ?? '', b.fecha, b.fuente, b.dpd ? 1 : 0]),
    ),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  )
