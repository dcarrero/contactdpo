// Genera public/redes/<idioma>.png (1200 × 630), la imagen que sale al compartir la web.
// Usa Chrome sin ventana para maquetar con las tipografías de la web. Las imágenes van en el repositorio:
// solo hay que repetirlo si cambia el lema o se añade un idioma (`pnpm imagenes` o `pnpm imagenes de fr`).
// Con CHROME=/ruta/al/navegador se usa otro.
import { execFile } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { promisify } from 'node:util'
import sharp from 'sharp'
import { createServer } from 'vite'

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const pedidos = process.argv.slice(2)
const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' })
const { definiciones } = await vite.ssrLoadModule('/src/i18n/index.ts')
const { sitio } = await vite.ssrLoadModule('/src/data/sitio.ts')
await vite.close()

const css = (paquete) => pathToFileURL(resolve('node_modules/@fontsource-variable', paquete, 'index.css')).href
const icono = `data:image/svg+xml;base64,${readFileSync('public/icono.svg').toString('base64')}`
const escapar = (t) => t.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
// Las palabras con guion («ți-au», «id-data») no se parten entre líneas.
const sinPartir = (t) => escapar(t).replace(/\S+-\S+/g, '<span style="white-space:nowrap">$&</span>')
const html = (lang, d) => `<!doctype html><html lang="${lang}"><meta charset="utf-8">
<link rel="stylesheet" href="${css('inter')}"><link rel="stylesheet" href="${css('source-serif-4')}">
<style>
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; padding: 72px 80px; display: flex; flex-direction: column; justify-content: space-between; background: #fff; border-top: 16px solid #1f3fae; color: #17181c; font-family: 'Inter Variable', sans-serif; }
.marca { display: flex; align-items: center; gap: 22px; font-size: 40px; font-weight: 700; letter-spacing: -0.01em; }
.marca img { width: 72px; height: 72px; }
h1 { font-family: 'Source Serif 4 Variable', serif; font-weight: 600; font-size: ${d.portada.lema.length > 75 ? 64 : 72}px; line-height: 1.12; letter-spacing: -0.02em; text-wrap: balance; }
:lang(ja) h1 { font-family: 'Hiragino Sans', 'Noto Sans JP', sans-serif; line-height: 1.35; letter-spacing: 0; word-break: auto-phrase; }
.pie { display: flex; justify-content: space-between; gap: 40px; font-size: 28px; color: #5c5e66; }
.pie strong { color: #1f3fae; }
</style>
<div class="marca"><img src="${icono}" alt="">${sitio.marca}</div>
<h1>${sinPartir(d.portada.lema)}</h1>
<div class="pie"><span>${escapar(d.descriptor)}</span><strong>${new URL(sitio.url).host}</strong></div>`

mkdirSync('public/redes', { recursive: true })
const tmp = mkdtempSync(join(tmpdir(), 'redes-'))
const cola = Object.entries(definiciones).filter(([c]) => !pedidos.length || pedidos.includes(c))
const trabajar = async () => {
  for (let x; (x = cola.shift()); ) {
    const [lang, def] = x
    const pagina = join(tmp, `${lang}.html`)
    const captura = join(tmp, `${lang}.png`)
    writeFileSync(pagina, html(lang, def.textos))
    await promisify(execFile)(CHROME, [
      '--headless=new', '--hide-scrollbars', '--no-first-run', '--allow-file-access-from-files', '--force-device-scale-factor=1',
      `--user-data-dir=${join(tmp, 'perfil-' + lang)}`, '--window-size=1200,630', '--virtual-time-budget=3000', `--screenshot=${captura}`,
      pathToFileURL(pagina).href,
    ], { timeout: 45_000 })
    await sharp(captura).resize(1200, 630, { fit: 'cover', position: 'top' }).png({ palette: true, quality: 90 }).toFile(`public/redes/${lang}.png`)
    console.log('✓', lang)
  }
}
try {
  await Promise.all(Array.from({ length: 4 }, trabajar))
} finally {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 })
}
