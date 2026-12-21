import type { Casos } from '../es/casos'

const casos: Casos = {
  proveedores: {
    titulo: 'Angrebne leverandører',
    lema: 'Nogle gange rammer angrebet ikke den virksomhed, du kender, men en anden, der arbejder for den.',
    de: 'Berørt via {x}',
    texto: 'Hvis du har haft med en af disse organisationer at gøre, kan dine oplysninger være lækket fra {x}, selv om navnet ikke siger dig noget. Der kan være tale om mere end ét angreb.',
    quien: 'Hvem skal du skrive til? Som regel den organisation, du havde kontakt med: Det er den, der valgte tjenesten, og den, der skal svare dig.',
    ficha: 'Side om {x}',
    otros: 'Andre leverandører',
  },
  estados: {
    estado: 'Status',
    confirmada: 'Bekræftet',
    pendiente: 'Ikke bekræftet endnu',
    anunciada: 'Hævdet af angriberen',
    todos: 'Alle statusser',
    nota: '“Bekræftet” betyder, at organisationen, en myndighed, pressen eller det oprindelige register oplyser det. “Hævdet af angriberen” betyder, at organisationen ikke har bekræftet det.',
  },
  consulta: {
    titulo: 'Giver det mening at skrive nu?',
    ayuda: 'Tre spørgsmål, der kan hjælpe dig. Vi gemmer ikke dine svar.',
    p1: 'Er eller har du været kunde, bruger eller ansat hos organisationen?',
    p2: 'Har den underrettet dig eller bekræftet, hvilke oplysninger der er berørt?',
    p3: 'Har du allerede skrevet til den?',
    si: 'Ja',
    no: 'Nej',
    inicio: 'Svar, så foreslår vi næste skridt. Beslutningen er din.',
    ajeno: 'Hvis du aldrig har haft med organisationen at gøre, er du måske ikke berørt. Har du fået en besked, så tjek først, at den er ægte.',
    puedes: 'Du kan spørge, om du er berørt, og hvilke oplysninger det gælder. Læs brevet grundigt, før du sender det.',
    escrito: 'Hvis der er gået en måned uden svar, kan du sende en påmindelse eller gå til datatilsynet.',
  },
}

export default casos
