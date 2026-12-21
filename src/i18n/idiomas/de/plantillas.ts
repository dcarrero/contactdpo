import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'
import { formatoFecha } from '../../comun'

export const locale = 'de-DE'
export const fecha = (iso: string) => formatoFecha(locale, iso)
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

1. Wann sich die Datenpanne ereignet hat, worin sie bestand und wann sie Ihnen bekannt wurde.
2. Ob meine personenbezogenen Daten von der Datenpanne betroffen sind und, falls ja, welche Daten genau.
3. Ob darunter Zugangsdaten sind und, falls ja, wie die Passwörter geschützt waren.
4. Wann Sie die Datenpanne der Aufsichtsbehörde gemeldet haben und unter welchem Aktenzeichen, falls vorhanden.
5. Welche Folgen sie voraussichtlich für mich haben kann und was Sie mir zu meinem Schutz empfehlen.
6. Welche Maßnahmen Sie ergriffen haben, um die Datenpanne einzudämmen und das Risiko von Identitätsdiebstahl, Betrug oder Phishing zu verringern.
7. Ob die betroffenen Zugangsdaten oder Kennungen gesperrt oder erneuert wurden.
8. Eine Kopie der personenbezogenen Daten, die Sie über mich verarbeiten, gemäß Art. 15 Abs. 3 DSGVO.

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

${numerar([
  d.brecha && `${d.fechaAviso ? `Am ${fecha(d.fechaAviso)} hat die Organisation` : 'Die Organisation hat'} eine Sicherheitsverletzung ${d.fechaAviso ? 'bekannt gegeben' : 'erlitten'}, die meine personenbezogenen Daten betreffen kann.`,
  `Am ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[Datum Ihrer Anfrage]'} habe ich bei ihrer/ihrem Datenschutzbeauftragten meine Rechte nach den Art. 15 bis 22 DSGVO geltend gemacht.`,
  !d.plazoVigente && `Die Monatsfrist nach Art. 12 Abs. 3 DSGVO ist ohne vollständige Antwort verstrichen.`,
])}

${d.brecha ? `Ich beantrage, die Organisation zur Beantwortung meiner Anfrage aufzufordern und zu prüfen, ob sie ihre Pflichten zur Sicherheit und zur Meldung (Art. 32, 33 und 34 DSGVO) erfüllt hat.` : `Ich beantrage, die Organisation zur Beantwortung meiner Anfrage aufzufordern.`}

Eine Kopie meiner Anfrage und gegebenenfalls der erhaltenen Antwort füge ich bei.

${o(d.nombre, 'Vor- und Nachname')}`,
  },
]

export default plantillas
