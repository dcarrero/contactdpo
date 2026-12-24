import type { Guias } from '../es/guias'

const guias: Guias = {
  guias: {
    titulo: 'Poradniki',
    lema: 'Krótkie odpowiedzi na to, co po wycieku danych niepokoi najbardziej.',
    todas: 'Wszystkie poradniki',
    otras: 'Inne poradniki',
    fuentes: 'Na czym się opieramy',
    lista: {
      documento: {
        ruta: 'wyciekl-moj-dokument-tozsamosci',
        titulo: 'Wyciekł mój dokument tożsamości: co robić',
        lema: 'Mając kopię dokumentu, łatwiej się pod Ciebie podszyć niż mając sam numer. Oto na co uważać.',
        partes: [
          { t: 'Dowiedz się, co wyciekło', p: ['Zapytaj organizację, czy wyciekł sam numer, czy też zdjęcie lub kopia dokumentu.'] },
          { t: 'Obserwuj, co dzieje się w Twoim imieniu', p: ['Sprawdzaj swoje konta i uważaj na listy, rachunki lub wezwania do zapłaty, których nie rozpoznajesz.', 'Poproś biura informacji kredytowej i rejestry dłużników w swoim kraju o dane na Twój temat. Pierwsza kopia jest bezpłatna.'] },
          { t: 'Jeśli ktoś już użył Twojej tożsamości', p: ['Zgłoś to na policję i zachowaj kopię zgłoszenia.', 'Wyślij ją firmie, w której zawarto umowę w Twoim imieniu, i poproś o jej unieważnienie oraz usunięcie długu.'] },
          { t: 'Kiedy go wymienić', p: ['Jeśli wyciekła kopia, zapytaj policję lub urząd, który go wydaje, czy trzeba go wymienić. W niektórych krajach numer po wymianie się nie zmienia.'] },
        ],
      },
      banco: {
        ruta: 'maja-moj-numer-konta',
        titulo: 'Mają mój numer konta: co mogą zrobić',
        lema: 'Mogą próbować pobierać pieniądze przez polecenie zapłaty albo podszyć się pod Twój bank.',
        partes: [
          { t: 'Na początek', p: ['Zawiadom bank i często sprawdzaj operacje, także te na małe kwoty.', 'Zapytaj, czy możesz ograniczyć, które firmy mogą korzystać z polecenia zapłaty.'] },
          { t: 'Jeśli widzisz obciążenie bez Twojej zgody', p: ['Zgłoś je bankowi, gdy tylko je zauważysz: maksymalny termin to trzynaście miesięcy.', 'Bank musi oddać pieniądze najpóźniej do końca następnego dnia roboczego. Może to opóźnić tylko wtedy, gdy ma podstawy podejrzewać, że to Ty dopuszczasz się oszustwa.', 'Polecenie zapłaty w euro, na które była Twoja zgoda, można zwrócić przez osiem tygodni. W przypadku innych walut zapytaj bank.'] },
          { t: 'Uważaj na telefon z „banku”', p: ['Kto ma Twoje imię, nazwisko i numer konta, może udawać, że dzwoni z banku. Nie podawaj kodów ani haseł i nie przelewaj pieniędzy na „bezpieczne konto”.', 'Rozłącz się i samodzielnie zadzwoń pod numer podany na karcie.'] },
        ],
      },
      clave: {
        ruta: 'wycieklo-moje-haslo',
        titulo: 'Wyciekło moje hasło: które zmienić najpierw',
        lema: 'Zagrożone jest nie tylko to konto, ale wszystkie z tym samym hasłem.',
        partes: [
          { t: 'Zmień najpierw te', p: ['Hasło do usługi, której dotyczy wyciek, i do poczty, bo przez nią odzyskuje się pozostałe.', 'Potem bank, sklepy z zapisaną kartą i media społecznościowe, jeśli hasło było tam takie samo lub podobne.'] },
          { t: 'Usuń tych, którzy już weszli', p: ['Wyloguj inne urządzenia. W poczcie sprawdź, czy nikt nie zmienił danych do odzyskiwania konta ani nie dodał przekierowania.'] },
          { t: 'Nawet jeśli było zaszyfrowane', p: ['Zaszyfrowane hasła czasem da się złamać, zwłaszcza krótkie lub popularne. Zmień je mimo to.'] },
          { t: 'Włącz weryfikację dwuetapową', p: ['Osobie, która ma Twoje hasło, zabraknie wtedy drugiego kroku. Zwykle znajdziesz to w ustawieniach bezpieczeństwa konta.'] },
          { t: 'Inne hasło do każdej strony', p: ['Menedżer haseł tworzy je i zapamiętuje za Ciebie.'] },
        ],
      },
      mensajes: {
        ruta: 'jak-rozpoznac-falszywa-wiadomosc',
        titulo: 'Jak rozpoznać fałszywą wiadomość po wycieku',
        lema: 'Z Twoimi prawdziwymi danymi oszustwo wygląda dużo bardziej wiarygodnie.',
        partes: [
          { t: 'Sygnały ostrzegawcze', p: ['Pogania Cię lub straszy.', 'Prosi o hasło, kod lub płatność.', 'Chce, by otworzyć link albo coś zainstalować.', 'Używa Twoich danych, żeby wzbudzić zaufanie. To, że ktoś je zna, nie dowodzi, kim jest.'] },
          { t: 'Jak to sprawdzić', p: ['Nie odpowiadaj i nie używaj linku. Wejdź samodzielnie na oficjalną stronę lub zadzwoń pod numer, który już znasz.', 'Organizacja może naprawdę napisać do Ciebie e-mail, ale nie potrzebuje do tego Twojego hasła.'] },
          { t: 'Jeśli link został już kliknięty lub dane podane', p: ['Jeśli coś zostało zainstalowane, odłącz urządzenie od internetu, nie loguj się na nim do swoich kont i poproś o pomoc.', 'Jeśli podano dane karty lub kod, jak najszybciej zadzwoń do banku.', 'Jeśli wpisano hasło, zmień je wszędzie, gdzie go używasz, z zaufanego urządzenia.', 'Zachowaj wiadomość i ją zgłoś.'] },
        ],
      },
      preguntar: {
        ruta: 'jak-zapytac-firme-o-swoje-dane',
        titulo: 'Jak zapytać firmę o swoje dane',
        lema: 'Masz prawo wiedzieć, jakie dane o Tobie ma, a firma musi Cię zawiadomić, jeśli wyciek oznacza dla Ciebie wysokie ryzyko. Pytanie jest bezpłatne.',
        partes: [
          { t: 'Do kogo napisać', p: ['Do inspektora ochrony danych, jeśli organizacja go ma. Jego e-mail jest zwykle w polityce prywatności. Jeśli go nie znajdziesz, napisz do obsługi klienta.'] },
          { t: 'O co zapytać', p: ['Czy wyciek dotyczy Twoich danych i których.', 'Co się stało, od kiedy i co zrobiono, aby to naprawić.', 'O kopię danych na Twój temat i o to, komu je udostępniono.'] },
          { t: 'Jak to zrobić', p: ['Napisz z adresu e-mail, pod którym Cię znają, i zachowaj kopię. Nie wysyłaj dokumentu tożsamości, jeśli nie poproszą o niego z podaniem powodu.'] },
          { t: 'Ile mają czasu', p: ['Miesiąc. W złożonej sprawie mogą go przedłużyć o kolejne dwa, ale muszą Cię o tym zawiadomić w pierwszym miesiącu.', 'Jeśli nie odpowiedzą albo odpowiedź Cię nie przekona, możesz złożyć skargę do organu ochrony danych.'] },
        ],
      },
      dinero: {
        ruta: 'zadaja-pieniedzy-lub-oferuja-odszkodowanie',
        titulo: 'Żądają pieniędzy lub oferują mi odszkodowanie',
        lema: 'Po wycieku może się zdarzyć jedno i drugie. Zachowaj ostrożność: często to oszustwo.',
        partes: [
          { t: 'Jeśli grożą opublikowaniem Twoich danych', p: ['Nie płać i nie odpowiadaj: zapłata nie gwarantuje usunięcia danych i może wywołać kolejne żądania.', 'Zachowaj wiadomości i zgłoś sprawę na policję.'] },
          { t: 'Jeśli oferują Ci odszkodowanie', p: ['Uważaj, jeśli to nie Ty o nie występujesz, jeśli w wiadomości jest link albo jeśli chcą hasła lub zapłaty z góry.', 'Sprawdź to na oficjalnej stronie organizacji, bez używania linku z wiadomości.'] },
          { t: 'Kiedy naprawdę można go żądać', p: ['Prawo o ochronie danych daje Ci prawo do odszkodowania, jeśli organizacja je naruszyła i spowodowało to u Ciebie szkodę majątkową lub niemajątkową.', 'Sam wyciek nie wystarczy: trzeba wykazać szkodę. Uzasadniona obawa przed niewłaściwym użyciem Twoich danych może się liczyć.', 'Żąda się go od organizacji lub w sądzie. Organ ochrony danych może nakładać kary, ale zwykle nie przyznaje odszkodowań. Zachowaj rachunki, zgłoszenia i wiadomości i najpierw poradź się prawnika lub organizacji konsumenckiej.'] },
        ],
      },
    },
  },
  meses: {
    titulo: 'Miesiąc w danych',
    lema: 'Podsumowanie każdego miesiąca na podstawie zebranych przez nas spraw.',
    casos: 'Sprawy w tym miesiącu',
    anterior: 'Poprzedni miesiąc: {x}',
    destacados: 'Sprawy o najwyższym ryzyku',
    nota: 'Liczby mogą się nieco zmienić, jeśli później wyjdą na jaw sprawy z tego miesiąca.',
    base: 'Sprawy z tego miesiąca, w których znany jest rodzaj danych: {x}.',
    otros: 'Inne miesiące',
  },
}

export default guias
