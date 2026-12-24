import type { Guias } from '../es/guias'

const guias: Guias = {
  guias: {
    titulo: 'Guide',
    lema: 'Risposte brevi a ciò che preoccupa di più dopo una violazione di dati.',
    todas: 'Tutte le guide',
    otras: 'Altre guide',
    fuentes: 'Su cosa ci basiamo',
    lista: {
      documento: {
        ruta: 'il-mio-documento-di-identita-e-trapelato',
        titulo: 'È trapelato il mio documento di identità: cosa faccio',
        lema: 'Con una copia del documento è più facile fingersi te che con il solo numero. Ecco a cosa fare attenzione.',
        partes: [
          { t: 'Scopri che cosa è uscito', p: ['Chiedi all’organizzazione se è trapelato solo il numero o anche una foto o una copia del documento.'] },
          { t: 'Controlla che cosa si fa a tuo nome', p: ['Controlla i tuoi conti e diffida di lettere, fatture o avvisi di debito che non riconosci.', 'Chiedi alle centrali rischi e alle banche dati sui crediti del tuo Paese quali dati hanno su di te. La prima copia è gratuita.'] },
          { t: 'Se qualcuno ha già usato la tua identità', p: ['Denuncialo alla polizia e conserva una copia della denuncia.', 'Inviala all’azienda con cui è stato stipulato qualcosa a tuo nome e chiedi di annullarlo e di cancellare il debito.'] },
          { t: 'Quando rinnovarlo', p: ['Se è uscita una copia, chiedi alla polizia o all’ufficio che lo rilascia se devi rinnovarlo. In alcuni Paesi il numero non cambia con il rinnovo.'] },
        ],
      },
      banco: {
        ruta: 'hanno-il-mio-numero-di-conto',
        titulo: 'Hanno il mio numero di conto: cosa possono fare',
        lema: 'Possono provare ad attivare addebiti diretti o fingersi la tua banca.',
        partes: [
          { t: 'Per prima cosa', p: ['Avvisa la tua banca e controlla spesso i movimenti, anche quelli piccoli.', 'Chiedi se puoi limitare le aziende autorizzate agli addebiti diretti.'] },
          { t: 'Se vedi un addebito che non hai autorizzato', p: ['Contestalo alla banca appena lo vedi: il termine massimo è di tredici mesi.', 'La banca deve restituirti il denaro al più tardi entro la fine del giorno lavorativo successivo. Può ritardare solo se ha motivi per sospettare che la frode l’abbia commessa tu.', 'Un addebito diretto in euro che avevi autorizzato può essere rimborsato entro otto settimane. Per altre valute, chiedi alla banca.'] },
          { t: 'Attenzione alla telefonata della «banca»', p: ['Chi ha il tuo nome e il tuo numero di conto può fingere di chiamare dalla tua banca. Non dare codici o password e non spostare denaro su un «conto sicuro».', 'Riattacca e chiama tu il numero scritto sulla tua carta.'] },
        ],
      },
      clave: {
        ruta: 'la-mia-password-e-trapelata',
        titulo: 'La mia password è trapelata: quali cambiare prima',
        lema: 'Il pericolo non è solo l’account colpito, ma tutti quelli con la stessa password.',
        partes: [
          { t: 'Cambia prima queste', p: ['Quella del servizio colpito e quella della tua e-mail, perché da lì si recuperano le altre.', 'Poi la banca, i negozi con la tua carta salvata e i social, se usavi la stessa password o una simile.'] },
          { t: 'Butta fuori chi è già entrato', p: ['Chiudi le sessioni aperte su altri dispositivi. Nella posta, controlla che nessuno abbia cambiato i dati di recupero o aggiunto un inoltro.'] },
          { t: 'Anche se era cifrata', p: ['A volte le password cifrate si possono decifrare, soprattutto se sono corte o comuni. Cambiala comunque.'] },
          { t: 'Attiva la verifica in due passaggi', p: ['Così a chi ha la tua password mancherà il secondo passaggio. Di solito si trova nelle impostazioni di sicurezza di ogni account.'] },
          { t: 'Una diversa per ogni sito', p: ['Un gestore di password le crea e le ricorda per te.'] },
        ],
      },
      mensajes: {
        ruta: 'riconoscere-un-messaggio-falso',
        titulo: 'Come riconoscere un messaggio falso dopo una violazione',
        lema: 'Con i tuoi dati veri, una truffa sembra molto più credibile.',
        partes: [
          { t: 'Segnali di allarme', p: ['Ti mette fretta o paura.', 'Ti chiede una password, un codice o un pagamento.', 'Vuole che tu apra un link o installi qualcosa.', 'Usa i tuoi dati per sembrare affidabile. Conoscerli non dimostra chi è.'] },
          { t: 'Come verificare', p: ['Non rispondere e non usare il link. Vai tu sul sito ufficiale o chiama un numero che già conosci.', 'L’organizzazione può davvero avvisarti via e-mail, ma non ha bisogno della tua password per farlo.'] },
          { t: 'Se hai già cliccato o dato dei dati', p: ['Se hai installato qualcosa, scollega il dispositivo da internet, non usarlo per entrare nei tuoi account e chiedi aiuto.', 'Se hai dato i dati della carta o un codice, chiama subito la banca.', 'Se hai scritto una password, cambiala ovunque la usi, da un dispositivo sicuro.', 'Conserva il messaggio e denuncialo.'] },
        ],
      },
      preguntar: {
        ruta: 'chiedere-a-un-azienda-dei-tuoi-dati',
        titulo: 'Come chiedere a un’azienda dei tuoi dati',
        lema: 'Hai il diritto di sapere quali tuoi dati ha, e deve avvisarti se una violazione comporta un rischio elevato per te. Chiedere è gratis.',
        partes: [
          { t: 'A chi scrivere', p: ['Al responsabile della protezione dei dati, se l’organizzazione ne ha uno. Di solito l’e-mail è nell’informativa sulla privacy. Se non la trovi, scrivi all’assistenza clienti.'] },
          { t: 'Che cosa chiedere', p: ['Se i tuoi dati sono coinvolti e quali.', 'Che cosa è successo, da quando e che cosa hanno fatto per rimediare.', 'Una copia dei dati che hanno su di te e con chi li hanno condivisi.'] },
          { t: 'Come farlo', p: ['Scrivi dall’e-mail con cui ti conoscono e conservane una copia. Non inviare il documento di identità se non te lo chiedono con un motivo.'] },
          { t: 'Quanto tempo hanno', p: ['Un mese. Possono prorogarlo di altri due se il caso è complesso, ma devono avvisarti entro il primo mese.', 'Se non rispondono o la risposta non ti convince, puoi presentare un reclamo all’autorità per la protezione dei dati.'] },
        ],
      },
      dinero: {
        ruta: 'mi-chiedono-soldi-o-mi-offrono-un-risarcimento',
        titulo: 'Mi chiedono soldi o mi offrono un risarcimento',
        lema: 'Dopo una violazione possono capitare entrambe le cose. Diffida: spesso è una truffa.',
        partes: [
          { t: 'Se minacciano di pubblicare i tuoi dati', p: ['Non pagare e non rispondere: pagare non garantisce che li cancellino e può portare altre richieste.', 'Conserva i messaggi e denuncialo alla polizia.'] },
          { t: 'Se ti offrono un risarcimento', p: ['Diffida se non l’hai chiesto, se arriva con un link o se ti chiedono una password o un pagamento anticipato.', 'Verifica sul sito ufficiale dell’organizzazione, senza usare il link del messaggio.'] },
          { t: 'Quando si può davvero chiedere', p: ['La legge sulla protezione dei dati ti dà diritto a un risarcimento se l’organizzazione l’ha violata e questo ti ha causato un danno, materiale o morale.', 'La sola violazione non basta: devi dimostrare il danno. Il timore fondato che i tuoi dati vengano usati può contare.', 'Si chiede all’organizzazione o in tribunale. L’autorità per la protezione dei dati può sanzionare, ma di solito non concede risarcimenti. Conserva fatture, denunce e messaggi, e consulta prima un avvocato o un’associazione di consumatori.'] },
        ],
      },
    },
  },
  meses: {
    titulo: 'Il mese in dati',
    lema: 'Un riepilogo di ogni mese, fatto con i casi che raccogliamo.',
    casos: 'Casi del mese',
    anterior: 'Mese precedente: {x}',
    destacados: 'Casi a rischio più alto',
    nota: 'Le cifre possono cambiare un po’ se in seguito emergono casi di quel mese.',
    base: 'Casi di questo mese in cui si conosce il tipo di dato: {x}.',
    otros: 'Altri mesi',
  },
}

export default guias
