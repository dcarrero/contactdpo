// Comprueba que cada idioma está completo y que sus reglas legales encajan con sus plantillas.
// Uso: pnpm idiomas            (todos)
//      pnpm idiomas pt it      (solo esos)
// No sustituye a la revisión de una persona nativa: solo detecta errores mecánicos.
import { existsSync } from 'node:fs'
import { createServer } from 'vite'

const servidor = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' })
let fallos = 0
try {
  const { definiciones } = await servidor.ssrLoadModule('/src/i18n/index.ts')
  const { adaptar, conFraseJaponesa, leyJaponesa } = await servidor.ssrLoadModule('/src/lib/marcos.ts')
  const pedidos = process.argv.slice(2)
  const base = definiciones.es
  const claves = (o, p = '') =>
    Object.entries(o).flatMap(([k, v]) =>
      v && typeof v === 'object' && !Array.isArray(v) && !(v instanceof RegExp) ? claves(v, `${p}${k}.`) : [`${p}${k}`],
    )
  const clavesBase = new Set(claves(base.textos))
  const datos = {
    nombre: 'Nombre Prueba',
    correo: 'prueba@example.org',
    documento: '',
    telefono: '',
    entidad: 'Entidad Prueba',
    fechaAviso: '2026-12-01',
    fechaSolicitud: '2026-11-01',
    brecha: true,
  }
  const vacios = { ...datos, nombre: '', correo: '', entidad: '', fechaAviso: '', fechaSolicitud: '', brecha: false }

  for (const [codigo, def] of Object.entries(definiciones)) {
    if (pedidos.length && !pedidos.includes(codigo)) continue
    const errores = []
    const mal = (m) => errores.push(m)

    if (!existsSync(`public/redes/${codigo}.png`)) mal(`falta public/redes/${codigo}.png: genérala con pnpm imagenes ${codigo}`)
    if (def.codigo !== codigo) mal(`codigo «${def.codigo}» no coincide con la carpeta «${codigo}»`)
    if (!['original', 'revisado', 'ia'].includes(def.estado)) mal(`estado desconocido: ${def.estado}`)
    const slugs = Object.values(def.rutas)
    for (const s of slugs) if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s)) mal(`ruta no válida «${s}»: solo a-z, 0-9 y guiones`)
    if (new Set(slugs).size !== slugs.length) mal('hay dos páginas con la misma ruta')
    const guias = Object.entries(def.textos.guias?.lista ?? {})
    for (const [k, g] of guias) {
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(g.ruta)) mal(`guía ${k}: ruta no válida «${g.ruta}»`)
      const partes = (x) => x.partes.map((s) => s.p.length).join(',')
      const modelo = base.textos.guias.lista[k]
      if (modelo && partes(g) !== partes(modelo)) mal(`guía ${k}: no tiene los mismos apartados que en es`)
    }
    if (new Set(guias.map(([, g]) => g.ruta)).size !== guias.length) mal('hay dos guías con la misma ruta')
    // El inglés vive en la raíz: sus rutas no pueden coincidir con un código de idioma ni con carpetas fijas.
    if (codigo === 'en') {
      const reservadas = [...Object.keys(definiciones), 'languages', 'datos', '_astro', 'rss', 'indice.json']
      for (const s of slugs) if (reservadas.includes(s)) mal(`la ruta «${s}» choca con /${s}/ en la raíz`)
    }

    const propias = new Set(claves(def.textos))
    for (const k of clavesBase) if (!propias.has(k)) mal(`falta el texto ${k}`)
    for (const k of propias) if (!clavesBase.has(k)) mal(`sobra el texto ${k} (no existe en es)`)

    const tipos = def.textos.plantillas.map((p) => p.tipo).join(',')
    const tiposBase = base.textos.plantillas.map((p) => p.tipo).join(',')
    if (tipos !== tiposBase) mal(`plantillas ${tipos}; deben ser ${tiposBase}, en ese orden`)

    for (const p of def.textos.plantillas) {
      for (const d of [datos, vacios]) {
        const cuerpo = p.cuerpo(d)
        const asunto = p.asunto(d)
        if (/undefined|NaN|\[object/.test(cuerpo + asunto)) mal(`${p.tipo}: el texto contiene undefined/NaN`)
        if (p.tipo !== 'autoridad' && !def.legal.frases.cierre.test(cuerpo)) mal(`${p.tipo}: la expresión «cierre» no encuentra la despedida`)
      }
      if (p.tipo === 'autoridad' && /\b3[234]\b/.test(p.cuerpo(vacios))) mal('autoridad: sin brecha no debe citar los artículos 32 a 34')
      const cuerpo = p.cuerpo(datos)
      if (!cuerpo.includes('2016/679')) mal(`${p.tipo}: no cita el Reglamento (UE) 2016/679`)
      const uk = adaptar(def, { entidad: 'GB', residencia: 'GB' }, cuerpo, { cuerpo: true })
      if (uk.includes('2016/679')) mal(`${p.tipo}: con una entidad del Reino Unido sigue citando el Reglamento (UE) 2016/679`)
      if (!uk.includes('UK GDPR')) mal(`${p.tipo}: con una entidad del Reino Unido no cita el UK GDPR`)
      for (const [ctx, que] of [
        [{ entidad: 'GB', residencia: 'FR' }, 'ukDesdeEee'],
        [{ entidad: 'XX', residencia: 'FR' }, 'fueraDeEuropa'],
      ]) {
        if (p.tipo === 'autoridad') continue
        const t = adaptar(def, ctx, cuerpo, { cuerpo: true })
        if (t.length <= adaptar(def, ctx, cuerpo).length) mal(`${p.tipo}: no se añade la frase ${que}`)
      }
    }
    // Cartas según la ley japonesa: mismos tipos, sin citar el RGPD.
    const japon = def.legal.japon
    if (japon) {
      if (japon.plantillas.map((p) => p.tipo).join(',') !== tiposBase) mal('japon: faltan plantillas o no están en orden')
      for (const p of japon.plantillas)
        for (const d of [datos, vacios]) {
          const cuerpo = p.cuerpo(d)
          if (/undefined|NaN|\[object/.test(cuerpo + p.asunto(d))) mal(`japon ${p.tipo}: el texto contiene undefined/NaN`)
          if (/2016\/679|GDPR/.test(cuerpo + p.asunto(d))) mal(`japon ${p.tipo}: cita el RGPD`)
          if (!cuerpo.includes('個人情報の保護に関する法律')) mal(`japon ${p.tipo}: no cita la ley japonesa`)
          if (p.tipo !== 'autoridad' && conFraseJaponesa(japon, { entidad: 'XX', residencia: 'JP' }, cuerpo) === cuerpo) mal(`japon ${p.tipo}: no se añade la frase para entidades de fuera`)
        }
      if (leyJaponesa(def, { entidad: 'ES', residencia: 'JP' }, false) || !leyJaponesa(def, { entidad: 'JP', residencia: '' }, false) || leyJaponesa(def, { entidad: 'ES', residencia: 'JP' }, true) || !leyJaponesa(def, { entidad: 'JP', residencia: 'JP' }, true)) mal('japon: se elige mal la ley')
    }
    const estado = errores.length ? `✗ ${errores.length} problema(s)` : '✓'
    console.log(`${codigo.padEnd(3)} ${def.textos.nombre.padEnd(12)} ${def.estado.padEnd(9)} ${estado}`)
    for (const e of errores) console.log(`      - ${e}`)
    fallos += errores.length
  }
} finally {
  await servidor.close()
}
process.exit(fallos ? 1 : 0)
