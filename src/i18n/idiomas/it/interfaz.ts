/** Textos de la interfaz: menús, portada, ficha, formulario… */
import { formatoFecha } from '../../comun'
import type { Interfaz } from '../es/interfaz'
import plantillas, { fecha, locale } from './plantillas'

const it: Interfaz = {
  codigo: 'it',
  nombre: 'Italiano',
  locale,
  fecha,
  fechaCorta: (iso: string) => formatoFecha(locale, iso, 'corta'),
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  /** Qué hace la web, en este idioma; la marca (ContactDPO) es la misma en todos. */
  descriptor: 'Reclami al RPD',
  saltar: 'Vai al contenuto',
  inicio: 'home',
  idioma: 'Lingua',
  nav: { escribir: 'Scrivi a un RPD', como: 'Come funziona', privacidad: 'Privacy' },
  pie: {
    lema: 'Gratis, senza registrazione e senza conservare ciò che scrivi.',
    fuentes: 'Fonti delle violazioni',
    aviso: 'Prima di inviare un reclamo, assicurati di poterlo presentare nel tuo caso. Questo sito non offre consulenza legale e non raccomanda alcun invio: suggerisce solo che cosa potresti fare se ti riguarda.',
  },

  portada: {
    titulo: 'ContactDPO: chiedi spiegazioni sui tuoi dati divulgati',
    antetitulo: 'Gratis · Senza registrazione · Senza conservare i tuoi dati',
    lema: 'Chiedi a chi ha perso i tuoi dati che cosa ne è stato.',
    entradilla:
      'Cerca l’organizzazione, inserisci i tuoi dati e ti prepariamo la lettera per il suo Responsabile della protezione dei dati, con la normativa citata. La invii tu, dalla tua e-mail.',
    buscar: 'Azienda o ente',
    buscarAyuda: (total: string, conBrechasEs: boolean, conBonjour: boolean) =>
      `Tra ${total} violazioni da fonti proprie, aziende e media, ${conBrechasEs ? 'brechas.es, ' : ''}${conBonjour ? 'Bonjour la fuite, ' : ''}Have I Been Pwned e dall’ICO britannico. Ciò che scrivi non esce dal tuo browser.`,
    sinResultados: 'Non abbiamo trovato questa organizzazione. Puoi comunque scrivere al suo RPD con il modello generale.',
    escribirSinBrecha: 'Scrivi a qualsiasi organizzazione',
    resultados: (n: number) => (n ? `${n} ${n === 1 ? 'risultato' : 'risultati'}` : 'Nessun risultato'),
    conDpd: 'Con e-mail del RPD',
    recientes: 'Violazioni recenti',
    noEsta: 'Non trovi la tua? Scrivi a qualsiasi organizzazione →',
  },

  pasos: {
    titulo: 'Come funziona',
    lista: [
      { t: 'Cerca l’organizzazione', d: 'L’azienda o l’ente che ha subito la violazione o che possiede i tuoi dati.' },
      { t: 'Scegli e compila', d: 'Reclamo, accesso, cancellazione o sollecito. Vedi la lettera mentre scrivi.' },
      { t: 'Inviala tu', d: 'Si apre nella tua e-mail, già indirizzata al RPD. Hanno un mese per rispondere.' },
    ],
  },

  ficha: {
    titulo: (entidad: string) => `Violazione dei dati di ${entidad}: scrivi al suo RPD`,
    descripcion: (entidad: string, f: string) =>
      `Cosa si sa della violazione dei dati di ${entidad} del ${fecha(f)} e come chiedere al suo Responsabile della protezione dei dati se ti riguarda.`,
    volver: 'Cerca un’altra organizzazione',
    antetitulo: 'Violazione dei dati',
    aviso: 'Avviso',
    publicada: 'Pubblicata',
    incidente: 'Incidente',
    cuentas: 'Account coinvolti',
    riesgo: 'Rischio',
    riesgos: { 'muy-alto': 'Molto alto', alto: 'Alto', medio: 'Medio', bajo: 'Basso' },
    dpd: 'RPD',
    dpdOk: 'E-mail verificata',
    dpdFuente: 'E-mail indicata da brechas.es',
    dpdNo: 'E-mail da trovare',
    dpdDerechos: 'E-mail per esercitare i diritti',
    dpdPostal: 'Solo per posta ordinaria',
    pendiente: 'Portata da confermare: l’organizzazione non ha ancora chiarito quali dati sono stati coinvolti.',
    esperar: 'Per ora non ha senso inviare la lettera sulla violazione: l’organizzazione potrebbe non sapere ancora se sei coinvolto. Aspetta che lo chiarisca o che ti avvisi.',
    noVerificada: 'Have I Been Pwned non è riuscito a verificare questa violazione.',
    quePaso: 'Cosa è successo',
    datos: 'Quali dati sono stati coinvolti',
    respuesta: 'Cosa ha fatto l’organizzazione',
    consejo: 'Cosa puoi fare',
    fuentes: 'Fonti',
    fichaDe: 'Scheda di',
    textoEn: (idioma: string) => `Testo in ${idioma}, così come pubblicato dalla fonte.`,
    /** Fichas escritas por nosotros. */
    textoPropio: (idioma: string, revisado: string) => `Testo in ${idioma}, scritto da ContactDPO a partire dalle fonti citate. Ultima revisione: ${revisado}.`,
    textoGenerado: (idioma: string, fuente: string) => `Testo in ${idioma}, generato da ContactDPO a partire dai fatti registrati da ${fuente}.`,
  },

  escribir: {
    titulo: 'Scrivi al RPD di qualsiasi organizzazione',
    descripcion:
      'Modelli per esercitare i tuoi diritti in materia di protezione dei dati nei confronti di qualsiasi azienda o ente, anche se non compare nel nostro registro delle violazioni.',
    antetitulo: 'I tuoi diritti',
    entradilla:
      'Anche senza una violazione, hai il diritto di sapere quali dati che ti riguardano conserva un’azienda o un ente, per cosa li usa, e di chiederne la cancellazione.',
  },

  generador: {
    titulo: 'Prepara la tua lettera',
    privacidad: 'Ciò che scrivi non esce dal tuo browser: il messaggio si apre nel tuo programma di posta.',
    paso1: 'Cosa vuoi chiedere?',
    grupos: { inicial: 'Prima richiesta', seguimiento: 'Se non ti hanno risposto' },
    paso2: 'A chi è indirizzata?',
    paso2Autoridad: 'Contro chi presenti reclamo?',
    paso3: 'I tuoi dati',
    paso3Ayuda: 'Servono all’organizzazione per identificarti. Non vengono salvati da nessuna parte.',
    paso4: 'Controlla e invia',
    obligatorio: 'obbligatorio',
    paraEnviar: 'per inviarla per e-mail',
    campos: {
      nombre: 'Nome e cognome',
      correo: 'La tua e-mail',
      documento: 'Numero del documento d’identità',
      telefono: 'Telefono',
      entidad: 'Organizzazione',
      fechaAviso: 'Data della comunicazione della violazione',
      fechaSolicitud: 'Quando hai inviato la tua richiesta',
    },
    ejemplos: { nombre: 'Nome Cognome', correo: 'tu@email.it', dpd: 'rpd@azienda.it', documento: '', telefono: '' },
    cambiarEntidad: 'Cambia organizzazione',
    correoDpd: 'E-mail del RPD',
    dpdComprobado: (enlace: string) => `Verificata su ${enlace}. Controlla che sia ancora questa.`,
    dpdPolitica: 'la sua informativa sulla privacy',
    dpdDeBrechas: 'Indicata nella scheda di brechas.es. Verificala nella sua informativa sulla privacy.',
    dpdAyuda: 'La trovi nell’informativa sulla privacy del suo sito. Di solito inizia con «rpd», «dpo», «privacy» o «protezionedati».',
    derechosAyuda: 'È l’indirizzo che l’organizzazione indica per esercitare i diritti, non quello del suo RPD.',
    postalTitulo: 'Indirizzo postale del RPD',
    postalAyuda: 'Non abbiamo trovato un’e-mail del suo RPD. Stampa la lettera, firmala e inviala per raccomandata. Conserva la ricevuta.',
    buscarDpd: 'Cerca la sua informativa sulla privacy',
    buscarDpdConsulta: (entidad: string) => `${entidad} informativa privacy responsabile della protezione dei dati`,
    otraPestana: '(si apre in un’altra scheda)',
    errorCorreo: 'Non sembra un indirizzo e-mail valido. Controlla che contenga @ e un dominio.',
    errorDocumento: 'La lettera non corrisponde al numero. Controllalo.',
    ayudaCorreo: 'La stessa con cui ti conosce l’organizzazione: così possono trovarti senza chiederti un documento d’identità.',
    ayudaDocumento: 'Solo se l’organizzazione non può identificarti in altro modo. Non inviare copia del documento se non te la chiedono con un motivo.',
    opcionales: 'Aggiungi documento d’identità o telefono',
    opcional: '(facoltativo)',
    para: 'A',
    asunto: 'Oggetto',
    mensaje: 'Messaggio',
    sinDpd: '[e-mail del RPD]',
    abrirCorreo: 'Apri nella mia e-mail',
    copiar: 'Copia',
    copiarDpd: 'Copia l’e-mail del RPD',
    copiarAsunto: 'Copia l’oggetto',
    copiarMensaje: 'Copia messaggio',
    copiado: 'Copiato',
    largo: 'Il messaggio è troppo lungo per il tuo programma di posta. All’apertura copiamo il testo: incollalo nel corpo del messaggio.',
    sinCorreo: 'La posta non si apre o il testo è tagliato? Copia il destinatario, l’oggetto e il messaggio e incollali in una nuova e-mail.',
    sinJs: 'La ricerca e il modulo richiedono JavaScript, perché la lettera viene preparata nel tuo browser.',
    falta: (cosas: string[]) => `Manca ${cosas.join(', ').replace(/, ([^,]*)$/, ' e $1')}.`,
    faltas: {
      entidad: 'il nome dell’organizzazione',
      dpd: 'l’e-mail del RPD',
      nombre: 'il tuo nome',
      correo: 'la tua e-mail',
      fechaSolicitud: 'la data della tua richiesta',
    },
    plazoVigente: (hasta: string) => `Non è ancora passato un mese dalla tua richiesta. Attendi la fine del termine, a meno che tu non abbia già ricevuto una risposta insufficiente. Scadenza: ${hasta}.`,
    listoEnviar: 'Pronta da inviare.',
    listoCopiar: 'Pronta da copiare.',
    listoImprimir: 'Pronta da stampare e spedire per posta.',
    autoridad: (enlace: string) => `Copialo e incollalo nel reclamo alla ${enlace}. Allega la tua richiesta e la prova di averla inviata.`,
    autoridadGenerica: 'Copialo e presentalo all’autorità per la protezione dei dati del tuo Paese.',
    autoridadesUe: 'Elenco delle autorità dell’UE',
    plazo: 'Hanno un mese per rispondere.',
    plazoTexto: 'Conserva una copia dell’e-mail inviata: ti servirà se dovrai presentare reclamo all’autorità.',
    imprimir: 'Stampa o salva in PDF',
    recordar: 'Ricordamelo tra un mese',
    recordarAyuda: 'Scarica un evento per il tuo calendario. Contiene solo il nome dell’organizzazione e il link a questa pagina.',
    recordarTitulo: (entidad: string) => `Verificare se ${entidad || 'l’organizzazione'} ha risposto alla mia richiesta`,
    recordarTexto: 'Se non hanno risposto, invia il sollecito o presenta reclamo all’autorità di controllo:',
    recordarArchivo: 'promemoria-rpd.ics',
    impresoFecha: 'Data',
    textoEscrito: 'Testo della lettera',
  },

  privacidad: {
    titulo: 'Privacy',
    descripcion: 'Quali dati tratta questo sito: nessuno di quelli che scrivi.',
    h1: 'Non conserviamo ciò che scrivi',
    entradilla:
      'Questo sito è un insieme di pagine statiche. I modelli vengono compilati nel tuo browser e non vengono inviati a nessun nostro server.',
    h2a: 'Cosa succede ai tuoi dati',
    puntos: [
      'Il pulsante «Apri nella mia e-mail» passa il testo al tuo programma di posta. Sei tu a decidere se inviarlo.',
      'Non ci sono account, moduli che vengono inviati né database.',
      'Non usiamo cookie e non salviamo nulla nel tuo browser.',
      'Non ci sono strumenti di analisi né script di terze parti. I caratteri tipografici sono serviti da questo stesso sito.',
      'La ricerca scarica un indice delle violazioni e lo filtra sul tuo dispositivo: ciò che scrivi non ne esce.',
      'Il promemoria di calendario viene creato nel tuo browser e contiene solo il nome dell’organizzazione e il link alla pagina.',
    ],
    h2b: 'Cosa viene registrato',
    parrafos: [
      'Per inviarti le pagine e proteggerle dagli attacchi, il tuo indirizzo IP e altri dati tecnici della richiesta passano da Cloudflare, che distribuisce il sito, e dal nostro server. Il nostro server è ospitato presso Stackscale. Sul nostro server non conserviamo un registro delle visite. Cloudflare può conservare questi dati per un periodo limitato, secondo la sua informativa sulla privacy.',
      'Il tuo browser può proporti di compilare automaticamente il tuo nome o la tua e-mail: è una sua funzione, e quei dati restano sul tuo dispositivo.',
    ],
    h2c: 'Titolare e diritti',
    responsable: 'Titolare di questo sito:',
    derechos: [
      'La base giuridica è il legittimo interesse a fornire il sito e a mantenerlo sicuro (articolo 6, paragrafo 1, lettera f), del RGPD). Cloudflare è un’azienda degli Stati Uniti, quindi questi dati possono essere trattati al di fuori dello Spazio economico europeo, con le garanzie richieste dal RGPD.',
      'Puoi esercitare i diritti di accesso, cancellazione, opposizione e gli altri previsti dal RGPD scrivendo al titolare, e anche proporre reclamo alla tua autorità di protezione dei dati. Poiché non conserviamo ciò che scrivi, di norma non abbiamo dati che ti identifichino.',
      'Le schede contengono informazioni pubbliche sulle organizzazioni. Se in una compare un tuo dato personale, scrivici e lo verificheremo.',
      'Se ci scrivi, usiamo il tuo indirizzo e-mail e ciò che ci comunichi solo per risponderti e gestire la tua richiesta.',
    ],
  },

  como: {
    titulo: 'Come presentare un reclamo al RPD dopo una violazione dei dati',
    descripcion:
      'Chi è il Responsabile della protezione dei dati, cosa puoi chiedergli dopo una violazione, quanto tempo ha per rispondere e cosa fare se non risponde.',
    h1: 'Come presentare un reclamo al RPD dopo una violazione',
    entradilla:
      'Se un’organizzazione ha perso il controllo dei tuoi dati, hai il diritto di sapere che cosa ne è stato. Il regolamento generale sulla protezione dei dati (RGPD) si applica allo stesso modo in tutta l’Unione europea.',
    quien: 'Chi è il RPD?',
    quienTexto:
      'Il Responsabile della protezione dei dati (RPD) sorveglia il modo in cui l’organizzazione tratta i dati personali e risponde a chi esercita i propri diritti. Gli enti pubblici e molte aziende sono obbligati a designarne uno e a pubblicarne i dati di contatto (articoli da 37 a 39 del RGPD). Di solito sono indicati nell’informativa sulla privacy.',
    que: 'Cosa puoi chiedere',
    queLista: [
      ['Accesso', ' (art. 15): una copia dei tuoi dati, per cosa li usano e con chi li condividono.'],
      ['Informazioni sulla violazione', ': se ti riguarda, quali dati e quali misure sono state adottate. Se la violazione presenta un rischio elevato, devono comunicartelo (art. 34).'],
      ['Cancellazione', ' (art. 17): che cancellino i tuoi dati se non hanno più motivo di conservarli.'],
    ],
    plazos: 'Termini',
    plazosTexto:
      'L’organizzazione deve rispondere entro un mese. Può prorogare il termine di altri due mesi se ne indica i motivi e te lo comunica entro il primo mese (art. 12, par. 3). La risposta è gratuita.',
    noContesta: 'Se non risponde',
    noContestaTexto:
      'Invia un sollecito e, se continua a non rispondere, presenta reclamo all’autorità di controllo del tuo Paese (art. 77). Allega la tua richiesta e la prova di averla inviata.',
    autoridadPais: 'In Spagna è la',
    boton: 'Cerca un’organizzazione',
  },

  noEncontrada: { titulo: 'Pagina non trovata', h1: 'Questa pagina non esiste', volver: 'Torna alla ricerca' },
}

export default it
