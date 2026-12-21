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
  queHacer: {
    titulo: 'Hvad du kan gøre for hver type oplysning',
    lema: 'Markér de oplysninger, der nævnes i beskeden, og se, hvad du skal gøre først. Vi gemmer ikke dine valg.',
    pregunta: 'Hvilke af dine oplysninger er lækket?',
    despues: 'Vil du spørge organisationen? Find den, og se, om det giver mening at skrive nu.',
    datos: {
      clave: { nombre: 'Adgangskode', primero: 'Skift den på den pågældende tjeneste og alle andre steder, hvor du bruger den.', luego: 'Slå derefter totrinsbekræftelse til.' },
      tarjeta: { nombre: 'Betalingskort', primero: 'Kontakt din bank, og spørg, om kortet skal spærres.', luego: 'Tjek dine betalinger, og gør hurtigst muligt indsigelse mod dem, du ikke kender.' },
      banco: { nombre: 'Bankkonto', primero: 'Fortæl banken, at dit kontonummer er lækket, og tjek bevægelserne.', luego: 'Gør indsigelse hos banken mod dem, du ikke har godkendt.' },
      documento: { nombre: 'Id-dokument eller cpr-nummer', primero: 'Hold øje med aftaler eller lån i dit navn, som du ikke har bedt om.', luego: 'Er en kopi lækket, så spørg politiet, om du bør anmelde det og forny dokumentet. Bruger nogen din identitet, så anmeld det.' },
      salud: { nombre: 'Helbredsoplysninger', primero: 'Vær på vagt over for personer, der nævner dem for at bede om penge eller flere oplysninger.', luego: 'Selv om de kender rigtige detaljer, kan det være svindel.' },
      contacto: { nombre: 'Telefon, e-mail eller adresse', primero: 'Vær på vagt over for opkald og beskeder, der nævner sagen for at få adgangskoder eller betalinger.', luego: 'Gå selv ind på det officielle websted, ikke via et link, du får tilsendt.' },
    },
  },
}

export default casos
