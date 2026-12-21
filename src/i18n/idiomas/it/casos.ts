import type { Casos } from '../es/casos'

const casos: Casos = {
  proveedores: {
    titulo: 'Fornitori attaccati',
    lema: 'A volte l’attacco non colpisce l’azienda che conosci, ma un’altra che lavora per lei.',
    de: 'Coinvolte tramite {x}',
    texto: 'Se hai avuto a che fare con una di queste organizzazioni, i tuoi dati possono essere usciti dai sistemi di {x}, anche se quel nome non ti dice nulla. Può trattarsi di più di un attacco.',
    quien: 'A chi scrivere? Di solito all’organizzazione con cui hai avuto a che fare: ha scelto lei il servizio ed è lei che deve risponderti.',
    ficha: 'Scheda di {x}',
    otros: 'Altri fornitori',
  },
  estados: {
    estado: 'Stato',
    confirmada: 'Confermata',
    pendiente: 'Da confermare',
    anunciada: 'Annunciata dall’autore dell’attacco',
    todos: 'Tutti gli stati',
    nota: '«Confermata» significa che ne danno notizia l’organizzazione, un’autorità, la stampa o il registro di origine. «Annunciata dall’autore dell’attacco», che l’organizzazione non l’ha confermata.',
  },
  consulta: {
    titulo: 'Ha senso scrivere già ora?',
    ayuda: 'Tre domande per orientarti. Non conserviamo le tue risposte.',
    p1: 'Sei o sei stato cliente, utente o dipendente di questa organizzazione?',
    p2: 'Ti ha avvisato o ha confermato quali dati sono coinvolti?',
    p3: 'Le hai già scritto?',
    si: 'Sì',
    no: 'No',
    inicio: 'Rispondi e ti suggeriamo il passo successivo. La decisione è tua.',
    ajeno: 'Se non hai mai avuto rapporti con l’organizzazione, forse non sei coinvolto. Se hai ricevuto un avviso, verifica prima che sia autentico.',
    puedes: 'Puoi chiederle se sei coinvolto e con quali dati. Rileggi bene la lettera prima di inviarla.',
    escrito: 'Se è passato un mese senza risposta, puoi inviare un sollecito o rivolgerti all’autorità per la protezione dei dati.',
  },
  queHacer: {
    titulo: 'Che cosa fare per ogni tipo di dato',
    lema: 'Seleziona i dati indicati nell’avviso e vedrai che cosa fare per prima cosa. Non conserviamo le tue scelte.',
    pregunta: 'Quali tuoi dati sono usciti?',
    despues: 'Vuoi chiedere all’organizzazione? Cercala e guarda se ha senso scriverle già ora.',
    datos: {
      clave: { nombre: 'Password', primero: 'Cambiala in quel servizio e in tutti gli altri in cui la usi.', luego: 'Poi attiva la verifica in due passaggi.' },
      tarjeta: { nombre: 'Carta bancaria', primero: 'Avvisa la tua banca e chiedi se devi bloccarla.', luego: 'Controlla gli addebiti e contesta al più presto quelli che non riconosci.' },
      banco: { nombre: 'Conto bancario', primero: 'Avvisa la tua banca che il tuo numero di conto è stato esposto e controlla i movimenti.', luego: 'Contesta alla tua banca quelli che non hai autorizzato.' },
      documento: { nombre: 'Documento d’identità o codice previdenziale', primero: 'Fai attenzione a contratti o prestiti a tuo nome che non hai richiesto.', luego: 'Se è uscita una copia, chiedi alla polizia se devi denunciarlo e rinnovare il documento. Se qualcuno usa la tua identità, sporgi denuncia.' },
      salud: { nombre: 'Dati sanitari', primero: 'Diffida di chi li cita per chiederti denaro o altri dati.', luego: 'Anche se conosce dettagli reali, può essere una truffa.' },
      contacto: { nombre: 'Telefono, e-mail o indirizzo', primero: 'Diffida di chiamate e messaggi che citano il caso per chiederti password o pagamenti.', luego: 'Vai tu sul sito ufficiale, non dal link che ti inviano.' },
    },
  },
  baja: {
    titulo: 'Non sei più cliente?',
    texto: 'Puoi chiedere di cancellare i dati che ti riguardano e che non servono più. Così ci sarà meno da perdere se dovesse succedere di nuovo.',
    retener: 'Possono conservare ciò che la legge impone, come le fatture, ma devono dirti che cosa conservano e perché.',
    bloqueo: 'In Spagna, ciò che va conservato per legge, come le fatture, deve essere bloccato perché non venga usato per altri scopi.',
    cliente: 'Se sei ancora cliente, dovrai prima chiudere il tuo account o il contratto.',
    consejo: 'Scrivi dall’indirizzo e-mail con cui ti conoscono e non allegare il documento d’identità se non te lo chiedono con un motivo.',
    modelo: '{x}: modello ufficiale',
    web: '{x}: sito ufficiale',
  },
  correccion: {
    titulo: 'C’è qualcosa di sbagliato in questa scheda?',
    texto: 'Puoi scriverci, ma aggiorniamo le schede con quanto pubblicano l’organizzazione coinvolta, i siti che seguono le fughe di dati e i mezzi di informazione. Se in futuro cambieremo modo di procedere, lo diremo qui.',
    entidad: 'Se rappresenti l’organizzazione, la cosa più utile è pubblicare un comunicato: lo collegheremo insieme alle altre fonti.',
    escribir: 'Scrivi a ContactDPO',
    asunto: 'Scheda di {x}',
  },
}

export default casos
