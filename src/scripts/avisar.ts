// «Dónde avisar»: enseña solo el país elegido. No guarda ni envía nada.
const lista = document.querySelector<HTMLElement>('[data-avisar]')
const selector = document.querySelector<HTMLSelectElement>('#avisar-pais')
if (lista && selector) {
  const pintar = () => {
    for (const s of lista.querySelectorAll<HTMLElement>('[data-pais]')) s.hidden = Boolean(selector.value) && s.dataset.pais !== selector.value
  }
  selector.addEventListener('change', pintar)
  selector.closest<HTMLElement>('[data-solo-js]')!.hidden = false
  pintar()
}
export {}
