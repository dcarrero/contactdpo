/** Archivos descargables de las estadísticas: informe en PDF, cifras en CSV e imagen del mes. Se generan al compilar. */
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import * as fontkit from 'fontkit'
import PDFDocument from 'pdfkit'
import sharp from 'sharp'
import { ruta, t, type Idioma } from '../i18n'
import { sitio } from '../data/sitio'
import { brechas, enIdioma, estadoDe, generado, nombresFuente } from './datos'
import { actualizado, medidas, mesResumen, nombrePais, rutaCifras, tablaPaises, type Fila } from './estadisticas'
import { paisesDeFicha } from './listado'

// Las de @fontsource vienen partidas por alfabetos; estas llevan juntos el latino, el griego y el cirílico.
const letra = (peso: string, carpeta = 'inter', nombre = 'Inter') => readFileSync(join(process.cwd(), 'node_modules/@expo-google-fonts', carpeta, peso, `${nombre}_${peso}.ttf`))
const inter = { n: letra('400Regular'), b: letra('600SemiBold') }
// Inter no tiene caracteres japoneses.
const letras: Record<Idioma, typeof inter> = { ja: { n: letra('400Regular', 'noto-sans-jp', 'NotoSansJP'), b: letra('600SemiBold', 'noto-sans-jp', 'NotoSansJP') } }
const TINTA = '#17181c', APAGADO = '#5c5e66', ACENTO = '#1f3fae', SUAVE = '#f7f6f3', LINEA = '#cfcdc8'
const con = (texto: string, x: string) => texto.replace('{x}', x)

/** Textos ya listos: los comparten el PDF y el CSV. */
function apartados(lang: Idioma, pais: string) {
  const d = t(lang), e = d.estadisticas, m = medidas.get(pais)!
  const n = (x: number) => d.numero(x)
  const tanto = new Intl.NumberFormat(d.locale, { style: 'percent', maximumFractionDigits: 0 })
  const barras = (titulo: string, x: { base: number; filas: Fila<string>[] } | null, nombres: Record<string, string>, porcentaje = false) => {
    if (!x) return []
    const maximo = porcentaje ? x.base : Math.max(...x.filas.map((f) => f.n))
    return [{ titulo, nota: con(e.notaBase, n(x.base)), filas: x.filas.slice(0, 8).map((f) => ({ texto: nombres[f.clave], n: f.n, valor: porcentaje ? tanto.format(f.n / x.base) : n(f.n), parte: f.n / maximo })) }]
  }
  return {
    d, e, m, n,
    titulo: pais ? con(e.dePais, nombrePais(lang, pais)) : e.titulo,
    claves: [
      { texto: e.doce, n: m.doce, nota: '' }, { texto: e.total, n: m.total, nota: con(e.desde, m.desde) }, { texto: e.altos, n: m.altos, nota: e.en12 },
      { texto: d.portada.conDpd, n: m.dpd, nota: e.en12 }, { texto: d.estados.pendiente, n: m.pendientes, nota: e.en12 },
    ],
    barras: [...barras(e.sectores, m.sectores, e.sector), ...barras(e.datos, m.datos, e.tipos, true), ...barras(e.riesgos, m.riesgos, d.ficha.riesgos)],
    paises: pais ? [] : [
      ...tablaPaises.filas.map((f) => ({ texto: nombrePais(lang, f.pais), doce: f.doce, total: f.total })),
      { texto: e.otros, ...tablaPaises.otros }, { texto: e.sinPais, ...tablaPaises.sinPais },
    ],
  }
}

/** Solo cifras agregadas: el permiso de alguna fuente vale para esta web, no para redistribuir sus fichas. */
export function csv(lang: Idioma, pais: string) {
  const { d, e, m, claves, barras, paises } = apartados(lang, pais)
  const filas: (string | number)[][] = [
    ...claves.map((c) => [c.nota === e.en12 ? `${c.texto} (${e.en12})` : c.texto, '', c.n]),
    ...m.meses.map((x) => [e.porMes, x.mes, x.n]),
    ...barras.flatMap((b) => b.filas.map((f) => [b.titulo, f.texto, f.n])),
    ...paises.flatMap((p) => [[`${e.porPais}: ${e.doce}`, p.texto, p.doce], [`${e.porPais}: ${e.total}`, p.texto, p.total]]),
    [con(e.hasta, d.fecha(actualizado)), '', ''],
  ]
  // Con BOM, Excel reconoce los acentos.
  return '\uFEFF' + filas.map((f) => f.map((c) => (/[",\n]/.test(String(c)) ? `"${String(c).replaceAll('"', '""')}"` : c)).join(',')).join('\r\n') + '\r\n'
}

export function pdf(lang: Idioma, pais: string, site: URL): Promise<Buffer> {
  const { d, e, m, n, titulo, claves, barras, paises } = apartados(lang, pais)
  const { n: normal, b: negrita } = letras[lang] ?? inter
  const M = 48
  const doc = new PDFDocument({ size: 'A4', margin: M, bufferPages: true, lang, font: normal as unknown as string, info: { Title: titulo, Author: sitio.marca, CreationDate: new Date(generado) } })
  const W = doc.page.width - 2 * M
  const fondo = doc.page.height - M - 30
  doc.registerFont('n', normal).registerFont('b', negrita)
  const partes: Buffer[] = []
  const listo = new Promise<Buffer>((bien, mal) => doc.on('data', (p: Buffer) => partes.push(p)).on('end', () => bien(Buffer.concat(partes))).on('error', mal))
  const hueco = (alto: number) => { if (doc.y + alto > fondo) { doc.addPage(); doc.y = M } }
  const texto = (s: string, tam = 10, color = TINTA, fuente = 'n') => doc.font(fuente).fontSize(tam).fillColor(color).text(s, M, doc.y, { width: W, lineGap: 2 })
  const apartado = (s: string, alto: number) => { hueco(alto + 40); doc.y += 20; texto(s, 14, TINTA, 'b'); doc.y += 6 }

  doc.rect(0, 0, doc.page.width, 8).fill(ACENTO)
  texto(sitio.marca, 11, ACENTO, 'b')
  doc.y += 14
  texto(titulo, 24, TINTA, 'b')
  doc.y += 4
  texto(e.lema, 11, APAGADO)
  doc.y += 2
  texto(con(e.hasta, d.fecha(actualizado)), 10, APAGADO)

  // Cifras clave, en una fila.
  const ancho = (W - 4 * 8) / 5
  doc.y += 14
  const y0 = doc.y
  const altoTitulo = Math.max(...claves.map((c) => doc.font('n').fontSize(8).heightOfString(c.texto, { width: ancho - 16 })))
  const altoNota = Math.max(...claves.map((c) => (c.nota ? doc.fontSize(7).heightOfString(c.nota, { width: ancho - 16 }) : 0)))
  claves.forEach((c, i) => {
    const x = M + i * (ancho + 8)
    doc.roundedRect(x, y0, ancho, altoTitulo + altoNota + 44, 6).fill(SUAVE)
    doc.font('n').fontSize(8).fillColor(APAGADO).text(c.texto, x + 8, y0 + 8, { width: ancho - 16 })
    doc.font('b').fontSize(18).fillColor(TINTA).text(n(c.n), x + 8, y0 + 10 + altoTitulo, { width: ancho - 16 })
    if (c.nota) doc.font('n').fontSize(7).fillColor(APAGADO).text(c.nota, x + 8, y0 + 35 + altoTitulo, { width: ancho - 16 })
  })
  doc.y = y0 + altoTitulo + altoNota + 44

  // Columnas por mes.
  apartado(e.porMes, 170)
  const maximo = Math.max(1, ...m.meses.map((x) => x.n)), paso = W / 12, base = doc.y + 122
  m.meses.forEach((x, i) => {
    const alto = (x.n / maximo) * 105, cx = M + i * paso
    doc.rect(cx + paso / 2 - 9, base - alto, 18, alto).fill(i === 11 ? '#8fa0d8' : ACENTO)
    doc.font('b').fontSize(8).fillColor(TINTA).text(n(x.n), cx, base - alto - 12, { width: paso, align: 'center', lineBreak: false })
    const mes = new Intl.DateTimeFormat(d.locale, { month: 'short', timeZone: 'UTC' }).format(new Date(`${x.mes}-01T00:00:00Z`))
    doc.font('n').fontSize(8).fillColor(APAGADO).text(mes, cx, base + 5, { width: paso, align: 'center', lineBreak: false })
    if (i === 0 || x.mes.endsWith('-01')) doc.fontSize(7).text(x.mes.slice(0, 4), cx, base + 16, { width: paso, align: 'center', lineBreak: false })
  })
  doc.moveTo(M, base).lineTo(M + W, base).lineWidth(0.7).stroke(LINEA)
  doc.y = base + 30
  texto(e.notaMes, 8.5, APAGADO)

  for (const b of barras) {
    apartado(b.titulo, b.filas.length * 19 + 20)
    for (const f of b.filas) {
      const y = doc.y
      doc.font('n').fontSize(9.5).fillColor(TINTA).text(f.texto, M, y, { width: 225, height: 14, ellipsis: true })
      doc.rect(M + 235, y + 1, Math.max(1.5, f.parte * (W - 285)), 9).fill(ACENTO)
      doc.font('b').fillColor(TINTA).text(f.valor, M + W - 45, y, { width: 45, align: 'right', lineBreak: false })
      doc.y = y + 19
    }
    texto(b.nota, 8.5, APAGADO)
  }

  const linea = (celdas: string[], cabecera = false) => {
    hueco(20)
    const y = doc.y
    doc.font(cabecera ? 'b' : 'n').fontSize(9.5).fillColor(cabecera ? APAGADO : TINTA)
    doc.text(celdas[0], M, y, { width: W - 270 })
    doc.text(celdas[1], M + W - 260, y, { width: 150, align: 'right', lineBreak: false })
    doc.text(celdas[2], M + W - 100, y, { width: 100, align: 'right', lineBreak: false })
    doc.moveTo(M, y + 15).lineTo(M + W, y + 15).lineWidth(0.5).stroke(LINEA)
    doc.y = y + 20
  }
  if (paises.length) {
    apartado(e.porPais, 230)
    linea([e.pais, e.doce, e.total], true)
    for (const p of paises) linea([p.texto, n(p.doce), n(p.total)])
    texto(e.notaPais, 8.5, APAGADO)
  }

  // Últimas fichas, con enlace. Lo que no está confirmado se dice al lado.
  apartado(d.portada.recientes, 200)
  for (const b of brechas.filter((b) => !pais || paisesDeFicha(b).includes(pais)).slice(0, 8)) {
    hueco(20)
    const y = doc.y, estado = estadoDe(b)
    doc.font('n').fontSize(9.5).fillColor(APAGADO).text(d.fechaCorta(b.fecha), M, y, { width: 95, lineBreak: false })
    doc.font('b').fillColor(ACENTO).text(enIdioma(b, lang).entidad, M + 100, y, { width: W - 300, height: 14, ellipsis: true, link: new URL(ruta(lang, 'brecha', b.id), site).href })
    if (estado && estado !== 'confirmada') doc.font('n').fontSize(8.5).fillColor(APAGADO).text(d.estados[estado], M + W - 190, y + 1, { width: 190, height: 12, align: 'right', ellipsis: true })
    doc.y = y + 18
  }

  apartado(e.metodo, 60)
  texto(e.metodoTexto, 9.5)
  doc.y += 6
  const fuentes = Object.entries(nombresFuente).filter(([k]) => k !== 'contactdpo' && brechas.some((b) => b.fuente === k)).map(([, f]) => f.nombre + (f.licencia ? ` (${f.licencia})` : ''))
  texto(`${d.ficha.fuentes}: ${[sitio.marca, ...fuentes].join(', ')}.`, 9.5)

  const { start, count } = doc.bufferedPageRange()
  for (let i = start; i < start + count; i++) {
    doc.switchToPage(i)
    // Sin margen inferior: si no, escribir en el pie abriría otra página.
    doc.page.margins.bottom = 0
    const pie = new URL(rutaCifras(lang, pais), site)
    doc.font('n').fontSize(8).fillColor(APAGADO)
    doc.text(pie.host + pie.pathname, M, doc.page.height - 36, { width: W - 60, lineBreak: false, link: pie.href })
    doc.text(`${i + 1} / ${count}`, M + W - 50, doc.page.height - 36, { width: 50, align: 'right', lineBreak: false })
  }
  doc.end()
  return listo
}

// Las letras se convierten en trazos: así la imagen no depende de las tipografías del equipo que compila.
type Letra = { unitsPerEm: number; layout: (s: string) => { advanceWidth: number; positions: { xAdvance: number }[]; glyphs: { path: { toSVG: () => string } }[] } }
const trazos = (l: typeof inter) => ({ n: fontkit.create(l.n) as unknown as Letra, b: fontkit.create(l.b) as unknown as Letra })
const trazoInter = trazos(inter)
const trazosDe: Record<Idioma, typeof trazoInter> = Object.fromEntries(Object.entries(letras).map(([l, x]) => [l, trazos(x)]))
/** Se dibuja una imagen cada vez, sin esperas entre medias: basta con fijar sus letras al empezar. */
let trazo = trazoInter
const mide = (s: string, tam: number, f: 'n' | 'b') => (trazo[f].layout(s).advanceWidth * tam) / trazo[f].unitsPerEm
function rotulo(s: string, x: number, y: number, tam: number, f: 'n' | 'b' = 'n') {
  const l = trazo[f].layout(s), k = tam / trazo[f].unitsPerEm
  let avance = 0
  return l.glyphs.map((g, i) => {
    const r = `<path transform="translate(${(x + avance * k).toFixed(2)} ${y}) scale(${k} ${-k})" d="${g.path.toSVG()}"/>`
    avance += l.positions[i].xAdvance
    return r
  }).join('')
}
/** Parte en líneas y, si no cabe, baja el cuerpo. */
function parrafo(s: string, x: number, y: number, ancho: number, tam: number, lineas: number, f: 'n' | 'b' = 'n') {
  for (; ; tam -= 1) {
    const l: string[] = ['']
    // El japonés no separa las palabras con espacios: se parte entre las que reconoce Intl.Segmenter.
    const cjk = /[\u3040-\u30ff\u4e00-\u9fff]/.test(s)
    for (const p of cjk ? [...new Intl.Segmenter('ja', { granularity: 'word' }).segment(s)].map((x) => x.segment) : s.split(' ')) {
      const junta = l.at(-1) ? `${l.at(-1)}${cjk ? '' : ' '}${p}` : p
      if (mide(junta, tam, f) <= ancho) l[l.length - 1] = junta
      else l.push(p)
    }
    if ((l.length <= lineas && l.every((r) => mide(r, tam, f) <= ancho)) || tam < 12) return l.map((r, i) => rotulo(r, x, y + i * tam * 1.25, tam, f)).join('')
  }
}

export async function png(lang: Idioma, pais: string, site: URL) {
  trazo = trazosDe[lang] ?? trazoInter
  const d = t(lang), e = d.estadisticas, m = medidas.get(pais)!
  const cuando = d.fecha(mesResumen)
  const cifra = d.numero(m.resumen.n)
  const x1 = 72 + mide(cifra, 200, 'b') + 40
  const abajo = [[m.resumen.altos, e.altos], [m.resumen.dpd, d.portada.conDpd]] as const
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#17286b"/><g fill="#fff">
${rotulo(sitio.marca, 72, 92, 30, 'b')}${(() => { const s = pais ? `${nombrePais(lang, pais)} · ${cuando}` : cuando; return rotulo(s, 1128 - mide(s, 26, 'n'), 92, 26) })()}
${rotulo(cifra, 72, 320, 200, 'b')}${parrafo(e.registradas, x1, 235, 1128 - x1, 52, 3, 'b')}
${abajo.map(([v, s], i) => `<rect x="${72 + i * 544}" y="390" width="512" height="2" fill="#8fa3e8"/>${rotulo(d.numero(v), 72 + i * 544, 450, 48, 'b')}${parrafo(s, 72 + i * 544, 488, 512, 26, 2)}`).join('')}
${rotulo(site.host, 72, 580, 22)}</g></svg>`
  return sharp(Buffer.from(svg)).png({ palette: true, quality: 90 }).toBuffer()
}
