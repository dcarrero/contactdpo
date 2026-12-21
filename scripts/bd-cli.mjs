// pnpm bd <orden>. Trabaja con D1 si están D1_CUENTA, D1_BASE y D1_TOKEN (en ~/.contactdpo/env); si no, con .datos/contactdpo.sqlite.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { abrir, cargar, TABLAS, volcar } from './bd.mjs'
import { exportarBrechas, exportarFijos, exportarIco } from './exportar.mjs'

const [orden = 'estado', ...args] = process.argv.slice(2).filter((a) => a !== '--')
const ordenes = {
  async estado(bd) {
    for (const t of Object.keys(TABLAS)) console.log(`${t.padEnd(14)} ${(await bd.consultar(`SELECT count(*) AS n FROM ${t}`))[0].n}`)
  },
  async sql(bd) {
    if (!args[0]) throw new Error('Falta la consulta: pnpm bd sql "SELECT …"')
    console.table(await bd.consultar(args[0]))
  },
  async exportar(bd) {
    await exportarBrechas(bd)
    await exportarIco(bd)
    await exportarFijos(bd)
  },
  async volcar(bd) {
    const f = args[0] ?? `.datos/volcado-${bd.tipo.toLowerCase()}-${new Date().toISOString().slice(0, 10)}.json`
    if (existsSync(f)) throw new Error(`Ya existe ${f}`)
    writeFileSync(f, JSON.stringify(await volcar(bd)), { mode: 0o600 })
    console.log(`✓ copia en ${f}`)
  },
  async cargar(bd) {
    if (!args[0]) throw new Error('Falta el archivo: pnpm bd cargar <volcado.json>')
    const [{ n }] = await bd.consultar('SELECT count(*) AS n FROM dpd')
    if (n && !args.includes('--encima')) throw new Error(`La base ya tiene ${n} correos de DPD. Con --encima se sobrescriben los que coincidan.`)
    await cargar(bd, JSON.parse(readFileSync(args[0], 'utf8')))
    await ordenes.estado(bd)
  },
}
try {
  if (!ordenes[orden]) throw new Error(`Órdenes: ${Object.keys(ordenes).join(', ')}`)
  const bd = await abrir({ crear: true })
  console.log(`Base: ${bd.tipo}`)
  await ordenes[orden](bd)
} catch (e) {
  console.error('✗', e.message)
  process.exitCode = 1
}
