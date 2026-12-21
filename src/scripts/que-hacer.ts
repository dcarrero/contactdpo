// Enseña solo los consejos de los datos marcados; sin ninguno, todos. No guarda ni envía nada.
const grupo = document.querySelector<HTMLElement>('[data-que-hacer]')
if (grupo) {
  const casillas = [...grupo.querySelectorAll<HTMLInputElement>('input')]
  const pintar = () => {
    const marcados = casillas.filter((c) => c.checked).map((c) => c.value)
    for (const s of document.querySelectorAll<HTMLElement>('[data-consejo]')) s.hidden = marcados.length > 0 && !marcados.includes(s.dataset.consejo!)
  }
  grupo.addEventListener('change', pintar)
  for (const e of document.querySelectorAll<HTMLElement>('[data-solo-js]')) e.hidden = false
  pintar()
}
