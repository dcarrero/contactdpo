import { brechas, estadoDe } from '../../lib/datos'
import { fuenteDe, paisDe, resumenDe } from '../../lib/listado'

// Lo que necesitan los filtros de la portada. Solo se descarga al usarlos.
export const GET = () =>
  new Response(JSON.stringify(brechas.map((b) => [b.id, b.entidad, b.fecha, fuenteDe(b), b.dpd?.tipo === 'dpd' ? 1 : 0, paisDe(b), resumenDe(b), b.idioma, b.riesgo ?? '', estadoDe(b) ?? ''])), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  })
