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
  queHacer: {
    titulo: 'Co zrobić przy każdym rodzaju danych',
    lema: 'Zaznacz dane wymienione w zawiadomieniu i zobacz, co zrobić najpierw. Nie zapisujemy Twoich wyborów.',
    pregunta: 'Jakie Twoje dane wyciekły?',
    despues: 'Chcesz zapytać podmiot? Znajdź go i sprawdź, czy warto już teraz napisać.',
    datos: {
      clave: { nombre: 'Hasło', primero: 'Zmień je w tym serwisie i wszędzie, gdzie go używasz.', luego: 'Potem włącz weryfikację dwuetapową.' },
      tarjeta: { nombre: 'Karta bankowa', primero: 'Powiadom bank i zapytaj, czy trzeba ją zastrzec.', luego: 'Sprawdź obciążenia i jak najszybciej zareklamuj te, których nie rozpoznajesz.' },
      banco: { nombre: 'Konto bankowe', primero: 'Powiadom bank, że wyciekł numer Twojego konta, i sprawdź operacje.', luego: 'Zareklamuj w banku te, na które nie wyraziłeś zgody.' },
      documento: { nombre: 'Dokument tożsamości lub numer PESEL', primero: 'Uważaj na umowy i kredyty na Twoje nazwisko, o które nie wnioskowałeś.', luego: 'Jeśli wyciekła kopia, zapytaj policję, czy trzeba to zgłosić i wymienić dokument. Jeśli ktoś używa Twojej tożsamości, zgłoś to policji.' },
      salud: { nombre: 'Dane o zdrowiu', primero: 'Nie ufaj osobom, które się na nie powołują, prosząc o pieniądze lub kolejne dane.', luego: 'Nawet jeśli znają prawdziwe szczegóły, może to być oszustwo.' },
      contacto: { nombre: 'Telefon, e-mail lub adres', primero: 'Nie ufaj telefonom i wiadomościom, które powołują się na wyciek, by uzyskać hasła lub płatności.', luego: 'Wejdź samodzielnie na oficjalną stronę, nie przez przysłany link.' },
    },
  },
  baja: {
    titulo: 'Nie jesteś już klientem?',
    texto: 'Możesz poprosić o usunięcie danych o Tobie, które nie są już potrzebne. Wtedy będzie mniej do stracenia, jeśli to się powtórzy.',
    retener: 'Mogą zachować to, co nakazuje prawo, np. faktury, ale muszą Ci powiedzieć, co i dlaczego.',
    bloqueo: 'W Hiszpanii to, co trzeba przechowywać z mocy prawa, np. faktury, należy zablokować, aby nie było używane do innych celów.',
    cliente: 'Jeśli nadal jesteś klientem, najpierw musisz zrezygnować z usługi.',
    consejo: 'Napisz z adresu e-mail, pod którym Cię znają, i nie dołączaj dokumentu tożsamości, jeśli nie poproszą o niego z podaniem powodu.',
    modelo: '{x}: oficjalny wzór',
    web: '{x}: oficjalna strona',
  },
  correccion: {
    titulo: 'Coś jest nie tak na tej stronie?',
    texto: 'Możesz do nas napisać, ale strony aktualizujemy na podstawie tego, co publikuje podmiot, którego to dotyczy, serwisy śledzące wycieki i media. Jeśli w przyszłości zmienimy sposób działania, napiszemy o tym tutaj.',
    entidad: 'Jeśli reprezentujesz ten podmiot, najlepiej opublikuj komunikat: podamy do niego link obok innych źródeł.',
    escribir: 'Napisz do ContactDPO',
    asunto: 'Strona o {x}',
  },
}

export default casos
