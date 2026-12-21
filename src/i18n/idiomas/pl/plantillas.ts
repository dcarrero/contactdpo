import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'
import { formatoFecha } from '../../comun'

export const locale = 'pl-PL'
export const fecha = (iso: string) => formatoFecha(locale, iso)
const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

/** Blok identyfikacyjny pod podpisem. Dokument i telefon pojawiają się tylko, jeśli zostały wpisane. */
const firma = (d: Datos) =>
  [
    o(d.nombre, 'imię i nazwisko'),
    d.documento.trim() && `Nr dokumentu tożsamości: ${d.documento.trim()}`,
    o(d.correo, 'Twój adres e-mail'),
    d.telefono.trim() && `Telefon: ${d.telefono.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

/** Nazwa podmiotu stoi w mianowniku, po myślniku, żeby nie trzeba było jej odmieniać. */
const destinatario = (d: Datos) =>
  `Do: Inspektor ochrony danych – ${o(d.entidad, 'nazwa podmiotu')}

Szanowni Państwo,`

const contexto = (d: Datos) =>
  d.fechaAviso
    ? ` zgłoszonym dnia ${fecha(d.fechaAviso)} r.`
    : ' dotyczącym Państwa organizacji.'

/**
 * Szablony w języku polskim dla dowolnego państwa UE: powołują się wyłącznie na RODO, bez przepisów krajowych.
 * Terminologia według polskiej wersji rozporządzenia (UE) 2016/679 (EUR-Lex). Do weryfikacji przez osobę
 * znającą prawo ochrony danych.
 */
const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: 'Wniosek w sprawie naruszenia',
    descripcion: 'Których Twoich danych dotyczy naruszenie i co zrobił administrator.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `Wniosek w sprawie naruszenia ochrony danych osobowych – ${o(d.nombre, 'imię i nazwisko')}`,
    cuerpo: (d) => `${destinatario(d)}

zwracam się do Państwa jako osoba, której dane mogły zostać objęte naruszeniem ochrony danych osobowych${contexto(d)}

Na podstawie art. 15, 33 i 34 rozporządzenia (UE) 2016/679 (RODO) wnoszę o udzielenie mi na piśmie, w terminie miesiąca, informacji:

1. Kiedy doszło do naruszenia, na czym polegało i kiedy Państwo je stwierdzili.
2. Czy naruszenie dotyczy moich danych osobowych, a jeśli tak – których konkretnie danych.
3. Czy wśród nich znajdują się dane logowania, a jeśli tak – w jaki sposób zabezpieczone były hasła.
4. W jakim dniu zgłosili Państwo naruszenie organowi nadzorczemu i pod jaką sygnaturą, jeśli została nadana.
5. Jakie są możliwe konsekwencje naruszenia dla mnie i co zalecają mi Państwo zrobić, aby się chronić.
6. Jakie środki podjęto w celu zaradzenia naruszeniu i zmniejszenia ryzyka kradzieży tożsamości, oszustwa lub phishingu.
7. Czy dane logowania lub identyfikatory, których dotyczy naruszenie, zostały zablokowane lub zmienione.
8. Ponadto wnoszę o przekazanie kopii moich danych osobowych, które Państwo przetwarzają, zgodnie z art. 15 ust. 3 RODO.

Zastrzegam sobie prawo do wniesienia skargi do organu nadzorczego oraz do dochodzenia odszkodowania, które może mi przysługiwać na podstawie art. 82 RODO.

Mogą mnie Państwo zidentyfikować po tym adresie e-mail, którego używam w kontaktach z Państwem. Jeśli do odnalezienia moich danych potrzebują Państwo dodatkowych informacji, proszę o wskazanie, jakich.

Z poważaniem
${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: 'Prawo dostępu',
    descripcion: 'Kopia Twoich danych, cel ich wykorzystania i komu są udostępniane.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Wniosek o dostęp do danych (art. 15 RODO) – ${o(d.nombre, 'imię i nazwisko')}`,
    cuerpo: (d) => `${destinatario(d)}

na podstawie art. 15 rozporządzenia (UE) 2016/679 (RODO) wnoszę o nieodpłatne przekazanie mi, w terminie miesiąca:

1. Potwierdzenia, czy przetwarzają Państwo dane osobowe, które mnie dotyczą.
2. Kopii tych danych.
3. Informacji o celach przetwarzania i kategoriach przetwarzanych danych.
4. Informacji o odbiorcach, którym dane zostały lub zostaną ujawnione, w szczególności o odbiorcach poza Unią Europejską.
5. Informacji o planowanym okresie przechowywania danych, a gdy nie jest to możliwe – o kryteriach ustalania tego okresu.
6. Informacji o źródle danych, jeśli nie zostały zebrane ode mnie.
7. Informacji o zautomatyzowanym podejmowaniu decyzji, w tym o profilowaniu, oraz o zasadach ich podejmowania.

Mogą mnie Państwo zidentyfikować po tym adresie e-mail. Jeśli potrzebują Państwo dodatkowych informacji, proszę o wskazanie, jakich.

Z poważaniem
${firma(d)}`,
  },
  {
    tipo: 'supresion',
    grupo: 'inicial',
    titulo: 'Prawo do usunięcia danych',
    descripcion: 'Żądanie usunięcia Twoich danych, jeśli nie ma już podstaw do ich przechowywania.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Żądanie usunięcia danych (art. 17 RODO) – ${o(d.nombre, 'imię i nazwisko')}`,
    cuerpo: (d) => `${destinatario(d)}

na podstawie art. 17 rozporządzenia (UE) 2016/679 (RODO) żądam usunięcia dotyczących mnie danych osobowych, które Państwo przetwarzają, z wyjątkiem danych, których przechowywanie nakazują Państwu przepisy prawa. W takim przypadku proszę o wskazanie, które dane są przechowywane, jaki przepis tego wymaga i przez jaki okres.

Proszę również o poinformowanie o usunięciu danych odbiorców, którym moje dane zostały ujawnione, zgodnie z art. 19 RODO, oraz o pisemne potwierdzenie usunięcia w terminie miesiąca.

Z poważaniem
${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    grupo: 'seguimiento',
    titulo: 'Przypomnienie',
    descripcion: 'Od Twojego wniosku minął miesiąc, a odpowiedź nie nadeszła.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `Brak odpowiedzi na wniosek w terminie – ${o(d.nombre, 'imię i nazwisko')}`,
    cuerpo: (d) => `${destinatario(d)}

dnia ${d.fechaSolicitud ? `${fecha(d.fechaSolicitud)} r.` : '[data Twojego wniosku]'} wysłano do Państwa mój wniosek dotyczący moich danych osobowych, który do dziś pozostaje bez odpowiedzi.

Zgodnie z art. 12 ust. 3 rozporządzenia (UE) 2016/679 (RODO) mają Państwo obowiązek udzielić odpowiedzi w terminie miesiąca. Termin ten może zostać przedłużony o kolejne dwa miesiące tylko wtedy, gdy jest to uzasadnione i poinformują mnie Państwo o tym w ciągu pierwszego miesiąca.

Proszę o udzielenie odpowiedzi niezwłocznie. W przeciwnym razie wniosę skargę do organu nadzorczego.

Z poważaniem
${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    grupo: 'seguimiento',
    titulo: 'Skarga do organu nadzorczego',
    descripcion: 'Tekst dla organu nadzorczego, jeśli nadal nie odpowiadają lub odpowiedź jest niewystarczająca.',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => 'Skarga: brak realizacji praw osoby, której dane dotyczą',
    cuerpo: (d) => `Na podstawie art. 77 rozporządzenia (UE) 2016/679 (RODO) wnoszę skargę na administratora: ${o(d.entidad, 'nazwa podmiotu')}.

Stan faktyczny:

${numerar([
  d.brecha && `${d.fechaAviso ? `Dnia ${fecha(d.fechaAviso)} r. administrator poinformował o naruszeniu` : 'U administratora doszło do naruszenia'} ochrony danych, które może dotyczyć moich danych osobowych.`,
  `Dnia ${d.fechaSolicitud ? `${fecha(d.fechaSolicitud)} r.` : '[data Twojego wniosku]'} skierowano do inspektora ochrony danych administratora mój wniosek o realizację praw na podstawie art. 15–22 RODO.`,
  !d.plazoVigente && `Upłynął miesięczny termin określony w art. 12 ust. 3 RODO, a wniosek nie doczekał się pełnej odpowiedzi.`,
])}

${d.brecha ? `Wnoszę o zobowiązanie administratora do rozpatrzenia mojego wniosku oraz o zbadanie, czy wypełnił on swoje obowiązki w zakresie bezpieczeństwa danych i zgłaszania naruszeń (art. 32, 33 i 34 RODO).` : `Wnoszę o zobowiązanie administratora do rozpatrzenia mojego wniosku.`}

W załączeniu przekazuję kopię mojego wniosku oraz, w stosownych przypadkach, otrzymanej odpowiedzi.

${o(d.nombre, 'imię i nazwisko')}`,
  },
]

export default plantillas
