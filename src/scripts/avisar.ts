// «Dónde avisar»: enseña solo el país elegido. No guarda ni envía nada.
const lista = document.querySelector<HTMLElement>('[data-avisar]')
const selector = document.querySelector<HTMLSelectElement>('#avisar-pais')
const nota = document.querySelector<HTMLElement>('[data-con-autoridad]')
if (lista && selector) {
  const pintar = () => {
    for (const s of lista.querySelectorAll<HTMLElement>('[data-pais]')) s.hidden = Boolean(selector.value) && s.dataset.pais !== selector.value
    // Donde aún no hay autoridad de protección de datos (Chile) no se dice que se puede reclamar ante ella.
    if (nota) nota.hidden = Boolean(lista.querySelector(`[data-pais="${selector.value}"][data-sin-autoridad="true"]`))
  }
  selector.addEventListener('change', pintar)
  selector.closest<HTMLElement>('[data-solo-js]')!.hidden = false
  pintar()
}
export {}
