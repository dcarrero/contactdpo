// Caja «¿Ya no eres cliente?»: sigue al país de residencia del formulario. No guarda ni envía nada.
const caja = document.querySelector<HTMLElement>('[data-baja]')
if (caja) {
  const enlaces: Record<string, [string, string]> = JSON.parse(caja.dataset.enlaces ?? '{}')
  const enlace = caja.querySelector<HTMLAnchorElement>('[data-baja-enlace]')!
  const residencia = document.querySelector<HTMLSelectElement>('[data-generador] select[name="residencia"]')
  const pintar = () => {
    const pais = residencia?.value ?? ''
    const e = enlaces[pais]
    enlace.hidden = !e
    if (e) [enlace.href, enlace.textContent] = e
    // Bloquear lo que la ley obliga a guardar es una regla española (art. 32 LOPDGDD).
    caja.querySelector<HTMLElement>('[data-baja-bloqueo]')!.hidden = pais !== 'ES'
    caja.querySelector<HTMLElement>('[data-baja-retener]')!.hidden = pais === 'ES'
  }
  residencia?.addEventListener('change', pintar)
  pintar()
  caja.querySelector<HTMLAnchorElement>('[data-carta]')?.addEventListener('click', () => {
    const carta = document.querySelector<HTMLInputElement>('[data-generador] input[name="tipo"][value="supresion"]')
    if (!carta) return
    carta.checked = true
    carta.dispatchEvent(new Event('change', { bubbles: true }))
  })
}
export {}
