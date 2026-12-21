// Si se llega a «escribir» desde una entidad del ICO (#ico=<id>), muestra sus notificaciones.
// Los datos se piden al propio sitio, en el trozo de su letra; no sale nada hacia fuera.
const panel = document.querySelector<HTMLElement>('[data-ico]')
const id = new URLSearchParams(location.hash.slice(1)).get('ico')
if (panel && id && /^ico-[a-z0-9-]+$/.test(id)) {
  const textos = JSON.parse(panel.dataset.textos ?? '{}') as { texto: string; textoN: string; noEncontrada: string }
  const locale = panel.dataset.locale ?? 'es-ES'
  const fecha = (iso: string | null) =>
    iso ? new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso + 'T00:00:00Z')) : '—'
  const c = id.slice(4, 5)
  const trozo = /[a-z]/.test(c) ? c : '0'
  type Entidad = { entidad: string; sector: string | null; subsector: string | null; casos: [string, string, string | null, string][] }
  fetch(`/datos/ico/${trozo}.json`)
    .then((r) => (r.ok ? r.json() : {}))
    .then((datos: Record<string, Entidad>) => {
      const e = datos[id]
      panel.hidden = false
      if (!e) {
        panel.replaceChildren(Object.assign(document.createElement('p'), { textContent: textos.noEncontrada }))
        return
      }
      const n = e.casos.length
      panel.querySelector('[data-ico-entidad]')!.textContent = e.entidad
      // El texto de una notificación o de varias; el número de varias se sustituye.
      panel.querySelector('[data-ico-texto]')!.textContent = n === 1 ? textos.texto : textos.textoN.replace(/\b2\b/, String(n))
      panel.querySelector('[data-ico-sector]')!.setAttribute('lang', 'en')
      panel.querySelector('[data-ico-sector]')!.textContent = [e.sector, e.subsector].filter(Boolean).join(' · ')
      const cuerpo = panel.querySelector('[data-ico-casos]')!
      for (const [ref, recibida, cerrada, decision] of e.casos) {
        const tr = document.createElement('tr')
        for (const v of [fecha(recibida), fecha(cerrada), decision || '—', ref]) tr.append(Object.assign(document.createElement('td'), { textContent: v }))
        // El ICO publica la resolución en inglés.
        ;(tr.children[2] as HTMLElement).lang = 'en'
        cuerpo.append(tr)
      }
    })
    .catch(() => {})
}
