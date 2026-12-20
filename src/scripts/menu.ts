// El menú de idiomas es un <details>: funciona sin JavaScript. Esto solo lo cierra con Escape o al pulsar fuera.
for (const menu of document.querySelectorAll<HTMLDetailsElement>('[data-menu-idiomas]')) {
  document.addEventListener('click', (e) => {
    if (menu.open && !menu.contains(e.target as Node)) menu.open = false
  })
  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.open) {
      menu.open = false
      menu.querySelector('summary')!.focus()
    }
  })
}
