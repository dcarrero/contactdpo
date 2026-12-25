import type { Paginas } from '../es/paginas'

const paginas: Paginas = {
  piePagina: {
    lema: 'Ask whoever leaked your personal data for an explanation, in any country of the European Union.',
    navegacion: 'Footer',
    proyecto: 'The project',
    fuentes: 'Sources',
    participa: 'Get involved',
    idioma: 'Language',
    autoridades: 'EU authorities',
    codigo: 'Source code',
    codigoPronto: 'Source code (coming soon)',
    proponerDpd: 'Suggest a DPO email',
    creado: 'Created by',
    y: 'and',
    alojamiento: 'Private cloud hosting partnership with Stackscale.',
    cookies: 'This website uses no cookies, except the strictly necessary technical ones',
    cookiesEnlace: 'that the hosting provider may set',
    cookiesTitulo: 'Cookies',
    cookiesTexto:
      'This website sets no first-party or third-party cookies, and none for advertising or analytics. Only the network that distributes and protects the site (Cloudflare) may occasionally use a strictly necessary technical cookie to protect the site from automated attacks. It is not used to identify or track you, which is why we do not ask for consent.',
  },

  manifiesto: {
    titulo: 'Manifesto',
    descripcion: 'Why this website exists: asking about your data is a right and should not require a lawyer.',
    h1: 'Your data, your answers',
    entradilla:
      'When a company loses your data, you usually get a generic email, if anything. You are entitled to more: to know which data, what happened and what they will do. This website exists so that exercising that right takes you five minutes.',
    principios: [
      ['Asking is a right', 'The General Data Protection Regulation requires a reply within one month, free of charge. It is not a favour or a complaint: it is the law.'],
      ['No lawyers, no endless forms', 'Clear templates citing the articles, which you can read and change before sending.'],
      ['Your data is not our business', 'No sign-up, no ads and no profiles: we count visits, not people. What you type never leaves your browser.'],
      ['Open, cited sources', 'Every breach links to its original source and is shown in the language it was published in.'],
      ['All of Europe', 'The same regulation in every EU country. The website speaks several languages and wants to speak more.'],
      ['Open source', 'Anyone can check how it works, copy it or improve it.'],
    ],
    cierre: 'The more people ask, the more expensive it becomes for organisations not to protect data.',
  },

  criterios: {
    titulo: 'Criteria',
    descripcion: 'Where the breaches and DPO emails come from, how they are shown and who is behind this website.',
    h1: 'Criteria',
    entradilla: 'What we publish, where it comes from and its limits.',
    secciones: [
      {
        id: 'fuentes',
        h2: 'Where the breaches come from',
        parrafos: [
          'ContactDPO: our own notices on cases, mainly in Spain and France, written by us from official statements and the press, with a link to each source. We never use the lists of victims published by criminals. Where available, articles from opensecurity.es, revistacloud.com and cloudnews.tech come first; these outlets are run by the same person as this website.',
          'brechas.es: an editorial register of breaches affecting people in Spain. We take only facts (organisation, date, types of data and data protection email) and links; the text is ours and we always cite the original notice.',
          'Bonjour la fuite: a collaborative register of breaches affecting people in France, under the MIT licence. We take its data and links; the text is ours and we always cite the original entry.',
          'Have I Been Pwned: a public list of breaches worldwide, licensed CC BY 4.0. We exclude those it flags as sensitive, spam lists, fabricated and retired breaches.',
          'Sources are updated every time a new version of the website is published.',
          'Neither these projects nor ContactDPO are an official channel for notifying breaches: that is done with the data protection authority.',
        ],
      },
      {
        id: 'idioma',
        h2: 'Language of the texts',
        parrafos: [
          'Have I Been Pwned texts are shown as published. The others are written by ContactDPO or generated automatically from the facts of each case. They are not translated, and their language is indicated. The pages and the templates are translated.',
        ],
      },
      {
        id: 'dpd',
        h2: 'DPO emails',
        parrafos: [
          'An email is “verified” when we have seen it on the organisation’s own website, usually in its privacy policy. We keep the link and the date.',
          'If we have not verified it but the brechas.es notice gives it, we show it and say so. If there is none, the field is left empty for you to fill in.',
          'Emails change: check the organisation’s privacy policy before sending.',
        ],
      },
      {
        id: 'plantillas',
        h2: 'Templates',
        parrafos: [
          'They are based on Regulation (EU) 2016/679. They are for guidance only and are not a substitute for legal advice.',
          'You can edit the text before sending it. You are responsible for what you send.',
        ],
      },
      {
        id: 'errores',
        h2: 'Mistakes',
        parrafos: ['If you spot wrong data, an email that no longer works or a template that could be better, tell us via the Get involved page.'],
      },
      {
        id: 'responsable',
        h2: 'Who is behind it',
        parrafos: [
          'It is a free personal project, with no sponsors or ads. It has no connection with the organisations listed or with the data protection authorities.',
        ],
      },
    ],
  },

  colaborar: {
    titulo: 'Get involved',
    descripcion: 'How to help: DPO emails, translations, breach sources, corrections and code.',
    h1: 'Get involved',
    entradilla: 'The website gets better with every verified email, every reviewed translation and every fixed mistake.',
    secciones: [
      {
        id: 'dpd',
        h2: 'Suggest a DPO email',
        parrafos: [
          'Give the organisation, the email and the address of the organisation’s own page where it appears, usually its privacy policy. Without that page we cannot mark it as verified.',
        ],
      },
      {
        id: 'traducir',
        h2: 'Translate or review a language',
        parrafos: [
          'Except for Spanish, the site was translated with AI. Above all, the letters need review by native speakers with data protection knowledge: people send them to organisations and authorities. Each language is a folder in the code, and the TRANSLATING.md guide explains how to review it or add one.',
        ],
      },
      {
        id: 'fuentes',
        h2: 'Suggest a breach source',
        parrafos: ['We are looking for public registers of breaches by organisation, with a licence that allows reuse and a machine-readable format.'],
      },
      {
        id: 'errores',
        h2: 'Fix a mistake',
        parrafos: ['A bouncing email, a wrong date, a confusing sentence: everything counts. Include the source that proves it.'],
      },
      {
        id: 'codigo',
        h2: 'Source code',
        parrafos: ['The website is open source under the MIT licence.'],
      },
    ],
    acceso: 'The repository is private for now. We give access to qualified people who want to help with translations, legal texts or code, once we have checked that the contact is genuine. Write to us and tell us who you are, what you would like to help with and your GitHub username.',
    contacto: 'Contact the author',
    repositorio: 'View the repository',
  },

  avisoCompleto: {
    h2: 'Is the notice they sent you complete?',
    intro: 'If the breach is likely to put you at high risk, the organisation must tell you without undue delay and in clear language (Article 34 GDPR). Compare its message with this list.',
    debe: 'The GDPR requires it to say',
    obligatorio: [
      'What happened: the nature of the breach.',
      'Who to ask: the contact details of the DPO or another person who can inform you.',
      'What the likely consequences are.',
      'What measures they have taken or will take to deal with it and reduce the harm.',
    ],
    ademas: 'The Spanish authority also asks for',
    recomendado: [
      'When it happened.',
      'Which personal data are affected.',
      'What you can do to protect yourself.',
    ],
    cierre: 'If something is missing, ask for it: the breach letter on this site asks about almost all these points. According to the Spanish authority, an incomplete notice may be treated as if it had not been given, so keep it in case you need to complain. If there is no high risk, they may not be obliged to tell you, but you can still ask.',
    enlace: 'Have they told you? Check whether the message is complete',
  },

  filtro: {
    nav: 'Filter by country',
    todos: 'All countries',
    buscar: 'Search for a country',
    ninguno: 'No country matches',
    brechas: 'Breaches',
    empresas: 'Organisations',
    anios: 'All years',
    riesgos: 'All risk levels',
    notaRiesgo: 'The risk is only a guide and depends on the most delicate data in each case: very high for health or other specially protected data, or full card details; high for ID numbers, bank accounts or passwords; medium for contact details; low if it is only the email address. If the source gives its own risk level, we show that one. It does not say how many people are affected.',
    mas: 'Show more',
    filtros: 'Filters',
    limpiar: 'Clear filters',
    nada: 'Nothing matches these filters.',
    nota: 'The country comes from the notice or from the organisation’s web address. Breaches with no clear country are under “All countries”.',
  },

  paginacion: {
    anterior: 'Previous',
    siguiente: 'Next',
    pagina: (n: number, total: number) => `Page ${n} of ${total}`,
    titulo: (n: number) => `Recent breaches, page ${n}`,
    nav: 'Pagination',
  },

  ico: {
    nombre: 'ICO (United Kingdom)',
    titulo: 'Reports to the ICO',
    texto: (n: number) => `This organisation reported ${n === 1 ? 'a cyber security incident' : `${n} cyber security incidents`} involving personal data to the ICO, the UK data protection authority.`,
    aviso: 'The ICO only publishes the organisation, sector and dates: it does not say which data was affected or how many people. Reporting a breach does not mean it was serious; ask the DPO whether it affects you.',
    uk: 'The UK GDPR applies in the United Kingdom, with the same rights as the EU GDPR. If they do not reply, complain to the ICO.',
    recibida: 'Reported',
    cerrada: 'Closed by the ICO',
    decision: 'Outcome',
    ref: 'Case',
    sector: 'Sector',
    licencia: 'Contains public sector information licensed under the Open Government Licence v3.0.',
    noEncontrada: 'We could not find this organisation in the ICO data.',
    criterio: 'ICO (United Kingdom): breach cases that organisations report to the UK authority, published quarterly under the Open Government Licence v3.0. We only use those flagged as cyber security incidents and group them by organisation. They include no description or data types.',
  },

  marco: {
    avisoSuspendida: 'Note: when we checked, this authority had temporarily suspended the submission of complaints. Check its page.',
    avisoLander: (enlace: string) => `In Germany, private companies are supervised by the authority of each federal state: ${enlace}.`,
    listaLander: 'list of the Länder authorities',
    idioma: 'Letter language',
    idiomaAyuda: 'The website language by default. Change it if the organisation is in another country.',
    entidad: 'Where is the organisation?',
    entidadAyuda: 'This decides which law the letter cites. If you do not know, it cites only the GDPR, which applies across the EU.',
    residencia: 'Where do you live?',
    residenciaAyuda: 'This decides which authority you can complain to if they do not reply: you can always do so in your own country, even if the organisation is elsewhere.',
    noSe: "I don't know",
    elige: 'Choose your country',
    ue: 'European Union',
    eee: 'European Economic Area',
    otros: 'Other',
    fuera: 'Outside Europe',
    autoridadDe: (enlace: string) => `Copy it into your complaint to your data protection authority: ${enlace}. Attach your request and proof that you sent it.`,
    tambienIco: (enlace: string) => `As the organisation is in the United Kingdom, you can also complain to the ${enlace}.`,
    autonomicas: (lista: string) => `Complaints against a regional or local public body in Andalusia, Catalonia or the Basque Country go to that region’s authority, not to the AEPD: ${lista}.`,
    fueraAyuda: 'If you live outside Europe, you can complain to the authority of the country where the organisation is or where the infringement took place.',
  },

  blf: {
    volumen: 'Affected',
    subcontratista: 'Via',
    reivindicada: 'Claimed by those who say they have the data; the organisation has not confirmed it.',
    sensibles: 'Includes special category data (Art. 9 GDPR): health, opinions, origin…',
  },

  requisitos: {
    h2: 'Requirements of some authorities',
    intro:
      'Each authority has its own procedure. We checked these differences on 20 December 2026; always check your authority’s page before complaining.',
    lista: [
      ['Hungary, Poland and Bulgaria', 'online complaints require their national electronic ID or signature. Without it, you need another route, such as post: check their page.'],
      ['Latvia, Slovenia, Romania and Germany', 'have no web form. You complain with a downloadable document, by email or post, or with a PDF.'],
      ['Germany', 'private companies are supervised by the authority of each federal state (Land), not the federal one.'],
      ['Sweden', 'requires you to have asked the organisation first and waited a month, as this website does.'],
      ['Belgium', 'when we checked, it had temporarily suspended the submission of complaints.'],
    ] as [string, string][],
  },

  traduccion: {
    aviso: 'This translation was made with AI and is awaiting review by a native speaker.',
    revisar: 'Help review it',
    todos: 'All languages',
  },
}

export default paginas
