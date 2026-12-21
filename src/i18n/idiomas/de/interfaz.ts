/** Textos de la interfaz: menús, portada, ficha, formulario… */
import { formatoFecha } from '../../comun'
import type { Interfaz } from '../es/interfaz'
import plantillas, { fecha, locale } from './plantillas'

const de: Interfaz = {
  codigo: 'de',
  nombre: 'Deutsch',
  locale,
  fecha,
  fechaCorta: (iso: string) => formatoFecha(locale, iso, 'corta'),
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  /** Qué hace la web, en este idioma; la marca (ContactDPO) es la misma en todos. */
  descriptor: 'Frag den DSB',
  saltar: 'Zum Inhalt springen',
  inicio: 'Startseite',
  idioma: 'Sprache',
  nav: { escribir: 'An einen DSB schreiben', como: 'So funktioniert es', privacidad: 'Datenschutz' },
  pie: {
    lema: 'Kostenlos, ohne Anmeldung, und nichts von dem, was Sie eingeben, wird gespeichert.',
    fuentes: 'Quellen der Datenpannen',
    aviso: 'Vergewissern Sie sich vor dem Absenden einer Beschwerde, dass Sie in Ihrem Fall dazu berechtigt sind. Diese Website bietet keine Rechtsberatung und empfiehlt keinen Versand: Sie zeigt nur, was Sie tun könnten, falls es auf Sie zutrifft.',
  },

  portada: {
    titulo: 'ContactDPO: Erfahren Sie, was mit Ihren geleakten Daten passiert ist',
    antetitulo: 'Kostenlos · Ohne Anmeldung · Ihre Daten bleiben bei Ihnen',
    lema: 'Fragen Sie, wer Ihre Daten verloren hat, was mit ihnen passiert ist.',
    entradilla:
      'Suchen Sie die Organisation, geben Sie Ihre Angaben ein, und wir entwerfen das Schreiben an ihre(n) Datenschutzbeauftragte(n) mit den passenden Artikeln. Sie verschicken es selbst, aus Ihrem eigenen E-Mail-Programm.',
    buscar: 'Unternehmen oder Behörde',
    buscarAyuda: (total: string, conBrechasEs: boolean, conBonjour: boolean) =>
      `Unter ${total} Datenpannen aus eigenen Quellen, Unternehmen und Medien, ${conBrechasEs ? 'brechas.es, ' : ''}${conBonjour ? 'Bonjour la fuite, ' : ''}Have I Been Pwned und dem ICO. Ihre Eingabe verlässt Ihren Browser nicht.`,
    sinResultados: 'Diese Organisation haben wir nicht gefunden. Sie können ihrem DSB trotzdem mit der allgemeinen Vorlage schreiben.',
    escribirSinBrecha: 'An eine beliebige Organisation schreiben',
    resultados: (n: number) => (n ? `${n} ${n === 1 ? 'Ergebnis' : 'Ergebnisse'}` : 'Keine Ergebnisse'),
    conDpd: 'DSB-E-Mail bekannt',
    recientes: 'Aktuelle Datenpannen',
    noEsta: 'Nicht dabei? An eine beliebige Organisation schreiben →',
  },

  pasos: {
    titulo: 'So funktioniert es',
    lista: [
      { t: 'Organisation suchen', d: 'Das Unternehmen oder die Behörde mit der Datenpanne oder mit Ihren Daten.' },
      { t: 'Auswählen und ausfüllen', d: 'Beschwerde, Auskunft, Löschung oder Erinnerung. Sie sehen das Schreiben beim Tippen.' },
      { t: 'Selbst verschicken', d: 'Es öffnet sich in Ihrem E-Mail-Programm, adressiert an den DSB. Die Antwortfrist beträgt einen Monat.' },
    ],
  },

  ficha: {
    titulo: (entidad: string) => `Datenpanne bei ${entidad}: Fragen Sie den DSB`,
    descripcion: (entidad: string, f: string) =>
      `Was über die Datenpanne bei ${entidad} vom ${fecha(f)} bekannt ist und wie Sie den Datenschutzbeauftragten fragen, ob Sie betroffen sind.`,
    volver: 'Andere Organisation suchen',
    antetitulo: 'Datenpanne',
    aviso: 'Meldung',
    publicada: 'Veröffentlicht',
    incidente: 'Vorfall',
    cuentas: 'Betroffene Konten',
    riesgo: 'Risiko',
    riesgos: { 'muy-alto': 'Sehr hoch', alto: 'Hoch', medio: 'Mittel', bajo: 'Niedrig' },
    dpd: 'DSB',
    dpdOk: 'E-Mail geprüft',
    dpdFuente: 'E-Mail laut brechas.es',
    dpdNo: 'E-Mail noch unbekannt',
    dpdDerechos: 'E-Mail für Betroffenenrechte',
    dpdPostal: 'Nur per Post',
    pendiente: 'Umfang unklar: Die Organisation hat noch nicht mitgeteilt, welche Daten betroffen sind.',
    esperar: 'Im Moment ist es nicht sinnvoll, das Schreiben zur Datenpanne zu senden: Die Organisation weiß womöglich selbst noch nicht, ob Sie betroffen sind. Warten Sie, bis sie das klärt oder Sie benachrichtigt.',
    noVerificada: 'Have I Been Pwned konnte diese Datenpanne nicht verifizieren.',
    quePaso: 'Was passiert ist',
    datos: 'Betroffene Daten',
    respuesta: 'Was die Organisation getan hat',
    consejo: 'Was Sie tun können',
    fuentes: 'Quellen',
    fichaDe: 'Eintrag von',
    textoEn: (idioma: string) => `Text auf ${idioma}, wie von der Quelle veröffentlicht.`,
    /** Fichas escritas por nosotros. */
    textoPropio: (idioma: string, revisado: string) => `Text auf ${idioma}, von ContactDPO anhand der genannten Quellen verfasst. Zuletzt geprüft: ${revisado}.`,
    textoGenerado: (idioma: string, fuente: string) => `Text auf ${idioma}, von ContactDPO aus den von ${fuente} erfassten Fakten erstellt.`,
  },

  escribir: {
    titulo: 'An den DSB einer beliebigen Organisation schreiben',
    descripcion:
      'Vorlagen, um Ihre Datenschutzrechte gegenüber jedem Unternehmen oder jeder Behörde wahrzunehmen, auch wenn sie nicht in unserem Register steht.',
    antetitulo: 'Ihre Rechte',
    entradilla:
      'Auch ohne Datenpanne haben Sie das Recht zu erfahren, welche Daten ein Unternehmen oder eine Behörde über Sie speichert, wofür, und deren Löschung zu verlangen.',
  },

  generador: {
    titulo: 'Schreiben vorbereiten',
    privacidad: 'Ihre Eingaben verlassen Ihren Browser nicht: Die Nachricht öffnet sich in Ihrem E-Mail-Programm.',
    paso1: 'Was möchten Sie wissen?',
    grupos: { inicial: 'Erste Anfrage', seguimiento: 'Wenn keine Antwort kam' },
    paso2: 'An wen?',
    paso2Autoridad: 'Gegen wen?',
    paso3: 'Ihre Angaben',
    paso3Ayuda: 'Damit kann die Organisation Sie identifizieren. Sie werden nirgends gespeichert.',
    paso4: 'Prüfen und senden',
    obligatorio: 'Pflichtfeld',
    paraEnviar: 'für den Versand per E-Mail',
    campos: {
      nombre: 'Vor- und Nachname',
      correo: 'Ihre E-Mail',
      documento: 'Ausweisnummer',
      telefono: 'Telefon',
      entidad: 'Organisation',
      fechaAviso: 'Datum der Meldung',
      fechaSolicitud: 'Datum Ihrer Anfrage',
    },
    ejemplos: { nombre: 'Vorname Nachname', correo: 'sie@beispiel.de', dpd: 'datenschutz@firma.de', documento: '', telefono: '' },
    cambiarEntidad: 'Organisation ändern',
    correoDpd: 'E-Mail des DSB',
    dpdComprobado: (enlace: string) => `Geprüft in ${enlace}. Bitte prüfen Sie, ob sie noch aktuell ist.`,
    dpdPolitica: 'ihrer Datenschutzerklärung',
    dpdDeBrechas: 'Laut Eintrag von brechas.es. Bitte in der Datenschutzerklärung prüfen.',
    dpdAyuda: 'Sie steht in der Datenschutzerklärung auf der Website. Sie beginnt oft mit „datenschutz“, „dsb“ oder „privacy“.',
    derechosAyuda: 'Diese Adresse nennt die Organisation für die Ausübung von Betroffenenrechten; es ist nicht die ihres DSB.',
    postalTitulo: 'Postanschrift des DSB',
    postalAyuda: 'Wir haben keine E-Mail-Adresse des DSB gefunden. Drucken Sie den Brief aus, unterschreiben Sie ihn und senden Sie ihn per Einschreiben. Bewahren Sie den Beleg auf.',
    buscarDpd: 'Datenschutzerklärung suchen',
    buscarDpdConsulta: (entidad: string) => `${entidad} Datenschutzerklärung Datenschutzbeauftragter`,
    otraPestana: '(öffnet in neuem Tab)',
    errorCorreo: 'Das sieht nicht nach einer gültigen E-Mail aus. Prüfen Sie @ und Domain.',
    errorDocumento: 'Der Buchstabe passt nicht zur Nummer. Bitte prüfen.',
    ayudaCorreo: 'Die Adresse, unter der die Organisation Sie kennt: So findet sie Sie ohne Ausweiskopie.',
    ayudaDocumento: 'Nur wenn die Organisation Sie nicht anders identifizieren kann. Schicken Sie keine Ausweiskopie, wenn sie nicht begründet verlangt wird.',
    opcionales: 'Ausweisnummer oder Telefon hinzufügen',
    opcional: '(optional)',
    para: 'An',
    asunto: 'Betreff',
    mensaje: 'Nachricht',
    sinDpd: '[E-Mail des DSB]',
    abrirCorreo: 'In meinem E-Mail-Programm öffnen',
    copiar: 'Kopieren',
    copiarDpd: 'E-Mail des DSB kopieren',
    copiarAsunto: 'Betreff kopieren',
    copiarMensaje: 'Nachricht kopieren',
    copiado: 'Kopiert',
    largo: 'Die Nachricht ist zu lang für Ihr E-Mail-Programm. Beim Öffnen kopieren wir den Text: Fügen Sie ihn in die E-Mail ein.',
    sinCorreo: 'Ihr E-Mail-Programm öffnet sich nicht oder der Text ist abgeschnitten? Kopieren Sie Empfänger, Betreff und Nachricht in eine neue E-Mail.',
    sinJs: 'Suche und Formular benötigen JavaScript, weil das Schreiben in Ihrem Browser erstellt wird.',
    falta: (cosas: string[]) => `Es fehlt noch: ${cosas.join(', ').replace(/, ([^,]*)$/, ' und $1')}.`,
    faltas: {
      entidad: 'der Name der Organisation',
      dpd: 'die E-Mail des DSB',
      nombre: 'Ihr Name',
      correo: 'Ihre E-Mail',
      fechaSolicitud: 'das Datum Ihrer Anfrage',
    },
    plazoVigente: (hasta: string) => `Seit Ihrer Anfrage ist noch kein Monat vergangen. Warten Sie das Ende der Frist ab, es sei denn, Sie haben bereits eine unzureichende Antwort erhalten. Fristende: ${hasta}.`,
    listoEnviar: 'Bereit zum Senden.',
    listoCopiar: 'Bereit zum Kopieren.',
    listoImprimir: 'Bereit zum Drucken und Verschicken per Post.',
    autoridad: (enlace: string) => `Kopieren Sie ihn in Ihre Beschwerde bei der ${enlace}. Fügen Sie Ihre Anfrage und einen Versandnachweis bei.`,
    autoridadGenerica: 'Kopieren Sie ihn und reichen Sie ihn bei der Datenschutzbehörde Ihres Landes ein.',
    autoridadesUe: 'Liste der Datenschutzbehörden in der EU',
    plazo: 'Die Antwortfrist beträgt einen Monat.',
    plazoTexto: 'Bewahren Sie eine Kopie der E-Mail auf: Sie brauchen sie für eine Beschwerde bei der Behörde.',
    imprimir: 'Drucken oder als PDF speichern',
    recordar: 'In einem Monat erinnern',
    recordarAyuda: 'Lädt einen Termin für Ihren Kalender herunter. Er enthält nur den Namen der Organisation und den Link zu dieser Seite.',
    recordarTitulo: (entidad: string) => `Prüfen, ob ${entidad || 'die Organisation'} meine Anfrage beantwortet hat`,
    recordarTexto: 'Ohne Antwort: Erinnerung schicken oder Beschwerde bei der Aufsichtsbehörde einlegen:',
    recordarArchivo: 'dsb-erinnerung.ics',
    impresoFecha: 'Datum',
    textoEscrito: 'Text des Schreibens',
  },

  privacidad: {
    titulo: 'Datenschutz',
    descripcion: 'Welche Daten diese Website verarbeitet: keine Ihrer Eingaben.',
    h1: 'Wir speichern nicht, was Sie eingeben',
    entradilla:
      'Diese Website besteht aus statischen Seiten. Die Vorlagen werden in Ihrem Browser ausgefüllt und an keinen unserer Server gesendet.',
    h2a: 'Was mit Ihren Daten passiert',
    puntos: [
      'Die Schaltfläche „In meinem E-Mail-Programm öffnen“ übergibt den Text an Ihr eigenes E-Mail-Programm. Sie entscheiden, ob Sie ihn senden.',
      'Es gibt keine Konten, keine abgeschickten Formulare und keine Datenbank.',
      'Wir verwenden keine Cookies und speichern nichts in Ihrem Browser.',
      'Keine Analyse-Tools und keine Skripte Dritter. Die Schriften werden von dieser Website geladen.',
      'Die Suche lädt einen Index der Datenpannen herunter und filtert ihn auf Ihrem Gerät: Ihre Eingabe verlässt es nicht.',
      'Die Kalendererinnerung wird in Ihrem Browser erzeugt und enthält nur den Namen der Organisation und den Link zur Seite.',
    ],
    h2b: 'Was protokolliert wird',
    parrafos: [
      'Um die Seiten auszuliefern und vor Angriffen zu schützen, laufen Ihre IP-Adresse und andere technische Daten der Anfrage über Cloudflare, das die Website verteilt, und über unseren Server. Unser Server wird bei Stackscale gehostet. Auf unserem Server führen wir kein Besuchsprotokoll. Cloudflare kann diese Daten gemäß seiner Datenschutzerklärung für begrenzte Zeit aufbewahren.',
      'Ihr Browser kann anbieten, Name oder E-Mail automatisch auszufüllen: Das ist eine Browserfunktion, und die Daten bleiben auf Ihrem Gerät.',
    ],
    h2c: 'Verantwortlicher und Ihre Rechte',
    responsable: 'Verantwortlich für diese Website:',
    derechos: [
      'Rechtsgrundlage ist das berechtigte Interesse, die Website bereitzustellen und zu sichern (Art. 6 Abs. 1 Buchst. f DSGVO). Cloudflare ist ein Unternehmen aus den USA; diese Daten können daher mit den von der DSGVO geforderten Garantien außerhalb des Europäischen Wirtschaftsraums verarbeitet werden.',
      'Sie können Ihre Rechte auf Auskunft, Löschung, Widerspruch und die weiteren Rechte nach der DSGVO ausüben, indem Sie dem Verantwortlichen schreiben, und sich auch bei Ihrer Datenschutzbehörde beschweren. Da wir Ihre Eingaben nicht speichern, haben wir in der Regel keine Daten, die Sie identifizieren.',
      'Die Seiten zu den Datenpannen enthalten öffentliche Informationen über Organisationen. Falls dort personenbezogene Daten über Sie stehen, schreiben Sie uns, und wir prüfen es.',
      'Wenn Sie uns schreiben, verwenden wir Ihre E-Mail-Adresse und Ihre Angaben nur, um Ihnen zu antworten und Ihr Anliegen zu bearbeiten.',
    ],
  },

  como: {
    titulo: 'So fragen Sie den Datenschutzbeauftragten nach einer Datenpanne',
    descripcion:
      'Wer der Datenschutzbeauftragte ist, was Sie nach einer Datenpanne fragen können, wie lange die Antwort dauern darf und was Sie tun, wenn keine kommt.',
    h1: 'So fragen Sie den DSB nach einer Datenpanne',
    entradilla:
      'Wenn eine Organisation die Kontrolle über Ihre Daten verloren hat, haben Sie das Recht zu erfahren, was mit ihnen passiert ist. Die Datenschutz-Grundverordnung (DSGVO) gilt in der ganzen Europäischen Union gleichermaßen.',
    quien: 'Wer ist der DSB?',
    quienTexto:
      'Der oder die Datenschutzbeauftragte (DSB) überwacht, wie die Organisation personenbezogene Daten verarbeitet, und ist Ansprechperson für alle, die ihre Rechte wahrnehmen. Behörden und viele Unternehmen müssen einen DSB benennen und die Kontaktdaten veröffentlichen (Art. 37 bis 39 DSGVO). Sie stehen meist in der Datenschutzerklärung.',
    que: 'Was Sie verlangen können',
    queLista: [
      ['Auskunft', ' (Art. 15): eine Kopie Ihrer Daten, wofür sie genutzt und an wen sie weitergegeben werden.'],
      ['Informationen zur Datenpanne', ': ob Sie betroffen sind, welche Daten und welche Maßnahmen ergriffen wurden. Bei hohem Risiko muss man Sie benachrichtigen (Art. 34).'],
      ['Löschung', ' (Art. 17): die Löschung Ihrer Daten, wenn es keinen Grund mehr gibt, sie zu speichern.'],
    ],
    plazos: 'Fristen',
    plazosTexto:
      'Die Organisation muss innerhalb eines Monats antworten. Sie kann die Frist um zwei Monate verlängern, wenn sie dies begründet und Ihnen innerhalb des ersten Monats mitteilt (Art. 12 Abs. 3). Die Antwort ist kostenlos.',
    noContesta: 'Wenn keine Antwort kommt',
    noContestaTexto:
      'Schicken Sie eine Erinnerung und, wenn weiterhin keine Antwort kommt, legen Sie Beschwerde bei der Aufsichtsbehörde Ihres Landes ein (Art. 77). Fügen Sie Ihre Anfrage und einen Versandnachweis bei.',
    autoridadPais: 'In Spanien ist das die',
    boton: 'Organisation suchen',
  },

  noEncontrada: { titulo: 'Seite nicht gefunden', h1: 'Diese Seite gibt es nicht', volver: 'Zurück zur Suche' },
}

export default de
