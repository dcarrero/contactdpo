import { brechas, enIdioma, estadoDe } from './datos'
import { fuenteDe, paisDe, resumenDe } from './listado'

/** Lo que necesitan los filtros de la portada. Solo se descarga al usarlos. */
export const listadoJson = (lang = '') =>
  new Response(
    JSON.stringify(
      brechas.map((o) => {
        const b = enIdioma(o, lang)
        return [b.id, b.entidad, b.fecha, fuenteDe(b), b.dpd?.tipo === 'dpd' ? 1 : 0, paisDe(b), resumenDe(b), b.idioma, b.riesgo ?? '', estadoDe(b) ?? '']
      }),
    ),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  )
