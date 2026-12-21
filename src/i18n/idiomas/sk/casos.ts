import type { Casos } from '../es/casos'

const casos: Casos = {
  proveedores: {
    titulo: 'Napadnutí dodávatelia',
    lema: 'Niekedy útok nemieri na firmu, ktorú poznáte, ale na inú, ktorá pre ňu pracuje.',
    de: 'Zasiahnuté subjekty: {x}',
    texto: 'Ak ste mali do činenia s niektorým z týchto subjektov, vaše údaje mohli uniknúť zo systémov dodávateľa {x}, aj keď vám jeho názov nič nehovorí. Môže ísť o viac než jeden útok.',
    quien: 'Komu napísať? Zvyčajne subjektu, s ktorým ste jednali: službu si objednal on a on by vám mal odpovedať.',
    ficha: 'Stránka: {x}',
    otros: 'Ďalší dodávatelia',
  },
  estados: {
    estado: 'Stav',
    confirmada: 'Potvrdené',
    pendiente: 'Nepotvrdené',
    anunciada: 'Oznámené útočníkom',
    todos: 'Všetky stavy',
    nota: '„Potvrdené“ znamená, že o tom informuje subjekt, úrad, tlač alebo pôvodný register. „Oznámené útočníkom“ znamená, že to subjekt nepotvrdil.',
  },
  consulta: {
    titulo: 'Má zmysel písať už teraz?',
    ayuda: 'Tri otázky na lepšiu orientáciu. Vaše odpovede neukladáme.',
    p1: 'Ste alebo ste boli zákazníkom, používateľom či zamestnancom tohto subjektu?',
    p2: 'Informoval vás alebo potvrdil, ktorých údajov sa únik týka?',
    p3: 'Už ste mu napísali?',
    si: 'Áno',
    no: 'Nie',
    inicio: 'Odpovedzte a navrhneme ďalší krok. Rozhodnutie je na vás.',
    ajeno: 'Ak ste so subjektom nikdy nemali nič spoločné, možno sa vás to netýka. Ak ste dostali oznámenie, najprv overte, či je pravé.',
    puedes: 'Môžete sa opýtať, či sa vás únik týka a ktorých údajov. Pred odoslaním si list pozorne prečítajte.',
    escrito: 'Ak uplynul mesiac bez odpovede, môžete poslať pripomienku alebo sa obrátiť na úrad na ochranu údajov.',
  },
}

export default casos
