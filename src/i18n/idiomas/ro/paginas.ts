import type { Paginas } from '../es/paginas'

const paginas: Paginas = {
  piePagina: {
    lema: 'Cere explicații celor care ți-au scurs datele cu caracter personal, în orice țară a Uniunii Europene.',
    navegacion: 'Subsol',
    proyecto: 'Proiectul',
    fuentes: 'Surse',
    participa: 'Implică-te',
    idioma: 'Limbă',
    autoridades: 'Autoritățile din UE',
    codigo: 'Cod sursă',
    codigoPronto: 'Cod sursă (în curând)',
    proponerDpd: 'Propune un e-mail de DPO',
    creado: 'Creat de',
    y: 'și',
    alojamiento: 'Colaborare pentru găzduire cloud privată cu Stackscale.',
    cookies: 'Acest site nu folosește cookie-uri, cu excepția celor tehnice strict necesare',
    cookiesEnlace: 'pe care le poate seta furnizorul de găzduire',
    cookiesTitulo: 'Cookie-uri',
    cookiesTexto:
      'Acest site nu setează cookie-uri proprii sau ale terților, nici de publicitate, nici de analiză. Doar rețeaua care distribuie și protejează site-ul (Cloudflare) poate folosi, în cazuri punctuale, un cookie tehnic strict necesar pentru a proteja site-ul de atacuri automatizate. Acesta nu servește la identificarea sau urmărirea ta și de aceea nu îți cerem consimțământul.',
  },

  manifiesto: {
    titulo: 'Manifest',
    descripcion: 'De ce există acest site: să întrebi despre datele tale este un drept și n-ar trebui să ai nevoie de un avocat.',
    h1: 'Datele tale, răspunsurile tale',
    entradilla:
      'Când o companie îți pierde datele, de obicei primești un e-mail generic, sau nici atât. Ai dreptul la mai mult: să știi ce date, ce s-a întâmplat și ce vor face. Acest site există pentru ca exercitarea acestui drept să îți ia cinci minute.',
    principios: [
      ['A întreba este un drept', 'Regulamentul general privind protecția datelor obligă la un răspuns în termen de o lună, gratuit. Nu este o favoare și nici o nemulțumire: este legea.'],
      ['Fără avocați și fără formulare interminabile', 'Modele clare, cu articolele citate, pe care le poți citi și modifica înainte de a le trimite.'],
      ['Datele tale nu sunt afacerea noastră', 'Fără cont, fără publicitate și fără profiluri: numărăm vizite, nu persoane. Ce scrii nu iese din browserul tău.'],
      ['Surse deschise și citate', 'Fiecare încălcare de date are link către sursa originală și este afișată în limba în care a fost publicată.'],
      ['Toată Europa', 'Același regulament în toate țările Uniunii. Site-ul vorbește mai multe limbi și vrea să vorbească și mai multe.'],
      ['Cod deschis', 'Oricine poate verifica cum funcționează, îl poate copia sau îmbunătăți.'],
    ],
    cierre: 'Cu cât mai mulți oameni întreabă, cu atât va fi mai costisitor pentru entități să nu protejeze datele.',
  },

  criterios: {
    titulo: 'Criterii',
    descripcion: 'De unde provin încălcările de date și e-mailurile DPO, cum sunt afișate și cine se află în spatele acestui site.',
    h1: 'Criterii',
    entradilla: 'Ce publicăm, de unde provine și cu ce limite.',
    secciones: [
      {
        id: 'fuentes',
        h2: 'De unde provin încălcările de date',
        parrafos: [
          'ContactDPO: fișe proprii despre cazuri, mai ales din Spania și Franța, scrise de noi pe baza comunicatelor oficiale și a presei, cu link către fiecare sursă. Nu folosim niciodată listele de victime publicate de infractori. Când există, apar primele articolele din opensecurity.es, revistacloud.com și cloudnews.tech, publicații ale aceluiași responsabil ca acest site.',
          'brechas.es: registru editorial al încălcărilor de date care afectează persoane din Spania. Preluăm doar fapte (entitatea, data, tipurile de date și e-mailul pentru protecția datelor) și linkuri; textul este al nostru și cităm întotdeauna fișa originală.',
          'Bonjour la fuite: registru colaborativ al încălcărilor de date care afectează persoane din Franța, sub licență MIT. Preluăm datele și linkurile sale; textul este al nostru și cităm întotdeauna fișa originală.',
          'Have I Been Pwned: listă publică a scurgerilor de date din întreaga lume, sub licența CC BY 4.0. Excludem pe cele marcate drept sensibile, listele de spam, pe cele fabricate și pe cele retrase.',
          'Sursele se actualizează de fiecare dată când se publică o nouă versiune a site-ului.',
          'Nici aceste proiecte, nici ContactDPO nu sunt un canal oficial pentru notificarea încălcărilor: aceasta se face la autoritatea de protecție a datelor.',
        ],
      },
      {
        id: 'idioma',
        h2: 'Limba textelor',
        parrafos: [
          'Textele de la Have I Been Pwned sunt afișate așa cum au fost publicate. Celelalte sunt scrise de ContactDPO sau generate automat pe baza faptelor din fiecare caz. Nu sunt traduse, iar limba lor este indicată. Paginile și modelele sunt traduse.',
        ],
      },
      {
        id: 'dpd',
        h2: 'E-mailurile DPO',
        parrafos: [
          'Un e-mail este „verificat” atunci când l-am văzut pe site-ul entității înseși, de obicei în politica sa de confidențialitate. Păstrăm linkul și data.',
          'Dacă nu l-am verificat, dar fișa brechas.es îl menționează, îl afișăm și precizăm acest lucru. Dacă nu există, câmpul rămâne gol ca să îl completezi tu.',
          'E-mailurile se schimbă: verifică politica de confidențialitate a entității înainte de a trimite.',
        ],
      },
      {
        id: 'plantillas',
        h2: 'Modele',
        parrafos: [
          'Se bazează pe Regulamentul (UE) 2016/679 și, în spaniolă, pe Legea organică spaniolă 3/2018. Au caracter orientativ și nu înlocuiesc consultanța unui jurist.',
          'Poți modifica textul înainte de a-l trimite. Răspunderea pentru ceea ce trimiți îți aparține.',
        ],
      },
      {
        id: 'errores',
        h2: 'Erori',
        parrafos: [
          'Dacă vezi o informație greșită, un e-mail care nu mai funcționează sau un model care poate fi îmbunătățit, spune-ne din pagina Implică-te.',
        ],
      },
      {
        id: 'responsable',
        h2: 'Cine se află în spate',
        parrafos: [
          'Este un proiect personal și gratuit, fără sponsori și fără publicitate. Nu are nicio legătură cu entitățile care apar și nici cu autoritățile pentru protecția datelor.',
        ],
      },
    ],
  },

  colaborar: {
    titulo: 'Implică-te',
    descripcion: 'Cum poți ajuta: e-mailuri de DPO, traduceri, surse de încălcări de date, corecturi și cod.',
    h1: 'Implică-te',
    entradilla: 'Site-ul devine mai bun cu fiecare e-mail verificat, fiecare traducere revizuită și fiecare eroare corectată.',
    secciones: [
      {
        id: 'dpd',
        h2: 'Propune un e-mail de DPO',
        parrafos: [
          'Indică entitatea, e-mailul și adresa paginii entității înseși unde apare, de obicei politica sa de confidențialitate. Fără această pagină nu îl putem marca drept verificat.',
        ],
      },
      {
        id: 'traducir',
        h2: 'Tradu sau revizuiește o limbă',
        parrafos: [
          'Cu excepția spaniolei, site-ul a fost tradus cu IA. Scrisorile au nevoie mai ales de revizuirea unor vorbitori nativi cu cunoștințe de protecția datelor: sunt texte pe care oamenii le trimit companiilor și autorităților. Fiecare limbă se află într-un dosar din cod, iar ghidul TRANSLATING.md explică cum o poți revizui sau cum poți adăuga una nouă.',
        ],
      },
      {
        id: 'fuentes',
        h2: 'Sugerează o sursă de încălcări de date',
        parrafos: [
          'Căutăm registre publice ale încălcărilor de date pe entități, cu o licență care permite reutilizarea lor și într-un format care poate fi citit automat.',
        ],
      },
      {
        id: 'errores',
        h2: 'Corectează o eroare',
        parrafos: [
          'Un e-mail care revine nelivrat, o dată greșită, o frază confuză: totul contează. Include sursa care o dovedește.',
        ],
      },
      {
        id: 'codigo',
        h2: 'Cod sursă',
        parrafos: ['Site-ul are cod deschis, sub licența MIT.'],
      },
    ],
    acceso: 'Deocamdată, depozitul este privat. Oferim acces persoanelor calificate care vor să contribuie la traduceri, texte juridice sau cod, după ce verificăm că persoana de contact este reală. Scrie-ne cine ești, cu ce vrei să ajuți și numele tău de utilizator GitHub.',
    contacto: 'Scrie-i autorului',
    repositorio: 'Vezi depozitul',
  },

  avisoCompleto: {
    h2: 'Este completă notificarea pe care ați primit-o?',
    intro: 'Dacă încălcarea poate genera un risc ridicat pentru dumneavoastră, organizația trebuie să vă informeze fără întârzieri nejustificate și într-un limbaj clar (articolul 34 din RGPD). Comparați mesajul cu această listă.',
    debe: 'RGPD obligă să se precizeze',
    obligatorio: [
      'Ce s-a întâmplat: natura încălcării.',
      'Pe cine puteți întreba: datele de contact ale DPO sau ale altui punct de contact.',
      'Care sunt consecințele probabile.',
      'Ce măsuri s-au luat sau se vor lua pentru remediere și pentru reducerea daunelor.',
    ],
    ademas: 'Autoritatea spaniolă mai cere',
    recomendado: [
      'Când s-a întâmplat.',
      'Ce date cu caracter personal sunt afectate.',
      'Ce puteți face pentru a vă proteja.',
    ],
    cierre: 'Dacă lipsește ceva, cereți: scrisoarea privind o încălcare de pe acest site întreabă despre aproape toate aceste puncte. Potrivit autorității spaniole, o notificare incompletă poate fi considerată neefectuată, așa că păstrați-o în cazul în care trebuie să depuneți o plângere. Dacă nu există un risc ridicat, este posibil să nu fie obligați să vă informeze, dar puteți întreba oricum.',
    enlace: 'V-au informat? Verificați dacă mesajul este complet',
  },

  filtro: {
    nav: 'Filtrează după țară',
    todos: 'Toate țările',
    buscar: 'Caută o țară',
    ninguno: 'Nicio țară nu corespunde',
    brechas: 'Încălcări',
    empresas: 'Organizații',
    anios: 'Toți anii',
    riesgos: 'Toate nivelurile de risc',
    notaRiesgo: 'Riscul este orientativ și depinde de cea mai delicată dată din fiecare caz: foarte ridicat pentru date de sănătate sau alte date special protejate ori carduri complete; ridicat pentru acte de identitate, conturi bancare sau parole; mediu pentru date de contact; scăzut dacă este vorba doar de e-mail. Dacă sursa indică deja un risc, îl afișăm pe al ei. Nu spune câte persoane sunt afectate.',
    mas: 'Arată mai multe',
    filtros: 'Filtre',
    limpiar: 'Șterge filtrele',
    nada: 'Niciun rezultat pentru aceste filtre.',
    nota: 'Țara provine din fișă sau din adresa web a entității. Încălcările fără o țară clară sunt la „Toate țările”.',
  },

  paginacion: {
    anterior: 'Anterioara',
    siguiente: 'Următoarea',
    pagina: (n: number, total: number) => `Pagina ${n} din ${total}`,
    titulo: (n: number) => `Încălcări de date recente, pagina ${n}`,
    nav: 'Paginare',
  },

  ico: {
    nombre: 'ICO (Regatul Unit)',
    titulo: 'Notificări către ICO',
    texto: (n: number) => `Această entitate a notificat ${n === 1 ? 'un incident de securitate cibernetică' : `${n} incidente de securitate cibernetică`} care implică date cu caracter personal către ICO, autoritatea pentru protecția datelor din Regatul Unit.`,
    aviso: 'ICO publică doar entitatea, sectorul și datele: nu spune ce date au fost afectate și nici câte persoane. Faptul că a fost notificat nu înseamnă că a fost grav; întreabă DPO-ul dacă te afectează.',
    uk: 'În Regatul Unit se aplică UK GDPR, cu aceleași drepturi ca RGPD. Dacă nu răspund, plângerea se depune la ICO.',
    recibida: 'Notificat',
    cerrada: 'Închis de ICO',
    decision: 'Decizie',
    ref: 'Dosar',
    sector: 'Sector',
    licencia: 'Conține informații din sectorul public licențiate sub Open Government Licence v3.0.',
    noEncontrada: 'Nu am găsit această entitate în datele ICO.',
    criterio: 'ICO (Regatul Unit): cazuri de încălcare a securității datelor pe care organizațiile le notifică autorității britanice, publicate trimestrial sub licența Open Government Licence v3.0. Folosim doar cazurile marcate ca incident de securitate cibernetică și le grupăm pe entități. Nu includ o descriere și nici tipurile de date.',
  },

  marco: {
    avisoSuspendida: 'Atenție: când am verificat, această autoritate suspendase temporar depunerea plângerilor. Verifică pagina sa.',
    avisoLander: (enlace: string) => `În Germania, de companiile private se ocupă autoritatea fiecărui land: ${enlace}.`,
    listaLander: 'lista autorităților din landuri',
    idioma: 'Limba scrisorii',
    idiomaAyuda: 'Implicit, cea a site-ului. Schimb-o dacă entitatea se află în altă țară.',
    entidad: 'Unde se află entitatea?',
    entidadAyuda: 'Stabilește ce lege citează scrisoarea. Dacă nu știi, se citează doar RGPD, valabil în toată UE.',
    residencia: 'Unde locuiești?',
    residenciaAyuda: 'Stabilește la ce autoritate poți depune plângere dacă nu îți răspund: o poți face întotdeauna în țara ta, chiar dacă entitatea se află în alta.',
    noSe: 'Nu știu',
    elige: 'Alege-ți țara',
    ue: 'Uniunea Europeană',
    eee: 'Spațiul Economic European',
    otros: 'Altele',
    fuera: 'În afara Europei',
    autoridadDe: (enlace: string) => `Copiază-l în plângerea ta către autoritatea ta pentru protecția datelor: ${enlace}. Atașează cererea ta și dovada că ai trimis-o.`,
    tambienIco: (enlace: string) => `Deoarece entitatea se află în Regatul Unit, poți depune plângere și la ${enlace}.`,
    autonomicas: (lista: string) => `Plângerile împotriva unui organism public regional sau local din Andaluzia, Catalonia sau Țara Bascilor se depun la autoritatea acelei regiuni, nu la AEPD: ${lista}.`,
    fueraAyuda: 'Dacă locuiești în afara Europei, poți depune plângere la autoritatea țării în care se află entitatea sau a țării în care a avut loc încălcarea.',
  },

  blf: {
    volumen: 'Persoane afectate',
    subcontratista: 'Prin',
    reivindicada: 'Revendicată de cei care spun că au datele; entitatea nu a confirmat-o.',
    sensibles: 'Include categorii speciale de date (art. 9 RGPD): sănătate, opinii, origine…',
  },

  requisitos: {
    h2: 'Cerințele unor autorități',
    intro:
      'Fiecare autoritate are propria procedură. Am verificat aceste diferențe pe 20 decembrie 2026; verifică întotdeauna pagina autorității tale înainte de a depune plângerea.',
    lista: [
      ['Ungaria, Polonia și Bulgaria', 'pentru plângerile online cer identificare sau semnătură electronică din țara lor. Fără ea, trebuie folosită altă cale, cum ar fi poșta: verifică pagina lor.'],
      ['Letonia, Slovenia, România și Germania', 'nu au formular web. Plângerea se depune cu un document descărcabil, prin e-mail sau prin poștă, ori cu un PDF.'],
      ['Germania', 'de companiile private se ocupă autoritatea fiecărui land, nu cea federală.'],
      ['Suedia', 'cere să te fi adresat mai întâi entității și să fi așteptat o lună, așa cum face acest site.'],
      ['Belgia', 'când am verificat, suspendase temporar depunerea plângerilor.'],
    ],
  },

  traduccion: {
    aviso: 'Această traducere a fost făcută cu IA și așteaptă revizuirea unui vorbitor nativ.',
    revisar: 'Ajută la revizuire',
    todos: 'Toate limbile',
  },
}

export default paginas
