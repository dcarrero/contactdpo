import { brechas, enIdioma, estadoDe } from './datos'
import type { Idioma } from '../i18n'
import { paisesDeFiltro, resumenDe } from './listado'

/** Lo que necesitan los filtros de la portada. Solo se descarga al usarlos. */
export const listadoJson = (lang: Idioma) =>
  new Response(
    JSON.stringify(
      brechas.map((o) => {
        const b = enIdioma(o, lang)
        const resumen = resumenDe(o, lang)
        return [b.id, b.entidad, b.fecha, b.dpd?.tipo === 'dpd' ? 1 : 0, paisesDeFiltro(b).join(' '), resumen.texto, resumen.idioma, b.riesgo ?? '', estadoDe(b) ?? '']
      }),
    ),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  )
