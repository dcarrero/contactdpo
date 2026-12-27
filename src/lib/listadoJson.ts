import { brechas, enIdioma, estadoDe } from './datos'
import type { Idioma } from '../i18n'
import { fuenteDe, paisesDeFicha, resumenDe } from './listado'

/** Lo que necesitan los filtros de la portada. Solo se descarga al usarlos. */
export const listadoJson = (lang: Idioma) =>
  new Response(
    JSON.stringify(
      brechas.map((o) => {
        const b = enIdioma(o, lang)
        const resumen = resumenDe(o, lang)
        return [b.id, b.entidad, b.fecha, fuenteDe(b), b.dpd?.tipo === 'dpd' ? 1 : 0, paisesDeFicha(b).join(' '), resumen.texto, resumen.idioma, b.riesgo ?? '', estadoDe(b) ?? '']
      }),
    ),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  )
