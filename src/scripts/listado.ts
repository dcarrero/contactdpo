// Pestañas y filtros del listado. Con los valores de partida se ve la lista estática; al cambiar algo se pinta aquí
// a partir de /datos/listado.json (o el de su idioma, si tiene fichas traducidas). Nada de lo que se elige se envía a ningún sitio.
import { cargarIdioma } from '../i18n/cliente'

type Fila = [id: string, entidad: string, fecha: string, fuente: string, dpd: number, pais: string, resumen: string, idioma: string, riesgo: string, estado: '' | 'confirmada' | 'pendiente' | 'anunciada']
const TANDA = 20
const NIVELES = ['muy-alto', 'alto', 'medio', 'bajo']

const caja = document.querySelector<HTMLElement>('[data-listado]')
if (caja) iniciar(caja)

function iniciar(caja: HTMLElement) {
  const uno = <T extends HTMLElement>(s: string) => caja.querySelector<T>(s)!
  const { rutaBrecha, idioma, datos: archivo } = caja.dataset as Record<string, string>
  const botones = [...caja.querySelectorAll<HTMLButtonElement>('[data-vista]')]
  const anio = uno<HTMLSelectElement>('[data-anio]')
  const riesgo = uno<HTMLSelectElement>('[data-riesgo]')
  const situacion = uno<HTMLSelectElement>('[data-situacion]')
  const dpd = uno<HTMLInputElement>('[data-dpd]')
  const estatico = uno('[data-estatico]')
  const dinamico = uno('[data-dinamico]')
  const lista = uno('[data-dinamico] ul')
  const mas = uno<HTMLButtonElement>('[data-mas]')
  const menu = uno<HTMLDetailsElement>('[data-filtro-pais]')
  const inicial = caja.dataset.pais!
  let vista = 'brechas'
  let pais = inicial
  let limite = TANDA
  let datos: Fila[] | undefined
  let d: Awaited<ReturnType<typeof cargarIdioma>>['textos']

  const clave = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
  const span = (clase: string, texto = '') => {
    const s = document.createElement('span')
    s.className = clase
    s.textContent = texto
    if (clase.startsWith('ic ')) s.setAttribute('aria-hidden', 'true')
    return s
  }
  const fechaCon = (fecha: string, fuente = '') => {
    const s = span('fila-fecha', d.fechaCorta(fecha))
    if (fuente) s.append(Object.assign(document.createElement('small'), { textContent: fuente }))
    return s
  }
  const etiquetas = (nivel: string, conDpd: boolean) => {
    const e = span('fila-etiquetas')
    if (nivel) {
      const n = span(`nivel riesgo-${nivel}`, d.ficha.riesgos[nivel])
      n.prepend(span('visualmente-oculto', `${d.ficha.riesgo}: `))
      e.append(n)
    }
    if (conDpd) e.append(span('etiqueta etiqueta-dpd', d.portada.conDpd))
    return e
  }
  const filaBrecha = ([id, entidad, fecha, fuente, conDpd, , resumen, lang, nivel, estado]: Fila) => {
    const li = document.createElement('li')
    const a = document.createElement('a')
    a.className = 'fila'
    a.href = `${rutaBrecha}${id}/`
    const texto = span('fila-resumen', resumen)
    texto.lang = lang
    const nombre = span('fila-entidad', entidad)
    if (estado && estado !== 'confirmada') nombre.append(' ', Object.assign(document.createElement('small'), { className: `estado estado-${estado}`, textContent: d.estados[estado] }))
    a.append(fechaCon(fecha, fuente), nombre, texto, etiquetas(nivel, !!conDpd), span('ic ic-flecha'))
    li.append(a)
    return li
  }
  // La empresa muestra el riesgo más alto de los suyos. Con una sola filtración, la empresa lleva a su ficha; con varias, se despliegan.
  const filaEmpresa = (filas: Fila[]) => {
    if (filas.length === 1) return filaBrecha(filas[0])
    const li = document.createElement('li')
    const pliegue = document.createElement('details')
    const cabecera = document.createElement('summary')
    cabecera.className = 'fila'
    cabecera.append(
      fechaCon(filas[0][2]),
      span('fila-entidad', filas[0][1]),
      span('fila-resumen', `${d.filtro.brechas}: ${d.numero(filas.length)}`),
      etiquetas(NIVELES.find((r) => filas.some((f) => f[8] === r)) ?? '', filas.some((f) => f[4])),
      span('ic ic-chevron'),
    )
    const ul = document.createElement('ul')
    ul.className = 'filas'
    ul.append(...filas.map(filaBrecha))
    pliegue.append(cabecera, ul)
    li.append(pliegue)
    return li
  }

  /** Los proveedores ya vienen en la página: solo se cambia lo que se ve. */
  function verProveedores() {
    const si = vista === 'proveedores'
    uno('[data-proveedores]').hidden = !si
    uno('[data-filtros]').hidden = uno('[data-notas]').hidden = si
    if (!si) return false
    for (const b of botones) b.setAttribute('aria-pressed', String(b.dataset.vista === vista))
    estatico.hidden = dinamico.hidden = uno('[data-panel]').hidden = true
    uno('[data-abrir]').setAttribute('aria-expanded', 'false')
    uno('[data-estado-listado]').textContent = botones.find((b) => b.dataset.vista === vista)!.textContent
    return true
  }

  async function pintar() {
    if (verProveedores()) return
    const partida = vista === 'brechas' && pais === inicial && !anio.value && !riesgo.value && !situacion.value && !dpd.checked
    if (!datos) {
      if (partida) {
        // Se vuelve de los proveedores sin haber filtrado nada.
        for (const b of botones) b.setAttribute('aria-pressed', String(b.dataset.vista === vista))
        estatico.hidden = false
        dinamico.hidden = true
        return
      }
      const [definicion, respuesta] = await Promise.all([cargarIdioma(idioma), fetch(archivo)])
      if (!respuesta.ok) return
      d = definicion.textos
      datos = await respuesta.json()
      // Mientras cargaba se ha podido pasar a los proveedores.
      if (verProveedores()) return
    }
    const filas = datos!.filter((f) => (!pais || f[5] === pais) && (!anio.value || f[2].startsWith(anio.value)) && (!riesgo.value || f[8] === riesgo.value) && (!situacion.value || f[9] === situacion.value) && (!dpd.checked || f[4]))
    const empresas = new Map<string, Fila[]>()
    for (const f of filas) empresas.set(clave(f[1]), [...(empresas.get(clave(f[1])) ?? []), f])
    uno('[data-cuenta=brechas]').textContent = d.numero(filas.length)
    uno('[data-cuenta=empresas]').textContent = d.numero(empresas.size)
    for (const b of botones) b.setAttribute('aria-pressed', String(b.dataset.vista === vista))

    const activos = [anio.value, riesgo.value, situacion.value, dpd.checked].filter(Boolean).length
    uno('[data-activos]').textContent = String(activos)
    uno('[data-activos]').hidden = uno('[data-limpiar]').hidden = !activos
    estatico.hidden = !partida
    dinamico.hidden = partida
    // Las empresas, de más a menos filtraciones; a igualdad, la más reciente primero.
    const grupos = [...empresas.values()].sort((a, b) => b.length - a.length || b[0][2].localeCompare(a[0][2]))
    const total = vista === 'empresas' ? grupos.length : filas.length
    lista.replaceChildren(...(vista === 'empresas' ? grupos.slice(0, limite).map(filaEmpresa) : filas.slice(0, limite).map(filaBrecha)))
    lista.hidden = !total
    uno('[data-nada]').hidden = total > 0
    mas.hidden = total <= limite
    uno('[data-estado-listado]').textContent = total ? `${vista === 'empresas' ? d.filtro.empresas : d.filtro.brechas}: ${d.numero(total)}` : d.filtro.nada
  }
  const cambiar = () => {
    limite = TANDA
    void pintar()
  }

  for (const e of caja.querySelectorAll<HTMLElement>('[data-con-js], [data-vista]')) e.hidden = false
  for (const b of botones) {
    b.disabled = false
    b.addEventListener('click', () => {
      vista = b.dataset.vista!
      cambiar()
    })
  }
  anio.addEventListener('change', cambiar)
  riesgo.addEventListener('change', cambiar)
  situacion.addEventListener('change', cambiar)
  dpd.addEventListener('change', cambiar)
  const abrir = uno<HTMLButtonElement>('[data-abrir]')
  abrir.addEventListener('click', () => {
    const panel = uno('[data-panel]')
    panel.hidden = !panel.hidden
    abrir.setAttribute('aria-expanded', String(!panel.hidden))
  })
  uno('[data-limpiar]').addEventListener('click', () => {
    anio.value = riesgo.value = situacion.value = ''
    dpd.checked = false
    anio.focus()
    cambiar()
  })
  mas.addEventListener('click', async () => {
    const antes = limite
    limite += TANDA
    await pintar()
    lista.children[antes]?.querySelector<HTMLElement>('a, summary')?.focus()
  })
  // Con algún filtro puesto, el país se cambia sin salir de la página para no perderlo.
  menu.addEventListener('click', (e) => {
    const enlace = (e.target as Element).closest<HTMLAnchorElement>('a[data-pais]')
    if (!enlace || e.metaKey || e.ctrlKey || e.shiftKey || estatico.hidden === false) return
    e.preventDefault()
    pais = enlace.dataset.pais!
    for (const a of menu.querySelectorAll('a')) a === enlace ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')
    const nombre = enlace.querySelector('span')!.textContent!
    uno('[data-elegido]').textContent = nombre
    const cabecera = menu.querySelector('summary')!
    cabecera.setAttribute('aria-label', `${menu.dataset.nav}: ${nombre}`)
    menu.open = false
    cabecera.focus()
    cambiar()
  })
}
