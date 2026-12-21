import type { Casos } from '../es/casos'

const casos: Casos = {
  proveedores: {
    titulo: 'Zaatakowani dostawcy',
    lema: 'Czasem atak nie dotyczy firmy, którą znasz, lecz innej, która dla niej pracuje.',
    de: 'Naruszenia za pośrednictwem {x}',
    texto: 'Jeśli masz lub miałeś kontakt z którymś z tych podmiotów, Twoje dane mogły wyciec z systemów {x}, nawet jeśli ta nazwa nic Ci nie mówi. Może chodzić o więcej niż jeden atak.',
    quien: 'Do kogo napisać? Zwykle do podmiotu, z którym masz kontakt: to on zlecił usługę i to on powinien Ci odpowiedzieć.',
    ficha: 'Strona o {x}',
    otros: 'Inni dostawcy',
  },
  estados: {
    estado: 'Status',
    confirmada: 'Potwierdzone',
    pendiente: 'Do potwierdzenia',
    anunciada: 'Ogłoszone przez atakującego',
    todos: 'Wszystkie statusy',
    nota: '„Potwierdzone” oznacza, że informuje o tym podmiot, organ, prasa lub rejestr źródłowy. „Ogłoszone przez atakującego” – że podmiot tego nie potwierdził.',
  },
  consulta: {
    titulo: 'Czy warto już teraz napisać?',
    ayuda: 'Trzy pytania, które Ci pomogą. Nie zapisujemy odpowiedzi.',
    p1: 'Czy jesteś lub byłeś klientem, użytkownikiem albo pracownikiem tego podmiotu?',
    p2: 'Czy podmiot Cię powiadomił lub potwierdził, których danych to dotyczy?',
    p3: 'Czy już do niego napisałeś?',
    si: 'Tak',
    no: 'Nie',
    inicio: 'Odpowiedz, a podpowiemy następny krok. Decyzja należy do Ciebie.',
    ajeno: 'Jeśli nigdy nie miałeś związku z tym podmiotem, możliwe, że Cię to nie dotyczy. Jeśli dostałeś zawiadomienie, najpierw sprawdź, czy jest prawdziwe.',
    puedes: 'Możesz zapytać, czy Cię to dotyczy i o jakie dane chodzi. Przed wysłaniem dokładnie przeczytaj pismo.',
    escrito: 'Jeśli minął miesiąc bez odpowiedzi, możesz wysłać przypomnienie lub zwrócić się do organu ochrony danych.',
  },
}

export default casos
