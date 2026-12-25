// Tarjeta de la ficha: enseña una sola respuesta según lo marcado. No guarda ni envía nada.
const caja = document.querySelector<HTMLElement>('[data-consulta]')
if (caja) {
  const preguntas = caja.querySelector<HTMLElement>('[data-preguntas]')
  preguntas?.addEventListener('change', () => {
    const r = preguntas.querySelector<HTMLInputElement>('input:checked')?.value ?? 'inicio'
    for (const p of preguntas.querySelectorAll<HTMLElement>('[data-resultado]')) p.hidden = p.dataset.resultado !== r
  })
  if (preguntas) preguntas.hidden = false
  // El enlace baja al formulario con esa carta ya marcada.
  for (const a of caja.querySelectorAll<HTMLAnchorElement>('[data-carta]'))
    a.addEventListener('click', () => {
      const carta = document.querySelector<HTMLInputElement>(`[data-generador] input[name="tipo"][value="${a.dataset.carta}"]`)
      if (!carta) return
      carta.checked = true
      carta.dispatchEvent(new Event('change', { bubbles: true }))
    })
}
