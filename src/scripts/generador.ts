// Rellena la plantilla en el navegador. No guarda nada (ni localStorage ni cookies) y no hace
// peticiones: el texto solo sale del equipo cuando la persona lo envía desde su propio correo.
import * as es from '../i18n/es'
import type { Datos, TipoPlantilla } from '../lib/plantillas'

const idiomas = { es }
/** Algunos programas de correo cortan los enlaces mailto: de más de unos 2.000 caracteres. */
const LIMITE_MAILTO = 2000

for (const raiz of document.querySelectorAll<HTMLElement>('[data-generador]')) {
  const { plantillas, textos } = idiomas[(raiz.dataset.idioma as keyof typeof idiomas) ?? 'es'] ?? es
  const form = raiz.querySelector('form')!
  const vista = raiz.querySelector<HTMLPreElement>('[data-vista]')!
  const asuntoVista = raiz.querySelector<HTMLElement>('[data-asunto]')!
  const enviar = raiz.querySelector<HTMLAnchorElement>('[data-enviar]')!
  const copiar = raiz.querySelector<HTMLButtonElement>('[data-copiar]')!
  const aviso = raiz.querySelector<HTMLElement>('[data-largo]')!
  const sinDpd = raiz.querySelector<HTMLElement>('[data-sin-dpd]')!
  const errorDpd = raiz.querySelector<HTMLElement>('[data-error-dpd]')!
  const entradaDpd = raiz.querySelector<HTMLInputElement>('input[name="dpd"]')!
  const copiarTexto = raiz.querySelector<HTMLElement>('[data-copiar-texto]')!

  const leer = () => {
    const f = new FormData(form)
    const v = (k: string) => String(f.get(k) ?? '')
    const datos: Datos = {
      nombre: v('nombre'),
      correo: v('correo'),
      documento: v('documento'),
      telefono: v('telefono'),
      entidad: v('entidad'),
      fechaAviso: v('fechaAviso'),
      fechaSolicitud: v('fechaSolicitud'),
    }
    const plantilla = plantillas.find((p) => p.tipo === (v('tipo') as TipoPlantilla)) ?? plantillas[0]
    return { datos, plantilla, dpd: v('dpd').trim() }
  }

  const actualizar = () => {
    const { datos, plantilla, dpd } = leer()
    for (const campo of raiz.querySelectorAll<HTMLElement>('[data-campo]'))
      campo.hidden = !plantilla.campos.includes(campo.dataset.campo as keyof Datos)
    raiz.querySelector<HTMLElement>('[data-destino]')!.hidden = !plantilla.porCorreo
    raiz.querySelector<HTMLElement>('[data-autoridad]')!.hidden = plantilla.porCorreo

    const asunto = plantilla.asunto(datos)
    const cuerpo = plantilla.cuerpo(datos)
    asuntoVista.textContent = asunto
    vista.textContent = cuerpo

    const enlace = `mailto:${encodeURIComponent(dpd)}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo.replaceAll('\n', '\r\n'))}`
    const formato = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dpd)
    const valido = plantilla.porCorreo && formato
    enviar.hidden = !valido
    if (valido) enviar.href = enlace
    else enviar.removeAttribute('href')
    aviso.hidden = !valido || enlace.length <= LIMITE_MAILTO
    sinDpd.hidden = !plantilla.porCorreo || valido
    const errorVisible = plantilla.porCorreo && dpd !== '' && !formato
    errorDpd.hidden = !errorVisible
    entradaDpd.setAttribute('aria-invalid', String(errorVisible))
    copiar.classList.toggle('secundario', valido)
  }

  copiar.hidden = !navigator.clipboard
  copiar.addEventListener('click', async () => {
    const { datos, plantilla } = leer()
    await navigator.clipboard.writeText(`${plantilla.asunto(datos)}\n\n${plantilla.cuerpo(datos)}`)
    copiarTexto.textContent = textos.copiado
    setTimeout(() => (copiarTexto.textContent = textos.copiar), 2000)
  })

  // Evento de calendario hecho en el navegador. Solo lleva la entidad y el enlace a esta página.
  raiz.querySelector('[data-recordar]')!.addEventListener('click', () => {
    const { datos } = leer()
    const dia = (d: Date) => d.toISOString().slice(0, 10).replaceAll('-', '')
    const hoy = new Date()
    const plazo = new Date(hoy.getTime() + 31 * 86_400_000)
    const siguiente = new Date(plazo.getTime() + 86_400_000)
    const escapar = (t: string) => t.replace(/[\\;,]/g, (c) => '\\' + c).replace(/\n/g, '\\n')
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//reclamaciones-dpd//ES',
      'BEGIN:VEVENT',
      `UID:${crypto.randomUUID()}`,
      `DTSTAMP:${hoy.toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
      `DTSTART;VALUE=DATE:${dia(plazo)}`,
      `DTEND;VALUE=DATE:${dia(siguiente)}`,
      `SUMMARY:${escapar(textos.recordarTitulo(datos.entidad.trim()))}`,
      `DESCRIPTION:${escapar(`${textos.recordarTexto} ${location.origin}${location.pathname}`)}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n')
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
    const a = Object.assign(document.createElement('a'), { href: url, download: 'recordatorio-dpd.ics' })
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  })

  raiz.querySelector('[data-imprimir]')!.addEventListener('click', () => {
    const { datos, dpd } = leer()
    raiz.querySelector('[data-impreso-para]')!.textContent = [datos.entidad, dpd].filter(Boolean).join(' · ')
    raiz.querySelector('[data-impreso-fecha]')!.textContent = es.fecha(new Date().toISOString().slice(0, 10))
    print()
  })

  // Desde el buscador se puede llegar con ?entidad=: solo el nombre de la empresa, nunca datos personales.
  const entidad = form.querySelector<HTMLInputElement>('input[name="entidad"]')!
  if (!entidad.value) entidad.value = new URLSearchParams(location.search).get('entidad') ?? ''

  // Evita que «Intro» en un campo intente enviar el formulario a ninguna parte.
  form.addEventListener('submit', (e) => e.preventDefault())
  form.addEventListener('input', actualizar)
  form.addEventListener('change', actualizar)
  actualizar()
}
