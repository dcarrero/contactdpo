// Los menús (idioma y país) son <details>: funcionan sin JavaScript. Esto solo los cierra con Escape o al pulsar fuera.
for (const menu of document.querySelectorAll<HTMLDetailsElement>('[data-menu]')) {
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
