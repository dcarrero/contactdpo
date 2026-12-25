// Rellena la plantilla en el navegador. No guarda nada (ni localStorage ni cookies) y solo pide al
// propio sitio los textos del idioma elegido: lo escrito solo sale del equipo cuando la persona lo envía desde su propio correo.
import { cargarIdioma, idiomaCargado } from '../i18n/cliente'
import { dosSemanas, finDePlazo, type Datos, type TipoPlantilla } from '../lib/plantillas'
import { adaptar, conFraseJaponesa, FUERA, leyJaponesa, type Contexto } from '../lib/marcos'
import { autoridades as listaAutoridades } from '../data/autoridades'

/**
 * En Windows, los enlaces mailto: de más de unos 2.000 caracteres pueden cortarse o no abrirse. Ahí se abre
 * el correo solo con destinatario y asunto, y el mensaje se copia para pegarlo.
 */
const LIMITE_MAILTO = /Windows/i.test(navigator.userAgent) ? 2000 : Infinity
/** Hoy, AAAA-MM-DD, en la hora del equipo. */
const hoyLocal = () => new Date().toLocaleDateString('sv-SE')
const esCorreo = (t: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t)

/** DNI (8 cifras y letra) o NIE (X, Y o Z, 7 cifras y letra), con su letra de control. */
function esDocumento(t: string) {
  const m = /^([XYZ]?)(\d{7,8})([A-Z])$/.exec(t.toUpperCase().replace(/[\s.-]/g, ''))
  if (!m || (m[1] ? m[2].length !== 7 : m[2].length !== 8)) return false
  const n = Number((m[1] ? String('XYZ'.indexOf(m[1])) : '') + m[2])
  return 'TRWAGMYFPDXBNJZSQVHLCKE'[n % 23] === m[3]
}

for (const raiz of document.querySelectorAll<HTMLElement>('[data-generador]')) iniciar(raiz)

async function iniciar(raiz: HTMLElement) {
  // Solo se descarga el idioma de la web; el de la carta, si es otro, al elegirlo.
  const web = await cargarIdioma(raiz.dataset.idioma ?? 'es')
  const d = web.textos
  const g = d.generador
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => raiz.querySelector<T>(s)!
  const form = $<HTMLFormElement>('form')
  const vista = $<HTMLPreElement>('[data-vista]')
  const enviar = $<HTMLAnchorElement>('[data-enviar]')
  const pendientes = $('[data-pendientes]')
  const anuncio = $('[data-anuncio]')
  const entidad = $<HTMLInputElement>('input[name="entidad"]')
  // Entidades que solo dan la dirección postal de su DPD: la carta se imprime.
  const postal = raiz.dataset.postal

  // Desde el buscador se llega con #entidad=…: tras la almohadilla, el navegador no lo envía al servidor.
  const params = new URLSearchParams(location.hash.slice(1))
  if (!entidad.value) entidad.value = params.get('entidad') ?? ''
  // Las entidades del ICO están en el Reino Unido: la carta cita el UK GDPR y va en inglés,
  // salvo que la persona lo cambie.
  let conBrecha = raiz.hasAttribute('data-brecha')
  let cartaElegida = false
  if (params.has('ico')) {
    conBrecha = true
    $<HTMLInputElement>('input[name="tipo"][value="brecha"]').checked = true
    $<HTMLSelectElement>('select[name="paisEntidad"]').value = 'GB'
    $<HTMLSelectElement>('select[name="idiomaCarta"]').value = 'en'
  }

  // Autoridad ante la que reclamar: la del país donde vive la persona (art. 77 RGPD).
  const autoridades = Object.fromEntries(
    listaAutoridades.map((a) => [
      a.pais,
      { n: a.nombre, s: a.siglas, r: (web.codigo === 'en' && a.reclamarEn) || a.reclamar, v: a.aviso ?? '', l: a.listaLander ?? '' },
    ]),
  )
  if (web.legal.japon) autoridades.JP = { ...web.legal.japon.autoridad, v: '', l: '' }
  const conEnlace = (plantilla: string, a: { n: string; s: string; r: string }) => {
    const trozo = ($<HTMLTemplateElement>(plantilla).content.cloneNode(true) as DocumentFragment)
    const enlace = trozo.querySelector('a')!
    enlace.href = a.r
    enlace.textContent = a.s ? `${a.n} (${a.s})` : a.n
    return trozo
  }
  const mostrarAutoridad = (ctx: Contexto) => {
    // Quien vive en Japón y se queja de una entidad europea acude a la autoridad del país de la entidad.
    const desdeFuera = ctx.residencia === FUERA || (ctx.residencia === 'JP' && !leyJaponesa(web, ctx, true))
    const propia = desdeFuera ? undefined : autoridades[ctx.residencia]
    const caja = $('[data-autoridad-pais]')
    caja.hidden = !propia
    if (propia) caja.replaceChildren(conEnlace('[data-plantilla-autoridad]', propia))
    $('[data-autoridad-aviso="suspendida"]').hidden = propia?.v !== 'suspendida'
    const lander = $('[data-autoridad-aviso="lander"]')
    lander.hidden = propia?.v !== 'lander'
    if (propia?.v === 'lander') {
      const trozo = $<HTMLTemplateElement>('[data-plantilla-lander]').content.cloneNode(true) as DocumentFragment
      trozo.querySelector('a')!.href = propia.l
      lander.replaceChildren(trozo)
    }
    $('[data-autoridad-generica]').hidden = Boolean(propia) || desdeFuera
    $('[data-autoridad-fuera]').hidden = !desdeFuera
    // Organismos públicos andaluces, catalanes y vascos: su autoridad no es la AEPD.
    $('[data-autoridad-autonomicas]').hidden = !(ctx.entidad === 'ES' || (!ctx.entidad && ctx.residencia === 'ES'))
    // Entidad británica y persona que vive fuera del Reino Unido: también puede ir al ICO.
    const ico = ctx.entidad === 'GB' && ctx.residencia !== 'GB' ? autoridades.GB : undefined
    const cajaIco = $('[data-autoridad-ico]')
    cajaIco.hidden = !ico
    if (ico) cajaIco.replaceChildren(conEnlace('[data-plantilla-ico]', ico))
  }

  const leer = () => {
    const f = new FormData(form)
    const v = (k: string) => String(f.get(k) ?? '').trim()
    // La carta puede ir en otro idioma que la web; mientras se descarga, se usa el de la web.
    const tipo = v('tipo') as TipoPlantilla
    const paraAutoridad = tipo === 'autoridad'
    const ctx: Contexto = { entidad: v('paisEntidad'), residencia: v('residencia') }
    // El inglés que se propone para una entidad británica no vale para la autoridad del país de residencia.
    const propuesta = paraAutoridad && !cartaElegida && ctx.residencia !== 'GB' ? web.codigo : v('idiomaCarta')
    // A la autoridad japonesa se le escribe en japonés: es el único idioma que atiende.
    const carta = paraAutoridad && leyJaponesa(web, ctx, true) ? web : (idiomaCargado(propuesta) ?? web)
    const japon = leyJaponesa(carta, ctx, paraAutoridad)
    const limite = japon ? dosSemanas(v('fechaSolicitud')) : finDePlazo(v('fechaSolicitud'))
    const datos: Datos = {
      nombre: v('nombre'),
      correo: v('correo'),
      documento: v('documento').toUpperCase(),
      telefono: v('telefono'),
      entidad: v('entidad'),
      fechaAviso: v('fechaAviso'),
      fechaSolicitud: v('fechaSolicitud'),
      brecha: conBrecha || Boolean(v('fechaAviso')),
      plazoVigente: Boolean(limite) && hoyLocal() <= limite,
    }
    const idiomaCarta = carta.codigo
    const plantillas = japon?.plantillas ?? carta.textos.plantillas
    const plantilla = plantillas.find((p) => p.tipo === tipo) ?? plantillas[0]
    const asunto = japon ? plantilla.asunto(datos) : adaptar(carta, ctx, plantilla.asunto(datos), { paraAutoridad })
    const cuerpo = japon ? (paraAutoridad ? plantilla.cuerpo(datos) : conFraseJaponesa(japon, ctx, plantilla.cuerpo(datos))) : adaptar(carta, ctx, plantilla.cuerpo(datos), { paraAutoridad, cuerpo: true })
    return { datos, plantilla, dpd: v('dpd'), ctx, asunto, cuerpo, idiomaCarta, japon, limite }
  }

  /** Pinta un texto resaltando los huecos [como este] que faltan por rellenar. */
  const pintar = (destino: HTMLElement, texto: string) => {
    destino.replaceChildren(
      ...texto.split(/(\[[^\]\n]+\])/).map((trozo) => {
        if (!/^\[.+\]$/.test(trozo)) return document.createTextNode(trozo)
        const marca = document.createElement('mark')
        marca.textContent = trozo
        return marca
      }),
    )
  }

  const actualizar = () => {
    const { datos, plantilla, dpd, ctx, asunto, cuerpo, idiomaCarta, japon, limite } = leer()
    vista.lang = idiomaCarta
    $('[data-asunto]').lang = idiomaCarta
    for (const campo of raiz.querySelectorAll<HTMLElement>('[data-campo]'))
      campo.hidden = !plantilla.campos.includes(campo.dataset.campo as keyof Datos)
    for (const x of raiz.querySelectorAll<HTMLElement>('[data-destino]')) x.hidden = !plantilla.porCorreo
    $('[data-titulo-destino]').textContent = plantilla.porCorreo ? g.paso2 : g.paso2Autoridad
    $('[data-autoridad]').hidden = plantilla.porCorreo
    mostrarAutoridad(ctx)
    for (const x of raiz.querySelectorAll<HTMLElement>('[data-japon-carta]')) x.hidden = !japon || !plantilla.porCorreo
    for (const x of raiz.querySelectorAll<HTMLElement>('[data-japon-autoridad]')) x.hidden = !japon || plantilla.porCorreo
    pintar($('[data-asunto]'), asunto)
    pintar($('[data-para]'), postal ?? (esCorreo(dpd) ? dpd : g.sinDpd))
    pintar(vista, cuerpo)
    $<HTMLButtonElement>('[data-copiar="dpd"]').disabled = !postal && !esCorreo(dpd)

    // Lo que falta, en el orden del formulario.
    const faltan: string[] = []
    if (!datos.entidad) faltan.push(g.faltas.entidad)
    if (plantilla.porCorreo && !postal && !esCorreo(dpd)) faltan.push(g.faltas.dpd)
    if (plantilla.campos.includes('nombre') && !datos.nombre) faltan.push(g.faltas.nombre)
    if (plantilla.campos.includes('correo') && !esCorreo(datos.correo)) faltan.push(g.faltas.correo)
    if (plantilla.campos.includes('fechaSolicitud') && !datos.fechaSolicitud) faltan.push(g.faltas.fechaSolicitud)
    // Solo se toca si cambia: si no, el lector de pantalla lo repetiría en cada tecla.
    const pronto = plantilla.campos.includes('fechaSolicitud') && datos.plazoVigente
    const estado = [
      pronto && (japon && web.legal.japon ? web.legal.japon : g).plazoVigente(d.fecha(limite)),
      faltan.length ? g.falta(faltan) : !pronto && (!plantilla.porCorreo ? g.listoCopiar : postal ? g.listoImprimir : g.listoEnviar),
    ].filter(Boolean).join(' ')
    if (pendientes.textContent !== estado) pendientes.textContent = estado
    pendientes.classList.toggle('listo', !faltan.length && !pronto)

    // No se puede abrir el correo con la carta a medias: saldría firmada como «[nombre y apellidos]».
    const corto = `mailto:${encodeURIComponent(dpd).replace('%40', '@')}?subject=${encodeURIComponent(asunto)}`
    const enlace = `${corto}&body=${encodeURIComponent(cuerpo.replaceAll('\n', '\r\n'))}`
    // El recordatorio dice que el plazo ha pasado: tampoco se abre si aún no es cierto.
    const valido = plantilla.porCorreo && !postal && !faltan.length && !pronto
    const largo = enlace.length > LIMITE_MAILTO
    enviar.hidden = !valido
    if (valido) enviar.href = largo ? corto : enlace
    else enviar.removeAttribute('href')
    enviar.toggleAttribute('data-pegar', largo)
    $('[data-largo]').hidden = !valido || !largo
    $('[data-copiar="mensaje"]').classList.toggle('secundario', valido || Boolean(postal))

    const buscar = raiz.querySelector<HTMLAnchorElement>('[data-buscar-dpd]')
    if (buscar) buscar.href = `https://duckduckgo.com/?q=${encodeURIComponent(g.buscarDpdConsulta(datos.entidad))}`
  }

  // Validación al salir del campo, no mientras se escribe; el error se quita en cuanto se corrige.
  const validar = (input: HTMLInputElement, alEscribir = false) => {
    const error = raiz.querySelector<HTMLElement>(`#error-${input.id.replace('g-', '')}`)
    if (!error || !input.dataset.validar) return
    const v = input.value.trim()
    const ok = !v || (input.dataset.validar === 'documento' ? esDocumento(v) : esCorreo(v))
    if (alEscribir && error.hidden) return
    error.hidden = ok
    input.setAttribute('aria-invalid', String(!ok))
  }
  for (const input of raiz.querySelectorAll<HTMLInputElement>('[data-validar]')) {
    input.addEventListener('blur', () => validar(input))
    input.addEventListener('input', () => validar(input, true))
  }

  // Mensaje demasiado largo para el enlace: se copia al abrir el correo, para pegarlo.
  enviar.addEventListener('click', () => {
    if (enviar.hasAttribute('data-pegar')) navigator.clipboard?.writeText(leer().cuerpo).catch(() => {})
  })

  // Copiar: correo del DPD, asunto o mensaje completo.
  const copias = raiz.querySelectorAll<HTMLButtonElement>('[data-copiar]')
  if (!navigator.clipboard) for (const b of copias) b.hidden = true
  for (const boton of copias)
    boton.addEventListener('click', async () => {
      const { dpd, asunto, cuerpo } = leer()
      const que = boton.dataset.copiar
      const texto = que === 'dpd' ? (postal ?? dpd) : que === 'asunto' ? asunto : cuerpo
      try {
        await navigator.clipboard.writeText(texto)
      } catch {
        // Sin permiso para copiar: se deja el texto seleccionado para hacerlo a mano.
        getSelection()?.selectAllChildren($(que === 'dpd' ? '[data-para]' : que === 'asunto' ? '[data-asunto]' : '[data-vista]'))
        return
      }
      const etiqueta = boton.querySelector<HTMLElement>('[data-copiar-texto]')!
      const antes = etiqueta.textContent
      etiqueta.textContent = g.copiado
      boton.classList.add('copiado')
      anuncio.textContent = `${g.copiado}: ${que === 'dpd' ? raiz.dataset.etiquetaDpd : que === 'asunto' ? g.asunto : g.mensaje}`
      setTimeout(() => {
        etiqueta.textContent = antes
        boton.classList.remove('copiado')
      }, 1800)
    })

  // Evento de calendario hecho en el navegador. Solo lleva la entidad y el enlace a esta página.
  $('[data-recordar]').addEventListener('click', () => {
    const { datos } = leer()
    const dia = (x: Date) => x.toISOString().slice(0, 10).replaceAll('-', '')
    const hoy = new Date()
    const plazo = new Date(hoy.getTime() + 31 * 86_400_000)
    const siguiente = new Date(plazo.getTime() + 86_400_000)
    const escapar = (x: string) => x.replace(/[\\;,]/g, (c) => '\\' + c).replace(/\n/g, '\\n')
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//contactdpo.com//ContactDPO//EN',
      'BEGIN:VEVENT',
      `UID:${crypto.randomUUID()}`,
      `DTSTAMP:${hoy.toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
      `DTSTART;VALUE=DATE:${dia(plazo)}`,
      `DTEND;VALUE=DATE:${dia(siguiente)}`,
      `SUMMARY:${escapar(g.recordarTitulo(datos.entidad))}`,
      `DESCRIPTION:${escapar(`${g.recordarTexto} ${location.origin}${location.pathname}`)}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n')
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
    const a = Object.assign(document.createElement('a'), { href: url, download: g.recordarArchivo })
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  })

  $('[data-imprimir]').addEventListener('click', () => {
    $('[data-impreso-fecha]').textContent = d.fecha(new Date().toISOString().slice(0, 10))
    print()
  })

  const selectorCarta = $<HTMLSelectElement>('select[name="idiomaCarta"]')
  const cargarCarta = async () => {
    await cargarIdioma(selectorCarta.value)
    actualizar()
  }
  selectorCarta.addEventListener('change', () => {
    cartaElegida = true
    cargarCarta()
  })
  $<HTMLInputElement>('input[name="fechaSolicitud"]').max = hoyLocal()
  // Al cambiar de idioma se conserva la entidad con la que se llegó.
  if (params.has('entidad'))
    for (const a of document.querySelectorAll<HTMLAnchorElement>('[data-menu-idiomas] a')) a.hash = params.toString()

  form.addEventListener('submit', (e) => e.preventDefault())
  form.addEventListener('input', actualizar)
  form.addEventListener('change', actualizar)
  actualizar()
  if (selectorCarta.value !== web.codigo) cargarCarta()
}
