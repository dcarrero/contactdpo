import type { Datos, Plantilla } from '../lib/plantillas'
import { formatoFecha } from './comun'
import type { Diccionario } from './es'

const locale = 'de-DE'
const fecha = (iso: string) => formatoFecha(locale, iso)
const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

const firma = (d: Datos) =>
  [
    o(d.nombre, 'Vor- und Nachname'),
    d.documento.trim() && `Ausweisnummer: ${d.documento.trim()}`,
    o(d.correo, 'Ihre E-Mail'),
    d.telefono.trim() && `Telefon: ${d.telefono.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

const destinatario = (d: Datos) =>
  `An den/die Datenschutzbeauftragte(n) von ${o(d.entidad, 'Organisation')}

Sehr geehrte Damen und Herren,`

const contexto = (d: Datos) =>
  d.fechaAviso
    ? `im Zusammenhang mit der am ${fecha(d.fechaAviso)} gemeldeten Verletzung des Schutzes personenbezogener Daten`
    : 'im Zusammenhang mit der Verletzung des Schutzes personenbezogener Daten in Ihrer Organisation'

/**
 * Plantillas en alemán para cualquier país de la UE: citan solo el RGPD (DSGVO).
 * Pendientes de revisión por una persona nativa con conocimientos de protección de datos.
 */
const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: 'Anfrage zu einer Datenpanne',
    descripcion: 'Welche Ihrer Daten betroffen sind und was die Organisation unternommen hat.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `Anfrage zu einer Verletzung des Schutzes personenbezogener Daten - ${o(d.nombre, 'Name')}`,
    cuerpo: (d) => `${destinatario(d)}

ich wende mich an Sie als möglicherweise betroffene Person ${contexto(d)}.

Gemäß Art. 15, 33 und 34 der Verordnung (EU) 2016/679 (DSGVO) bitte ich Sie, mir innerhalb eines Monats schriftlich mitzuteilen:

1. Ob meine personenbezogenen Daten von der Datenpanne betroffen sind und, falls ja, welche Daten genau.
2. Ob darunter Zugangsdaten sind und, falls ja, wie die Passwörter geschützt waren.
3. Wann Sie die Datenpanne der Aufsichtsbehörde gemeldet haben und unter welchem Aktenzeichen, falls vorhanden.
4. Welche Maßnahmen Sie ergriffen haben, um die Datenpanne einzudämmen und das Risiko von Identitätsdiebstahl, Betrug oder Phishing zu verringern.
5. Ob die betroffenen Zugangsdaten oder Kennungen gesperrt oder erneuert wurden.
6. Eine Kopie der personenbezogenen Daten, die Sie über mich verarbeiten, gemäß Art. 15 Abs. 3 DSGVO.

Ich behalte mir vor, Beschwerde bei der Aufsichtsbehörde einzulegen und einen etwaigen Schadensersatzanspruch nach Art. 82 DSGVO geltend zu machen.

Sie können mich über diese E-Mail-Adresse identifizieren, unter der ich bei Ihnen geführt werde. Falls Sie weitere Angaben benötigen, um meine Daten zu finden, teilen Sie mir bitte mit, welche.

Mit freundlichen Grüßen
${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: 'Auskunftsrecht',
    descripcion: 'Eine Kopie Ihrer Daten, wofür sie genutzt und an wen sie weitergegeben werden.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Auskunftsersuchen nach Art. 15 DSGVO - ${o(d.nombre, 'Name')}`,
    cuerpo: (d) => `${destinatario(d)}

gemäß Art. 15 der Verordnung (EU) 2016/679 (DSGVO) bitte ich Sie, mir unentgeltlich und innerhalb eines Monats Folgendes mitzuteilen:

1. Ob Sie personenbezogene Daten über mich verarbeiten.
2. Eine Kopie dieser Daten.
3. Die Verarbeitungszwecke und die Kategorien der verarbeiteten Daten.
4. Die Empfänger, denen die Daten offengelegt wurden oder werden, insbesondere außerhalb der Europäischen Union.
5. Die geplante Speicherdauer oder, falls nicht möglich, die Kriterien für deren Festlegung.
6. Die Herkunft der Daten, falls sie nicht bei mir erhoben wurden.
7. Ob eine automatisierte Entscheidungsfindung einschließlich Profiling stattfindet und die dabei verwendete Logik.

Sie können mich über diese E-Mail-Adresse identifizieren. Falls Sie weitere Angaben benötigen, teilen Sie mir bitte mit, welche.

Mit freundlichen Grüßen
${firma(d)}`,
  },
  {
    tipo: 'supresion',
    grupo: 'inicial',
    titulo: 'Recht auf Löschung',
    descripcion: 'Die Löschung Ihrer Daten verlangen, wenn es keinen Grund mehr gibt, sie zu speichern.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Antrag auf Löschung nach Art. 17 DSGVO - ${o(d.nombre, 'Name')}`,
    cuerpo: (d) => `${destinatario(d)}

gemäß Art. 17 der Verordnung (EU) 2016/679 (DSGVO) beantrage ich die Löschung der personenbezogenen Daten, die Sie über mich verarbeiten, soweit Sie nicht gesetzlich zur Aufbewahrung verpflichtet sind. In diesem Fall teilen Sie mir bitte mit, welche Daten Sie aufbewahren, nach welcher Vorschrift und wie lange.

Bitte teilen Sie die Löschung außerdem allen Empfängern mit, denen Sie meine Daten offengelegt haben (Art. 19 DSGVO), und bestätigen Sie mir die Löschung innerhalb eines Monats schriftlich.

Mit freundlichen Grüßen
${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    grupo: 'seguimiento',
    titulo: 'Erinnerung',
    descripcion: 'Seit Ihrer Anfrage ist ein Monat vergangen und Sie haben keine Antwort erhalten.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `Anfrage nicht fristgerecht beantwortet - ${o(d.nombre, 'Name')}`,
    cuerpo: (d) => `${destinatario(d)}

am ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[Datum Ihrer Anfrage]'} habe ich Ihnen eine Anfrage zu meinen personenbezogenen Daten geschickt, auf die ich keine Antwort erhalten habe.

Nach Art. 12 Abs. 3 der Verordnung (EU) 2016/679 (DSGVO) müssen Sie innerhalb eines Monats antworten. Diese Frist kann nur um zwei weitere Monate verlängert werden, wenn Sie dies begründen und mich innerhalb des ersten Monats darüber informieren.

Ich bitte Sie, mir umgehend zu antworten. Andernfalls werde ich Beschwerde bei der Aufsichtsbehörde einlegen.

Mit freundlichen Grüßen
${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    grupo: 'seguimiento',
    titulo: 'Beschwerde bei der Behörde',
    descripcion: 'Text für die Aufsichtsbehörde, wenn weiterhin keine oder keine ausreichende Antwort kommt.',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => 'Beschwerde: Anfrage zu meinen Daten nicht beantwortet',
    cuerpo: (d) => `Ich lege gemäß Art. 77 der Verordnung (EU) 2016/679 (DSGVO) Beschwerde gegen ${o(d.entidad, 'Organisation')} ein.

Sachverhalt:

1. ${d.fechaAviso ? `Am ${fecha(d.fechaAviso)} hat die Organisation` : 'Die Organisation hat'} eine Sicherheitsverletzung ${d.fechaAviso ? 'bekannt gegeben' : 'erlitten'}, die meine personenbezogenen Daten betreffen kann.
2. Am ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[Datum Ihrer Anfrage]'} habe ich ihre(n) Datenschutzbeauftragte(n) gemäß Art. 15 DSGVO um Auskunft über die betroffenen Daten und um eine Kopie meiner Daten gebeten.
3. Die Monatsfrist nach Art. 12 Abs. 3 DSGVO ist ohne vollständige Antwort verstrichen.

Ich beantrage, die Organisation zur Beantwortung meiner Anfrage aufzufordern und zu prüfen, ob sie ihre Pflichten zur Sicherheit und zur Meldung (Art. 32, 33 und 34 DSGVO) erfüllt hat.

Eine Kopie meiner Anfrage und gegebenenfalls der erhaltenen Antwort füge ich bei.

${o(d.nombre, 'Vor- und Nachname')}`,
  },
]

const de: Diccionario = {
  codigo: 'de',
  nombre: 'Deutsch',
  locale,
  fecha,
  fechaCorta: (iso: string) => formatoFecha(locale, iso, 'corta'),
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  sitio: 'Frag den DSB',
  saltar: 'Zum Inhalt springen',
  inicio: 'Startseite',
  idioma: 'Sprache',
  nav: { escribir: 'An einen DSB schreiben', como: 'So funktioniert es', privacidad: 'Datenschutz' },
  pie: {
    lema: 'Kostenlos, ohne Anmeldung, und nichts von dem, was Sie eingeben, wird gespeichert.',
    fuentes: 'Quellen der Datenpannen',
    aviso: 'Diese Vorlagen dienen nur zur Orientierung und ersetzen keine Rechtsberatung.',
  },

  portada: {
    titulo: 'Frag den DSB: Erfahren Sie, was mit Ihren geleakten Daten passiert ist',
    antetitulo: 'Kostenlos · Ohne Anmeldung · Ihre Daten bleiben bei Ihnen',
    lema: 'Fragen Sie, wer Ihre Daten verloren hat, was mit ihnen passiert ist.',
    entradilla:
      'Suchen Sie die Organisation, geben Sie Ihre Angaben ein, und wir entwerfen das Schreiben an ihre(n) Datenschutzbeauftragte(n) mit den passenden Artikeln. Sie verschicken es selbst, aus Ihrem eigenen E-Mail-Programm.',
    buscar: 'Unternehmen oder Behörde',
    buscarAyuda: (total: string) =>
      `Unter ${total} Datenpannen aus brechas.es, Have I Been Pwned und dem ICO. Ihre Eingabe verlässt Ihren Browser nicht.`,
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
    pendiente: 'Umfang unklar: Die Organisation hat noch nicht mitgeteilt, welche Daten betroffen sind.',
    noVerificada: 'Have I Been Pwned konnte diese Datenpanne nicht verifizieren.',
    quePaso: 'Was passiert ist',
    datos: 'Betroffene Daten',
    respuesta: 'Was die Organisation getan hat',
    consejo: 'Was Sie tun können',
    fuentes: 'Quellen',
    fichaDe: 'Eintrag von',
    idiomasTexto: { es: 'Spanisch', en: 'Englisch', fr: 'Französisch', de: 'Deutsch' },
    textoEn: (idioma: string) => `Text auf ${idioma}, wie von der Quelle veröffentlicht.`,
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
    largo: 'Die Nachricht ist lang und manche E-Mail-Programme kürzen sie. Nutzen Sie dann „Nachricht kopieren“.',
    falta: (cosas: string[]) => `Es fehlt noch: ${cosas.join(', ').replace(/, ([^,]*)$/, ' und $1')}.`,
    faltas: {
      entidad: 'der Name der Organisation',
      dpd: 'die E-Mail des DSB',
      nombre: 'Ihr Name',
      correo: 'Ihre E-Mail',
      fechaSolicitud: 'das Datum Ihrer Anfrage',
    },
    listoEnviar: 'Bereit zum Senden.',
    listoCopiar: 'Bereit zum Kopieren.',
    autoridad: (enlace: string) => `Kopieren Sie ihn in Ihre Beschwerde bei der ${enlace}. Fügen Sie Ihre Anfrage und einen Versandnachweis bei.`,
    autoridadGenerica: 'Kopieren Sie ihn und reichen Sie ihn bei der Datenschutzbehörde Ihres Landes ein.',
    autoridadesUe: 'Liste der Datenschutzbehörden in der EU',
    plazo: 'Die Antwortfrist beträgt einen Monat.',
    plazoTexto: 'Bewahren Sie eine Kopie der E-Mail auf: Sie brauchen sie für eine Beschwerde bei der Behörde.',
    imprimir: 'Drucken oder als PDF speichern',
    recordar: 'In einem Monat erinnern',
    recordarAyuda: 'Lädt einen Kalendertermin herunter. Er enthält nur den Namen der Organisation.',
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
      'Die Kalendererinnerung wird in Ihrem Browser erzeugt und enthält nur den Namen der Organisation.',
    ],
    h2b: 'Was protokolliert wird',
    parrafos: [
      'Der Hosting-Anbieter kann technische Daten der Anfragen wie die IP-Adresse protokollieren, um die Seiten auszuliefern und vor Angriffen zu schützen.',
      'Ihr Browser kann anbieten, Name oder E-Mail automatisch auszufüllen: Das ist eine Browserfunktion, und die Daten bleiben auf Ihrem Gerät.',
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
