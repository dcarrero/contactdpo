import { formatoFecha } from '../../comun'
import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'

export const locale = 'lv-LV'
/** Vēstulēs datums ir skaitliskā formā (01.12.2026): teikumā tas nav jālocī. */
export const fecha = (iso: string) => {
  // Solo consta el mes (AAAA-MM).
  if (iso.length === 7) return formatoFecha(locale, iso)
  const [a, m, d] = iso.split('-')
  return a && m && d ? `${d.padStart(2, '0')}.${m.padStart(2, '0')}.${a}` : ''
}
const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

/** Bloque de identificación al pie. El documento y el teléfono solo aparecen si se rellenan. */
const firma = (d: Datos) =>
  [
    o(d.nombre, 'vārds un uzvārds'),
    d.documento.trim() && `Personu apliecinoša dokumenta numurs: ${d.documento.trim()}`,
    o(d.correo, 'tava e-pasta adrese'),
    d.telefono.trim() && `Tālrunis: ${d.telefono.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

/** Aposición («organizācijas X datu aizsardzības speciālistam») para no tener que declinar el nombre de la entidad. */
const destinatario = (d: Datos) => `Organizācijas ${o(d.entidad, 'organizācija')} datu aizsardzības speciālistam`

const contexto = (d: Datos) =>
  d.fechaAviso
    ? `saistībā ar ${fecha(d.fechaAviso)} paziņoto personas datu aizsardzības pārkāpumu`
    : 'saistībā ar personas datu aizsardzības pārkāpumu, kas skar jūsu organizāciju'

/**
 * Plantillas en letón para cualquier país de la UE: citan solo el RGPD, sin leyes nacionales.
 * Pendientes de revisión por una persona nativa con conocimientos de protección de datos.
 */
const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: 'Pieprasījums par datu aizsardzības pārkāpumu',
    descripcion: 'Kuri tavi dati ir skarti un ko organizācija ir darījusi.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `Pieprasījums saistībā ar personas datu aizsardzības pārkāpumu - ${o(d.nombre, 'vārds')}`,
    cuerpo: (d) => `${destinatario(d)}

Vēršos pie jums kā iespējami skarts datu subjekts ${contexto(d)}.

Pamatojoties uz Regulas (ES) 2016/679 (Vispārīgā datu aizsardzības regula, VDAR) 15., 33. un 34. pantu, lūdzu viena mēneša laikā rakstiski informēt mani par turpmāk minēto:

1. Kad notika pārkāpums, kā tas izpaudās un kad par to uzzinājāt.
2. Vai pārkāpums ir skāris manus personas datus un, ja jā, kuri tieši dati ir apdraudēti.
3. Vai to vidū ir piekļuves dati un, ja jā, kā bija aizsargātas paroles.
4. Datums, kurā paziņojāt par pārkāpumu uzraudzības iestādei, un paziņojuma atsauces numurs, ja tāds ir.
5. Iespējamās sekas man un tas, ko iesakāt darīt, lai sevi pasargātu.
6. Pasākumi, kas veikti, lai ierobežotu pārkāpumu un mazinātu identitātes zādzības, krāpšanas vai pikšķerēšanas risku.
7. Vai skartie piekļuves dati vai identifikatori ir bloķēti vai atjaunoti.
8. To personas datu kopija, ko par mani apstrādājat, saskaņā ar VDAR 15. panta 3. punktu.

Paturu tiesības iesniegt sūdzību uzraudzības iestādei un pieprasīt kompensāciju, kas man varētu pienākties saskaņā ar VDAR 82. pantu.

Mani var identificēt pēc šīs e-pasta adreses, ko izmantoju saziņā ar jums. Ja manu datu atrašanai ir nepieciešama papildu informācija, lūdzu, norādiet, kāda.

Ar cieņu,
${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: 'Piekļuves tiesības',
    descripcion: 'Tavu datu kopija, kam tos izmanto un ar ko tos kopīgo.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Datu subjekta piekļuves pieprasījums (VDAR 15. pants) - ${o(d.nombre, 'vārds')}`,
    cuerpo: (d) => `${destinatario(d)}

Pamatojoties uz Regulas (ES) 2016/679 (Vispārīgā datu aizsardzības regula, VDAR) 15. pantu, lūdzu bez maksas un viena mēneša laikā sniegt man:

1. Apstiprinājumu par to, vai jūs apstrādājat personas datus, kas attiecas uz mani.
2. Šo datu kopiju.
3. Apstrādes nolūkus un apstrādāto personas datu kategorijas.
4. Saņēmējus, kuriem dati ir izpausti vai tiks izpausti, jo īpaši ārpus Eiropas Savienības.
5. Paredzēto datu glabāšanas laikposmu vai, ja tas nav iespējams, kritērijus, ko izmanto šā laikposma noteikšanai.
6. Datu avotu, ja tie nav vākti no manis.
7. Informāciju par to, vai notiek automatizēta lēmumu pieņemšana, tostarp profilēšana, un par tajā izmantoto loģiku.

Mani var identificēt pēc šīs e-pasta adreses. Ja nepieciešama papildu informācija, lūdzu, norādiet, kāda.

Ar cieņu,
${firma(d)}`,
  },
  {
    tipo: 'supresion',
    grupo: 'inicial',
    titulo: 'Tiesības uz dzēšanu',
    descripcion: 'Lūdz dzēst tavus datus, ja organizācijai vairs nav pamata tos glabāt.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Pieprasījums dzēst datus (VDAR 17. pants) - ${o(d.nombre, 'vārds')}`,
    cuerpo: (d) => `${destinatario(d)}

Pamatojoties uz Regulas (ES) 2016/679 (Vispārīgā datu aizsardzības regula, VDAR) 17. pantu, lūdzu dzēst personas datus, ko par mani apstrādājat, izņemot tos, kas jums jāglabā saskaņā ar likumu. Šādā gadījumā lūdzu norādīt, kurus datus glabājat, kurš tiesību akts to nosaka un cik ilgi.

Tāpat lūdzu saskaņā ar VDAR 19. pantu paziņot par dzēšanu saņēmējiem, kuriem mani dati ir izpausti, un viena mēneša laikā rakstiski apstiprināt, ka dati ir dzēsti.

Ar cieņu,
${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    grupo: 'seguimiento',
    titulo: 'Atgādinājums',
    descripcion: 'Kopš tava pieprasījuma ir pagājis mēnesis, bet atbilde nav saņemta.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `Uz pieprasījumu nav atbildēts noteiktajā termiņā - ${o(d.nombre, 'vārds')}`,
    cuerpo: (d) => `${destinatario(d)}

Nosūtīju jums ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[tava pieprasījuma datums]'} pieprasījumu par saviem personas datiem, uz kuru atbilde nav saņemta.

Saskaņā ar Regulas (ES) 2016/679 (Vispārīgā datu aizsardzības regula, VDAR) 12. panta 3. punktu jums ir jāatbild viena mēneša laikā. Šo termiņu var pagarināt vēl par diviem mēnešiem tikai tad, ja jūs to pamatojat un informējat mani par to pirmā mēneša laikā.

Lūdzu, atbildiet pēc iespējas drīzāk. Pretējā gadījumā iesniegšu sūdzību uzraudzības iestādei.

Ar cieņu,
${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    grupo: 'seguimiento',
    titulo: 'Sūdzība uzraudzības iestādei',
    descripcion: 'Teksts uzraudzības iestādei, ja atbildes joprojām nav vai tā nav pietiekama.',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => 'Sūdzība: nav atbildēts uz pieprasījumu par datu aizsardzību',
    cuerpo: (d) => `Saskaņā ar Regulas (ES) 2016/679 (Vispārīgā datu aizsardzības regula, VDAR) 77. pantu iesniedzu sūdzību par organizāciju ${o(d.entidad, 'organizācija')}.

Fakti:

${numerar([
  d.brecha && `${d.fechaAviso ? `Organizācija ${fecha(d.fechaAviso)} paziņoja par drošības pārkāpumu` : 'Organizācijā ir noticis drošības pārkāpums'}, kas var skart manus personas datus.`,
  `${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[tava pieprasījuma datums]'} iesniedzu organizācijas datu aizsardzības speciālistam pieprasījumu par savu tiesību īstenošanu saskaņā ar VDAR 15.–22. pantu.`,
  !d.plazoVigente && `VDAR 12. panta 3. punktā noteiktais viena mēneša termiņš ir pagājis, bet pilnīga atbilde nav saņemta.`,
])}

${d.brecha ? `Lūdzu uzdot organizācijai izpildīt manu pieprasījumu un izmeklēt, vai tā ir izpildījusi savus drošības un paziņošanas pienākumus (VDAR 32., 33. un 34. pants).` : `Lūdzu uzdot organizācijai izpildīt manu pieprasījumu.`}

Pielikumā pievienoju sava pieprasījuma kopiju un, ja tāda ir, saņemtās atbildes kopiju.

${o(d.nombre, 'vārds un uzvārds')}`,
  },
]

export default plantillas
