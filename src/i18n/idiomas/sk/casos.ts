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
  queHacer: {
    titulo: 'Čo robiť pri jednotlivých údajoch',
    lema: 'Označte údaje uvedené v oznámení a uvidíte, čo urobiť najskôr. Vašu voľbu neukladáme.',
    pregunta: 'Ktoré vaše údaje unikli?',
    despues: 'Chcete sa opýtať subjektu? Vyhľadajte ho a zistite, či má zmysel písať už teraz.',
    datos: {
      clave: { nombre: 'Heslo', primero: 'Zmeňte ho v danej službe aj všade inde, kde ho používate.', luego: 'Potom zapnite dvojstupňové overenie.' },
      tarjeta: { nombre: 'Platobná karta', primero: 'Informujte banku a opýtajte sa, či kartu zablokovať.', luego: 'Skontrolujte platby a tie, ktoré nespoznávate, čo najskôr reklamujte.' },
      banco: { nombre: 'Bankový účet', primero: 'Informujte banku, že uniklo číslo vášho účtu, a skontrolujte pohyby.', luego: 'Tie, ktoré ste neschválili, reklamujte v banke.' },
      documento: { nombre: 'Doklad totožnosti alebo rodné číslo', primero: 'Dávajte pozor na zmluvy a úvery na vaše meno, o ktoré ste nežiadali.', luego: 'Ak unikla kópia, opýtajte sa polície, či to máte oznámiť a doklad vymeniť. Ak niekto zneužije vašu totožnosť, podajte trestné oznámenie.' },
      salud: { nombre: 'Zdravotné údaje', primero: 'Nedôverujte nikomu, kto ich spomenie a chce peniaze alebo ďalšie údaje.', luego: 'Aj keď pozná skutočné podrobnosti, môže ísť o podvod.' },
      contacto: { nombre: 'Telefón, e-mail alebo adresa', primero: 'Nedôverujte hovorom a správam, ktoré spomínajú únik a chcú heslá alebo platby.', luego: 'Na oficiálny web prejdite sami, nie cez zaslaný odkaz.' },
    },
  },
  baja: {
    titulo: 'Už nie ste zákazníkom?',
    texto: 'Môžete požiadať o vymazanie údajov o vás, ktoré už nepotrebujú. Ak sa to stane znova, bude menej čo stratiť.',
    retener: 'Môžu si ponechať, čo im ukladá zákon, napríklad faktúry, ale musia vám povedať čo a prečo.',
    bloqueo: 'V Španielsku musí byť to, čo sa zo zákona uchováva, napríklad faktúry, zablokované, aby sa nepoužilo na iné účely.',
    cliente: 'Ak ste stále zákazníkom, musíte najprv zrušiť účet alebo zmluvu.',
    consejo: 'Píšte z e-mailu, pod ktorým vás poznajú, a neprikladajte doklad totožnosti, ak oň nepožiadajú s uvedením dôvodu.',
    modelo: '{x}: oficiálny vzor',
    web: '{x}: oficiálny web',
  },
  correccion: {
    titulo: 'Je na tejto stránke chyba?',
    texto: 'Môžete nám napísať, ale stránky aktualizujeme podľa toho, čo zverejní dotknutý subjekt, weby sledujúce úniky údajov a médiá. Ak to v budúcnosti zmeníme, oznámime to tu.',
    entidad: 'Ak subjekt zastupujete, najužitočnejšie je zverejniť vyhlásenie: odkážeme naň spolu s ostatnými zdrojmi.',
    escribir: 'Napísať ContactDPO',
    asunto: 'Stránka: {x}',
  },
}

export default casos
