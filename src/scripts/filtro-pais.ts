// El filtro por país es un <details> con enlaces: funciona sin JavaScript. Esto añade el buscador de países.
const simple = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()

for (const menu of document.querySelectorAll<HTMLDetailsElement>('[data-filtro-pais]')) {
  const campo = menu.querySelector('input')!
  const estado = menu.querySelector<HTMLElement>('[data-ninguno]')!
  const filas = [...menu.querySelectorAll('li')].map((li) => ({ li, enlace: li.querySelector('a')!, nombre: simple(li.querySelector('span')!.textContent!) }))
  const visibles = () => filas.filter((f) => !f.li.hidden)

  const filtrar = () => {
    const q = simple(campo.value)
    for (const f of filas) f.li.hidden = !f.nombre.includes(q)
    estado.textContent = visibles().length ? '' : estado.dataset.ninguno!
  }

  campo.hidden = false
  campo.addEventListener('input', filtrar)
  menu.addEventListener('toggle', () => {
    if (!menu.open) return
    campo.value = ''
    filtrar()
    // En pantallas táctiles no se enfoca: el teclado taparía la lista.
    if (matchMedia('(pointer: fine)').matches) campo.focus()
  })
  menu.addEventListener('keydown', (e) => {
    const lista = visibles()
    if (e.key === 'Enter' && e.target === campo) {
      e.preventDefault()
      if (campo.value.trim()) lista[0]?.enlace.click()
    }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    const i = lista.findIndex((f) => f.enlace === document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1)
    if (i < 0) campo.focus()
    else lista[Math.min(i, lista.length - 1)]?.enlace.focus()
  })
}
