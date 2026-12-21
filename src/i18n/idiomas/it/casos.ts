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
}

export default casos
