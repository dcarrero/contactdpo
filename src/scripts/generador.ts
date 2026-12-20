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
    const valido = plantilla.porCorreo && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dpd)
    enviar.hidden = !valido
    if (valido) enviar.href = enlace
    else enviar.removeAttribute('href')
    aviso.hidden = !valido || enlace.length <= LIMITE_MAILTO
  }

  copiar.hidden = !navigator.clipboard
  copiar.addEventListener('click', async () => {
    const { datos, plantilla } = leer()
    await navigator.clipboard.writeText(`${plantilla.asunto(datos)}\n\n${plantilla.cuerpo(datos)}`)
    const antes = copiar.textContent
    copiar.textContent = textos.copiado
    setTimeout(() => (copiar.textContent = antes), 2000)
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
