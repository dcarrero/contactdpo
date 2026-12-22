// Las fichas propias heredan la dirección de la automática a la que sustituyen («ruta», en fichas.mjs). Las anteriores a
// ese cambio, y las que sustituyen a varias, dejan direcciones sin página: dist/_redirects las lleva a la ficha.
// Límites de Cloudflare: 2.000 reglas fijas y 100 con comodines
// (https://developers.cloudflare.com/workers/static-assets/redirects/).
import { readFileSync, writeFileSync } from 'node:fs'

const FIJAS = 2000
const COMODINES = 100

/** @param {{ id: string, fecha: string, repite?: string[] }[]} brechas @param {string[]} rutas páginas compiladas, sin «/» inicial */
export function reglas(brechas, rutas) {
  const porId = new Map()
  for (const r of rutas) {
    const id = r.split('/').filter(Boolean).at(-1)
    porId.set(id, [...(porId.get(id) ?? []), `/${r.replace(/^\/|\/$/g, '')}/`])
  }
  const fijas = []
  const comodines = []
  let fuera = 0
  // Si algún día no caben todas, se quedan fuera las más antiguas.
  for (const b of [...brechas].sort((x, y) => y.fecha.localeCompare(x.fecha))) {
    const nuevas = porId.get(b.id) ?? []
    for (const vieja of b.repite ?? []) {
      if (!/^[a-z0-9][a-z0-9._-]*$/i.test(vieja) || !nuevas.length || porId.has(vieja)) continue
      const cambio = (r) => `${r.slice(0, -b.id.length - 1)}${vieja}/ ${r} 301`
      // /idioma/sección/ficha/: una sola regla vale para todos los idiomas. El inglés va sin prefijo.
      const conIdioma = nuevas.filter((r) => r.split('/').length === 5)
      const usaComodin = conIdioma.length > 1 && comodines.length < COMODINES
      const propias = (usaComodin ? nuevas.filter((r) => !conIdioma.includes(r)) : nuevas).map(cambio)
      if (fijas.length + propias.length > FIJAS) {
        fuera++
        continue
      }
      fijas.push(...propias)
      if (usaComodin) comodines.push(`/:idioma/:seccion/${vieja}/ /:idioma/:seccion/${b.id}/ 301`)
    }
  }
  return { fijas, comodines, fuera }
}

export const redirecciones = () => ({
  name: 'redirecciones',
  hooks: {
    'astro:build:done': ({ dir, pages, logger }) => {
      const { brechas } = JSON.parse(readFileSync(new URL('../src/data/brechas.json', import.meta.url), 'utf8'))
      const { fijas, comodines, fuera } = reglas(brechas, pages.map((p) => p.pathname))
      writeFileSync(new URL('_redirects', dir), [...fijas, ...comodines, ''].join('\n'))
      logger.info(`${fijas.length} fijas y ${comodines.length} con comodines`)
      if (fuera) logger.warn(`${fuera} fichas sustituidas sin redirección: no caben en el límite de Cloudflare`)
    },
  },
})
