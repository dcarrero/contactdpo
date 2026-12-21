import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'
import { formatoFecha } from '../../comun'

export const locale = 'sv-SE'
export const fecha = (iso: string) => formatoFecha(locale, iso)
const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

const firma = (d: Datos) =>
  [
    o(d.nombre, 'för- och efternamn'),
    d.documento.trim() && `ID-handling: ${d.documento.trim()}`,
    o(d.correo, 'din e-postadress'),
    d.telefono.trim() && `Telefon: ${d.telefono.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

const destinatario = (d: Datos) => `Till dataskyddsombudet hos ${o(d.entidad, 'organisation')}`

const contexto = (d: Datos) =>
  d.fechaAviso
    ? `angående den personuppgiftsincident som meddelades den ${fecha(d.fechaAviso)}`
    : 'angående den personuppgiftsincident som har drabbat er'

/**
 * Svenska brev för alla EU-länder: de hänvisar bara till dataskyddsförordningen, utan nationell lagstiftning.
 * Terminologi enligt den svenska versionen av förordning (EU) 2016/679.
 * Behöver granskas av en person med svenska som modersmål och kunskap om dataskydd.
 */
const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: 'Klagomål om en dataläcka',
    descripcion: 'Vilka av dina uppgifter som har påverkats och vad organisationen har gjort.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `Klagomål angående en personuppgiftsincident - ${o(d.nombre, 'namn')}`,
    cuerpo: (d) => `${destinatario(d)}

Jag vänder mig till er som en möjligen berörd registrerad ${contexto(d)}.

Med stöd av artiklarna 15, 33 och 34 i förordning (EU) 2016/679 (dataskyddsförordningen) begär jag att ni inom en månad skriftligen informerar mig om:

1. När incidenten inträffade, vad den bestod i och när ni fick kännedom om den.
2. Huruvida incidenten har påverkat mina personuppgifter och i så fall exakt vilka uppgifter som har röjts.
3. Huruvida uppgifterna omfattar inloggningsuppgifter och i så fall hur lösenorden var skyddade.
4. Det datum då ni anmälde incidenten till tillsynsmyndigheten och dess diarienummer, om ett sådant finns.
5. De sannolika konsekvenserna för mig och vad ni rekommenderar att jag gör för att skydda mig.
6. De åtgärder som har vidtagits för att begränsa incidenten och minska risken för identitetsstöld, bedrägeri eller nätfiske.
7. Huruvida de berörda inloggningsuppgifterna eller identifierarna har spärrats eller förnyats.
8. En kopia av de personuppgifter som ni behandlar om mig, i enlighet med artikel 15.3 i dataskyddsförordningen.

Jag förbehåller mig rätten att lämna in ett klagomål till tillsynsmyndigheten och att kräva den ersättning som jag kan ha rätt till enligt artikel 82 i dataskyddsförordningen.

Ni kan identifiera mig med denna e-postadress, som är den som är kopplad till min relation med er. Om ni behöver ytterligare uppgifter för att hitta mig ber jag er meddela vilka.

Med vänlig hälsning
${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: 'Rätt till tillgång',
    descripcion: 'En kopia av dina uppgifter, vad de används till och vem de delas med.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Begäran om registerutdrag (artikel 15 i dataskyddsförordningen) - ${o(d.nombre, 'namn')}`,
    cuerpo: (d) => `${destinatario(d)}

Enligt artikel 15 i förordning (EU) 2016/679 (dataskyddsförordningen) begär jag att ni kostnadsfritt och inom en månad lämnar mig:

1. Bekräftelse på huruvida ni behandlar personuppgifter som rör mig.
2. En kopia av dessa uppgifter.
3. Ändamålen med behandlingen och de kategorier av personuppgifter som behandlas.
4. De mottagare till vilka uppgifterna har lämnats ut eller ska lämnas ut, särskilt mottagare utanför Europeiska unionen.
5. Den period under vilken uppgifterna förväntas lagras eller, om detta inte är möjligt, de kriterier som används för att fastställa denna period.
6. Varifrån uppgifterna kommer, om de inte har samlats in från mig.
7. Huruvida automatiserat beslutsfattande, inbegripet profilering, förekommer och logiken bakom det.

Ni kan identifiera mig med denna e-postadress. Om ni behöver ytterligare uppgifter ber jag er meddela vilka.

Med vänlig hälsning
${firma(d)}`,
  },
  {
    tipo: 'supresion',
    grupo: 'inicial',
    titulo: 'Rätt till radering',
    descripcion: 'Be dem radera dina uppgifter om de inte längre har skäl att spara dem.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Begäran om radering (artikel 17 i dataskyddsförordningen) - ${o(d.nombre, 'namn')}`,
    cuerpo: (d) => `${destinatario(d)}

Enligt artikel 17 i förordning (EU) 2016/679 (dataskyddsförordningen) begär jag radering av de personuppgifter som ni behandlar om mig, med undantag för uppgifter som ni enligt lag är skyldiga att bevara. I så fall ber jag er meddela vilka uppgifter ni bevarar, vilken bestämmelse som kräver det och hur länge.

Jag ber er också att underrätta de mottagare som ni har lämnat ut mina uppgifter till om raderingen, i enlighet med artikel 19 i dataskyddsförordningen, och att inom en månad skriftligen bekräfta att raderingen har genomförts.

Med vänlig hälsning
${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    grupo: 'seguimiento',
    titulo: 'Påminnelse',
    descripcion: 'Det har gått en månad sedan din begäran och du har inte fått något svar.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `Begäran inte besvarad inom tidsfristen - ${o(d.nombre, 'namn')}`,
    cuerpo: (d) => `${destinatario(d)}

Den ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[datum för din begäran]'} skickade jag en begäran om mina personuppgifter till er, som jag inte har fått något svar på.

Enligt artikel 12.3 i förordning (EU) 2016/679 (dataskyddsförordningen) ska ni svara inom en månad. Tidsfristen får förlängas med ytterligare två månader endast om ni motiverar det och informerar mig om detta inom den första månaden.

Jag ber er svara snarast. Annars kommer jag att lämna in ett klagomål till tillsynsmyndigheten.

Med vänlig hälsning
${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    grupo: 'seguimiento',
    titulo: 'Klaga hos tillsynsmyndigheten',
    descripcion: 'Text till tillsynsmyndigheten om de fortfarande inte svarar eller om svaret inte räcker.',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => 'Klagomål: begäran om personuppgifter har inte besvarats',
    cuerpo: (d) => `Jag lämnar in ett klagomål mot ${o(d.entidad, 'organisation')} enligt artikel 77 i förordning (EU) 2016/679 (dataskyddsförordningen).

Omständigheter:

${numerar([
  d.brecha && `${d.fechaAviso ? `Den ${fecha(d.fechaAviso)} meddelade organisationen` : 'Organisationen har drabbats av'} en säkerhetsincident som kan påverka mina personuppgifter.`,
  `Den ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[datum för din begäran]'} skickade jag en begäran till organisationens dataskyddsombud om att utöva mina rättigheter enligt artiklarna 15–22 i dataskyddsförordningen.`,
  !d.plazoVigente && `Tidsfristen på en månad enligt artikel 12.3 i dataskyddsförordningen har löpt ut utan ett fullständigt svar.`,
])}

${d.brecha ? `Jag begär att organisationen föreläggs att besvara min begäran och att det utreds om den har fullgjort sina skyldigheter avseende säkerhet och anmälan (artiklarna 32, 33 och 34 i dataskyddsförordningen).` : `Jag begär att organisationen föreläggs att besvara min begäran.`}

Jag bifogar en kopia av min begäran och i förekommande fall av det svar jag har fått.

${o(d.nombre, 'för- och efternamn')}`,
  },
]

export default plantillas
