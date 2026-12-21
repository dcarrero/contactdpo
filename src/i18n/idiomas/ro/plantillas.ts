import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'
import { formatoFecha } from '../../comun'

export const locale = 'ro-RO'
export const fecha = (iso: string) => formatoFecha(locale, iso)
const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

/** Blocul de identificare de la final. Documentul și telefonul apar doar dacă sunt completate. */
const firma = (d: Datos) =>
  [
    o(d.nombre, 'nume și prenume'),
    d.documento.trim() && `Act de identitate: ${d.documento.trim()}`,
    o(d.correo, 'e-mailul tău'),
    d.telefono.trim() && `Telefon: ${d.telefono.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

const destinatario = (d: Datos) =>
  `În atenția responsabilului cu protecția datelor din cadrul ${o(d.entidad, 'entitate')}:`

const contexto = (d: Datos) =>
  d.fechaAviso
    ? `în legătură cu încălcarea securității datelor cu caracter personal comunicată la data de ${fecha(d.fechaAviso)}`
    : 'în legătură cu încălcarea securității datelor cu caracter personal care vă afectează'

/**
 * Plantillas en rumano para cualquier país de la UE: citan solo el RGPD, sin leyes nacionales.
 * Pendientes de revisión por una persona nativa con conocimientos de protección de datos.
 */
const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: 'Reclamație privind o încălcare a securității datelor',
    descripcion: 'Ce date ale tale au fost afectate și ce a făcut entitatea.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `Reclamație privind încălcarea securității datelor cu caracter personal - ${o(d.nombre, 'nume')}`,
    cuerpo: (d) => `${destinatario(d)}

Vă contactez în calitate de persoană vizată posibil afectată, ${contexto(d)}.

În temeiul articolelor 15, 33 și 34 din Regulamentul (UE) 2016/679 (RGPD), vă solicit să mă informați în scris, în termen de o lună, cu privire la:

1. Când s-a produs încălcarea, în ce a constat și când ați luat cunoștință de ea.
2. Dacă încălcarea mi-a afectat datele cu caracter personal și, în caz afirmativ, ce date anume au fost compromise.
3. Dacă printre acestea se află date de autentificare și, în caz afirmativ, cum erau protejate parolele.
4. Data la care ați notificat încălcarea către autoritatea de supraveghere și numărul de referință, dacă există.
5. Consecințele probabile pentru mine și ce îmi recomandați să fac pentru a mă proteja.
6. Măsurile adoptate pentru a limita încălcarea și a reduce riscurile de furt de identitate, fraudă sau phishing.
7. Dacă datele de autentificare sau identificatorii afectați au fost blocați sau reînnoiți.
8. O copie a datelor cu caracter personal pe care le prelucrați despre mine, în conformitate cu articolul 15 alineatul (3) din RGPD.

Îmi rezerv dreptul de a depune o plângere la autoritatea de supraveghere și de a solicita despăgubirile care mi s-ar putea cuveni în temeiul articolului 82 din RGPD.

Mă puteți identifica prin această adresă de e-mail, care este cea asociată relației mele cu dumneavoastră. Dacă aveți nevoie de date suplimentare pentru a mă identifica, vă rog să îmi indicați care anume.

Cu stimă,
${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: 'Dreptul de acces',
    descripcion: 'O copie a datelor tale, în ce scop sunt folosite și cu cine sunt împărtășite.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Exercitarea dreptului de acces (art. 15 RGPD) - ${o(d.nombre, 'nume')}`,
    cuerpo: (d) => `${destinatario(d)}

În temeiul articolului 15 din Regulamentul (UE) 2016/679 (RGPD), vă solicit să îmi furnizați, gratuit și în termen de o lună:

1. Confirmarea faptului că prelucrați sau nu date cu caracter personal care mă privesc.
2. O copie a acestor date.
3. Scopurile prelucrării și categoriile de date prelucrate.
4. Destinatarii cărora datele le-au fost sau le vor fi divulgate, în special din afara Uniunii Europene.
5. Perioada pentru care se preconizează că vor fi stocate datele sau, dacă acest lucru nu este posibil, criteriile utilizate pentru a stabili această perioadă.
6. Sursa datelor, dacă acestea nu au fost colectate de la mine.
7. Existența unui proces decizional automatizat, inclusiv crearea de profiluri, și logica utilizată.

Mă puteți identifica prin această adresă de e-mail. Dacă aveți nevoie de date suplimentare, vă rog să îmi indicați care anume.

Cu stimă,
${firma(d)}`,
  },
  {
    tipo: 'supresion',
    grupo: 'inicial',
    titulo: 'Dreptul la ștergerea datelor',
    descripcion: 'Să îți șteargă datele dacă nu mai au niciun motiv să le păstreze.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Exercitarea dreptului la ștergerea datelor (art. 17 RGPD) - ${o(d.nombre, 'nume')}`,
    cuerpo: (d) => `${destinatario(d)}

În temeiul articolului 17 din Regulamentul (UE) 2016/679 (RGPD), vă solicit ștergerea datelor cu caracter personal pe care le prelucrați despre mine, cu excepția celor pe care aveți obligația legală să le păstrați. În acest caz, vă rog să îmi indicați ce date păstrați, norma care impune acest lucru și pentru cât timp.

Vă solicit, de asemenea, să comunicați ștergerea destinatarilor cărora le-ați divulgat datele mele, în conformitate cu articolul 19 din RGPD, și să îmi confirmați în scris, în termen de o lună, că aceasta a fost efectuată.

Cu stimă,
${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    grupo: 'seguimiento',
    titulo: 'Reamintire',
    descripcion: 'A trecut o lună de la cererea ta și nu ai primit răspuns.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `Cerere fără răspuns în termen - ${o(d.nombre, 'nume')}`,
    cuerpo: (d) => `${destinatario(d)}

La data de ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[data cererii tale]'} v-am transmis o cerere privind datele mele cu caracter personal, la care nu am primit răspuns.

Articolul 12 alineatul (3) din Regulamentul (UE) 2016/679 (RGPD) prevede că trebuie să răspundeți în termen de o lună, termen care poate fi prelungit cu încă două luni doar dacă justificați acest lucru și mă informați în cursul primei luni.

Vă rog să răspundeți cât mai curând posibil. În caz contrar, voi depune o plângere la autoritatea de supraveghere.

Cu stimă,
${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    grupo: 'seguimiento',
    titulo: 'Plângere la autoritate',
    descripcion: 'Text pentru autoritatea de supraveghere dacă tot nu răspund sau răspunsul nu este suficient.',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => 'Plângere privind nesoluționarea unei cereri de exercitare a drepturilor',
    cuerpo: (d) => `Depun o plângere împotriva ${o(d.entidad, 'entitate')} în temeiul articolului 77 din Regulamentul (UE) 2016/679 (RGPD).

Situația de fapt:

${numerar([
  d.brecha && `${d.fechaAviso ? `La data de ${fecha(d.fechaAviso)}, entitatea a comunicat` : 'Entitatea a suferit'} o încălcare a securității care poate afecta datele mele cu caracter personal.`,
  `La data de ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[data cererii tale]'}, am transmis responsabilului cu protecția datelor al entității o cerere de exercitare a drepturilor mele, în temeiul articolelor 15-22 din RGPD.`,
  !d.plazoVigente && `Termenul de o lună prevăzut la articolul 12 alineatul (3) din RGPD a expirat fără să fi primit un răspuns complet.`,
])}

${d.brecha ? `Solicit să i se ceară entității să dea curs cererii mele și să se investigheze dacă și-a respectat obligațiile privind securitatea și notificarea (articolele 32, 33 și 34 din RGPD).` : `Solicit să i se ceară entității să dea curs cererii mele.`}

Anexez o copie a cererii mele și, dacă este cazul, a răspunsului primit.

${o(d.nombre, 'nume și prenume')}`,
  },
]

export default plantillas
