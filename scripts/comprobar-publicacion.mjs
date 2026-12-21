// Se ejecuta antes de compilar para publicar: frena el despliegue si los datos
// incluyen una fuente que aún no nos ha dado permiso (Bonjour la fuite) o si faltan datos.
import { readFileSync } from 'node:fs'

const sinPermiso = ['bonjourlafuite']
const leer = (f) => JSON.parse(readFileSync(new URL(`../src/data/${f}`, import.meta.url), 'utf8'))

const { brechas } = leer('brechas.json')
const vetadas = brechas.filter((b) => sinPermiso.includes(b.fuente))
if (vetadas.length) {
  console.error(`✗ ${vetadas.length} brechas de una fuente sin permiso (${sinPermiso.join(', ')}). Importa sin --con-bonjourlafuite.`)
  process.exit(1)
}
if (brechas.length < 100) {
  console.error(`✗ Solo hay ${brechas.length} brechas: la importación parece haber fallado.`)
  process.exit(1)
}
const ico = leer('ico.json')
if (!ico.entidades?.length) {
  console.error('✗ Faltan los datos del ICO.')
  process.exit(1)
}
console.log(`✓ Datos listos para publicar: ${brechas.length} brechas y ${ico.entidades.length} entidades del ICO.`)
