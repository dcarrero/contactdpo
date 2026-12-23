import type { Paginas } from '../es/paginas'

const paginas: Paginas = {
  piePagina: {
    lema: 'Chiedi spiegazioni a chi ha perso i tuoi dati personali, in qualsiasi Paese dell’Unione europea.',
    navegacion: 'Piè di pagina',
    proyecto: 'Il progetto',
    fuentes: 'Fonti',
    participa: 'Partecipa',
    idioma: 'Lingua',
    autoridades: 'Autorità dell’UE',
    codigo: 'Codice sorgente',
    codigoPronto: 'Codice sorgente (prossimamente)',
    proponerDpd: 'Proponi un’e-mail di RPD',
    creado: 'Creato da',
    y: 'e',
    alojamiento: 'Collaborazione per l’hosting cloud privato con Stackscale.',
    cookies: 'Questo sito non usa cookie, salvo quelli tecnici strettamente necessari',
    cookiesEnlace: 'che può impostare il fornitore di hosting',
    cookiesTitulo: 'Cookie',
    cookiesTexto:
      'Questo sito non imposta cookie propri né di terze parti, né pubblicitari né di analisi. Solo la rete che distribuisce e protegge il sito (Cloudflare) può usare, in casi specifici, un cookie tecnico strettamente necessario per proteggere il sito da attacchi automatizzati. Non serve a identificarti né a seguirti, e per questo non ti chiediamo il consenso.',
  },

  manifiesto: {
    titulo: 'Manifesto',
    descripcion: 'Perché esiste questo sito: chiedere dei propri dati è un diritto e non dovrebbe richiedere un avvocato.',
    h1: 'I tuoi dati, le tue risposte',
    entradilla:
      'Quando un’azienda perde i tuoi dati, di solito ricevi un’e-mail generica, o nemmeno quella. Hai diritto a qualcosa di più: sapere quali dati, cosa è successo e cosa intendono fare. Questo sito esiste perché esercitare questo diritto ti richieda cinque minuti.',
    principios: [
      ['Chiedere è un diritto', 'Il regolamento generale sulla protezione dei dati impone di rispondere entro un mese e gratuitamente. Non è un favore né una lamentela: è la legge.'],
      ['Niente avvocati né moduli infiniti', 'Modelli chiari, con gli articoli citati, che puoi leggere e modificare prima di inviarli.'],
      ['I tuoi dati non sono il nostro business', 'Senza registrazione, senza pubblicità, senza strumenti di analisi e senza conservare nulla. Ciò che scrivi non esce dal tuo browser.'],
      ['Fonti aperte e citate', 'Ogni violazione rimanda alla sua fonte originale ed è mostrata nella lingua in cui è stata pubblicata.'],
      ['Tutta l’Europa', 'Lo stesso regolamento in tutti i Paesi dell’Unione. Il sito parla diverse lingue e vuole parlarne di più.'],
      ['Codice aperto', 'Chiunque può verificare come funziona, copiarlo o migliorarlo.'],
    ],
    cierre: 'Più persone chiedono, più costerà alle organizzazioni non proteggere i dati.',
  },

  criterios: {
    titulo: 'Criteri',
    descripcion: 'Da dove provengono le violazioni e le e-mail dei RPD, come vengono mostrate e chi c’è dietro questo sito.',
    h1: 'Criteri',
    entradilla: 'Cosa pubblichiamo, da dove proviene e con quali limiti.',
    secciones: [
      {
        id: 'fuentes',
        h2: 'Da dove provengono le violazioni',
        parrafos: [
          'ContactDPO: schede nostre su casi, soprattutto in Spagna e in Francia, scritte a partire da comunicati ufficiali e dalla stampa, con il link a ogni fonte. Non usiamo mai gli elenchi di vittime pubblicati dai criminali. Quando ci sono, compaiono per primi gli articoli di opensecurity.es, revistacloud.com e cloudnews.tech, testate dello stesso responsabile di questo sito.',
          'brechas.es: registro editoriale delle violazioni che riguardano persone in Spagna. Prendiamo solo fatti (ente, data, tipi di dati ed e-mail per la protezione dei dati) e link; il testo è nostro e citiamo sempre la scheda originale.',
          'Bonjour la fuite: registro collaborativo delle violazioni che riguardano persone in Francia, con licenza MIT. Prendiamo i suoi dati e link; il testo è nostro e citiamo sempre la scheda originale.',
          'Have I Been Pwned: elenco pubblico di fughe di dati di tutto il mondo, con licenza CC BY 4.0. Escludiamo quelle che segnala come sensibili, gli elenchi di spam, quelle inventate e quelle ritirate.',
          'Le fonti vengono aggiornate ogni volta che si pubblica una nuova versione del sito.',
          'Né questi progetti né ContactDPO sono un canale ufficiale per notificare le violazioni: la notifica si fa all’autorità di protezione dei dati.',
        ],
      },
      {
        id: 'idioma',
        h2: 'Lingua dei testi',
        parrafos: [
          'I testi di Have I Been Pwned sono mostrati così come vengono pubblicati. Gli altri sono scritti da ContactDPO o generati automaticamente a partire dai fatti di ogni caso. Non sono tradotti e ne viene indicata la lingua. Le pagine e i modelli, invece, sono tradotti.',
        ],
      },
      {
        id: 'dpd',
        h2: 'E-mail dei RPD',
        parrafos: [
          'Un’e-mail è «verificata» quando l’abbiamo vista sul sito della stessa organizzazione, di solito nella sua informativa sulla privacy. Conserviamo il link e la data.',
          'Se non l’abbiamo verificata, ma la scheda di brechas.es la cita, la mostriamo indicandolo. Se non c’è, il campo resta vuoto perché tu possa compilarlo.',
          'Le e-mail cambiano: controlla l’informativa sulla privacy dell’organizzazione prima di inviare.',
        ],
      },
      {
        id: 'plantillas',
        h2: 'Modelli',
        parrafos: [
          'Si basano sul regolamento (UE) 2016/679 e, in spagnolo, sulla legge organica spagnola 3/2018. Sono indicativi e non sostituiscono la consulenza di un professionista legale.',
          'Puoi modificare il testo prima di inviarlo. La responsabilità di ciò che invii è tua.',
        ],
      },
      {
        id: 'errores',
        h2: 'Errori',
        parrafos: [
          'Se vedi un dato errato, un’e-mail che non funziona più o un modello migliorabile, segnalacelo dalla pagina Collabora.',
        ],
      },
      {
        id: 'responsable',
        h2: 'Chi c’è dietro',
        parrafos: [
          'È un progetto personale e gratuito, senza sponsor né pubblicità. Non ha alcun legame con le organizzazioni che compaiono né con le autorità per la protezione dei dati.',
        ],
      },
    ],
  },

  colaborar: {
    titulo: 'Collabora',
    descripcion: 'Come aiutare: e-mail dei RPD, traduzioni, fonti di violazioni, correzioni e codice.',
    h1: 'Collabora',
    entradilla: 'Il sito migliora con ogni e-mail verificata, ogni traduzione revisionata e ogni errore corretto.',
    secciones: [
      {
        id: 'dpd',
        h2: 'Proponi un’e-mail di RPD',
        parrafos: [
          'Indica l’organizzazione, l’e-mail e l’indirizzo della pagina della stessa organizzazione in cui compare, di solito la sua informativa sulla privacy. Senza quella pagina non possiamo contrassegnarla come verificata.',
        ],
      },
      {
        id: 'traducir',
        h2: 'Traduci o revisiona una lingua',
        parrafos: [
          'Tranne lo spagnolo, il sito è stato tradotto con l’IA. Le lettere hanno bisogno soprattutto della revisione di madrelingua con conoscenze in materia di protezione dei dati: sono testi che le persone inviano ad aziende e autorità. Ogni lingua si trova in una cartella del codice, e la guida TRANSLATING.md spiega come revisionarla o aggiungerne una.',
        ],
      },
      {
        id: 'fuentes',
        h2: 'Suggerisci una fonte di violazioni',
        parrafos: [
          'Cerchiamo registri pubblici di violazioni per organizzazione, con una licenza che ne consenta il riutilizzo e un formato leggibile in modo automatico.',
        ],
      },
      {
        id: 'errores',
        h2: 'Correggi un errore',
        parrafos: [
          'Un’e-mail che torna indietro, una data sbagliata, una frase poco chiara: tutto conta. Includi la fonte che lo dimostra.',
        ],
      },
      {
        id: 'codigo',
        h2: 'Codice sorgente',
        parrafos: ['Il sito è open source con licenza MIT.'],
      },
    ],
    acceso: 'Per ora il repository è privato. Diamo accesso a persone qualificate che vogliono collaborare a traduzioni, testi legali o codice, dopo aver verificato che il contatto sia reale. Scrivici indicando chi sei, in che cosa vuoi aiutare e il tuo nome utente GitHub.',
    contacto: 'Scrivi all’autore',
    repositorio: 'Vedi il repository',
  },

  avisoCompleto: {
    h2: 'L’avviso che ti hanno inviato è completo?',
    intro: 'Se la violazione comporta un rischio elevato per te, l’organizzazione deve avvisarti senza ingiustificato ritardo e con un linguaggio chiaro (articolo 34 del RGPD). Confronta il messaggio con questo elenco.',
    debe: 'Il RGPD obbliga a dire',
    obligatorio: [
      'Che cosa è successo: la natura della violazione.',
      'A chi chiedere: i contatti dell’RPD o di un altro punto di contatto.',
      'Quali sono le probabili conseguenze.',
      'Quali misure hanno adottato o adotteranno per rimediare e ridurre i danni.',
    ],
    ademas: 'L’autorità spagnola chiede inoltre',
    recomendado: [
      'Quando è successo.',
      'Quali dati personali sono coinvolti.',
      'Che cosa puoi fare tu per proteggerti.',
    ],
    cierre: 'Se manca qualcosa, chiedilo: la lettera per una violazione di questo sito riguarda quasi tutti questi punti. Secondo l’autorità spagnola, un avviso incompleto può essere considerato come non effettuato, quindi conservalo nel caso tu debba presentare un reclamo. Se non c’è un rischio elevato, potrebbero non essere obbligati ad avvisarti, ma puoi chiedere comunque.',
    enlace: 'Ti hanno avvisato? Controlla se il messaggio è completo',
  },

  filtro: {
    nav: 'Filtra per paese',
    todos: 'Tutti i paesi',
    buscar: 'Cerca un paese',
    ninguno: 'Nessun paese corrisponde',
    brechas: 'Violazioni',
    empresas: 'Organizzazioni',
    anios: 'Tutti gli anni',
    riesgos: 'Tutti i livelli di rischio',
    notaRiesgo: 'Il rischio è indicativo e dipende dal dato più delicato di ogni caso: molto alto per dati sanitari o altri dati particolarmente protetti, o carte complete; alto per documenti d’identità, conti bancari o password; medio per dati di contatto; basso se si tratta solo dell’e-mail. Se la fonte indica già un rischio, mostriamo il suo. Non dice quante persone sono coinvolte.',
    mas: 'Mostra altri',
    filtros: 'Filtri',
    limpiar: 'Cancella filtri',
    nada: 'Nessun risultato con questi filtri.',
    nota: 'Il paese deriva dalla scheda o dall’indirizzo web dell’organizzazione. Le violazioni senza un paese chiaro sono in «Tutti i paesi».',
  },

  paginacion: {
    anterior: 'Precedente',
    siguiente: 'Successiva',
    pagina: (n: number, total: number) => `Pagina ${n} di ${total}`,
    titulo: (n: number) => `Violazioni recenti, pagina ${n}`,
    nav: 'Paginazione',
  },

  ico: {
    nombre: 'ICO (Regno Unito)',
    titulo: 'Notifiche all’ICO',
    texto: (n: number) => `Questa organizzazione ha notificato ${n === 1 ? 'un incidente di sicurezza informatica' : `${n} incidenti di sicurezza informatica`} con dati personali all’ICO, l’autorità per la protezione dei dati del Regno Unito.`,
    aviso: 'L’ICO pubblica solo l’organizzazione, il settore e le date: non dice quali dati sono stati coinvolti né quante persone. Il fatto che sia stato notificato non significa che sia stato grave; chiedi al RPD se ti riguarda.',
    uk: 'Nel Regno Unito si applica il UK GDPR, con gli stessi diritti del RGPD. Se non rispondono, il reclamo si presenta all’ICO.',
    recibida: 'Notificato',
    cerrada: 'Chiuso dall’ICO',
    decision: 'Decisione',
    ref: 'Pratica',
    sector: 'Settore',
    licencia: 'Contiene informazioni del settore pubblico concesse in licenza ai sensi della Open Government Licence v3.0.',
    noEncontrada: 'Non abbiamo trovato questa organizzazione nei dati dell’ICO.',
    criterio: 'ICO (Regno Unito): casi di violazione che le organizzazioni notificano all’autorità britannica, pubblicati ogni trimestre con licenza Open Government Licence v3.0. Usiamo solo quelli contrassegnati come incidente di sicurezza informatica e li raggruppiamo per organizzazione. Non includono una descrizione né i tipi di dati.',
  },

  marco: {
    avisoSuspendida: 'Avviso: quando abbiamo verificato, questa autorità aveva temporaneamente sospeso la presentazione dei reclami. Controlla la sua pagina.',
    avisoLander: (enlace: string) => `In Germania, delle aziende private si occupa l’autorità di ciascuno Stato federato: ${enlace}.`,
    listaLander: 'elenco delle autorità dei Länder',
    idioma: 'Lingua della lettera',
    idiomaAyuda: 'Per impostazione predefinita, quella del sito. Cambiala se l’organizzazione si trova in un altro Paese.',
    entidad: 'Dove si trova l’organizzazione?',
    entidadAyuda: 'Determina quale legge cita la lettera. Se non lo sai, si cita solo il RGPD, valido in tutta l’UE.',
    residencia: 'Dove vivi?',
    residenciaAyuda: 'Determina a quale autorità puoi presentare reclamo se non ti rispondono: puoi sempre farlo nel tuo Paese, anche se l’organizzazione si trova in un altro.',
    noSe: 'Non lo so',
    elige: 'Scegli il tuo Paese',
    ue: 'Unione europea',
    eee: 'Spazio economico europeo',
    otros: 'Altri',
    fuera: 'Fuori dall’Europa',
    autoridadDe: (enlace: string) => `Copialo nel tuo reclamo all’autorità per la protezione dei dati: ${enlace}. Allega la tua richiesta e la prova di averla inviata.`,
    tambienIco: (enlace: string) => `Poiché l’organizzazione si trova nel Regno Unito, puoi presentare reclamo anche all’${enlace}.`,
    autonomicas: (lista: string) => `Contro un ente pubblico regionale o locale dell’Andalusia, della Catalogna o dei Paesi Baschi si presenta reclamo all’autorità di quella regione, non all’AEPD: ${lista}.`,
    fueraAyuda: 'Se vivi fuori dall’Europa, puoi presentare reclamo all’autorità del Paese in cui si trova l’organizzazione o del Paese in cui è avvenuta la violazione.',
  },

  blf: {
    volumen: 'Interessati',
    subcontratista: 'Tramite',
    reivindicada: 'Rivendicata da chi afferma di avere i dati; l’organizzazione non l’ha confermata.',
    sensibles: 'Include categorie particolari di dati (art. 9 RGPD): salute, opinioni, origine…',
  },

  requisitos: {
    h2: 'Requisiti di alcune autorità',
    intro:
      'Ogni autorità ha la propria procedura. Abbiamo verificato queste differenze il 20 dicembre 2026; controlla sempre la pagina della tua autorità prima di presentare reclamo.',
    lista: [
      ['Ungheria, Polonia e Bulgaria', 'per presentare reclamo online richiedono un’identificazione o una firma elettronica del loro Paese. Senza, bisogna usare un’altra via, come la posta: controlla la loro pagina.'],
      ['Lettonia, Slovenia, Romania e Germania', 'non hanno un modulo web. Il reclamo si presenta con un documento scaricabile, per e-mail o per posta, oppure con un PDF.'],
      ['Germania', 'delle aziende private si occupa l’autorità di ciascuno Stato federato (Land), non quella federale.'],
      ['Svezia', 'richiede di essersi prima rivolti all’organizzazione e di aver atteso un mese, come fa questo sito.'],
      ['Belgio', 'quando abbiamo verificato, aveva temporaneamente sospeso la presentazione dei reclami.'],
    ],
  },

  traduccion: {
    aviso: 'Questa traduzione è stata realizzata con l’IA ed è in attesa di revisione da parte di un madrelingua.',
    revisar: 'Aiuta a revisionarla',
    todos: 'Tutte le lingue',
  },
}

export default paginas
