// Filtra en el navegador el índice estático. Lo que se teclea no se envía a ningún sitio.
const form = document.querySelector<HTMLFormElement>('[data-buscador]')
if (form) {
  const idioma = form.dataset.idioma ?? 'es'
  const entrada = form.querySelector('input')!
  const lista = document.querySelector<HTMLUListElement>('[data-resultados]')!
  const vacio = document.querySelector<HTMLElement>('[data-vacio]')!
  const general = document.querySelector<HTMLAnchorElement>('[data-enlace-general]')!
  type Fila = [string, string, string, string, string, number]
  let indice: Fila[] | null = null

  const normalizar = (t: string) => t.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

  const pintar = (q: string) => {
    lista.replaceChildren()
    const n = normalizar(q.trim())
    vacio.hidden = true
    if (n.length < 2 || !indice) return
    const encontrados = indice.filter(([, nombre, dominio]) => normalizar(nombre + ' ' + dominio).includes(n)).slice(0, 20)
    general.href = `/${idioma}/escribir/?entidad=${encodeURIComponent(q.trim())}`
    vacio.hidden = encontrados.length > 0
    for (const [id, nombre, , fecha, fuente] of encontrados) {
      const li = document.createElement('li')
      const a = document.createElement('a')
      a.href = `/${idioma}/brecha/${id}/`
      a.textContent = nombre
      const meta = document.createElement('span')
      meta.textContent = `${fecha} · ${fuente === 'hibp' ? 'Have I Been Pwned' : 'brechas.es'}`
      li.append(a, ' ', meta)
      lista.append(li)
    }
  }

  form.addEventListener('submit', (e) => e.preventDefault())
  entrada.addEventListener('input', async () => {
    indice ??= await fetch(`/${idioma}/indice.json`).then((r) => r.json())
    pintar(entrada.value)
  })
}
