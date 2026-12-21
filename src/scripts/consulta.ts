// Preguntas de la ficha: enseña una sola respuesta según lo marcado. No guarda ni envía nada.
const caja = document.querySelector<HTMLElement>('[data-consulta]')
if (caja) {
  const valor = (id: string) => caja.querySelector<HTMLInputElement>(`[data-pregunta="${id}"]:checked`)?.value
  const resultado = () => {
    const [relacion, confirmado, escrito] = ['relacion', 'confirmado', 'escrito'].map(valor)
    if (relacion === 'no') return 'ajeno'
    if (relacion && escrito === 'si') return 'escrito'
    if (relacion && confirmado === 'no') return 'espera'
    return relacion && confirmado && escrito ? 'puedes' : 'inicio'
  }
  const pintar = () => {
    const r = resultado()
    for (const p of caja.querySelectorAll<HTMLElement>('[data-resultado]')) p.hidden = p.dataset.resultado !== r
  }
  caja.addEventListener('change', pintar)
  // El enlace baja al formulario con esa carta ya marcada.
  for (const a of caja.querySelectorAll<HTMLAnchorElement>('[data-carta]'))
    a.addEventListener('click', () => {
      const carta = document.querySelector<HTMLInputElement>(`[data-generador] input[name="tipo"][value="${a.dataset.carta}"]`)
      if (!carta) return
      carta.checked = true
      carta.dispatchEvent(new Event('change', { bubbles: true }))
    })
  caja.hidden = false
  pintar()
}
