import { idiomas } from '../../i18n'
import { brechas } from '../../lib/datos'

export const getStaticPaths = () => idiomas.map((lang) => ({ params: { lang } }))

// Índice ligero del buscador: [id, entidad, dominio, fecha, fuente, tiene DPD]. Igual en todos los idiomas.
export const GET = () =>
  new Response(
    JSON.stringify(brechas.map((b) => [b.id, b.entidad, b.dominio ?? '', b.fecha, b.fuente, b.dpd ? 1 : 0])),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  )
