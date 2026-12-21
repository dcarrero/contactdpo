import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'
import { formatoFecha } from '../../comun'

export const locale = 'da-DK'
export const fecha = (iso: string) => formatoFecha(locale, iso)
const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

const firma = (d: Datos) =>
  [
    o(d.nombre, 'fulde navn'),
    d.documento.trim() && `ID-dokument: ${d.documento.trim()}`,
    o(d.correo, 'din e-mailadresse'),
    d.telefono.trim() && `Telefon: ${d.telefono.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

const destinatario = (d: Datos) => `Til databeskyttelsesrådgiveren hos ${o(d.entidad, 'organisation')}`

const contexto = (d: Datos) =>
  d.fechaAviso
    ? `vedrørende det brud på persondatasikkerheden, der blev meddelt den ${fecha(d.fechaAviso)}`
    : 'vedrørende det brud på persondatasikkerheden, der har ramt jer'

/**
 * Danske breve til ethvert EU-land: de henviser kun til databeskyttelsesforordningen, uden national lovgivning.
 * Terminologi efter den danske udgave af forordning (EU) 2016/679.
 * Mangler gennemlæsning af en person med dansk som modersmål og kendskab til databeskyttelse.
 */
const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: 'Klage over et databrud',
    descripcion: 'Hvilke af dine oplysninger der er ramt, og hvad organisationen har gjort.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `Klage over brud på persondatasikkerheden - ${o(d.nombre, 'navn')}`,
    cuerpo: (d) => `${destinatario(d)}

Jeg henvender mig som en muligvis berørt registreret ${contexto(d)}.

I henhold til artikel 15, 33 og 34 i forordning (EU) 2016/679 (databeskyttelsesforordningen) anmoder jeg om, at I inden for en måned skriftligt oplyser mig om:

1. Hvornår bruddet skete, hvad det bestod i, og hvornår I blev bekendt med det.
2. Hvorvidt bruddet har omfattet mine personoplysninger, og i givet fald præcis hvilke oplysninger der er kompromitteret.
3. Hvorvidt oplysningerne omfatter loginoplysninger, og i givet fald hvordan adgangskoderne var beskyttet.
4. Den dato, hvor I anmeldte bruddet til tilsynsmyndigheden, og sagens referencenummer, hvis der er et.
5. De sandsynlige konsekvenser for mig, og hvad I anbefaler, at jeg gør for at beskytte mig.
6. De foranstaltninger, der er truffet for at inddæmme bruddet og mindske risikoen for identitetstyveri, svindel eller phishing.
7. Hvorvidt de berørte loginoplysninger eller identifikatorer er blevet spærret eller fornyet.
8. En kopi af de personoplysninger, I behandler om mig, jf. artikel 15, stk. 3, i databeskyttelsesforordningen.

Jeg forbeholder mig ret til at indgive klage til tilsynsmyndigheden og til at kræve den erstatning, jeg måtte have krav på i henhold til artikel 82 i databeskyttelsesforordningen.

I kan identificere mig ud fra denne e-mailadresse, som er den, der er knyttet til mit forhold til jer. Hvis I har brug for yderligere oplysninger for at finde mig, beder jeg jer oplyse, hvilke.

Med venlig hilsen
${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: 'Indsigtsret',
    descripcion: 'En kopi af dine oplysninger, hvad de bruges til, og hvem de deles med.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Anmodning om indsigt (artikel 15 i databeskyttelsesforordningen) - ${o(d.nombre, 'navn')}`,
    cuerpo: (d) => `${destinatario(d)}

I henhold til artikel 15 i forordning (EU) 2016/679 (databeskyttelsesforordningen) anmoder jeg om, at I vederlagsfrit og inden for en måned giver mig:

1. Bekræftelse på, om I behandler personoplysninger om mig.
2. En kopi af disse oplysninger.
3. Formålene med behandlingen og de berørte kategorier af personoplysninger.
4. De modtagere, som oplysningerne er eller vil blive videregivet til, navnlig modtagere uden for Den Europæiske Union.
5. Det forventede tidsrum, hvor oplysningerne vil blive opbevaret, eller, hvis det ikke er muligt, de kriterier, der anvendes til at fastlægge dette tidsrum.
6. Oplysningernes kilde, hvis de ikke er indsamlet hos mig.
7. Hvorvidt der forekommer automatiske afgørelser, herunder profilering, og den involverede logik.

I kan identificere mig ud fra denne e-mailadresse. Hvis I har brug for yderligere oplysninger, beder jeg jer oplyse, hvilke.

Med venlig hilsen
${firma(d)}`,
  },
  {
    tipo: 'supresion',
    grupo: 'inicial',
    titulo: 'Ret til sletning',
    descripcion: 'Få dine oplysninger slettet, hvis de ikke længere har grund til at opbevare dem.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Anmodning om sletning (artikel 17 i databeskyttelsesforordningen) - ${o(d.nombre, 'navn')}`,
    cuerpo: (d) => `${destinatario(d)}

I henhold til artikel 17 i forordning (EU) 2016/679 (databeskyttelsesforordningen) anmoder jeg om sletning af de personoplysninger, I behandler om mig, bortset fra oplysninger, som I er retligt forpligtet til at opbevare. I så fald beder jeg jer oplyse, hvilke oplysninger I opbevarer, hvilken retsregel der kræver det, og hvor længe.

Jeg anmoder også om, at I underretter de modtagere, som I har videregivet mine oplysninger til, om sletningen, jf. artikel 19 i databeskyttelsesforordningen, og at I inden for en måned skriftligt bekræfter, at sletningen er gennemført.

Med venlig hilsen
${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    grupo: 'seguimiento',
    titulo: 'Påmindelse',
    descripcion: 'Der er gået en måned siden din anmodning, og du har ikke fået svar.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `Anmodning ikke besvaret inden for fristen - ${o(d.nombre, 'navn')}`,
    cuerpo: (d) => `${destinatario(d)}

Den ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[dato for din anmodning]'} sendte jeg jer en anmodning vedrørende mine personoplysninger, som jeg ikke har modtaget svar på.

Efter artikel 12, stk. 3, i forordning (EU) 2016/679 (databeskyttelsesforordningen) skal I svare inden for en måned. Fristen kan kun forlænges med yderligere to måneder, hvis I begrunder det og underretter mig om det inden for den første måned.

Jeg beder jer svare hurtigst muligt. Gør I ikke det, vil jeg indgive en klage til tilsynsmyndigheden.

Med venlig hilsen
${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    grupo: 'seguimiento',
    titulo: 'Klag til tilsynsmyndigheden',
    descripcion: 'Tekst til tilsynsmyndigheden, hvis de stadig ikke svarer, eller svaret ikke er tilstrækkeligt.',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => 'Klage: anmodning om personoplysninger ikke besvaret',
    cuerpo: (d) => `Jeg indgiver klage over ${o(d.entidad, 'organisation')} i henhold til artikel 77 i forordning (EU) 2016/679 (databeskyttelsesforordningen).

Faktiske forhold:

${numerar([
  d.brecha && `${d.fechaAviso ? `Den ${fecha(d.fechaAviso)} meddelte organisationen` : 'Organisationen har været udsat for'} et sikkerhedsbrud, der kan omfatte mine personoplysninger.`,
  `Den ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[dato for din anmodning]'} sendte jeg organisationens databeskyttelsesrådgiver en anmodning om udøvelse af mine rettigheder i henhold til artikel 15-22 i databeskyttelsesforordningen.`,
  !d.plazoVigente && `Fristen på en måned i artikel 12, stk. 3, i databeskyttelsesforordningen er udløbet uden et fyldestgørende svar.`,
])}

${d.brecha ? `Jeg anmoder om, at organisationen pålægges at besvare min anmodning, og at det undersøges, om den har overholdt sine forpligtelser vedrørende sikkerhed og anmeldelse (artikel 32, 33 og 34 i databeskyttelsesforordningen).` : `Jeg anmoder om, at organisationen pålægges at besvare min anmodning.`}

Vedlagt er en kopi af min anmodning og i givet fald af det modtagne svar.

${o(d.nombre, 'fulde navn')}`,
  },
]

export default plantillas
