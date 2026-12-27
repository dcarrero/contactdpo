/** Canales RSS: todas las fichas, las de un país, las de un sector o las de una entidad con historial. */
import { prefijo, ruta, t, type Idioma } from '../i18n'
import { brechas, enIdioma, estadoDe, type Brecha } from './datos'
import { empresas, nombrePais, paisesConPagina, sectorDe, sectores } from './estadisticas'
import { paisesDeFicha, resumenDe } from './listado'
import { sitio } from '../data/sitio'

const MAXIMO = 30
export interface Canal { id: string; fichas: Brecha[]; nombre: (lang: Idioma) => string }
export const canales: Canal[] = [
  { id: 'todas', fichas: brechas, nombre: (l: Idioma) => t(l).portada.recientes },
  ...paisesConPagina.map((p) => ({ id: p.toLowerCase(), fichas: brechas.filter((b) => paisesDeFicha(b).includes(p)), nombre: (l: Idioma) => t(l).estadisticas.dePais.replace('{x}', nombrePais(l, p)) })),
  ...sectores.map((s) => ({ id: `sector-${s}`, fichas: brechas.filter((b) => sectorDe(b) === s), nombre: (l: Idioma) => t(l).estadisticas.dePais.replace('{x}', t(l).estadisticas.sector[s]) })),
  ...empresas.map((e) => ({ id: `empresa-${e.id}`, fichas: e.fichas, nombre: (l: Idioma) => t(l).empresas.de.replace('{x}', e.nombre) })),
].map((c) => ({ ...c, fichas: c.fichas.slice(0, MAXIMO) }))
export const rutaCanal = (lang: Idioma, id: string) => `${prefijo(lang)}/rss/${id}.xml`

const x = (s: string) => s.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
export function rss(c: Canal, lang: Idioma, site: URL) {
  const d = t(lang)
  const url = (r: string) => x(new URL(r, site).href)
  const titulo = `${sitio.marca} · ${c.nombre(lang)}`
  const elemento = (o: Brecha) => {
    const b = enIdioma(o, lang)
    const estado = estadoDe(b)
    const enlace = url(ruta(lang, 'brecha', b.id))
    // Lo que aún no está confirmado se dice en el titular: es lo único que se lee en muchos lectores.
    const duda = estado && estado !== 'confirmada' ? ` (${d.estados[estado]})` : ''
    return `<item><title>${x(b.entidad + duda)}</title><link>${enlace}</link><guid isPermaLink="true">${enlace}</guid><pubDate>${new Date(`${b.fecha}T00:00:00Z`).toUTCString()}</pubDate><description>${x(resumenDe(o, lang).texto)}</description></item>`
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${x(titulo)}</title><link>${url(ruta(lang, 'estadisticas'))}</link><description>${x(d.estadisticas.lema)}</description><language>${lang}</language>
<atom:link href="${url(rutaCanal(lang, c.id))}" rel="self" type="application/rss+xml"/>
${c.fichas.map(elemento).join('\n')}
</channel></rss>
`
}
