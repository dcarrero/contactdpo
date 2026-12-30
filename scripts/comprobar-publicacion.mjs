// Se ejecuta antes de compilar para publicar: frena el despliegue si los datos
// llevan textos de otras fuentes en vez de los nuestros (ver redactar.mjs) o si faltan datos.
import { readFileSync } from 'node:fs'
import './bd.mjs'
import { fuentesActivas } from './fuentes.mjs'

const leer = (f) => JSON.parse(readFileSync(new URL(`../src/data/${f}`, import.meta.url), 'utf8'))
const activas = fuentesActivas()
const conBrechasEs = activas.includes('brechas.es')

const { brechas } = leer('brechas.json')
const ajenas = brechas.filter((b) => ['brechas.es', 'bonjourlafuite'].includes(b.fuente) && (!b.generado || b.respuesta))
if (ajenas.length) {
  console.error(`✗ ${ajenas.length} fichas llevan textos de su fuente (${ajenas[0].id}…). Vuelve a importarlas: pnpm importar`)
  process.exit(1)
}
// Mínimos por fuente, algo por debajo de lo que había en diciembre de 2026 (477, 948 y 823). Si una fuente
// cae o cambia de formato, es mejor no desplegar que borrar de golpe cientos de fichas.
const minimos = { 'brechas.es': 425, hibp: 850, bonjourlafuite: 740 }
for (const [fuente, minimo] of Object.entries(minimos)) {
  if (!activas.includes(fuente)) continue
  const n = brechas.filter((b) => b.fuente === fuente).length
  if (n < minimo) {
    console.error(`✗ ${fuente}: ${n} brechas, y se esperan al menos ${minimo}. La importación parece haber fallado.`)
    process.exit(1)
  }
}
// 26 fichas tenían correo del directorio en diciembre de 2026. Sin él, el despliegue no ha leído la base.
const conDirectorio = brechas.filter((b) => b.dpd?.origen === 'directorio').length
if (conBrechasEs && conDirectorio < 20) {
  console.error(`✗ Solo ${conDirectorio} fichas tienen correo del directorio de DPD. ¿Están bien BD_URL y BD_CLAVE en ~/.contactdpo/env?`)
  process.exit(1)
}
const deBrechasEs = brechas.filter((b) => b.fuente === 'brechas.es')
// Si la única fuente es un aviso enviado a los afectados, no hay nada que enlazar: no es un fallo de lectura.
const sinEnlaces = deBrechasEs.filter((b) => !b.fuentes?.length && !b.avisoEntidad).length
if (sinEnlaces > deBrechasEs.length * 0.1) {
  console.error(`✗ ${sinEnlaces} de ${deBrechasEs.length} fichas de brechas.es no enlazan a ninguna noticia.`)
  process.exit(1)
}
const ico = leer('ico.json')
if (!(ico.entidades?.length >= 5700)) {
  console.error(`✗ ICO: ${ico.entidades?.length ?? 0} entidades, y se esperan al menos 5700.`)
  process.exit(1)
}
console.log(`✓ Datos listos para publicar: ${brechas.length} brechas y ${ico.entidades.length} entidades del ICO.`)
