import type { Guias } from '../es/guias'

const guias: Guias = {
  guias: {
    titulo: 'Ratgeber',
    lema: 'Kurze Antworten auf das, was nach einem Datenleck am meisten beunruhigt.',
    todas: 'Alle Ratgeber',
    otras: 'Weitere Ratgeber',
    fuentes: 'Worauf wir uns stützen',
    lista: {
      documento: {
        ruta: 'mein-ausweis-wurde-geleakt',
        titulo: 'Mein Ausweis wurde geleakt: Was tun?',
        lema: 'Mit einer Kopie des Ausweises kann sich jemand leichter als Sie ausgeben als nur mit der Nummer. Darauf sollten Sie achten.',
        partes: [
          { t: 'Klären Sie, was betroffen ist', p: ['Fragen Sie die Organisation, ob nur die Nummer oder auch ein Foto oder eine Kopie des Ausweises betroffen ist.'] },
          { t: 'Achten Sie darauf, was in Ihrem Namen geschieht', p: ['Prüfen Sie Ihre Konten und seien Sie misstrauisch bei Briefen, Rechnungen oder Mahnungen, die Sie nicht zuordnen können.', 'Fragen Sie die Auskunfteien in Ihrem Land, welche Daten sie über Sie haben. Die erste Kopie ist kostenlos.'] },
          { t: 'Wenn jemand Ihre Identität schon benutzt hat', p: ['Erstatten Sie Anzeige bei der Polizei und bewahren Sie eine Kopie auf.', 'Schicken Sie diese an das Unternehmen, bei dem in Ihrem Namen etwas abgeschlossen wurde, und verlangen Sie, dass der Vertrag aufgehoben und die Forderung gelöscht wird.'] },
          { t: 'Wann Sie ihn erneuern sollten', p: ['Ist eine Kopie betroffen, fragen Sie die Polizei oder die Ausweisbehörde, ob Sie ihn erneuern sollten. In manchen Ländern bleibt die Nummer dabei gleich.'] },
        ],
      },
      banco: {
        ruta: 'sie-haben-meine-kontonummer',
        titulo: 'Sie haben meine Kontonummer: Was können sie tun?',
        lema: 'Sie können versuchen, Lastschriften einzuziehen, oder sich als Ihre Bank ausgeben.',
        partes: [
          { t: 'Zuerst', p: ['Informieren Sie Ihre Bank und prüfen Sie oft Ihre Umsätze, auch die kleinen.', 'Fragen Sie, ob Sie einschränken können, welche Unternehmen Lastschriften einziehen dürfen.'] },
          { t: 'Wenn Sie eine Abbuchung nicht genehmigt haben', p: ['Melden Sie sie Ihrer Bank, sobald Sie sie sehen: Die Höchstfrist beträgt dreizehn Monate.', 'Die Bank muss das Geld spätestens bis zum Ende des nächsten Geschäftstags erstatten. Sie darf nur warten, wenn sie Gründe für den Verdacht hat, dass Sie selbst den Betrug begangen haben.', 'Eine Lastschrift in Euro, die Sie genehmigt hatten, können Sie acht Wochen lang zurückgeben. Bei anderen Währungen fragen Sie Ihre Bank.'] },
          { t: 'Vorsicht beim Anruf der „Bank“', p: ['Wer Ihren Namen und Ihre Kontonummer hat, kann sich am Telefon als Ihre Bank ausgeben. Nennen Sie keine Codes oder Passwörter und überweisen Sie kein Geld auf ein „sicheres Konto“.', 'Legen Sie auf und rufen Sie selbst die Nummer auf Ihrer Karte an.'] },
        ],
      },
      clave: {
        ruta: 'mein-passwort-wurde-geleakt',
        titulo: 'Mein Passwort wurde geleakt: Welche zuerst ändern?',
        lema: 'Gefährdet ist nicht nur das betroffene Konto, sondern jedes mit demselben Passwort.',
        partes: [
          { t: 'Ändern Sie zuerst diese', p: ['Das des betroffenen Dienstes und das Ihres E-Mail-Kontos, denn darüber lassen sich die anderen zurücksetzen.', 'Danach Bank, Shops mit gespeicherter Karte und soziale Netzwerke, falls Sie dort dasselbe oder ein ähnliches Passwort nutzen.'] },
          { t: 'Sperren Sie aus, wer schon drin ist', p: ['Melden Sie andere Geräte ab. Prüfen Sie im E-Mail-Konto, ob jemand die Wiederherstellungsdaten geändert oder eine Weiterleitung eingerichtet hat.'] },
          { t: 'Auch wenn es verschlüsselt war', p: ['Verschlüsselte Passwörter lassen sich manchmal knacken, vor allem kurze oder häufige. Ändern Sie es trotzdem.'] },
          { t: 'Aktivieren Sie die Bestätigung in zwei Schritten', p: ['Wer Ihr Passwort hat, braucht dann noch den zweiten Schritt. Sie finden sie meist in den Sicherheitseinstellungen des Kontos.'] },
          { t: 'Ein eigenes für jede Website', p: ['Ein Passwortmanager erstellt und merkt sie sich für Sie.'] },
        ],
      },
      mensajes: {
        ruta: 'falsche-nachrichten-erkennen',
        titulo: 'Falsche Nachrichten nach einem Datenleck erkennen',
        lema: 'Mit Ihren echten Daten wirkt ein Betrug viel glaubwürdiger.',
        partes: [
          { t: 'Warnzeichen', p: ['Sie macht Druck oder Angst.', 'Sie verlangt ein Passwort, einen Code oder eine Zahlung.', 'Sie sollen einem Link folgen oder etwas installieren.', 'Sie enthält Ihre Daten, um vertrauenswürdig zu wirken. Dass jemand sie kennt, beweist nicht, wer er ist.'] },
          { t: 'So prüfen Sie es', p: ['Antworten Sie nicht und nutzen Sie den Link nicht. Gehen Sie selbst auf die offizielle Website oder rufen Sie eine Nummer an, die Sie schon kennen.', 'Die Organisation kann Sie wirklich per E-Mail informieren, braucht dafür aber nicht Ihr Passwort.'] },
          { t: 'Wenn Sie schon geklickt oder Daten angegeben haben', p: ['Haben Sie etwas installiert, trennen Sie das Gerät vom Internet, melden Sie sich damit nirgends an und holen Sie Hilfe.', 'Haben Sie Kartendaten oder einen Code angegeben, rufen Sie sofort Ihre Bank an.', 'Haben Sie ein Passwort eingegeben, ändern Sie es überall, wo Sie es nutzen, und zwar von einem vertrauenswürdigen Gerät aus.', 'Bewahren Sie die Nachricht auf und melden Sie sie.'] },
        ],
      },
      preguntar: {
        ruta: 'unternehmen-nach-ihren-daten-fragen',
        titulo: 'So fragen Sie ein Unternehmen nach Ihren Daten',
        lema: 'Sie dürfen erfahren, welche Daten es über Sie hat, und es muss Sie informieren, wenn ein Datenleck für Sie ein hohes Risiko bedeutet. Die Anfrage ist kostenlos.',
        partes: [
          { t: 'An wen Sie schreiben', p: ['An den Datenschutzbeauftragten, falls es einen gibt. Die E-Mail-Adresse steht meist in der Datenschutzerklärung. Finden Sie sie nicht, schreiben Sie dem Kundenservice.'] },
          { t: 'Was Sie fragen können', p: ['Ob Ihre Daten betroffen sind und welche.', 'Was passiert ist, seit wann und was dagegen getan wurde.', 'Eine Kopie der Daten, die über Sie gespeichert sind, und mit wem sie geteilt wurden.'] },
          { t: 'So gehen Sie vor', p: ['Schreiben Sie von der E-Mail-Adresse, unter der man Sie kennt, und behalten Sie eine Kopie. Schicken Sie Ihren Ausweis nur, wenn er mit Begründung verlangt wird.'] },
          { t: 'Wie viel Zeit bleibt', p: ['Ein Monat. Bei komplexen Fällen sind zwei weitere möglich, aber das muss man Ihnen im ersten Monat mitteilen.', 'Kommt keine Antwort oder überzeugt sie Sie nicht, können Sie sich bei der Datenschutzbehörde beschweren.'] },
        ],
      },
      dinero: {
        ruta: 'geldforderung-oder-entschaedigung-angeboten',
        titulo: 'Man fordert Geld oder bietet mir eine Entschädigung an',
        lema: 'Nach einem Datenleck kann beides vorkommen. Seien Sie misstrauisch: Oft ist es Betrug.',
        partes: [
          { t: 'Wenn man droht, Ihre Daten zu veröffentlichen', p: ['Zahlen Sie nicht und antworten Sie nicht: Eine Zahlung garantiert keine Löschung und kann weitere Forderungen nach sich ziehen.', 'Bewahren Sie die Nachrichten auf und erstatten Sie Anzeige.'] },
          { t: 'Wenn man Ihnen eine Entschädigung anbietet', p: ['Seien Sie misstrauisch, wenn Sie nichts beantragt haben, wenn ein Link dabei ist oder wenn ein Passwort oder eine Vorauszahlung verlangt wird.', 'Prüfen Sie es auf der offiziellen Website der Organisation, ohne den Link in der Nachricht zu nutzen.'] },
          { t: 'Wann Sie wirklich Anspruch haben', p: ['Nach dem Datenschutzrecht steht Ihnen Schadenersatz zu, wenn die Organisation dagegen verstoßen hat und Ihnen dadurch ein materieller oder immaterieller Schaden entstanden ist.', 'Das Datenleck allein genügt nicht: Sie müssen den Schaden nachweisen. Die begründete Angst vor einem Missbrauch Ihrer Daten kann zählen.', 'Sie fordern ihn von der Organisation oder vor Gericht. Die Datenschutzbehörde kann Sanktionen verhängen, spricht aber in der Regel keinen Schadenersatz zu. Bewahren Sie Rechnungen, Anzeigen und Nachrichten auf und fragen Sie vorher einen Anwalt oder eine Verbraucherzentrale.'] },
        ],
      },
    },
  },
  meses: {
    titulo: 'Der Monat in Zahlen',
    lema: 'Eine Übersicht für jeden Monat, erstellt aus den Fällen, die wir erfassen.',
    casos: 'Fälle im Monat',
    anterior: 'Vormonat: {x}',
    destacados: 'Fälle mit dem höchsten Risiko',
    nota: 'Die Zahlen können sich leicht ändern, wenn Fälle aus diesem Monat später bekannt werden.',
    base: 'Fälle dieses Monats, bei denen die Art der Daten bekannt ist: {x}.',
    otros: 'Andere Monate',
  },
}

export default guias
