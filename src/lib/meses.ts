import { brechas, type Brecha } from './datos'
import { mesResumen } from './estadisticas'
import { paisesDeFicha } from './listado'
import { proveedores } from './proveedores'
import { TIPOS_DATO, tiposDe } from './tiposDato'

/** Primer mes con resumen. Las direcciones no cambian: cada mes se añade el que acaba de terminar. */
const PRIMERO = '2026-01'
export const mesesConResumen = [...new Set(brechas.map((b) => b.fecha.slice(0, 7)))].filter((m) => m >= PRIMERO && m <= mesResumen).sort().reverse()

const contar = (claves: string[]) => {
  const m = new Map<string, number>()
  for (const c of claves) m.set(c, (m.get(c) ?? 0) + 1)
  return [...m].map(([clave, n]) => ({ clave, n })).sort((a, b) => b.n - a.n)
}
const anteriorA = (mes: string) => {
  const [a, m] = mes.split('-').map(Number)
  return new Date(Date.UTC(a, m - 2, 1)).toISOString().slice(0, 7)
}
const NIVEL: Record<string, number> = { 'muy-alto': 2, alto: 1 }
const nivel = (b: Brecha) => NIVEL[b.riesgo ?? ''] ?? 0

export function resumenDelMes(mes: string) {
  const lista = brechas.filter((b) => b.fecha.startsWith(mes))
  const conTipo = lista.map(tiposDe).filter((x) => x.length)
  return {
    n: lista.length,
    antes: brechas.filter((b) => b.fecha.startsWith(anteriorA(mes))).length,
    altos: lista.filter((b) => nivel(b) > 0).length,
    dpd: lista.filter((b) => b.dpd?.tipo === 'dpd').length,
    paises: contar(lista.flatMap(paisesDeFicha)).slice(0, 8),
    sinPais: lista.filter((b) => !paisesDeFicha(b).length).length,
    datos: { base: conTipo.length, filas: TIPOS_DATO.map((clave) => ({ clave, n: conTipo.filter((x) => x.includes(clave)).length })).filter((x) => x.n).sort((a, b) => b.n - a.n) },
    proveedores: proveedores.map((p) => ({ p, n: p.casos.filter((b) => b.fecha.startsWith(mes)).length })).filter((x) => x.n).sort((a, b) => b.n - a.n),
    destacados: lista.filter((b) => nivel(b) > 0).sort((a, b) => nivel(b) - nivel(a) || b.fecha.localeCompare(a.fecha)).slice(0, 10),
  }
}
export const nombreMes = (locale: string, mes: string) => new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${mes}-01`))
