import type { Casos } from '../es/casos'

const casos: Casos = {
  proveedores: {
    titulo: 'Napadení dodavatelé',
    lema: 'Někdy útok nemíří na firmu, kterou znáte, ale na jinou, která pro ni pracuje.',
    de: 'Zasažené subjekty: {x}',
    texto: 'Pokud jste měli co do činění s některým z těchto subjektů, vaše údaje mohly uniknout ze systémů dodavatele {x}, i když vám jeho název nic neříká. Může jít o více než jeden útok.',
    quien: 'Komu napsat? Obvykle subjektu, se kterým jste jednali: službu si objednal on a on by vám měl odpovědět.',
    ficha: 'Stránka: {x}',
    otros: 'Další dodavatelé',
  },
  estados: {
    estado: 'Stav',
    confirmada: 'Potvrzeno',
    pendiente: 'Nepotvrzeno',
    anunciada: 'Oznámeno útočníkem',
    todos: 'Všechny stavy',
    nota: '„Potvrzeno“ znamená, že o tom informuje subjekt, úřad, tisk nebo původní registr. „Oznámeno útočníkem“ znamená, že to subjekt nepotvrdil.',
  },
  consulta: {
    titulo: 'Má smysl psát už teď?',
    ayuda: 'Tři otázky pro lepší orientaci. Vaše odpovědi neukládáme.',
    p1: 'Jste nebo jste byli zákazníkem, uživatelem či zaměstnancem tohoto subjektu?',
    p2: 'Informoval vás nebo potvrdil, kterých údajů se únik týká?',
    p3: 'Už jste mu napsali?',
    si: 'Ano',
    no: 'Ne',
    inicio: 'Odpovězte a navrhneme další krok. Rozhodnutí je na vás.',
    ajeno: 'Pokud jste se subjektem nikdy neměli nic společného, možná se vás to netýká. Pokud jste dostali oznámení, nejprve ověřte, že je pravé.',
    puedes: 'Můžete se zeptat, zda se vás únik týká a kterých údajů. Před odesláním si dopis pečlivě přečtěte.',
    escrito: 'Pokud uplynul měsíc bez odpovědi, můžete poslat připomínku nebo se obrátit na úřad pro ochranu údajů.',
  },
  queHacer: {
    titulo: 'Co dělat u jednotlivých údajů',
    lema: 'Označte údaje uvedené v oznámení a uvidíte, co udělat nejdříve. Vaši volbu neukládáme.',
    pregunta: 'Které vaše údaje unikly?',
    despues: 'Chcete se zeptat subjektu? Vyhledejte ho a zjistěte, zda má smysl psát už teď.',
    datos: {
      clave: { nombre: 'Heslo', primero: 'Změňte ho v dané službě i všude jinde, kde ho používáte.', luego: 'Poté zapněte dvoufázové ověření.' },
      tarjeta: { nombre: 'Platební karta', primero: 'Informujte banku a zeptejte se, zda kartu zablokovat.', luego: 'Zkontrolujte platby a ty, které nepoznáváte, co nejdříve reklamujte.' },
      banco: { nombre: 'Bankovní účet', primero: 'Informujte banku, že uniklo číslo vašeho účtu, a zkontrolujte pohyby.', luego: 'Ty, které jste neschválili, reklamujte u banky.' },
      documento: { nombre: 'Doklad totožnosti nebo rodné číslo', primero: 'Dávejte pozor na smlouvy a úvěry na vaše jméno, o které jste nežádali.', luego: 'Pokud unikla kopie, zeptejte se policie, zda to máte oznámit a doklad vyměnit. Pokud někdo zneužije vaši totožnost, podejte trestní oznámení.' },
      salud: { nombre: 'Zdravotní údaje', primero: 'Nedůvěřujte nikomu, kdo se o nich zmíní a chce peníze nebo další údaje.', luego: 'I když zná skutečné podrobnosti, může jít o podvod.' },
      contacto: { nombre: 'Telefon, e-mail nebo adresa', primero: 'Nedůvěřujte hovorům a zprávám, které zmiňují únik a chtějí hesla nebo platby.', luego: 'Na oficiální web přejděte sami, ne přes zaslaný odkaz.' },
    },
  },
}

export default casos
