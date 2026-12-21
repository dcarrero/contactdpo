import type { Casos } from '../es/casos'

const casos: Casos = {
  proveedores: {
    titulo: 'Angegriffene Dienstleister',
    lema: 'Manchmal trifft der Angriff nicht das Unternehmen, das Sie kennen, sondern ein anderes, das für es arbeitet.',
    de: 'Betroffen über {x}',
    texto: 'Wenn Sie mit einer dieser Organisationen zu tun hatten, können Ihre Daten aus den Systemen von {x} abgeflossen sein, auch wenn Ihnen der Name nichts sagt. Es kann sich um mehrere Angriffe handeln.',
    quien: 'An wen schreiben? In der Regel an die Organisation, mit der Sie zu tun hatten: Sie hat den Dienst beauftragt und muss Ihnen antworten.',
    ficha: 'Seite zu {x}',
    otros: 'Weitere Dienstleister',
  },
  estados: {
    estado: 'Status',
    confirmada: 'Bestätigt',
    pendiente: 'Noch unbestätigt',
    anunciada: 'Vom Angreifer behauptet',
    todos: 'Alle Status',
    nota: '„Bestätigt“ heißt, dass die Organisation, eine Behörde, die Presse oder das ursprüngliche Verzeichnis darüber berichtet. „Vom Angreifer behauptet“ heißt, dass die Organisation es nicht bestätigt hat.',
  },
  consulta: {
    titulo: 'Ist es sinnvoll, jetzt schon zu schreiben?',
    ayuda: 'Drei Fragen zur Orientierung. Ihre Antworten werden nicht gespeichert.',
    p1: 'Sind oder waren Sie Kunde, Nutzer oder Beschäftigter dieser Organisation?',
    p2: 'Hat sie Sie benachrichtigt oder bestätigt, welche Daten betroffen sind?',
    p3: 'Haben Sie ihr bereits geschrieben?',
    si: 'Ja',
    no: 'Nein',
    inicio: 'Antworten Sie, und wir schlagen den nächsten Schritt vor. Die Entscheidung liegt bei Ihnen.',
    ajeno: 'Wenn Sie nie mit der Organisation zu tun hatten, sind Sie vielleicht nicht betroffen. Falls Sie eine Benachrichtigung erhalten haben, prüfen Sie zuerst, ob sie echt ist.',
    puedes: 'Sie können fragen, ob und mit welchen Daten Sie betroffen sind. Lesen Sie das Schreiben vor dem Absenden genau durch.',
    escrito: 'Wenn ein Monat ohne Antwort vergangen ist, können Sie eine Erinnerung senden oder sich an die Datenschutzbehörde wenden.',
  },
  queHacer: {
    titulo: 'Was Sie je nach Datenart tun können',
    lema: 'Markieren Sie die Daten aus der Benachrichtigung und sehen Sie, was zuerst zu tun ist. Ihre Auswahl wird nicht gespeichert.',
    pregunta: 'Welche Ihrer Daten sind betroffen?',
    despues: 'Möchten Sie die Organisation fragen? Suchen Sie sie und prüfen Sie, ob es sinnvoll ist, jetzt schon zu schreiben.',
    datos: {
      clave: { nombre: 'Passwort', primero: 'Ändern Sie es bei diesem Dienst und überall, wo Sie es sonst verwenden.', luego: 'Aktivieren Sie danach die Zwei-Faktor-Authentifizierung.' },
      tarjeta: { nombre: 'Bankkarte', primero: 'Informieren Sie Ihre Bank und fragen Sie, ob die Karte gesperrt werden soll.', luego: 'Prüfen Sie die Abbuchungen und reklamieren Sie unbekannte so schnell wie möglich.' },
      banco: { nombre: 'Bankkonto', primero: 'Teilen Sie Ihrer Bank mit, dass Ihre Kontonummer betroffen ist, und prüfen Sie die Kontobewegungen.', luego: 'Reklamieren Sie bei Ihrer Bank, was Sie nicht genehmigt haben.' },
      documento: { nombre: 'Ausweis oder Sozialversicherungsnummer', primero: 'Achten Sie auf Verträge oder Kredite in Ihrem Namen, die Sie nicht beantragt haben.', luego: 'Ist eine Kopie betroffen, fragen Sie die Polizei, ob Sie dies melden und das Dokument erneuern sollten. Nutzt jemand Ihre Identität, erstatten Sie Anzeige.' },
      salud: { nombre: 'Gesundheitsdaten', primero: 'Misstrauen Sie allen, die sie erwähnen, um Geld oder weitere Daten zu verlangen.', luego: 'Auch wenn echte Details genannt werden, kann es Betrug sein.' },
      contacto: { nombre: 'Telefon, E-Mail oder Adresse', primero: 'Misstrauen Sie Anrufen und Nachrichten, die den Vorfall erwähnen und Passwörter oder Zahlungen verlangen.', luego: 'Rufen Sie die offizielle Website selbst auf, nicht über einen zugesandten Link.' },
    },
  },
}

export default casos
