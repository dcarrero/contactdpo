/**
 * Autoridades de control (art. 51 RGPD) de la UE y el EEE, más el ICO británico. Se reclama ante la del
 * país donde vive la persona (art. 77). Páginas de reclamación comprobadas el 20-12-2026, una a una.
 * Falta Lituania (VDAI): su web bloquea las comprobaciones automáticas y no se ha podido verificar la página.
 *
 * Rarezas comprobadas que conviene saber:
 * - BE: la presentación de quejas estaba suspendida temporalmente (aviso en su página).
 * - DE: para empresas privadas son competentes las autoridades de cada Land; se enlaza su lista.
 * - HU, PL, BG: la vía electrónica exige identificación o firma electrónica nacional.
 * - LV, SI, RO, DE: sin formulario web (modelo descargable, correo o PDF).
 * - SE: exige haber pedido antes a la entidad y esperar un mes.
 */
export interface Autoridad {
  pais: string
  nombre: string
  /** Vacío si no tiene siglas consolidadas. */
  siglas: string
  web: string
  /** Página donde se presenta la reclamación. */
  reclamar: string
  /** La misma página en inglés, si existe y está comprobada. */
  reclamarEn?: string
  idiomas: string[]
  aviso?: 'suspendida' | 'lander'
  listaLander?: string
  comprobacion?: string
}

export const autoridades: Autoridad[] = [
  {
    "pais": "AT",
    "nombre": "Österreichische Datenschutzbehörde",
    "siglas": "DSB",
    "web": "https://dsb.gv.at/",
    "reclamar": "https://dsb.gv.at/eingabe-an-die-dsb/beschwerde",
    "idiomas": [
      "de"
    ]
  },
  {
    "pais": "BE",
    "nombre": "Autorité de protection des données / Gegevensbeschermingsautoriteit",
    "siglas": "APD/GBA",
    "web": "https://www.autoriteprotectiondonnees.be/",
    "reclamar": "https://www.autoriteprotectiondonnees.be/citoyen/agir/introduire-une-plainte",
    "idiomas": [
      "fr"
    ],
    "aviso": "suspendida"
  },
  {
    "pais": "BG",
    "nombre": "Комисия за защита на личните данни",
    "siglas": "КЗЛД (CPDP)",
    "web": "https://cpdp.bg/",
    "reclamar": "https://cpdp.bg/%d0%bf%d0%be%d0%b4%d0%b0%d0%b2%d0%b0%d0%bd%d0%b5-%d0%bd%d0%b0-%d0%b6%d0%b0%d0%bb%d0%b1%d0%b8-%d0%b8-%d1%81%d0%b8%d0%b3%d0%bd%d0%b0%d0%bb%d0%b8-%d0%b4%d0%be-%d0%ba%d0%b7%d0%bb%d0%b4/",
    "idiomas": [
      "bg"
    ]
  },
  {
    "pais": "CY",
    "nombre": "Γραφείο Επιτρόπου Προστασίας Δεδομένων Προσωπικού Χαρακτήρα",
    "siglas": "",
    "web": "https://www.gov.cy/dataprotection/",
    "reclamar": "https://www.gov.cy/service/ypovoli-paraponou-pou-afora-paraviasi-dedomenon-prosopikou-charaktira/",
    "idiomas": [
      "el"
    ]
  },
  {
    "pais": "CZ",
    "nombre": "Úřad pro ochranu osobních údajů",
    "siglas": "ÚOOÚ",
    "web": "https://uoou.gov.cz/",
    "reclamar": "https://uoou.gov.cz/verejnost/stiznost-na-spravce-nebo-zpracovatele",
    "idiomas": [
      "cs"
    ]
  },
  {
    "pais": "DE",
    "nombre": "Der Bundesbeauftragte für den Datenschutz und die Informationsfreiheit",
    "siglas": "BfDI",
    "web": "https://www.bfdi.bund.de/",
    "reclamar": "https://www.bfdi.bund.de/SharedDocs/Downloads/DE/DokumenteBfDI/Formular-Beschwerde.html?nn=252800",
    "idiomas": [
      "de"
    ],
    "aviso": "lander",
    "listaLander": "https://www.bfdi.bund.de/DE/Service/Anschriften/Laender/Laender-node.html"
  },
  {
    "pais": "DK",
    "nombre": "Datatilsynet",
    "siglas": "Datatilsynet",
    "web": "https://www.datatilsynet.dk/",
    "reclamar": "https://www.datatilsynet.dk/borger/klage",
    "idiomas": [
      "da"
    ]
  },
  {
    "pais": "EE",
    "nombre": "Andmekaitse Inspektsioon",
    "siglas": "AKI",
    "web": "https://www.aki.ee/",
    "reclamar": "https://www.aki.ee/meist/vota-uhendust/kaebus-isikuandmete-kaitse-asjas",
    "idiomas": [
      "et"
    ]
  },
  {
    "pais": "ES",
    "nombre": "Agencia Española de Protección de Datos",
    "siglas": "AEPD",
    "web": "https://www.aepd.es/",
    "reclamar": "https://sedeaepd.gob.es/sede-electronica-web/vistas/infoSede/tramitesCiudadanoReclamaciones.jsf",
    "idiomas": [
      "es"
    ]
  },
  {
    "pais": "FI",
    "nombre": "Tietosuojavaltuutetun toimisto",
    "siglas": "",
    "web": "https://tietosuoja.fi/",
    "reclamar": "https://www.tietosuoja.fi/tietoa-meista/asiointi/ilmoitus-omia-henkilotietojasi-koskevasta-pyynnosta/",
    "reclamarEn": "https://www.tietosuoja.fi/en/about-us/our-services/notification-of-a-request-concerning-your-own-personal-data/",
    "idiomas": [
      "fi",
      "sv",
      "en"
    ]
  },
  {
    "pais": "FR",
    "nombre": "Commission nationale de l'informatique et des libertés",
    "siglas": "CNIL",
    "web": "https://www.cnil.fr/",
    "reclamar": "https://www.cnil.fr/fr/adresser-une-plainte",
    "idiomas": [
      "fr"
    ]
  },
  {
    "pais": "GB",
    "nombre": "Information Commissioner's Office",
    "siglas": "ICO",
    "web": "https://ico.org.uk/",
    "reclamar": "https://ico.org.uk/make-a-complaint/data-protection-complaints/",
    "idiomas": [
      "en",
      "cy"
    ],
    "comprobacion": "Ruta comprobada en la versión galesa oficial (cy.ico.org.uk); ico.org.uk bloquea los clientes automáticos."
  },
  {
    "pais": "GR",
    "nombre": "Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα",
    "siglas": "ΑΠΔΠΧ (HDPA)",
    "web": "https://www.dpa.gr/",
    "reclamar": "https://www.dpa.gr/el/wizard_kataggelion",
    "idiomas": [
      "el"
    ]
  },
  {
    "pais": "HR",
    "nombre": "Agencija za zaštitu osobnih podataka",
    "siglas": "AZOP",
    "web": "https://azop.hr/",
    "reclamar": "https://azop.hr/zahtjev-za-utvrdivanje-povrede-prava/",
    "idiomas": [
      "hr"
    ]
  },
  {
    "pais": "HU",
    "nombre": "Nemzeti Adatvédelmi és Információszabadság Hatóság",
    "siglas": "NAIH",
    "web": "https://naih.hu/",
    "reclamar": "https://naih.hu/online-ugyinditas/381-vizsgalati-eljaras-kezdemenyezese-adatvedelmi-ugyben-gdpr",
    "idiomas": [
      "hu"
    ]
  },
  {
    "pais": "IE",
    "nombre": "An Coimisiún um Chosaint Sonraí",
    "siglas": "DPC",
    "web": "https://www.dataprotection.ie/",
    "reclamar": "https://forms.dataprotection.ie/contact",
    "idiomas": [
      "en"
    ]
  },
  {
    "pais": "IS",
    "nombre": "Persónuvernd",
    "siglas": "Persónuvernd",
    "web": "https://island.is/s/personuvernd",
    "reclamar": "https://island.is/kvortun-til-personuverndar",
    "idiomas": [
      "is"
    ]
  },
  {
    "pais": "IT",
    "nombre": "Garante per la protezione dei dati personali",
    "siglas": "GPDP",
    "web": "https://www.garanteprivacy.it/",
    "reclamar": "https://www.garanteprivacy.it/diritti/come-agire-per-tutelare-i-tuoi-dati-personali/reclamo",
    "idiomas": [
      "it"
    ]
  },
  {
    "pais": "LI",
    "nombre": "Datenschutzstelle Liechtenstein",
    "siglas": "DSS",
    "web": "https://www.datenschutzstelle.li/",
    "reclamar": "https://www.datenschutzstelle.li/services-und-downloads/formulare#Beschwerdeformular",
    "idiomas": [
      "de"
    ]
  },
  {
    "pais": "LU",
    "nombre": "Commission nationale pour la protection des données",
    "siglas": "CNPD",
    "web": "https://cnpd.public.lu/",
    "reclamar": "https://cnpd.public.lu/fr/particuliers/faire-valoir/formulaire-plainte.html",
    "idiomas": [
      "fr",
      "en",
      "de"
    ]
  },
  {
    "pais": "LV",
    "nombre": "Datu valsts inspekcija",
    "siglas": "DVI",
    "web": "https://www.dvi.gov.lv/",
    "reclamar": "https://www.dvi.gov.lv/lv/iesniegumu-paraugi",
    "idiomas": [
      "lv"
    ]
  },
  {
    "pais": "MT",
    "nombre": "Il-Kummissarju għall-Informazzjoni u l-Protezzjoni tad-Data",
    "siglas": "IDPC",
    "web": "https://idpc.org.mt/",
    "reclamar": "https://idpc.org.mt/file-a-complaint/",
    "idiomas": [
      "en"
    ]
  },
  {
    "pais": "NL",
    "nombre": "Autoriteit Persoonsgegevens",
    "siglas": "AP",
    "web": "https://autoriteitpersoonsgegevens.nl/",
    "reclamar": "https://autoriteitpersoonsgegevens.nl/een-tip-of-klacht-indienen-bij-de-ap",
    "reclamarEn": "https://autoriteitpersoonsgegevens.nl/en/submitting-a-tip-off-or-a-complaint-to-the-ap",
    "idiomas": [
      "nl",
      "en"
    ]
  },
  {
    "pais": "NO",
    "nombre": "Datatilsynet",
    "siglas": "Datatilsynet",
    "web": "https://www.datatilsynet.no/",
    "reclamar": "https://www.datatilsynet.no/om-datatilsynet/kontakt-oss/klage-til-datatilsynet/",
    "reclamarEn": "https://www.datatilsynet.no/en/about-us/contact-us/how-to-complain-to-the-norwegian-dpa/",
    "idiomas": [
      "no",
      "en"
    ]
  },
  {
    "pais": "PL",
    "nombre": "Urząd Ochrony Danych Osobowych",
    "siglas": "UODO",
    "web": "https://uodo.gov.pl/",
    "reclamar": "https://uodo.gov.pl/pl/504/2247",
    "idiomas": [
      "pl"
    ]
  },
  {
    "pais": "PT",
    "nombre": "Comissão Nacional de Proteção de Dados",
    "siglas": "CNPD",
    "web": "https://www.cnpd.pt/",
    "reclamar": "https://www.cnpd.pt/cidadaos/participacoes/",
    "idiomas": [
      "pt"
    ]
  },
  {
    "pais": "RO",
    "nombre": "Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal",
    "siglas": "ANSPDCP",
    "web": "https://www.dataprotection.ro/",
    "reclamar": "https://www.dataprotection.ro/?page=Plangeri_pagina_principala",
    "idiomas": [
      "ro"
    ]
  },
  {
    "pais": "SE",
    "nombre": "Integritetsskyddsmyndigheten",
    "siglas": "IMY",
    "web": "https://www.imy.se/",
    "reclamar": "https://www.imy.se/privatperson/utfora-arenden/lamna-ett-klagomal/",
    "reclamarEn": "https://www.imy.se/en/individuals/forms-and-e-services/report-incorrect-processing-of-your-personal-data/",
    "idiomas": [
      "sv",
      "en"
    ]
  },
  {
    "pais": "SI",
    "nombre": "Informacijski pooblaščenec",
    "siglas": "IP",
    "web": "https://www.ip-rs.si/",
    "reclamar": "https://www.ip-rs.si/varstvo-osebnih-podatkov/pravice-posameznika/vložitev-prijave",
    "idiomas": [
      "sl"
    ]
  },
  {
    "pais": "SK",
    "nombre": "Úrad na ochranu osobných údajov Slovenskej republiky",
    "siglas": "ÚOOÚ SR",
    "web": "https://dataprotection.gov.sk/",
    "reclamar": "https://dataprotection.gov.sk/sk/ine/vyhladavanie-sluzby-formulara-elektronicku-komunikaciu/podavanie-navrhu-zacatie-konania/",
    "idiomas": [
      "sk"
    ]
  }
]

/**
 * Autoridades autonómicas españolas (art. 57 LOPDGDD): solo para el sector público de su territorio.
 * Competencias según las preguntas frecuentes 1305, 1306 y 1307 de la AEPD, consultadas el 21-12-2026.
 */
export const autonomicas = [
  { nombre: 'Consejo de Transparencia y Protección de Datos de Andalucía', reclamar: 'https://www.ctpdandalucia.es/tramites-ante-el-consejo' },
  { nombre: 'Autoritat Catalana de Protecció de Dades', reclamar: 'https://www.apdcat.cat/es/persones/reclama-i-denuncia' },
  { nombre: 'Autoridad Vasca de Protección de Datos', reclamar: 'https://www.avpd.eus/avpd-como-reclamar/webavpd01-content/es/' },
]
export const enlacesAutonomicas = autonomicas
  .map((a) => `<a href="${a.reclamar}" rel="noopener noreferrer">${a.nombre}</a>`)
  .join(' · ')

export const autoridadDe = (pais: string) => (pais ? autoridades.find((a) => a.pais === pais) : undefined)

