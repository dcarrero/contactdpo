import type { Paginas } from '../es/paginas'

const paginas: Paginas = {
  piePagina: {
    lema: 'Zażądaj wyjaśnień od tego, kto dopuścił do wycieku Twoich danych osobowych, w każdym państwie Unii Europejskiej.',
    navegacion: 'Stopka',
    proyecto: 'Projekt',
    fuentes: 'Źródła',
    participa: 'Dołącz',
    idioma: 'Język',
    autoridades: 'Organy ochrony danych w UE',
    codigo: 'Kod źródłowy',
    codigoPronto: 'Kod źródłowy (wkrótce)',
    proponerDpd: 'Zaproponuj adres e-mail IOD',
    creado: 'Autorzy:',
    y: 'i',
    alojamiento: 'Współpraca w zakresie prywatnego hostingu w chmurze ze Stackscale.',
    cookies: 'Ta strona nie używa plików cookie, z wyjątkiem niezbędnych plików technicznych,',
    cookiesEnlace: 'które może ustawić dostawca hostingu',
    cookiesTitulo: 'Pliki cookie',
    cookiesTexto:
      'Ta strona nie ustawia własnych plików cookie ani plików cookie stron trzecich, reklamowych czy analitycznych. Jedynie sieć, która rozprowadza i chroni stronę (Cloudflare), może w wyjątkowych przypadkach użyć niezbędnego technicznego pliku cookie, aby chronić stronę przed zautomatyzowanymi atakami. Nie służy on do identyfikowania ani śledzenia Cię, dlatego nie prosimy o zgodę.',
  },

  manifiesto: {
    titulo: 'Manifest',
    descripcion: 'Dlaczego istnieje ta strona: pytanie o swoje dane to prawo i nie powinno wymagać prawnika.',
    h1: 'Twoje dane, Twoje odpowiedzi',
    entradilla:
      'Gdy firma traci Twoje dane, zwykle dostajesz ogólnikowy e-mail albo nawet nie to. Masz prawo do czegoś więcej: do informacji, jakich danych to dotyczy, co się stało i co zamierzają zrobić. Ta strona istnieje po to, aby skorzystanie z tego prawa zajęło Ci pięć minut.',
    principios: [
      ['Pytanie to prawo', 'Ogólne rozporządzenie o ochronie danych nakłada obowiązek odpowiedzi w ciągu miesiąca i bezpłatnie. To nie przysługa ani reklamacja: tak stanowi prawo.'],
      ['Bez prawników i niekończących się formularzy', 'Jasne szablony z przywołanymi artykułami, które możesz przeczytać i zmienić przed wysłaniem.'],
      ['Twoje dane to nie nasz biznes', 'Bez rejestracji, bez reklam, bez analityki i bez zapisywania czegokolwiek. To, co wpisujesz, nie opuszcza Twojej przeglądarki.'],
      ['Otwarte i podane źródła', 'Każde naruszenie zawiera odnośnik do oryginalnego źródła i jest wyświetlane w języku, w którym zostało opublikowane.'],
      ['Cała Europa', 'To samo rozporządzenie we wszystkich państwach Unii. Strona mówi w wielu językach i chce mówić w kolejnych.'],
      ['Otwarty kod', 'Każdy może sprawdzić, jak działa, skopiować go lub ulepszyć.'],
    ],
    cierre: 'Im więcej osób pyta, tym drożej kosztuje podmioty brak ochrony danych.',
  },

  criterios: {
    titulo: 'Zasady',
    descripcion: 'Skąd pochodzą naruszenia i adresy e-mail IOD, jak są prezentowane i kto stoi za tą stroną.',
    h1: 'Zasady',
    entradilla: 'Co publikujemy, skąd to pochodzi i jakie ma ograniczenia.',
    secciones: [
      {
        id: 'fuentes',
        h2: 'Skąd pochodzą naruszenia',
        parrafos: [
          'ContactDPO: własne opisy przypadków, głównie z Hiszpanii i Francji, przygotowane przez nas na podstawie oficjalnych komunikatów i prasy, z linkiem do każdego źródła. Nigdy nie korzystamy z list ofiar publikowanych przez przestępców. Jeśli są dostępne, na początku podajemy artykuły z opensecurity.es, revistacloud.com i cloudnews.tech – mediów prowadzonych przez tę samą osobę co ta strona.',
          'brechas.es: redakcyjny rejestr naruszeń dotyczących osób w Hiszpanii. Bierzemy z niego tylko fakty (podmiot, data, rodzaje danych i e-mail ds. ochrony danych) oraz odnośniki; tekst jest nasz i zawsze wskazujemy oryginalną kartę.',
          'Bonjour la fuite: tworzony wspólnie rejestr naruszeń dotyczących osób we Francji, na licencji MIT. Bierzemy z niego dane i odnośniki; tekst jest nasz i zawsze wskazujemy oryginalną kartę.',
          'Have I Been Pwned: publiczna lista wycieków z całego świata, na licencji CC BY 4.0. Pomijamy te, które oznacza jako wrażliwe, listy spamowe, wycieki zmyślone i wycofane.',
          'Źródła są aktualizowane przy każdej publikacji nowej wersji strony.',
          'Ani te projekty, ani ContactDPO nie są oficjalnym kanałem zgłaszania naruszeń: robi się to w organie ochrony danych.',
        ],
      },
      {
        id: 'idioma',
        h2: 'Język tekstów',
        parrafos: [
          'Teksty z Have I Been Pwned są wyświetlane w opublikowanym brzmieniu. Pozostałe pisze ContactDPO lub są generowane automatycznie na podstawie faktów dotyczących danego przypadku. Nie są tłumaczone, a ich język jest podany. Strony i szablony są przetłumaczone.',
        ],
      },
      {
        id: 'dpd',
        h2: 'Adresy e-mail IOD',
        parrafos: [
          'Adres jest „sprawdzony”, gdy widzieliśmy go na stronie internetowej samego podmiotu, zwykle w jego polityce prywatności. Zapisujemy odnośnik i datę.',
          'Jeśli go nie sprawdziliśmy, ale podaje go karta brechas.es, wyświetlamy go z taką informacją. Jeśli adresu brak, pole pozostaje puste, abyś mógł je uzupełnić.',
          'Adresy się zmieniają: przed wysłaniem sprawdź politykę prywatności podmiotu.',
        ],
      },
      {
        id: 'plantillas',
        h2: 'Szablony',
        parrafos: [
          'Opierają się na rozporządzeniu (UE) 2016/679. Mają charakter pomocniczy i nie zastępują porady prawnika.',
          'Możesz zmienić tekst przed wysłaniem. Odpowiedzialność za to, co wysyłasz, ponosisz Ty.',
        ],
      },
      {
        id: 'errores',
        h2: 'Błędy',
        parrafos: [
          'Jeśli zauważysz nieprawidłową informację, adres e-mail, który już nie działa, albo szablon, który można ulepszyć, daj nam znać przez stronę Dołącz.',
        ],
      },
      {
        id: 'responsable',
        h2: 'Kto za tym stoi',
        parrafos: [
          'To osobisty, bezpłatny projekt, bez sponsorów i reklam. Nie jest powiązany z wymienionymi podmiotami ani z organami ochrony danych.',
        ],
      },
    ],
  },

  colaborar: {
    titulo: 'Dołącz',
    descripcion: 'Jak pomóc: adresy e-mail IOD, tłumaczenia, źródła informacji o naruszeniach, poprawki i kod.',
    h1: 'Dołącz',
    entradilla: 'Strona staje się lepsza z każdym sprawdzonym adresem, każdym zweryfikowanym tłumaczeniem i każdym poprawionym błędem.',
    secciones: [
      {
        id: 'dpd',
        h2: 'Zaproponuj adres e-mail IOD',
        parrafos: [
          'Podaj podmiot, adres e-mail i adres strony samego podmiotu, na której się pojawia, zwykle jego polityki prywatności. Bez tej strony nie możemy oznaczyć go jako sprawdzonego.',
        ],
      },
      {
        id: 'traducir',
        h2: 'Przetłumacz lub sprawdź język',
        parrafos: [
          'Poza hiszpańskim strona została przetłumaczona przy użyciu SI. Przede wszystkim pisma wymagają sprawdzenia przez rodzimych użytkowników języka znających przepisy o ochronie danych: ludzie wysyłają je do firm i organów. Każdy język ma w kodzie swój folder, a przewodnik TRANSLATING.md wyjaśnia, jak go sprawdzić lub dodać nowy.',
        ],
      },
      {
        id: 'fuentes',
        h2: 'Zaproponuj źródło informacji o naruszeniach',
        parrafos: [
          'Szukamy publicznych rejestrów naruszeń według podmiotów, na licencji pozwalającej na ponowne wykorzystanie i w formacie do odczytu maszynowego.',
        ],
      },
      {
        id: 'errores',
        h2: 'Popraw błąd',
        parrafos: [
          'Adres, z którego wiadomości wracają, błędna data, niejasne zdanie: wszystko się liczy. Podaj źródło, które to potwierdza.',
        ],
      },
      {
        id: 'codigo',
        h2: 'Kod źródłowy',
        parrafos: ['Strona ma otwarty kod na licencji MIT.'],
      },
    ],
    acceso: 'Na razie repozytorium jest prywatne. Dajemy dostęp osobom z odpowiednimi kwalifikacjami, które chcą pomóc w tłumaczeniach, tekstach prawnych lub kodzie, po sprawdzeniu, że kontakt jest prawdziwy. Napisz do nas, kim jesteś, w czym chcesz pomóc i jaka jest Twoja nazwa użytkownika GitHub.',
    contacto: 'Napisz do autora',
    repositorio: 'Zobacz repozytorium',
  },

  avisoCompleto: {
    h2: 'Czy otrzymane zawiadomienie jest kompletne?',
    intro: 'Jeśli naruszenie może powodować wysokie ryzyko dla osoby, której dane dotyczą, organizacja musi ją zawiadomić bez zbędnej zwłoki i jasnym językiem (art. 34 RODO). Porównaj wiadomość z tą listą.',
    debe: 'RODO wymaga podania',
    obligatorio: [
      'Co się stało: na czym polega naruszenie.',
      'Kogo pytać: danych kontaktowych IOD lub innego punktu kontaktowego.',
      'Jakie są możliwe konsekwencje.',
      'Jakie środki podjęto lub zaplanowano, aby zaradzić naruszeniu i ograniczyć szkody.',
    ],
    ademas: 'Hiszpański organ wymaga ponadto podania',
    recomendado: [
      'Kiedy to się stało.',
      'Których danych osobowych dotyczy naruszenie.',
      'Co można zrobić, aby się chronić.',
    ],
    cierre: 'Jeśli czegoś brakuje, zapytaj: pismo w sprawie naruszenia na tej stronie obejmuje prawie wszystkie te punkty. Według hiszpańskiego organu niekompletne zawiadomienie może zostać uznane za niedokonane, dlatego zachowaj je na wypadek skargi. Jeśli nie ma wysokiego ryzyka, organizacja może nie mieć obowiązku zawiadomienia, ale i tak możesz zapytać.',
    enlace: 'Masz zawiadomienie? Sprawdź, czy jest kompletne',
  },

  filtro: {
    nav: 'Filtruj według kraju',
    todos: 'Wszystkie kraje',
    buscar: 'Szukaj kraju',
    ninguno: 'Brak pasującego kraju',
    brechas: 'Naruszenia',
    empresas: 'Organizacje',
    anios: 'Wszystkie lata',
    riesgos: 'Wszystkie poziomy ryzyka',
    notaRiesgo: 'Ryzyko jest orientacyjne i zależy od najbardziej wrażliwych danych w danej sprawie: bardzo wysokie przy danych o zdrowiu lub innych szczególnie chronionych albo pełnych danych karty; wysokie przy numerach dokumentów, kontach bankowych lub hasłach; średnie przy danych kontaktowych; niskie, gdy chodzi tylko o adres e-mail. Jeśli źródło podaje własny poziom ryzyka, pokazujemy ten poziom. Nie mówi to, ilu osób dotyczy sprawa.',
    mas: 'Pokaż więcej',
    filtros: 'Filtry',
    limpiar: 'Wyczyść filtry',
    nada: 'Brak wyników dla tych filtrów.',
    nota: 'Kraj pochodzi z wpisu lub z adresu strony podmiotu. Naruszenia bez jasno określonego kraju są w sekcji „Wszystkie kraje”.',
  },

  paginacion: {
    anterior: 'Poprzednia',
    siguiente: 'Następna',
    pagina: (n: number, total: number) => `Strona ${n} z ${total}`,
    titulo: (n: number) => `Najnowsze naruszenia, strona ${n}`,
    nav: 'Paginacja',
  },

  ico: {
    nombre: 'ICO (Wielka Brytania)',
    titulo: 'Zgłoszenia do ICO',
    texto: (n: number) =>
      n === 1
        ? 'Ten podmiot zgłosił do ICO, brytyjskiego organu ochrony danych, incydent cyberbezpieczeństwa dotyczący danych osobowych.'
        : `Ten podmiot zgłosił do ICO, brytyjskiego organu ochrony danych, incydenty cyberbezpieczeństwa dotyczące danych osobowych (liczba zgłoszeń: ${n}).`,
    aviso: 'ICO publikuje tylko nazwę podmiotu, sektor i daty: nie podaje, których danych dotyczyło naruszenie ani ilu osób. Samo zgłoszenie nie oznacza, że było poważne; zapytaj IOD, czy Cię dotyczy.',
    uk: 'W Wielkiej Brytanii obowiązuje UK GDPR, który daje te same prawa co RODO. Jeśli nie odpowiedzą, skargę składa się do ICO.',
    recibida: 'Zgłoszono',
    cerrada: 'Zamknięte przez ICO',
    decision: 'Rozstrzygnięcie',
    ref: 'Sygnatura',
    sector: 'Sektor',
    licencia: 'Zawiera informacje sektora publicznego udostępnione na licencji Open Government Licence v3.0.',
    noEncontrada: 'Nie znaleźliśmy tego podmiotu w danych ICO.',
    criterio: 'ICO (Wielka Brytania): przypadki naruszeń zgłaszane przez organizacje brytyjskiemu organowi, publikowane co kwartał na licencji Open Government Licence v3.0. Korzystamy tylko z tych oznaczonych jako incydent cyberbezpieczeństwa i grupujemy je według podmiotu. Nie zawierają opisu ani rodzajów danych.',
  },

  marco: {
    avisoSuspendida: 'Uwaga: gdy to sprawdzaliśmy, ten organ czasowo wstrzymał przyjmowanie skarg. Sprawdź jego stronę.',
    avisoLander: (enlace: string) => `W Niemczech nadzór nad firmami prywatnymi sprawuje organ każdego kraju związkowego: ${enlace}.`,
    listaLander: 'lista organów krajów związkowych',
    idioma: 'Język pisma',
    idiomaAyuda: 'Domyślnie język strony. Zmień go, jeśli podmiot znajduje się w innym kraju.',
    entidad: 'Gdzie znajduje się podmiot?',
    entidadAyuda: 'Od tego zależy, na jakie przepisy powołuje się pismo. Jeśli nie wiesz, pismo powołuje się tylko na RODO, które obowiązuje w całej UE.',
    residencia: 'Gdzie mieszkasz?',
    residenciaAyuda: 'Od tego zależy, do jakiego organu możesz złożyć skargę, jeśli nie odpowiedzą: zawsze możesz to zrobić w swoim kraju, nawet jeśli podmiot jest w innym.',
    noSe: 'Nie wiem',
    elige: 'Wybierz swój kraj',
    ue: 'Unia Europejska',
    eee: 'Europejski Obszar Gospodarczy',
    otros: 'Inne',
    fuera: 'Poza Europą',
    autoridadDe: (enlace: string) => `Skopiuj je do skargi składanej do Twojego organu ochrony danych: ${enlace}. Dołącz swój wniosek i dowód jego wysłania.`,
    tambienIco: (enlace: string) => `Ponieważ podmiot znajduje się w Wielkiej Brytanii, możesz też złożyć skargę do: ${enlace}.`,
    autonomicas: (lista: string) => `Skargę na regionalny lub lokalny podmiot publiczny z Andaluzji, Katalonii lub Kraju Basków składa się do organu tego regionu, a nie do AEPD: ${lista}.`,
    fueraAyuda: 'Jeśli mieszkasz poza Europą, możesz złożyć skargę do organu państwa, w którym znajduje się podmiot, lub państwa, w którym doszło do naruszenia przepisów.',
  },

  blf: {
    volumen: 'Liczba osób',
    subcontratista: 'Za pośrednictwem',
    reivindicada: 'Zgłoszone przez tych, którzy twierdzą, że mają dane; podmiot tego nie potwierdził.',
    sensibles: 'Obejmuje szczególne kategorie danych (art. 9 RODO): zdrowie, poglądy, pochodzenie…',
  },

  requisitos: {
    h2: 'Wymogi niektórych organów',
    intro:
      'Każdy organ ma własną procedurę. Te różnice sprawdziliśmy 20 grudnia 2026 r.; przed złożeniem skargi zawsze sprawdź stronę swojego organu.',
    lista: [
      ['Węgry, Polska i Bułgaria', 'do złożenia skargi przez internet wymagają krajowej identyfikacji lub podpisu elektronicznego. Bez nich trzeba skorzystać z innej drogi, np. poczty tradycyjnej: sprawdź ich stronę.'],
      ['Łotwa, Słowenia, Rumunia i Niemcy', 'nie mają formularza internetowego. Skargę składa się na formularzu do pobrania, pocztą elektroniczną lub tradycyjną albo w pliku PDF.'],
      ['Niemcy', 'nadzór nad firmami prywatnymi sprawuje organ każdego kraju związkowego (Land), a nie organ federalny.'],
      ['Szwecja', 'wymaga, aby najpierw zwrócić się do podmiotu i odczekać miesiąc, tak jak robi to ta strona.'],
      ['Belgia', 'gdy to sprawdzaliśmy, czasowo wstrzymała przyjmowanie skarg.'],
    ],
  },

  traduccion: {
    aviso: 'To tłumaczenie zostało wykonane przy użyciu SI i czeka na sprawdzenie przez rodzimego użytkownika języka.',
    revisar: 'Pomóż je sprawdzić',
    todos: 'Wszystkie języki',
  },
}

export default paginas
