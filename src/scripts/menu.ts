// Los menús son <details>: funcionan sin JavaScript. Esto solo los cierra con Escape, al pulsar fuera o al seguir un enlace de la misma página.
for (const menu of document.querySelectorAll<HTMLDetailsElement>('[data-menu]')) {
  document.addEventListener('click', (e) => {
    const donde = e.target as Element
    if (menu.open && (!menu.contains(donde) || donde.closest('a'))) menu.open = false
  })
  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.open) {
      menu.open = false
      menu.querySelector('summary')!.focus()
    }
  })
}
