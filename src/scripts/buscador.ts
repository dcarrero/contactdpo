// Busca y filtra en el navegador sobre archivos estáticos. Ni lo que se teclea ni los filtros se envían a ningún sitio.
import { cargarIdioma } from '../i18n/cliente'

const form = document.querySelector<HTMLFormElement>('[data-buscador]')
if (form) iniciar(form)

function iniciar(form: HTMLFormElement) {
  const idioma = form.dataset.idioma ?? 'es'
  let d: Awaited<ReturnType<typeof cargarIdioma>>['textos']
  const rutaBrecha = form.dataset.rutaBrecha!
  const rutaEscribir = form.dataset.rutaEscribir!
  const nombres = JSON.parse(form.dataset.fuentes ?? '{}') as Record<string, string>
  const uno = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!
  const entrada = form.querySelector<HTMLInputElement>('#q')!
  const lista = uno<HTMLUListElement>('[data-resultados]')
  const vacio = uno('[data-vacio]')
  const nada = uno('[data-nada-filtros]')
  const estado = uno('[data-estado]')
  const general = uno<HTMLAnchorElement>('[data-enlace-general]')
  const mas = uno<HTMLButtonElement>('[data-mas-resultados]')
  const abrir = uno<HTMLButtonElement>('[data-abrir-filtros]')
  const panel = uno('[data-panel-filtros]')
  const limpiar = uno<HTMLButtonElement>('[data-limpiar-filtros]')
  const ver = uno<HTMLButtonElement>('[data-ver-resultados]')
  const conDpd = uno<HTMLInputElement>('[data-filtro-dpd]')
  const selectores = [...panel.querySelectorAll<HTMLSelectElement>('[data-filtro]')]
  const TANDA = 20
  type Fila = [id: string, entidad: string, dominio: string, fecha: string, fuente: string, dpd: number]
  // Las primeras posiciones de /datos/listado-<idioma>.json, que es de donde salen el país, el riesgo y la situación.
  type Caso = [id: string, entidad: string, fecha: string, fuente: string, dpd: number, pais: string, resumen: string, idioma: string, riesgo: string, estado: string]
  let indice: Fila[] | undefined
  let casos: Map<string, Caso> | undefined
  let limite = TANDA
  let turno = 0

  const normalizar = (t: string) => t.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
  const span = (clase: string, texto = '') => {
    const s = document.createElement('span')
    s.className = clase
    s.textContent = texto
    return s
  }
  const activos = () => selectores.filter((s) => s.value).length + Number(conDpd.checked)
  const pedir = async (url: string) => {
    const r = await fetch(url)
    if (!r.ok) throw new Error(`${url}: ${r.status}`)
    return r.json()
  }
  const cumple = (c: Caso) => {
    const v = Object.fromEntries(selectores.map((s) => [s.dataset.filtro, s.value]))
    return (!v.pais || c[5].split(' ').includes(v.pais)) && (!v.anio || c[2].startsWith(v.anio)) && (!v.riesgo || c[8] === v.riesgo) && (!v.estado || c[9] === v.estado) && (!conDpd.checked || !!c[4])
  }

  const fila = ([id, nombre, dominio, fecha, fuente, dpd]: Fila) => {
    const caso = activos() ? casos?.get(id) : undefined
    const li = document.createElement('li')
    const a = document.createElement('a')
    a.className = 'fila'
    // Las entidades del ICO no tienen ficha: se abren en «escribir» con sus notificaciones.
    a.href = fuente === 'ico' ? `${rutaEscribir}#ico=${encodeURIComponent(id)}&entidad=${encodeURIComponent(nombre)}` : `${rutaBrecha}${id}/`
    const etiquetas = span('fila-etiquetas')
    if (caso?.[8]) {
      const nivel = span(`nivel riesgo-${caso[8]}`, d.ficha.riesgos[caso[8]])
      nivel.prepend(span('visualmente-oculto', `${d.ficha.riesgo}: `))
      etiquetas.append(nivel)
    } else etiquetas.append(span('etiqueta', nombres[fuente] ?? fuente))
    if (dpd) etiquetas.append(span('etiqueta etiqueta-dpd', d.portada.conDpd))
    const resumen = span('fila-resumen', caso?.[6] || dominio)
    if (caso?.[6]) resumen.lang = caso[7]
    a.append(span('fila-fecha', d.fechaCorta(fecha)), span('fila-entidad', nombre), resumen, etiquetas, span('ic ic-flecha'))
    li.append(a)
    return li
  }

  async function pintar() {
    const mio = ++turno
    const filtros = activos()
    const n = normalizar(entrada.value.trim())
    uno('[data-filtros-activos]').textContent = String(filtros)
    uno('[data-filtros-activos]').hidden = limpiar.hidden = !filtros
    if (n.length < 2 && !filtros) {
      lista.replaceChildren()
      lista.hidden = vacio.hidden = nada.hidden = mas.hidden = ver.hidden = true
      estado.textContent = ''
      return
    }
    const [textos, filas, listado] = await Promise.all([
      d ?? cargarIdioma(idioma).then((x) => x.textos),
      indice ?? (pedir(form.dataset.indice!) as Promise<Fila[]>),
      casos ?? (filtros ? (pedir(form.dataset.listadoJson!) as Promise<Caso[]>).then((l) => new Map(l.map((c) => [c[0], c]))) : undefined),
    ])
    d = textos
    indice = filas
    casos ??= listado
    // Mientras cargaba se ha cambiado algo: pinta la llamada más reciente.
    if (mio !== turno) return
    // Primero las que empiezan por lo buscado, después las que lo contienen. Los filtros solo valen para casos con ficha.
    const hallados = indice
      .filter((f) => {
        if (!filtros) return true
        const c = casos!.get(f[0])
        return !!c && cumple(c)
      })
      .map((f) => ({ f, texto: normalizar(f[1] + ' ' + f[2]) }))
      .filter(({ texto }) => n.length < 2 || texto.includes(n))
      .sort((a, b) => (n.length < 2 ? b.f[3].localeCompare(a.f[3]) : Number(b.texto.startsWith(n)) - Number(a.texto.startsWith(n))))
    const total = hallados.length
    general.href = `${rutaEscribir}#entidad=${encodeURIComponent(entrada.value.trim())}`
    // Sin nada que mostrar: con filtros se dice que no coinciden; sin ellos, se ofrece la plantilla general.
    vacio.hidden = total > 0 || filtros > 0
    nada.hidden = total > 0 || !filtros
    lista.hidden = !total
    mas.hidden = total <= limite
    estado.textContent = ver.textContent = d.portada.resultados(total)
    ver.hidden = !filtros
    lista.replaceChildren(...hallados.slice(0, limite).map(({ f }) => fila(f)))
  }
  const cambiar = () => {
    limite = TANDA
    void pintar()
  }

  const mostrar = (si: boolean) => {
    panel.hidden = !si
    abrir.setAttribute('aria-expanded', String(si))
  }
  abrir.hidden = false
  form.classList.add('con-filtros')
  abrir.addEventListener('click', () => mostrar(!!panel.hidden))
  for (const s of selectores) s.addEventListener('change', cambiar)
  conDpd.addEventListener('change', cambiar)
  limpiar.addEventListener('click', () => {
    for (const s of selectores) s.value = ''
    conDpd.checked = false
    selectores[0].focus()
    cambiar()
  })
  const irAResultados = () => {
    mostrar(false)
    const primero = lista.querySelector('a')
    if (primero) primero.focus()
    else entrada.focus()
  }
  ver.addEventListener('click', irAResultados)
  form.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || panel.hidden) return
    e.preventDefault()
    mostrar(false)
    abrir.focus()
  })
  // Se cierra al pulsar fuera o al salir con el tabulador.
  document.addEventListener('click', (e) => {
    if (!panel.hidden && !panel.contains(e.target as Node) && !abrir.contains(e.target as Node)) mostrar(false)
  })
  panel.addEventListener('focusout', (e) => {
    const a = e.relatedTarget as Node | null
    if (a && !panel.contains(a) && !abrir.contains(a)) mostrar(false)
  })

  mas.addEventListener('click', async () => {
    const antes = limite
    limite += TANDA
    await pintar()
    lista.children[antes]?.querySelector('a')?.focus()
  })
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    irAResultados()
  })
  entrada.addEventListener('input', cambiar)
}
