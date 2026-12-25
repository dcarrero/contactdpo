import type { Paginas } from '../es/paginas'

const paginas: Paginas = {
  piePagina: {
    lema: 'Fordern Sie Auskunft von denen, die Ihre personenbezogenen Daten verloren haben – in jedem Land der Europäischen Union.',
    navegacion: 'Fußzeile',
    proyecto: 'Das Projekt',
    fuentes: 'Quellen',
    participa: 'Mitmachen',
    idioma: 'Sprache',
    autoridades: 'EU-Datenschutzbehörden',
    codigo: 'Quellcode',
    codigoPronto: 'Quellcode (bald verfügbar)',
    proponerDpd: 'DSB-E-Mail vorschlagen',
    creado: 'Erstellt von',
    y: 'und',
    alojamiento: 'Zusammenarbeit beim privaten Cloud-Hosting mit Stackscale.',
    cookies: 'Diese Website verwendet keine Cookies, außer den technisch notwendigen',
    cookiesEnlace: 'die der Hosting-Anbieter setzen kann',
    cookiesTitulo: 'Cookies',
    cookiesTexto:
      'Diese Website setzt keine eigenen Cookies und keine von Dritten, weder für Werbung noch für Analyse. Nur das Netzwerk, das die Website verteilt und schützt (Cloudflare), kann im Einzelfall ein technisch notwendiges Cookie verwenden, um die Website vor automatisierten Angriffen zu schützen. Es dient nicht dazu, Sie zu identifizieren oder zu verfolgen, deshalb fragen wir nicht nach Einwilligung.',
  },

  manifiesto: {
    titulo: 'Manifest',
    descripcion: 'Warum es diese Website gibt: Nach den eigenen Daten zu fragen ist ein Recht und sollte keinen Anwalt erfordern.',
    h1: 'Ihre Daten, Ihre Antworten',
    entradilla:
      'Wenn ein Unternehmen Ihre Daten verliert, bekommen Sie bestenfalls eine allgemeine E-Mail. Sie haben Anspruch auf mehr: zu erfahren, welche Daten, was passiert ist und was nun getan wird. Diese Website sorgt dafür, dass Sie dafür nur fünf Minuten brauchen.',
    principios: [
      ['Fragen ist ein Recht', 'Die Datenschutz-Grundverordnung verlangt eine kostenlose Antwort innerhalb eines Monats. Das ist kein Gefallen und keine Beschwerde: Es ist Gesetz.'],
      ['Ohne Anwalt und endlose Formulare', 'Klare Vorlagen mit den passenden Artikeln, die Sie vor dem Versand lesen und ändern können.'],
      ['Ihre Daten sind nicht unser Geschäft', 'Ohne Anmeldung, ohne Werbung und ohne Profile: Wir zählen Besuche, nicht Personen. Ihre Eingaben verlassen Ihren Browser nicht.'],
      ['Offene, zitierte Quellen', 'Jede Datenpanne verweist auf ihre Originalquelle und wird in der Sprache angezeigt, in der sie veröffentlicht wurde.'],
      ['Ganz Europa', 'Dieselbe Verordnung in allen EU-Ländern. Die Website spricht mehrere Sprachen und soll noch mehr sprechen.'],
      ['Offener Quellcode', 'Alle können prüfen, wie sie funktioniert, sie kopieren oder verbessern.'],
    ],
    cierre: 'Je mehr Menschen fragen, desto teurer wird es für Organisationen, Daten nicht zu schützen.',
  },

  criterios: {
    titulo: 'Kriterien',
    descripcion: 'Woher die Datenpannen und DSB-Adressen stammen, wie sie angezeigt werden und wer hinter dieser Website steht.',
    h1: 'Kriterien',
    entradilla: 'Was wir veröffentlichen, woher es stammt und wo die Grenzen liegen.',
    secciones: [
      {
        id: 'fuentes',
        h2: 'Woher die Datenpannen stammen',
        parrafos: [
          'ContactDPO: eigene Einträge zu Fällen, vor allem aus Spanien und Frankreich, von uns anhand offizieller Mitteilungen und der Presse verfasst, mit Link zu jeder Quelle. Von Kriminellen veröffentlichte Opferlisten verwenden wir nie. Sofern vorhanden, stehen Artikel von opensecurity.es, revistacloud.com und cloudnews.tech an erster Stelle; diese Medien haben denselben Betreiber wie diese Website.',
          'brechas.es: ein redaktionelles Register von Datenpannen, die Menschen in Spanien betreffen. Wir übernehmen nur Fakten (Organisation, Datum, Datenarten und Datenschutz-E-Mail) und Links; der Text ist von uns, und wir nennen immer den Originaleintrag.',
          'Bonjour la fuite: ein gemeinschaftliches Register von Datenpannen, die Menschen in Frankreich betreffen, unter MIT-Lizenz. Wir übernehmen Daten und Links; der Text ist von uns, und wir nennen immer den Originaleintrag.',
          'Have I Been Pwned: eine öffentliche Liste von Datenpannen weltweit unter der Lizenz CC BY 4.0. Wir lassen als sensibel markierte Einträge, Spam-Listen sowie erfundene und zurückgezogene Datenpannen weg.',
          'Die Quellen werden bei jeder neuen Version der Website aktualisiert.',
          'Weder diese Projekte noch ContactDPO sind eine offizielle Stelle für die Meldung von Datenpannen: Dafür ist die Datenschutzaufsichtsbehörde zuständig.',
        ],
      },
      {
        id: 'idioma',
        h2: 'Sprache der Texte',
        parrafos: [
          'Die Texte von Have I Been Pwned werden so angezeigt, wie sie veröffentlicht wurden. Die übrigen schreibt ContactDPO, oder sie werden automatisch aus den Fakten des jeweiligen Falls erstellt. Sie werden nicht übersetzt, und ihre Sprache wird angegeben. Die Seiten und Vorlagen sind übersetzt.',
        ],
      },
      {
        id: 'dpd',
        h2: 'E-Mail-Adressen der DSB',
        parrafos: [
          'Eine Adresse gilt als „geprüft“, wenn wir sie auf der Website der Organisation selbst gesehen haben, meist in der Datenschutzerklärung. Wir speichern den Link und das Datum.',
          'Ist sie nicht geprüft, wird aber im Eintrag von brechas.es genannt, zeigen wir sie mit diesem Hinweis an. Gibt es keine, bleibt das Feld leer und Sie füllen es aus.',
          'Adressen ändern sich: Prüfen Sie vor dem Versand die Datenschutzerklärung der Organisation.',
        ],
      },
      {
        id: 'plantillas',
        h2: 'Vorlagen',
        parrafos: [
          'Sie beruhen auf der Verordnung (EU) 2016/679. Sie dienen nur zur Orientierung und ersetzen keine Rechtsberatung.',
          'Sie können den Text vor dem Versand ändern. Für das, was Sie senden, sind Sie selbst verantwortlich.',
        ],
      },
      {
        id: 'errores',
        h2: 'Fehler',
        parrafos: ['Falsche Angaben, eine Adresse, die nicht mehr funktioniert, oder eine verbesserungswürdige Vorlage? Teilen Sie es uns über die Seite Mitmachen mit.'],
      },
      {
        id: 'responsable',
        h2: 'Wer dahintersteht',
        parrafos: ['Ein kostenloses privates Projekt, ohne Sponsoren und ohne Werbung. Es steht in keiner Verbindung zu den genannten Organisationen oder zu den Datenschutzbehörden.'],
      },
    ],
  },

  colaborar: {
    titulo: 'Mitmachen',
    descripcion: 'So können Sie helfen: DSB-Adressen, Übersetzungen, Quellen für Datenpannen, Korrekturen und Code.',
    h1: 'Machen Sie mit',
    entradilla: 'Die Website wird mit jeder geprüften Adresse, jeder überarbeiteten Übersetzung und jedem behobenen Fehler besser.',
    secciones: [
      {
        id: 'dpd',
        h2: 'DSB-Adresse vorschlagen',
        parrafos: ['Nennen Sie die Organisation, die E-Mail-Adresse und die Seite der Organisation, auf der sie steht, meist die Datenschutzerklärung. Ohne diese Seite können wir sie nicht als geprüft markieren.'],
      },
      {
        id: 'traducir',
        h2: 'Eine Sprache übersetzen oder prüfen',
        parrafos: [
          'Außer Spanisch wurde die Website mit KI übersetzt. Vor allem die Schreiben müssen von Muttersprachlerinnen und Muttersprachlern mit Datenschutzkenntnissen geprüft werden: Sie werden an Organisationen und Behörden geschickt. Jede Sprache ist ein Ordner im Code; die Anleitung TRANSLATING.md erklärt, wie man sie prüft oder eine neue hinzufügt.',
        ],
      },
      {
        id: 'fuentes',
        h2: 'Quelle für Datenpannen vorschlagen',
        parrafos: ['Wir suchen öffentliche Register von Datenpannen nach Organisation, mit einer Lizenz, die die Weiterverwendung erlaubt, und in einem maschinenlesbaren Format.'],
      },
      {
        id: 'errores',
        h2: 'Fehler korrigieren',
        parrafos: ['Eine unzustellbare Adresse, ein falsches Datum, ein unklarer Satz: Alles zählt. Bitte nennen Sie die Quelle, die es belegt.'],
      },
      {
        id: 'codigo',
        h2: 'Quellcode',
        parrafos: ['Die Website ist Open Source unter der MIT-Lizenz.'],
      },
    ],
    acceso: 'Das Repository ist vorerst privat. Zugriff erhalten qualifizierte Personen, die bei Übersetzungen, Rechtstexten oder Code mitarbeiten möchten, nachdem wir geprüft haben, dass der Kontakt echt ist. Schreiben Sie uns, wer Sie sind, wobei Sie helfen möchten und wie Ihr GitHub-Benutzername lautet.',
    contacto: 'Autor kontaktieren',
    repositorio: 'Repository ansehen',
  },

  avisoCompleto: {
    h2: 'Ist die Benachrichtigung, die Sie erhalten haben, vollständig?',
    intro: 'Birgt die Datenpanne voraussichtlich ein hohes Risiko für Sie, muss die Organisation Sie unverzüglich und in klarer Sprache informieren (Art. 34 DSGVO). Vergleichen Sie die Nachricht mit dieser Liste.',
    debe: 'Nach der DSGVO muss darin stehen',
    obligatorio: [
      'Was passiert ist: die Art der Datenpanne.',
      'An wen Sie sich wenden können: Kontaktdaten des DSB oder einer anderen Anlaufstelle.',
      'Welche Folgen wahrscheinlich sind.',
      'Welche Maßnahmen ergriffen wurden oder geplant sind, um die Datenpanne zu beheben und Schäden zu mindern.',
    ],
    ademas: 'Die spanische Behörde verlangt außerdem',
    recomendado: [
      'Wann es passiert ist.',
      'Welche personenbezogenen Daten betroffen sind.',
      'Was Sie selbst zu Ihrem Schutz tun können.',
    ],
    cierre: 'Fehlt etwas, fragen Sie nach: Das Schreiben zu einer Datenpanne auf dieser Website fragt fast alle diese Punkte ab. Nach Ansicht der spanischen Behörde kann eine unvollständige Benachrichtigung als nicht erfolgt gelten. Bewahren Sie sie daher für eine mögliche Beschwerde auf. Besteht kein hohes Risiko, muss man Sie möglicherweise nicht informieren, aber Sie können trotzdem nachfragen.',
    enlace: 'Wurden Sie benachrichtigt? Prüfen Sie, ob die Nachricht vollständig ist',
  },

  filtro: {
    nav: 'Nach Land filtern',
    todos: 'Alle Länder',
    buscar: 'Land suchen',
    ninguno: 'Kein passendes Land',
    brechas: 'Datenpannen',
    empresas: 'Organisationen',
    anios: 'Alle Jahre',
    riesgos: 'Alle Risikostufen',
    notaRiesgo: 'Das Risiko ist nur ein Anhaltspunkt und richtet sich nach den heikelsten Daten des Falls: sehr hoch bei Gesundheits- oder anderen besonders geschützten Daten oder vollständigen Kartendaten; hoch bei Ausweisnummern, Bankkonten oder Passwörtern; mittel bei Kontaktdaten; niedrig, wenn es nur um die E-Mail-Adresse geht. Nennt die Quelle ein eigenes Risiko, zeigen wir dieses. Es sagt nichts darüber aus, wie viele Personen betroffen sind.',
    mas: 'Mehr anzeigen',
    filtros: 'Filter',
    limpiar: 'Filter zurücksetzen',
    nada: 'Nichts entspricht diesen Filtern.',
    nota: 'Das Land ergibt sich aus dem Eintrag oder der Webadresse der Organisation. Datenpannen ohne eindeutiges Land stehen unter „Alle Länder“.',
  },

  paginacion: {
    anterior: 'Zurück',
    siguiente: 'Weiter',
    pagina: (n: number, total: number) => `Seite ${n} von ${total}`,
    titulo: (n: number) => `Aktuelle Datenpannen, Seite ${n}`,
    nav: 'Seitennavigation',
  },

  ico: {
    nombre: 'ICO (Vereinigtes Königreich)',
    titulo: 'Meldungen an das ICO',
    texto: (n: number) => `Diese Organisation hat dem ICO, der britischen Datenschutzbehörde, ${n === 1 ? 'einen Cybersicherheitsvorfall' : `${n} Cybersicherheitsvorfälle`} mit personenbezogenen Daten gemeldet.`,
    aviso: 'Das ICO veröffentlicht nur Organisation, Branche und Daten: nicht, welche Daten betroffen waren oder wie viele Personen. Eine Meldung bedeutet nicht, dass der Vorfall schwer war; fragen Sie den DSB, ob Sie betroffen sind.',
    uk: 'Im Vereinigten Königreich gilt die UK GDPR mit denselben Rechten wie die DSGVO. Kommt keine Antwort, ist das ICO für Beschwerden zuständig.',
    recibida: 'Gemeldet',
    cerrada: 'Vom ICO abgeschlossen',
    decision: 'Ergebnis',
    ref: 'Aktenzeichen',
    sector: 'Branche',
    licencia: 'Enthält Informationen des öffentlichen Sektors unter der Open Government Licence v3.0.',
    noEncontrada: 'Diese Organisation haben wir in den Daten des ICO nicht gefunden.',
    criterio: 'ICO (Vereinigtes Königreich): Datenpannen, die Organisationen der britischen Behörde melden, vierteljährlich veröffentlicht unter der Open Government Licence v3.0. Wir verwenden nur die als Cybersicherheitsvorfall markierten und fassen sie nach Organisation zusammen. Sie enthalten weder Beschreibung noch Datenarten.',
  },

  marco: {
    avisoSuspendida: 'Hinweis: Bei unserer Prüfung hatte diese Behörde die Einreichung von Beschwerden vorübergehend ausgesetzt. Prüfen Sie ihre Seite.',
    avisoLander: (enlace: string) => `Für private Unternehmen ist in Deutschland die Aufsichtsbehörde des jeweiligen Bundeslandes zuständig: ${enlace}.`,
    listaLander: 'Liste der Landesdatenschutzbehörden',
    idioma: 'Sprache des Schreibens',
    idiomaAyuda: 'Standardmäßig die der Website. Ändern Sie sie, wenn die Organisation in einem anderen Land sitzt.',
    entidad: 'Wo sitzt die Organisation?',
    entidadAyuda: 'Davon hängt ab, welches Gesetz das Schreiben nennt. Wenn Sie es nicht wissen, wird nur die DSGVO genannt, die in der ganzen EU gilt.',
    residencia: 'Wo wohnen Sie?',
    residenciaAyuda: 'Davon hängt ab, bei welcher Behörde Sie sich beschweren können, wenn keine Antwort kommt: Das geht immer in Ihrem eigenen Land, auch wenn die Organisation woanders sitzt.',
    noSe: 'Weiß ich nicht',
    elige: 'Land wählen',
    ue: 'Europäische Union',
    eee: 'Europäischer Wirtschaftsraum',
    otros: 'Sonstige',
    fuera: 'Außerhalb Europas',
    autoridadDe: (enlace: string) => `Kopieren Sie ihn in Ihre Beschwerde bei Ihrer Datenschutzbehörde: ${enlace}. Fügen Sie Ihre Anfrage und einen Versandnachweis bei.`,
    tambienIco: (enlace: string) => `Da die Organisation im Vereinigten Königreich sitzt, können Sie sich auch beim ${enlace} beschweren.`,
    autonomicas: (lista: string) => `Beschwerden gegen regionale oder kommunale öffentliche Stellen in Andalusien, Katalonien oder dem Baskenland gehen an die Behörde der jeweiligen Region, nicht an die AEPD: ${lista}.`,
    fueraAyuda: 'Wenn Sie außerhalb Europas wohnen, können Sie sich an die Behörde des Landes wenden, in dem die Organisation sitzt oder der Verstoß stattfand.',
  },

  blf: {
    volumen: 'Betroffene',
    subcontratista: 'Über',
    reivindicada: 'Von denen behauptet, die angeben, die Daten zu haben; die Organisation hat es nicht bestätigt.',
    sensibles: 'Enthält besondere Kategorien von Daten (Art. 9 DSGVO): Gesundheit, Meinungen, Herkunft…',
  },

  requisitos: {
    h2: 'Anforderungen einzelner Behörden',
    intro:
      'Jede Behörde hat ihr eigenes Verfahren. Diese Unterschiede haben wir am 20. Dezember 2026 geprüft; sehen Sie vor einer Beschwerde immer auf der Seite Ihrer Behörde nach.',
    lista: [
      ['Ungarn, Polen und Bulgarien', 'für Online-Beschwerden ist ihre nationale elektronische Identifizierung oder Signatur nötig. Ohne sie ist ein anderer Weg nötig, etwa per Post: Sehen Sie auf ihrer Seite nach.'],
      ['Lettland, Slowenien, Rumänien und Deutschland', 'haben kein Webformular. Die Beschwerde erfolgt mit einem herunterladbaren Dokument, per E-Mail oder Post oder mit einem PDF.'],
      ['Deutschland', 'für private Unternehmen ist die Datenschutzbehörde des jeweiligen Bundeslandes zuständig, nicht die des Bundes.'],
      ['Schweden', 'verlangt, dass Sie sich zuerst an die Organisation gewandt und einen Monat gewartet haben, wie es diese Website vorsieht.'],
      ['Belgien', 'hatte bei unserer Prüfung die Einreichung von Beschwerden vorübergehend ausgesetzt.'],
    ] as [string, string][],
  },

  traduccion: {
    aviso: 'Diese Übersetzung wurde mit KI erstellt und wartet auf die Prüfung durch eine muttersprachliche Person.',
    revisar: 'Beim Prüfen helfen',
    todos: 'Alle Sprachen',
  },
}

export default paginas
