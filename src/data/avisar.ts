import type { Autoridad } from './autoridades'

/**
 * Dónde puede avisar o pedir ayuda una persona tras un incidente o una filtración, por país. No son las
 * autoridades de protección de datos (esas están en autoridades.json). Enlaces abiertos uno a uno el 21-12-2026.
 * Faltan Portugal (su web bloquea las comprobaciones) y Malta (sin canal para particulares). En Grecia solo
 * se ha comprobado la portada.
 */
export interface Canal {
  organismo: string
  url: string
  /** Idioma de la página enlazada. */
  idioma: string
  telefono?: string
  gratuito?: boolean
  /** Otros canales, tal cual los da el organismo. */
  extra?: string
  /** El organismo de ciberseguridad solo atiende a organizaciones: se enlaza a la policía. */
  policia?: boolean
  /** Lo gestiona una entidad privada o una fundación con encargo público. */
  encargo?: boolean
}

export const canales: Record<string, Canal> = {
  ES: { organismo: 'INCIBE: Tu Ayuda en Ciberseguridad', url: 'https://www.incibe.es/linea-de-ayuda-en-ciberseguridad', idioma: 'es', telefono: '017', gratuito: true, extra: 'WhatsApp 900 116 117 · Telegram @INCIBE017' },
  AT: { organismo: 'CERT.at', url: 'https://www.cert.at/de/services/vorfall-melden/', idioma: 'de', telefono: '+43 1 5056416 78', encargo: true },
  BE: { organismo: 'Safeonweb (Centre for Cybersecurity Belgium)', url: 'https://safeonweb.be/nl/meld-incident', idioma: 'nl', extra: 'verdacht@safeonweb.be' },
  BG: { organismo: 'CERT Bulgaria', url: 'https://www.govcert.bg/en/contact-us/', idioma: 'en', telefono: '+359 2 445 77 66' },
  CY: { organismo: 'National CSIRT-CY', url: 'https://csirt.cy/incident-reporting-form', idioma: 'en' },
  CZ: { organismo: 'CSIRT.CZ', url: 'https://csirt.cz/cs/hlaseni-incidentu/', idioma: 'cs', encargo: true },
  DE: { organismo: 'BSI Service-Center', url: 'https://www.bsi.bund.de/DE/Service-Navi/Kontakt/kontakt_node.html', idioma: 'de', telefono: '0800 274 1000', gratuito: true },
  DK: { organismo: 'Cyberhotline for digital sikkerhed', url: 'https://www.sikkerdigital.dk/cyberhotline', idioma: 'da', telefono: '33 37 00 37' },
  EE: { organismo: 'RIA / CERT-EE', url: 'https://www.ria.ee/en/cyber-security/handling-cyber-incidents-cert-ee/reporting-cyber-incident', idioma: 'en', telefono: '+372 663 0200' },
  FI: { organismo: 'Kyberturvallisuuskeskus (Traficom)', url: 'https://www.kyberturvallisuuskeskus.fi/fi/ilmoitukset/ilmoita-meille-tietoturvaloukkauksesta', idioma: 'fi' },
  FR: { organismo: '17Cyber · Cybermalveillance.gouv.fr', url: 'https://www.17cyber.gouv.fr/', idioma: 'fr' },
  GR: { organismo: 'Διεύθυνση Δίωξης Ηλεκτρονικού Εγκλήματος', url: 'https://cyberalert.gr/', idioma: 'el', policia: true },
  HR: { organismo: 'CERT.hr', url: 'https://www.cert.hr/prijava-incidenta/', idioma: 'hr', telefono: '+385 1 6661 650' },
  HU: { organismo: 'Nemzeti Kibervédelmi Intézet', url: 'https://nki.gov.hu/intezet/tartalom/incidens-bejelentes/', idioma: 'hu' },
  IE: { organismo: 'An Garda Síochána: Cyber Crime', url: 'https://www.garda.ie/en/crime/cyber-crime/', idioma: 'en', policia: true },
  IT: { organismo: 'Polizia Postale: Commissariato di P.S. online', url: 'https://www.commissariatodips.it/segnalazioni/segnala-online/index.html', idioma: 'it', policia: true },
  LT: { organismo: 'Nacionalinis kibernetinio saugumo centras', url: 'https://www.nksc.lt/pranesti.html', idioma: 'lt' },
  LU: { organismo: 'BEE SECURE Helpline', url: 'https://www.bee-secure.lu/fr/helpline/', idioma: 'fr', telefono: '8002 1234', gratuito: true },
  LV: { organismo: 'CERT.LV', url: 'https://cert.lv/lv/incidenti/zinot-par-incidentu', idioma: 'lv', telefono: '+371 67085888' },
  NL: { organismo: 'Fraudehelpdesk', url: 'https://www.fraudehelpdesk.nl/', idioma: 'nl', telefono: '088 786 7372', encargo: true },
  PL: { organismo: 'CERT Polska', url: 'https://incydent.cert.pl/', idioma: 'pl' },
  RO: { organismo: 'Directoratul Național de Securitate Cibernetică', url: 'https://www.dnsc.ro/contact', idioma: 'ro', telefono: '1911' },
  SE: { organismo: 'CERT-SE', url: 'https://www.cert.se/rapportera/', idioma: 'sv', telefono: '010-382 80 00' },
  SI: { organismo: 'SI-CERT', url: 'https://www.cert.si/prijava-incidenta/', idioma: 'sl' },
  SK: { organismo: 'SK-CERT', url: 'https://www.sk-cert.sk/sk/rady-a-navody/nahlasit-incident/index.html', idioma: 'sk' },
  IS: { organismo: 'CERT-IS', url: 'https://island.is/tilkynna-oryggisatvik-til-cert-is', idioma: 'is' },
  LI: { organismo: 'CSIRT.LI', url: 'https://www.llv.li/de/landesverwaltung/stabsstelle-cybersicherheit/csirt/contact', idioma: 'de', telefono: '+423 236 63 11' },
  NO: { organismo: 'Nettvett.no', url: 'https://nettvett.no/id-tyveri/', idioma: 'no', encargo: true },
  JP: { organismo: 'IPA: 情報セキュリティ安心相談窓口', url: 'https://www.ipa.go.jp/security/anshin/about.html', idioma: 'ja' },
  AU: { organismo: 'ReportCyber (Australian Cyber Security Centre)', url: 'https://www.cyber.gov.au/submit-a-report', idioma: 'en', telefono: '1300 292 371' },
  NZ: { organismo: 'National Cyber Security Centre (NCSC)', url: 'https://www.ncsc.govt.nz/report/', idioma: 'en' },
  IL: { organismo: 'מערך הסייבר הלאומי (Israel National Cyber Directorate)', url: 'https://www.gov.il/he/service/cyber-event-report', idioma: 'he', telefono: '119', extra: '119@cyber.gov.il' },
  CA: { organismo: 'Report Cybercrime and Fraud (RCMP · Canadian Anti-Fraud Centre)', url: 'https://reportcyberandfraud.canada.ca/', idioma: 'en', telefono: '1-888-495-8501', gratuito: true },
  KR: { organismo: 'KISA 보호나라 (Korea Internet & Security Agency)', url: 'https://www.boho.or.kr/', idioma: 'ko', telefono: '118' },
  HK: { organismo: 'HKCERT (Hong Kong Computer Emergency Response Team)', url: 'https://www.hkcert.org/incident-reporting', idioma: 'en', telefono: '+852 8105 6060' },
  SG: { organismo: 'SingCERT (Cyber Security Agency of Singapore)', url: 'https://www.csa.gov.sg/resources/singcert/cyber-aid/', idioma: 'en', extra: 'ScamShield: 1799' },
  TW: { organismo: '165 全民防騙網 (內政部警政署)', url: 'https://165.npa.gov.tw/', idioma: 'zh-Hant', telefono: '165' },
  MX: { organismo: 'Guardia Nacional: Atención Ciudadana', url: 'https://www.gob.mx/guardianacional', idioma: 'es', telefono: '088' },
  AR: { organismo: 'UFECI: Unidad Fiscal Especializada en Ciberdelincuencia', url: 'https://www.mpf.gob.ar/ufeci/', idioma: 'es', telefono: '+54 11 5071-0040', extra: 'denunciasufeci@mpf.gov.ar' },
  CL: { organismo: 'Fiscalía de Chile: Denuncia en Línea', url: 'https://agenda.minpublico.cl/denuncia/', idioma: 'es', telefono: '600 333 0000' },
  EC: { organismo: 'EcuCERT (ARCOTEL)', url: 'https://www.ecucert.gob.ec/incidentes/', idioma: 'es', telefono: '+593 2 227 2179' },
  GB: { organismo: 'Report Fraud', url: 'https://www.reportfraud.police.uk/', idioma: 'en', telefono: '0300 123 2040', policia: true },
}

/**
 * Autoridades de protección de datos de países sin RGPD. Van aparte de autoridades.json porque ni el plazo de un mes
 * ni el artículo 77 rigen allí: solo salen en «Dónde avisar». Japón: su línea de consultas atiende por teléfono y en
 * japonés (comprobado el 25-12-2026). Australia: hay que reclamar antes a la organización y darle 30 días, y la queja
 * va por escrito (comprobado el 26-12-2026). Nueva Zelanda: también hay que intentar resolverlo antes con la organización.
 * Israel: su página está en hebreo. Canadá: primero hay que escribir a la organización; hay además autoridades
 * provinciales. Corea del Sur: las quejas las recibe el centro de KISA (todas, comprobadas el 26-12-2026).
 * Comprobadas el 30-12-2026: Brasil y Turquía exigen haber pedido antes a la entidad (en Turquía, 30 días para que
 * responda y otros 30 para reclamar). Hong Kong: formulario descargable, por correo. México: la Secretaría sustituye al
 * INAI y no tiene localizable un formulario propio, así que se enlaza su portada. Taiwán: la comisión sigue en fase
 * preparatoria y también son competentes las autoridades de cada sector. Sin canal de ayuda comprobado en Brasil y Turquía.
 * Argentina: hay que haber pedido antes a la entidad (10 días para el acceso, 5 hábiles para rectificar o suprimir) y el
 * trámite en línea exige clave fiscal; también se presenta en papel. Ecuador: cualquiera puede denunciar en línea.
 */
export const autoridadesFuera: Record<string, Autoridad> = {
  JP: {
    pais: 'JP', nombre: 'Personal Information Protection Commission (個人情報保護委員会)', siglas: 'PPC', web: 'https://www.ppc.go.jp/',
    reclamar: 'https://www.ppc.go.jp/personalinfo/pipldial/', reclamarEn: 'https://www.ppc.go.jp/en/contactus/piinquiry/', idiomas: ['ja'],
  },
  AU: {
    pais: 'AU', nombre: 'Office of the Australian Information Commissioner', siglas: 'OAIC', web: 'https://www.oaic.gov.au/',
    reclamar: 'https://www.oaic.gov.au/privacy/your-privacy-rights/data-breaches/make-a-data-breach-complaint', idiomas: ['en'],
  },
  NZ: {
    pais: 'NZ', nombre: 'Office of the Privacy Commissioner', siglas: 'OPC', web: 'https://www.privacy.org.nz/',
    reclamar: 'https://www.privacy.org.nz/your-rights/making-a-complaint-to-the-privacy-commissioner/', idiomas: ['en'],
  },
  IL: {
    pais: 'IL', nombre: 'הרשות להגנת הפרטיות (Privacy Protection Authority)', siglas: 'PPA', web: 'https://www.gov.il/en/departments/the_privacy_protection_authority/govil-landing-page',
    reclamar: 'https://www.gov.il/he/pages/public_inquiries_ilita', idiomas: ['he'],
  },
  CA: {
    pais: 'CA', nombre: 'Office of the Privacy Commissioner of Canada', siglas: 'OPC', web: 'https://www.priv.gc.ca/',
    reclamar: 'https://www.priv.gc.ca/en/report-a-concern/', idiomas: ['en', 'fr'],
  },
  KR: {
    pais: 'KR', nombre: '개인정보침해 신고센터 (Personal Information Infringement Report Center)', siglas: 'KISA', web: 'https://www.pipc.go.kr/',
    reclamar: 'https://privacy.kisa.or.kr/counsel/privacy/beforeCounsel.do', reclamarEn: 'https://pipc.go.kr/eng/index.do', idiomas: ['ko'],
  },
  BR: {
    pais: 'BR', nombre: 'Agência Nacional de Proteção de Dados', siglas: 'ANPD', web: 'https://www.gov.br/anpd/pt-br',
    reclamar: 'https://www.gov.br/anpd/pt-br/canais_atendimento/cidadao-titular-de-dados/denuncia-peticao-de-titular-referente-lgpd', idiomas: ['pt'],
  },
  TR: {
    pais: 'TR', nombre: 'Kişisel Verileri Koruma Kurumu', siglas: 'KVKK', web: 'https://www.kvkk.gov.tr/',
    reclamar: 'https://sikayet.kvkk.gov.tr/', idiomas: ['tr'],
  },
  HK: {
    pais: 'HK', nombre: 'Office of the Privacy Commissioner for Personal Data (個人資料私隱專員公署)', siglas: 'PCPD', web: 'https://www.pcpd.org.hk/',
    reclamar: 'https://www.pcpd.org.hk/english/complaints/how_complaint/complaint/complaint.html', idiomas: ['en', 'zh'],
  },
  SG: {
    pais: 'SG', nombre: 'Personal Data Protection Commission', siglas: 'PDPC', web: 'https://www.pdpc.gov.sg/',
    reclamar: 'https://www.pdpc.gov.sg/individuals/e-services/report-a-data-protection-concern', idiomas: ['en'],
  },
  TW: {
    pais: 'TW', nombre: '個人資料保護委員會籌備處 (Preparatory Office of the Personal Data Protection Commission)', siglas: '', web: 'https://www.pdpc.gov.tw/',
    reclamar: 'https://www.pdpc.gov.tw/ContactUs/', reclamarEn: 'https://www.pdpc.gov.tw/en/', idiomas: ['zh'],
  },
  MX: {
    pais: 'MX', nombre: 'Secretaría Anticorrupción y Buen Gobierno', siglas: '', web: 'https://www.gob.mx/buengobierno',
    reclamar: 'https://www.gob.mx/buengobierno', idiomas: ['es'],
  },
  AR: {
    pais: 'AR', nombre: 'Agencia de Acceso a la Información Pública', siglas: 'AAIP', web: 'https://www.argentina.gob.ar/aaip',
    reclamar: 'https://www.argentina.gob.ar/servicio/denunciar-incumplimientos-de-la-ley-de-proteccion-de-datos-personales', idiomas: ['es'],
  },
  EC: {
    pais: 'EC', nombre: 'Superintendencia de Protección de Datos Personales', siglas: 'SPDP', web: 'https://www.spdp.gob.ec/',
    reclamar: 'https://servicios.spdp.gob.ec/denuncia', idiomas: ['es'],
  },
}

/**
 * Países de fuera de Europa que salen en «Dónde avisar». Chile solo tiene canal de ayuda: su ley de datos (21.719) y la
 * agencia que resolverá las reclamaciones no rigen hasta el 15-10-2027 (Ley 21.855). Revisarlo entonces.
 */
export const paisesFuera = [...Object.keys(autoridadesFuera), 'CL']

/** Teléfono de emergencias donde no es el 112. */
export const emergencias: Record<string, string> = { JP: '110', AU: '000', NZ: '111', IL: '100', CA: '911', BR: '190', HK: '999', SG: '999', TW: '110', MX: '911', AR: '911', CL: '133', EC: '911' }

/** Registros independientes que recogen brechas y aceptan avisos de cualquiera. */
export const independientes: Record<string, { nombre: string; url: string; idioma: string; clave: 'brechasEs' | 'bonjour' }> = {
  ES: { nombre: 'brechas.es', url: 'https://brechas.es/avisar/', idioma: 'es', clave: 'brechasEs' },
  FR: { nombre: 'Bonjour la fuite', url: 'https://bonjourlafuite.eu.org/', idioma: 'fr', clave: 'bonjour' },
}
