import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'
import { formatoFecha } from '../../comun'

export const locale = 'lt-LT'
export const fecha = (iso: string) => formatoFecha(locale, iso)
const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

/** Bloque de identificación al pie. El documento y el teléfono solo aparecen si se rellenan. */
const firma = (d: Datos) =>
  [
    o(d.nombre, 'vardas ir pavardė'),
    d.documento.trim() && `Asmens dokumento Nr.: ${d.documento.trim()}`,
    o(d.correo, 'el. pašto adresas'),
    d.telefono.trim() && `Telefonas: ${d.telefono.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

/** El nombre de la entidad va delante, sin declinar, como en «UAB „X“ duomenų apsaugos pareigūnui». */
const destinatario = (d: Datos) => `${o(d.entidad, 'organizacijos pavadinimas')} duomenų apsaugos pareigūnui`

const contexto = (d: Datos) =>
  d.fechaAviso
    ? `dėl asmens duomenų saugumo pažeidimo, apie kurį pranešta ${fecha(d.fechaAviso)}`
    : 'dėl asmens duomenų saugumo pažeidimo, susijusio su jūsų organizacija'

/**
 * Plantillas en lituano para cualquier país de la UE: citan solo el RGPD (BDAR), sin leyes nacionales.
 * Se evitan las formas con género en primera persona («remiantis…» en vez de «vadovaudamasis/-asi»).
 * Pendientes de revisión por una persona nativa con conocimientos de protección de datos.
 */
const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: 'Skundas dėl duomenų saugumo pažeidimo',
    descripcion: 'Kurie jūsų duomenys buvo paveikti ir ką padarė organizacija.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `Skundas dėl asmens duomenų saugumo pažeidimo - ${o(d.nombre, 'vardas ir pavardė')}`,
    cuerpo: (d) => `${destinatario(d)}

Kreipiuosi į jus ${contexto(d)}, kaip asmuo, kurio duomenys galėjo būti paveikti.

Remiantis Reglamento (ES) 2016/679 (BDAR) 15, 33 ir 34 straipsniais, prašau per vieną mėnesį raštu pateikti man šią informaciją:

1. Kada įvyko pažeidimas, kas nutiko ir kada apie jį sužinojote.
2. Ar pažeidimas palietė mano asmens duomenis ir, jei taip, kurie konkretūs duomenys buvo pažeisti.
3. Ar tarp jų yra prisijungimo duomenų ir, jei taip, kaip buvo apsaugoti slaptažodžiai.
4. Kada apie pažeidimą pranešėte priežiūros institucijai ir koks to pranešimo numeris, jei jis suteiktas.
5. Kokios galimos pasekmės man ir ką rekomenduojate daryti, kad apsisaugočiau.
6. Kokių priemonių ėmėtės pažeidimui suvaldyti ir tapatybės vagystės, sukčiavimo ar duomenų išviliojimo (angl. phishing) rizikai sumažinti.
7. Ar paveikti prisijungimo duomenys ar identifikatoriai buvo užblokuoti arba pakeisti.
8. Mano asmens duomenų, kuriuos tvarkote, kopiją, kaip numatyta BDAR 15 straipsnio 3 dalyje.

Pasilieku teisę pateikti skundą priežiūros institucijai ir reikalauti žalos atlyginimo, kuris man gali priklausyti pagal BDAR 82 straipsnį.

Mane galite identifikuoti pagal šį el. pašto adresą – tą patį, kuris nurodytas jūsų turimuose mano duomenyse. Jei mano duomenims surasti reikia papildomos informacijos, prašau nurodyti, kokios.

Pagarbiai,
${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: 'Teisė susipažinti su duomenimis',
    descripcion: 'Jūsų duomenų kopija, kokiais tikslais jie naudojami ir kam perduodami.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Prašymas susipažinti su asmens duomenimis (BDAR 15 straipsnis) - ${o(d.nombre, 'vardas ir pavardė')}`,
    cuerpo: (d) => `${destinatario(d)}

Remiantis Reglamento (ES) 2016/679 (BDAR) 15 straipsniu, prašau nemokamai ir per vieną mėnesį pateikti man:

1. Patvirtinimą, ar tvarkote su manimi susijusius asmens duomenis.
2. Tų duomenų kopiją.
3. Duomenų tvarkymo tikslus ir tvarkomų duomenų kategorijas.
4. Duomenų gavėjus, kuriems duomenys buvo arba bus atskleisti, visų pirma gavėjus už Europos Sąjungos ribų.
5. Numatomą duomenų saugojimo laikotarpį arba, jei tai neįmanoma, kriterijus, taikomus tam laikotarpiui nustatyti.
6. Duomenų šaltinį, jei duomenys buvo gauti ne iš manęs.
7. Informaciją, ar priimami automatizuoti sprendimai, įskaitant profiliavimą, ir apie taikomą logiką.

Mane galite identifikuoti pagal šį el. pašto adresą. Jei reikia papildomos informacijos, prašau nurodyti, kokios.

Pagarbiai,
${firma(d)}`,
  },
  {
    tipo: 'supresion',
    grupo: 'inicial',
    titulo: 'Teisė reikalauti ištrinti duomenis',
    descripcion: 'Kad ištrintų jūsų duomenis, jei nebeturi pagrindo jų saugoti.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Prašymas ištrinti asmens duomenis (BDAR 17 straipsnis) - ${o(d.nombre, 'vardas ir pavardė')}`,
    cuerpo: (d) => `${destinatario(d)}

Remiantis Reglamento (ES) 2016/679 (BDAR) 17 straipsniu, prašau ištrinti su manimi susijusius asmens duomenis, kuriuos tvarkote, išskyrus tuos, kuriuos privalote saugoti pagal teisės aktus. Tokiu atveju prašau nurodyti, kokius duomenis saugote, kuris teisės aktas to reikalauja ir kiek laiko juos saugosite.

Taip pat prašau, kaip numatyta BDAR 19 straipsnyje, pranešti apie duomenų ištrynimą gavėjams, kuriems atskleidėte mano duomenis, ir per vieną mėnesį raštu patvirtinti, kad duomenys ištrinti.

Pagarbiai,
${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    grupo: 'seguimiento',
    titulo: 'Priminimas',
    descripcion: 'Nuo jūsų prašymo praėjo mėnuo, o atsakymo negavote.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `Į prašymą neatsakyta per nustatytą terminą - ${o(d.nombre, 'vardas ir pavardė')}`,
    cuerpo: (d) => `${destinatario(d)}

${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[prašymo data]'} išsiunčiau jums prašymą dėl savo asmens duomenų, tačiau atsakymo negavau.

Reglamento (ES) 2016/679 (BDAR) 12 straipsnio 3 dalyje nustatyta, kad turite atsakyti per vieną mėnesį. Šis terminas gali būti pratęstas dar dviem mėnesiais tik tuo atveju, jei tai pagrindžiate ir apie tai mane informuojate per pirmąjį mėnesį.

Prašau atsakyti kuo skubiau. Priešingu atveju pateiksiu skundą priežiūros institucijai.

Pagarbiai,
${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    grupo: 'seguimiento',
    titulo: 'Skundas priežiūros institucijai',
    descripcion: 'Tekstas priežiūros institucijai, jei vis dar neatsako arba atsakymo nepakanka.',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => 'Skundas dėl neįgyvendintų duomenų subjekto teisių',
    cuerpo: (d) => `Pateikiu skundą pagal Reglamento (ES) 2016/679 (BDAR) 77 straipsnį. Organizacija, dėl kurios teikiu skundą: ${o(d.entidad, 'organizacijos pavadinimas')}.

Faktinės aplinkybės:

${numerar([
  d.brecha && `${d.fechaAviso ? `${fecha(d.fechaAviso)} organizacija pranešė apie saugumo pažeidimą` : 'Organizacijoje įvyko saugumo pažeidimas'}, kuris gali būti susijęs su mano asmens duomenimis.`,
  `${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[prašymo data]'} pateikiau jos duomenų apsaugos pareigūnui prašymą įgyvendinti mano teises pagal BDAR 15–22 straipsnius.`,
  !d.plazoVigente && `BDAR 12 straipsnio 3 dalyje nustatytas vieno mėnesio terminas praėjo, o išsamaus atsakymo negauta.`,
])}

${d.brecha ? `Prašau įpareigoti organizaciją įvykdyti mano prašymą ir ištirti, ar ji laikėsi savo saugumo ir pranešimo pareigų (BDAR 32, 33 ir 34 straipsniai).` : `Prašau įpareigoti organizaciją įvykdyti mano prašymą.`}

Pridedu savo prašymo kopiją ir, jei toks gautas, atsakymo kopiją.

${o(d.nombre, 'vardas ir pavardė')}`,
  },
]

export default plantillas
