// Filtra en el navegador el índice estático. Lo que se teclea no se envía a ningún sitio.
const form = document.querySelector<HTMLFormElement>('[data-buscador]')
if (form) {
  const idioma = form.dataset.idioma ?? 'es'
  const entrada = form.querySelector('input')!
  const lista = document.querySelector<HTMLUListElement>('[data-resultados]')!
  const vacio = document.querySelector<HTMLElement>('[data-vacio]')!
  const estado = document.querySelector<HTMLElement>('[data-estado]')!
  const general = document.querySelector<HTMLAnchorElement>('[data-enlace-general]')!
  type Fila = [string, string, string, string, string, number]
  let indice: Fila[] | null = null

  const normalizar = (t: string) => t.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
  const meses = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic']
  const fechaCorta = (iso: string) => {
    const [a, m, d] = iso.split('-').map(Number)
    return `${d} ${meses[m - 1]} ${a}`
  }
  const span = (clase: string, texto = '') => {
    const s = document.createElement('span')
    s.className = clase
    s.textContent = texto
    return s
  }

  const pintar = (q: string) => {
    lista.replaceChildren()
    const n = normalizar(q.trim())
    const activo = n.length >= 2 && !!indice
    lista.hidden = true
    vacio.hidden = true
    if (!activo) {
      estado.textContent = ''
      return
    }
    // Primero las que empiezan por lo buscado, después las que lo contienen.
    const coincidencias = indice!
      .map((f) => ({ f, texto: normalizar(f[1] + ' ' + f[2]) }))
      .filter(({ texto }) => texto.includes(n))
      .sort((a, b) => Number(b.texto.startsWith(n)) - Number(a.texto.startsWith(n)))
      .slice(0, 20)
    general.href = `/${idioma}/escribir/?entidad=${encodeURIComponent(q.trim())}`
    vacio.hidden = coincidencias.length > 0
    lista.hidden = coincidencias.length === 0
    estado.textContent = coincidencias.length
      ? `${coincidencias.length} ${coincidencias.length === 1 ? 'resultado' : 'resultados'}`
      : 'Sin resultados'
    for (const { f } of coincidencias) {
      const [id, nombre, dominio, fecha, fuente, conDpd] = f
      const li = document.createElement('li')
      const a = document.createElement('a')
      a.className = 'fila'
      a.href = `/${idioma}/brecha/${id}/`
      a.append(
        span('fila-fecha', fechaCorta(fecha)),
        span('fila-entidad', nombre),
        span('fila-resumen', dominio),
        span(conDpd ? 'etiqueta etiqueta-dpd' : 'etiqueta', conDpd ? 'Con correo del DPD' : fuente === 'hibp' ? 'Have I Been Pwned' : 'brechas.es'),
        span('ic ic-flecha'),
      )
      li.append(a)
      lista.append(li)
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    lista.querySelector('a')?.focus()
  })
  entrada.addEventListener('input', async () => {
    indice ??= await fetch(`/${idioma}/indice.json`).then((r) => r.json())
    pintar(entrada.value)
  })
}
