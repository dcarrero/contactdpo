import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'
import { formatoFecha } from '../../comun'

export const locale = 'it-IT'
export const fecha = (iso: string) => formatoFecha(locale, iso)
const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

/** Blocco di identificazione in calce. Il documento e il telefono compaiono solo se compilati. */
const firma = (d: Datos) =>
  [
    o(d.nombre, 'nome e cognome'),
    d.documento.trim() && `Documento d’identità: ${d.documento.trim()}`,
    o(d.correo, 'la tua e-mail'),
    d.telefono.trim() && `Telefono: ${d.telefono.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

const destinatario = (d: Datos) =>
  `Alla cortese attenzione del Responsabile della protezione dei dati di ${o(d.entidad, 'organizzazione')}:`

const contexto = (d: Datos) =>
  d.fechaAviso
    ? `in relazione alla violazione dei dati personali comunicata in data ${fecha(d.fechaAviso)}`
    : 'in relazione alla violazione dei dati personali che vi riguarda'

/**
 * Plantillas en italiano para cualquier país de la UE: citan solo el RGPD, sin leyes nacionales.
 * Pendientes de revisión por una persona nativa con conocimientos de protección de datos.
 */
const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: 'Reclamo per una violazione dei dati',
    descripcion: 'Quali dati ti riguardano e cosa ha fatto l’organizzazione.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `Richiesta relativa a una violazione dei dati personali - ${o(d.nombre, 'nome')}`,
    cuerpo: (d) => `${destinatario(d)}

Mi rivolgo a voi in qualità di persona potenzialmente interessata ${contexto(d)}.

Ai sensi degli articoli 15, 33 e 34 del regolamento (UE) 2016/679 (RGPD), chiedo che entro un mese mi comunichiate per iscritto:

1. Quando si è verificata la violazione, in che cosa è consistita e quando ne siete venuti a conoscenza.
2. Se la violazione ha riguardato i miei dati personali e, in tal caso, quali dati specifici sono stati compromessi.
3. Se tra questi figurano credenziali di accesso e, in tal caso, in che modo erano protette le password.
4. La data in cui avete notificato la violazione all’autorità di controllo e il relativo numero di riferimento, se esistente.
5. Le probabili conseguenze per me e che cosa mi consigliate di fare per proteggermi.
6. Le misure adottate per porre rimedio alla violazione e ridurre i rischi di furto d’identità, frode o phishing.
7. Se le credenziali o gli identificativi coinvolti sono stati bloccati o rinnovati.
8. Una copia dei dati personali che mi riguardano e che trattate, ai sensi dell’articolo 15, paragrafo 3, del RGPD.

Mi riservo il diritto di proporre reclamo all’autorità di controllo e di chiedere il risarcimento eventualmente spettante ai sensi dell’articolo 82 del RGPD.

Potete identificarmi tramite questo indirizzo e-mail, che è quello associato al mio rapporto con voi. Se avete bisogno di ulteriori dati per individuarmi, vi prego di indicarmi quali.

Distinti saluti,
${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: 'Diritto di accesso',
    descripcion: 'Una copia dei tuoi dati, per cosa li usano e con chi li condividono.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Esercizio del diritto di accesso (art. 15 RGPD) - ${o(d.nombre, 'nome')}`,
    cuerpo: (d) => `${destinatario(d)}

Ai sensi dell’articolo 15 del regolamento (UE) 2016/679 (RGPD), chiedo che, gratuitamente ed entro un mese, mi forniate:

1. La conferma che sia o meno in corso un trattamento di dati personali che mi riguardano.
2. Una copia di tali dati.
3. Le finalità del trattamento e le categorie di dati trattati.
4. I destinatari a cui i dati sono stati o saranno comunicati, in particolare al di fuori dell’Unione europea.
5. Il periodo di conservazione previsto oppure, se non è possibile, i criteri utilizzati per determinarlo.
6. L’origine dei dati, se non sono stati raccolti presso di me.
7. L’esistenza di un processo decisionale automatizzato, compresa la profilazione, e la logica utilizzata.

Potete identificarmi tramite questo indirizzo e-mail. Se avete bisogno di ulteriori dati, vi prego di indicarmi quali.

Distinti saluti,
${firma(d)}`,
  },
  {
    tipo: 'supresion',
    grupo: 'inicial',
    titulo: 'Diritto alla cancellazione',
    descripcion: 'Che cancellino i tuoi dati se non hanno più motivo di conservarli.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Esercizio del diritto alla cancellazione (art. 17 RGPD) - ${o(d.nombre, 'nome')}`,
    cuerpo: (d) => `${destinatario(d)}

Ai sensi dell’articolo 17 del regolamento (UE) 2016/679 (RGPD), chiedo la cancellazione dei dati personali che mi riguardano e che trattate, ad eccezione di quelli che siete tenuti per legge a conservare. In tal caso, vi prego di indicarmi quali dati conservate, la norma che lo impone e per quanto tempo.

Vi chiedo inoltre di comunicare la cancellazione ai destinatari a cui avete trasmesso i miei dati, ai sensi dell’articolo 19 del RGPD, e di confermarmi per iscritto, entro un mese, di avervi provveduto.

Distinti saluti,
${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    grupo: 'seguimiento',
    titulo: 'Sollecito',
    descripcion: 'È passato un mese dalla tua richiesta e non hai ricevuto risposta.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `Richiesta senza risposta nei termini - ${o(d.nombre, 'nome')}`,
    cuerpo: (d) => `${destinatario(d)}

In data ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[data della tua richiesta]'} vi ho inviato una richiesta relativa ai miei dati personali alla quale non ho ricevuto risposta.

L’articolo 12, paragrafo 3, del regolamento (UE) 2016/679 (RGPD) stabilisce che dovete rispondere entro un mese, termine prorogabile di due mesi solo se ne indicate i motivi e me ne informate entro il primo mese.

Vi prego di rispondere al più presto. In caso contrario, proporrò reclamo all’autorità di controllo.

Distinti saluti,
${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    grupo: 'seguimiento',
    titulo: 'Reclamo all’autorità',
    descripcion: 'Testo per l’autorità di controllo se continuano a non rispondere o la risposta non è sufficiente.',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => 'Reclamo per mancato riscontro a una richiesta di esercizio dei diritti',
    cuerpo: (d) => `Propongo reclamo nei confronti di ${o(d.entidad, 'organizzazione')} ai sensi dell’articolo 77 del regolamento (UE) 2016/679 (RGPD).

Fatti:

${numerar([
  d.brecha && `${d.fechaAviso ? `In data ${fecha(d.fechaAviso)} l’organizzazione ha comunicato` : 'L’organizzazione ha subito'} una violazione della sicurezza che può riguardare i miei dati personali.`,
  `In data ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[data della tua richiesta]'} ho presentato al suo Responsabile della protezione dei dati una richiesta di esercizio dei miei diritti, ai sensi degli articoli da 15 a 22 del RGPD.`,
  !d.plazoVigente && `È decorso il termine di un mese previsto dall’articolo 12, paragrafo 3, del RGPD senza che sia pervenuta una risposta completa.`,
])}

${d.brecha ? `Chiedo che all’organizzazione sia ingiunto di dare seguito alla mia richiesta e che si verifichi se abbia adempiuto ai propri obblighi di sicurezza e di notifica (articoli 32, 33 e 34 del RGPD).` : `Chiedo che all’organizzazione sia ingiunto di dare seguito alla mia richiesta.`}

Allego copia della mia richiesta e, se del caso, della risposta ricevuta.

${o(d.nombre, 'nome e cognome')}`,
  },
]

export default plantillas
