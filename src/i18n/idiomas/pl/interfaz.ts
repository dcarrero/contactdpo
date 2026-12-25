/** Textos de la interfaz: menús, portada, ficha, formulario… */
import { formatoFecha } from '../../comun'
import type { Interfaz } from '../es/interfaz'
import plantillas, { fecha, locale } from './plantillas'

const pl: Interfaz = {
  codigo: 'pl',
  nombre: 'Polski',
  locale,
  fecha,
  fechaCorta: (iso: string) => formatoFecha(locale, iso, 'corta'),
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  /** Qué hace la web, en este idioma; la marca (ContactDPO) es la misma en todos. */
  descriptor: 'Wnioski do IOD',
  saltar: 'Przejdź do treści',
  inicio: 'strona główna',
  idioma: 'Język',
  nav: { menu: 'Menu', ayuda: 'Pomoc', escribir: 'Napisz do IOD', como: 'Jak to działa', avisar: 'Gdzie zgłosić', privacidad: 'Prywatność' },
  pie: {
    lema: 'Za darmo, bez rejestracji i bez zapisywania tego, co wpisujesz.',
    fuentes: 'Źródła informacji o naruszeniach',
    aviso: 'Przed wysłaniem skargi upewnij się, że możesz ją złożyć w swojej sprawie. Ta strona nie udziela porad prawnych i nie zaleca wysyłania pism: podpowiada tylko, co możesz zrobić, jeśli Cię to dotyczy.',
  },

  portada: {
    titulo: 'ContactDPO: zapytaj, co się stało z Twoimi wyciekniętymi danymi',
    antetitulo: 'Za darmo · Bez rejestracji · Bez zapisywania Twoich danych',
    lema: 'Zapytaj tego, kto dopuścił do wycieku Twoich danych, co się z nimi stało.',
    entradilla:
      'Wyszukaj podmiot, wpisz swoje dane, a my przygotujemy pismo do jego inspektora ochrony danych z powołaniem na przepisy. Wysyłasz je samodzielnie, ze swojej poczty.',
    buscar: 'Firma lub instytucja',
    buscarAyuda: (total: string, conBrechasEs: boolean, conBonjour: boolean) =>
      `Wśród ${total} naruszeń z własnych źródeł, od firm i z mediów, z ${conBrechasEs ? 'brechas.es, ' : ''}${conBonjour ? 'Bonjour la fuite, ' : ''}Have I Been Pwned i brytyjskiego ICO. To, co wpisujesz, nie opuszcza Twojej przeglądarki.`,
    sinResultados: 'Nie znaleźliśmy tego podmiotu. Mimo to możesz napisać do jego IOD, korzystając z ogólnego szablonu.',
    escribirSinBrecha: 'Napisz do dowolnego podmiotu',
    resultados: (n: number) => {
      if (!n) return 'Brak wyników'
      const reszta10 = n % 10
      const reszta100 = n % 100
      const slowo = n === 1 ? 'wynik' : reszta10 >= 2 && reszta10 <= 4 && (reszta100 < 12 || reszta100 > 14) ? 'wyniki' : 'wyników'
      return `${n} ${slowo}`
    },
    conDpd: 'Z adresem e-mail IOD',
    recientes: 'Najnowsze naruszenia',
    noEsta: 'Nie ma Twojego? Napisz do dowolnego podmiotu →',
  },

  pasos: {
    titulo: 'Jak to działa',
    lista: [
      { t: 'Wyszukaj podmiot', d: 'Firmę lub instytucję, u której doszło do naruszenia albo która ma Twoje dane.' },
      { t: 'Wybierz i uzupełnij', d: 'Wniosek w sprawie naruszenia, dostęp, usunięcie lub przypomnienie. Pismo widzisz na bieżąco.' },
      { t: 'Wyślij samodzielnie', d: 'Otworzy się w Twojej poczcie, już zaadresowane do IOD. Mają miesiąc na odpowiedź.' },
    ],
  },

  ficha: {
    titulo: (entidad: string) => `${entidad}: naruszenie ochrony danych – zapytaj IOD`,
    descripcion: (entidad: string, f: string) =>
      `${entidad}: co wiadomo o naruszeniu ochrony danych z ${fecha(f)} r. i jak zapytać inspektora ochrony danych, czy dotyczy ono Ciebie.`,
    volver: 'Wyszukaj inny podmiot',
    antetitulo: 'Naruszenie ochrony danych',
    aviso: 'Zgłoszenie',
    publicada: 'Opublikowano',
    incidente: 'Incydent',
    cuentas: 'Konta, których dotyczy',
    riesgo: 'Ryzyko',
    riesgos: { 'muy-alto': 'Bardzo wysokie', alto: 'Wysokie', medio: 'Średnie', bajo: 'Niskie' },
    dpd: 'IOD',
    dpdOk: 'Adres sprawdzony',
    dpdFuente: 'Adres podany przez brechas.es',
    dpdNo: 'Adres do ustalenia',
    dpdDerechos: 'E-mail do realizacji praw',
    dpdPostal: 'Tylko pocztą tradycyjną',
    pendiente: 'Zakres do potwierdzenia: podmiot nie wyjaśnił jeszcze, których danych dotyczy naruszenie.',
    esperar: 'Na razie nie ma sensu wysyłać pisma w sprawie naruszenia: podmiot może jeszcze nie wiedzieć, czy dotyczy ono Twoich danych. Poczekaj, aż to wyjaśni lub Cię powiadomi.',
    noVerificada: 'Have I Been Pwned nie zdołał zweryfikować tego naruszenia.',
    quePaso: 'Co się stało',
    cronologia: 'Przebieg zdarzeń',
    datos: 'Których danych dotyczy',
    respuesta: 'Co zrobił podmiot',
    consejo: 'Co możesz zrobić',
    fuentes: 'Źródła',
    fichaDe: 'Karta w serwisie',
    avisoEntidad: 'Zawiadomienie organizacji skierowane do osób poszkodowanych, bez publicznego linku, przytoczone przez',
    textoEn: (idioma: string) => `Tekst w języku: ${idioma}, w brzmieniu opublikowanym przez źródło.`,
    /** Fichas escritas por nosotros. */
    textoPropio: (idioma: string, revisado: string) => `Tekst w języku: ${idioma}, napisany przez ContactDPO na podstawie podanych źródeł. Ostatnia weryfikacja: ${revisado}.`,
    textoGenerado: (idioma: string, fuente: string) => `Tekst w języku: ${idioma}, wygenerowany przez ContactDPO na podstawie faktów zebranych przez ${fuente}.`,
  },

  escribir: {
    titulo: 'Napisz do IOD dowolnego podmiotu',
    descripcion:
      'Szablony do korzystania z praw w zakresie ochrony danych wobec dowolnej firmy lub instytucji, nawet jeśli nie ma jej w naszym rejestrze naruszeń.',
    antetitulo: 'Twoje prawa',
    entradilla:
      'Nawet jeśli nie doszło do naruszenia, masz prawo wiedzieć, jakie Twoje dane przechowuje firma lub instytucja i w jakim celu ich używa, a także zażądać ich usunięcia.',
  },

  generador: {
    titulo: 'Przygotuj pismo',
    privacidad: 'To, co wpisujesz, nie opuszcza Twojej przeglądarki: wiadomość otwiera się w Twoim programie pocztowym.',
    paso1: 'O co chcesz poprosić?',
    grupos: { inicial: 'Pierwszy wniosek', seguimiento: 'Jeśli nie odpowiedzieli' },
    paso2: 'Do kogo?',
    paso2Autoridad: 'Na kogo składasz skargę?',
    paso3: 'Twoje dane',
    paso3Ayuda: 'Dzięki nim podmiot Cię zidentyfikuje. Nie są nigdzie zapisywane.',
    paso4: 'Sprawdź i wyślij',
    obligatorio: 'wymagane',
    paraEnviar: 'aby wysłać pocztą e-mail',
    campos: {
      nombre: 'Imię i nazwisko',
      correo: 'Twój adres e-mail',
      documento: 'Numer dokumentu tożsamości',
      telefono: 'Telefon',
      entidad: 'Podmiot',
      fechaAviso: 'Data zawiadomienia o naruszeniu',
      fechaSolicitud: 'Data wysłania wniosku',
    },
    ejemplos: { nombre: 'Imię Nazwisko', correo: 'ty@poczta.pl', dpd: 'iod@firma.pl', documento: '', telefono: '600 000 000' },
    cambiarEntidad: 'Zmień podmiot',
    correoDpd: 'Adres e-mail IOD',
    dpdComprobado: (enlace: string) => `Sprawdzono w ${enlace}. Upewnij się, że jest nadal aktualny.`,
    dpdPolitica: 'jego polityce prywatności',
    dpdDeBrechas: 'Podany na karcie brechas.es. Sprawdź go w polityce prywatności podmiotu.',
    dpdAyuda: 'Znajdziesz go w polityce prywatności na stronie podmiotu. Często zaczyna się od „iod”, „dpo”, „rodo” lub „daneosobowe”.',
    derechosAyuda: 'To adres, który podmiot podaje do realizacji praw, a nie adres jego IOD.',
    postalTitulo: 'Adres pocztowy IOD',
    postalAyuda: 'Nie znaleźliśmy adresu e-mail IOD. Wydrukuj pismo, podpisz je i wyślij listem poleconym. Zachowaj potwierdzenie nadania.',
    buscarDpd: 'Wyszukaj politykę prywatności',
    buscarDpdConsulta: (entidad: string) => `${entidad} polityka prywatności inspektor ochrony danych`,
    otraPestana: '(otwiera się w nowej karcie)',
    errorCorreo: 'To nie wygląda na prawidłowy adres e-mail. Sprawdź, czy zawiera @ i domenę.',
    errorDocumento: 'Litera nie pasuje do numeru. Sprawdź go.',
    ayudaCorreo: 'Ten sam, pod którym zna Cię podmiot: dzięki temu może Cię odnaleźć bez proszenia o dokument tożsamości.',
    ayudaDocumento: 'Tylko jeśli podmiot nie może Cię zidentyfikować w inny sposób. Nie wysyłaj kopii dokumentu, jeśli nie poproszą o nią z uzasadnionego powodu.',
    opcionales: 'Dodaj numer dokumentu lub telefon',
    opcional: '(opcjonalnie)',
    para: 'Do',
    asunto: 'Temat',
    mensaje: 'Wiadomość',
    sinDpd: '[adres e-mail IOD]',
    abrirCorreo: 'Otwórz w mojej poczcie',
    copiar: 'Kopiuj',
    copiarDpd: 'Kopiuj adres e-mail IOD',
    copiarAsunto: 'Kopiuj temat',
    copiarMensaje: 'Kopiuj wiadomość',
    copiado: 'Skopiowano',
    largo: 'Wiadomość jest za długa dla Twojego programu pocztowego. Przy otwieraniu kopiujemy tekst: wklej go w treść wiadomości.',
    sinCorreo: 'Poczta się nie otwiera albo tekst jest ucięty? Skopiuj adresata, temat i wiadomość i wklej je do nowego e-maila.',
    sinJs: 'Wyszukiwarka i formularz wymagają JavaScriptu, ponieważ pismo powstaje w Twojej przeglądarce.',
    falta: (cosas: string[]) => `Brakuje: ${cosas.join(', ').replace(/, ([^,]*)$/, ' i $1')}.`,
    faltas: {
      entidad: 'nazwy podmiotu',
      dpd: 'adresu e-mail IOD',
      nombre: 'imienia i nazwiska',
      correo: 'Twojego adresu e-mail',
      fechaSolicitud: 'daty Twojego wniosku',
    },
    plazoVigente: (hasta: string) => `Od Twojego wniosku nie minął jeszcze miesiąc. Poczekaj do końca terminu, chyba że masz już niewystarczającą odpowiedź. Ostatni dzień terminu: ${hasta}.`,
    listoEnviar: 'Gotowe do wysłania.',
    listoCopiar: 'Gotowe do skopiowania.',
    listoImprimir: 'Gotowe do wydrukowania i wysłania pocztą.',
    autoridad: (enlace: string) => `Skopiuj je i wklej do skargi składanej do: ${enlace}. Dołącz swój wniosek i dowód jego wysłania.`,
    autoridadGenerica: 'Skopiuj je i złóż do organu ochrony danych w swoim kraju.',
    autoridadesUe: 'Lista organów ochrony danych w UE',
    plazo: 'Mają miesiąc na odpowiedź.',
    plazoTexto: 'Zachowaj kopię wysłanej wiadomości: będzie potrzebna, jeśli złożysz skargę do organu nadzorczego.',
    imprimir: 'Drukuj lub zapisz jako PDF',
    recordar: 'Przypomnij mi za miesiąc',
    recordarAyuda: 'Pobiera wydarzenie do Twojego kalendarza. Zawiera tylko nazwę podmiotu i link do tej strony.',
    recordarTitulo: (entidad: string) => `Sprawdzić odpowiedź na mój wniosek (${entidad || 'podmiot'})`,
    recordarTexto: 'Jeśli nie odpowiedzieli, wyślij przypomnienie lub złóż skargę do organu nadzorczego:',
    recordarArchivo: 'przypomnienie-iod.ics',
    impresoFecha: 'Data',
    textoEscrito: 'Treść pisma',
  },

  privacidad: {
    titulo: 'Prywatność',
    descripcion: 'Jakie dane przetwarza ta strona: żadnych z tych, które wpisujesz.',
    h1: 'Nie zapisujemy tego, co wpisujesz',
    entradilla:
      'Ta strona to zbiór statycznych stron. Szablony są wypełniane w Twojej przeglądarce i nie są wysyłane na żaden nasz serwer.',
    h2a: 'Co dzieje się z Twoimi danymi',
    puntos: [
      'Przycisk „Otwórz w mojej poczcie” przekazuje tekst do Twojego programu pocztowego. To Ty decydujesz, czy go wysłać.',
      'Nie ma kont, wysyłanych formularzy ani bazy danych.',
      'Nie używamy plików cookie i nie zapisujemy niczego w Twojej przeglądarce.',
      'Liczymy odwiedziny za pomocą Cloudflare Web Analytics, bez plików cookie i bez profili. To jedyny skrypt strony trzeciej. Czcionki są serwowane z tej samej strony.',
      'Wyszukiwarka pobiera indeks naruszeń i filtruje go na Twoim urządzeniu: to, co wpisujesz, go nie opuszcza.',
      'Przypomnienie w kalendarzu powstaje w Twojej przeglądarce i zawiera tylko nazwę podmiotu oraz link do strony.',
    ],
    h2b: 'Co jest rejestrowane',
    parrafos: [
      'Aby dostarczyć Ci strony i chronić je przed atakami, Twój adres IP i inne dane techniczne żądania przechodzą przez Cloudflare, który hostuje i rozpowszechnia witrynę. Nie zapisujemy, kto odwiedza witrynę. Cloudflare może przechowywać te dane przez ograniczony czas, zgodnie ze swoją polityką prywatności.',
      'Aby wiedzieć, które strony są odwiedzane, używamy Cloudflare Web Analytics: skryptu, który wysyła oglądaną stronę, witrynę, z której przychodzisz, oraz dane techniczne, takie jak przeglądarka i czas ładowania. Nie używa plików cookie, niczego nie zapisuje w Twojej przeglądarce i nie wysyła tego, co wpisujesz. Cloudflare podaje, że nie przechowuje adresu IP. Jeśli go zablokujesz, witryna działa tak samo. Podstawą prawną jest prawnie uzasadniony interes polegający na poznaniu, które strony są przydatne (art. 6 ust. 1 lit. f RODO).',
      'Twoja przeglądarka może proponować autouzupełnianie imienia lub adresu e-mail: to jej funkcja, a te dane pozostają na Twoim urządzeniu.',
      'Linki do źródeł na stronie każdego naruszenia mogą zawierać „?ref=contactdpo.com”: informuje to serwis, że wizyta pochodzi z tej strony, ale nie, która podstrona była oglądana ani kto ją oglądał.',
    ],
    h2c: 'Administrator i Twoje prawa',
    responsable: 'Administrator tej strony:',
    derechos: [
      'Podstawą prawną jest prawnie uzasadniony interes polegający na udostępnianiu strony i dbaniu o jej bezpieczeństwo (art. 6 ust. 1 lit. f RODO). Cloudflare to firma ze Stanów Zjednoczonych, dlatego dane te mogą być przetwarzane poza Europejskim Obszarem Gospodarczym, z zachowaniem gwarancji wymaganych przez RODO.',
      'Możesz skorzystać z prawa dostępu, usunięcia, sprzeciwu i pozostałych praw wynikających z RODO, pisząc do administratora, a także złożyć skargę do swojego organu ochrony danych. Ponieważ nie zapisujemy tego, co wpisujesz, zwykle nie mamy danych, które Cię identyfikują.',
      'Karty naruszeń zawierają publiczne informacje o podmiotach. Jeśli znajdziesz w nich swoje dane osobowe, napisz do nas, a to sprawdzimy.',
      'Jeśli do nas napiszesz, użyjemy Twojego adresu e-mail i podanych informacji tylko po to, by odpowiedzieć i zająć się Twoją sprawą.',
    ],
  },

  como: {
    titulo: 'Jak złożyć wniosek do IOD po naruszeniu ochrony danych',
    descripcion:
      'Kim jest inspektor ochrony danych, o co możesz go poprosić po naruszeniu, ile ma czasu na odpowiedź i co zrobić, jeśli nie odpowie.',
    h1: 'Jak złożyć wniosek do IOD po naruszeniu',
    entradilla:
      'Jeśli podmiot utracił kontrolę nad Twoimi danymi, masz prawo wiedzieć, co się z nimi stało. Ogólne rozporządzenie o ochronie danych (RODO) obowiązuje tak samo w całej Unii Europejskiej.',
    quien: 'Kim jest IOD?',
    quienTexto:
      'Inspektor ochrony danych (IOD) monitoruje, jak podmiot przetwarza dane osobowe, i jest punktem kontaktowym dla osób, które korzystają ze swoich praw. Organy publiczne i wiele firm ma obowiązek go wyznaczyć i opublikować jego dane kontaktowe (art. 37–39 RODO). Zwykle znajdziesz je w polityce prywatności.',
    que: 'O co możesz poprosić',
    queLista: [
      ['Dostęp', ' (art. 15): kopia Twoich danych, cel ich wykorzystania i komu są udostępniane.'],
      ['Informacje o naruszeniu', ': czy Cię dotyczy, których danych i jakie środki podjęto. Jeśli naruszenie powoduje wysokie ryzyko, muszą Cię o nim zawiadomić (art. 34).'],
      ['Usunięcie', ' (art. 17): usunięcie Twoich danych, jeśli nie ma już podstaw do ich przechowywania.'],
    ],
    plazos: 'Terminy',
    plazosTexto:
      'Podmiot musi odpowiedzieć w ciągu miesiąca. Może przedłużyć ten termin o kolejne dwa miesiące, jeśli to uzasadni i poinformuje Cię o tym w ciągu pierwszego miesiąca (art. 12 ust. 3). Odpowiedź jest bezpłatna.',
    noContesta: 'Jeśli nie odpowiada',
    noContestaTexto:
      'Wyślij przypomnienie, a jeśli nadal nie będzie odpowiedzi, złóż skargę do organu nadzorczego w swoim kraju (art. 77). Dołącz swój wniosek i dowód jego wysłania.',
    autoridadPais: 'W Hiszpanii jest to',
    boton: 'Wyszukaj podmiot',
  },

  noEncontrada: { titulo: 'Nie znaleziono strony', h1: 'Ta strona nie istnieje', volver: 'Wróć do wyszukiwarki' },
}

export default pl
