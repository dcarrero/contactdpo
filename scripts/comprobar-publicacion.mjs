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
// Mínimos por fuente, algo por debajo de lo que había en diciembre de 2026 (474, 948 y 6.342). Si una fuente
// cae o cambia de formato, es mejor no desplegar que borrar de golpe cientos de fichas.
const minimos = { 'brechas.es': 425, hibp: 850 }
for (const [fuente, minimo] of Object.entries(minimos)) {
  const n = brechas.filter((b) => b.fuente === fuente).length
  if (n < minimo) {
    console.error(`✗ ${fuente}: ${n} brechas, y se esperan al menos ${minimo}. La importación parece haber fallado.`)
    process.exit(1)
  }
}
// 26 fichas tenían correo del directorio en diciembre de 2026. Sin él, el despliegue no ha leído la base.
const conDirectorio = brechas.filter((b) => b.dpd?.origen === 'directorio').length
if (conDirectorio < 20) {
  console.error(`✗ Solo ${conDirectorio} fichas tienen correo del directorio de DPD. ¿Están bien BD_URL y BD_CLAVE en ~/.contactdpo/env?`)
  process.exit(1)
}
const propias = brechas.filter((b) => b.fuente === 'brechas.es')
const sinTexto = propias.filter((b) => !b.quePaso).length
if (sinTexto > propias.length * 0.1) {
  console.error(`✗ ${sinTexto} de ${propias.length} fichas de brechas.es no tienen el texto de lo ocurrido.`)
  process.exit(1)
}
const ico = leer('ico.json')
if (!(ico.entidades?.length >= 5700)) {
  console.error(`✗ ICO: ${ico.entidades?.length ?? 0} entidades, y se esperan al menos 5700.`)
  process.exit(1)
}
console.log(`✓ Datos listos para publicar: ${brechas.length} brechas y ${ico.entidades.length} entidades del ICO.`)
