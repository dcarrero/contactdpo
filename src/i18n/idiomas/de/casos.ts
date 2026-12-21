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
}

export default casos
