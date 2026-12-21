/** Textos de la interfaz: menús, portada, ficha, formulario… */
import { formatoFecha } from '../../comun'
import type { Interfaz } from '../es/interfaz'
import plantillas, { fecha, locale } from './plantillas'

const ro: Interfaz = {
  codigo: 'ro',
  nombre: 'Română',
  locale,
  fecha,
  fechaCorta: (iso: string) => formatoFecha(locale, iso, 'corta'),
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  /** Qué hace la web, en este idioma; la marca (ContactDPO) es la misma en todos. */
  descriptor: 'Reclamații către DPO',
  saltar: 'Salt la conținut',
  inicio: 'acasă',
  idioma: 'Limbă',
  nav: { escribir: 'Scrie unui DPO', como: 'Cum funcționează', privacidad: 'Confidențialitate' },
  pie: {
    lema: 'Gratuit, fără cont și fără să păstrăm ce scrii.',
    fuentes: 'Sursele încălcărilor de date',
    aviso: 'Înainte de a trimite o plângere, asigură-te că o poți depune în cazul tău. Acest site nu oferă consultanță juridică și nu recomandă trimiterea: sugerează doar ce ai putea face dacă ți se aplică.',
  },

  portada: {
    titulo: 'ContactDPO: cere explicații despre datele tale scurse',
    antetitulo: 'Gratuit · Fără cont · Fără să-ți păstrăm datele',
    lema: 'Întreabă-i pe cei care ți-au scurs datele ce s-a întâmplat cu ele.',
    entradilla:
      'Caută entitatea, completează-ți datele și îți pregătim scrisoarea către responsabilul cu protecția datelor, cu legea citată. O trimiți tu, de pe e-mailul tău.',
    buscar: 'Companie sau instituție',
    buscarAyuda: (total: string, conBrechasEs: boolean, conBonjour: boolean) =>
      `Printre ${total} încălcări de date din surse proprii, de la companii și din presă, din ${conBrechasEs ? 'brechas.es, ' : ''}${conBonjour ? 'Bonjour la fuite, ' : ''}Have I Been Pwned și ICO britanic. Ce scrii nu iese din browserul tău.`,
    sinResultados: 'Nu am găsit această entitate. Poți scrie totuși DPO-ului ei cu modelul general.',
    escribirSinBrecha: 'Scrie oricărei entități',
    resultados: (n: number) => (n ? `${n} ${n === 1 ? 'rezultat' : 'rezultate'}` : 'Niciun rezultat'),
    conDpd: 'Cu e-mailul DPO',
    recientes: 'Încălcări de date recente',
    noEsta: 'Nu o găsești pe a ta? Scrie oricărei entități →',
  },

  pasos: {
    titulo: 'Cum funcționează',
    lista: [
      { t: 'Caută entitatea', d: 'Compania sau instituția care a suferit încălcarea de date sau care îți deține datele.' },
      { t: 'Alege și completează', d: 'Reclamație, acces, ștergere sau reamintire. Vezi scrisoarea în timp ce scrii.' },
      { t: 'Trimite-o tu', d: 'Se deschide în e-mailul tău, deja adresată DPO-ului. Au o lună să răspundă.' },
    ],
  },

  ficha: {
    titulo: (entidad: string) => `Încălcarea datelor la ${entidad}: scrie-i DPO-ului`,
    descripcion: (entidad: string, f: string) =>
      `Ce se știe despre încălcarea datelor la ${entidad} din ${fecha(f)} și cum să întrebi responsabilul cu protecția datelor dacă te afectează.`,
    volver: 'Caută altă entitate',
    antetitulo: 'Încălcare a securității datelor',
    aviso: 'Notificare',
    publicada: 'Publicată',
    incidente: 'Incident',
    cuentas: 'Conturi afectate',
    riesgo: 'Risc',
    riesgos: { 'muy-alto': 'Foarte ridicat', alto: 'Ridicat', medio: 'Mediu', bajo: 'Scăzut' },
    dpd: 'DPO',
    dpdOk: 'E-mail verificat',
    dpdFuente: 'E-mail indicat de brechas.es',
    dpdNo: 'E-mail negăsit încă',
    dpdDerechos: 'E-mail pentru exercitarea drepturilor',
    dpdPostal: 'Doar prin poștă',
    pendiente: 'Amploare neconfirmată: entitatea nu a clarificat încă ce date au fost afectate.',
    esperar: 'Deocamdată nu are sens să trimiți scrisoarea privind încălcarea: este posibil ca entitatea să nu știe încă dacă ești afectat. Așteaptă să clarifice acest lucru sau să te anunțe.',
    noVerificada: 'Have I Been Pwned nu a putut verifica această încălcare de date.',
    quePaso: 'Ce s-a întâmplat',
    datos: 'Ce date au fost afectate',
    respuesta: 'Ce a făcut entitatea',
    consejo: 'Ce poți face',
    fuentes: 'Surse',
    fichaDe: 'Fișă de la',
    textoEn: (idioma: string) => `Text în ${idioma}, așa cum îl publică sursa.`,
    /** Fichas escritas por nosotros. */
    textoPropio: (idioma: string, revisado: string) => `Text în ${idioma}, scris de ContactDPO pe baza surselor citate. Ultima verificare: ${revisado}.`,
    textoGenerado: (idioma: string, fuente: string) => `Text în ${idioma}, generat de ContactDPO pe baza faptelor consemnate de ${fuente}.`,
  },

  escribir: {
    titulo: 'Scrie DPO-ului oricărei entități',
    descripcion:
      'Modele pentru a-ți exercita drepturile privind protecția datelor față de orice companie sau instituție, chiar dacă nu apare în registrul nostru de încălcări de date.',
    antetitulo: 'Drepturile tale',
    entradilla:
      'Chiar dacă nu există o încălcare de date, ai dreptul să știi ce date despre tine păstrează o companie sau o instituție, în ce scop le folosește, și să ceri să le șteargă.',
  },

  generador: {
    titulo: 'Pregătește-ți scrisoarea',
    privacidad: 'Ce scrii nu iese din browserul tău: mesajul se deschide în programul tău de e-mail.',
    paso1: 'Ce vrei să ceri?',
    grupos: { inicial: 'Prima cerere', seguimiento: 'Dacă nu ți-au răspuns' },
    paso2: 'Cui îi este adresată?',
    paso2Autoridad: 'Împotriva cui depui plângerea?',
    paso3: 'Datele tale',
    paso3Ayuda: 'Cu ele entitatea te identifică. Nu se salvează nicăieri.',
    paso4: 'Verifică și trimite',
    obligatorio: 'obligatoriu',
    paraEnviar: 'pentru a o trimite prin e-mail',
    campos: {
      nombre: 'Nume și prenume',
      correo: 'E-mailul tău',
      documento: 'Numărul actului de identitate',
      telefono: 'Telefon',
      entidad: 'Entitate',
      fechaAviso: 'Data notificării încălcării',
      fechaSolicitud: 'Când ai trimis cererea',
    },
    ejemplos: { nombre: 'Prenume Nume', correo: 'tu@email.ro', dpd: 'dpo@companie.ro', documento: '', telefono: '' },
    cambiarEntidad: 'Schimbă entitatea',
    correoDpd: 'E-mailul DPO',
    dpdComprobado: (enlace: string) => `Verificat în ${enlace}. Verifică dacă este în continuare cel actual.`,
    dpdPolitica: 'politica sa de confidențialitate',
    dpdDeBrechas: 'Indicat în fișa brechas.es. Verifică-l în politica sa de confidențialitate.',
    dpdAyuda: 'Îl găsești în politica de confidențialitate de pe site-ul entității. De obicei începe cu „dpo”, „gdpr”, „confidentialitate” sau „protectiadatelor”.',
    derechosAyuda: 'Este adresa pe care entitatea o indică pentru exercitarea drepturilor, nu cea a DPO.',
    postalTitulo: 'Adresa poștală a DPO',
    postalAyuda: 'Nu am găsit un e-mail al DPO. Tipărește scrisoarea, semneaz-o și trimite-o recomandat. Păstrează dovada.',
    buscarDpd: 'Caută politica de confidențialitate',
    buscarDpdConsulta: (entidad: string) => `${entidad} politica de confidențialitate responsabil cu protecția datelor`,
    otraPestana: '(se deschide într-o filă nouă)',
    errorCorreo: 'Nu pare un e-mail valid. Verifică să conțină @ și un domeniu.',
    errorDocumento: 'Litera nu corespunde numărului. Verifică-l.',
    ayudaCorreo: 'Același cu care te cunoaște entitatea: astfel te pot găsi fără să-ți ceară actul de identitate.',
    ayudaDocumento: 'Doar dacă entitatea nu te poate identifica altfel. Nu trimite o copie a actului dacă nu ți-o cer cu un motiv.',
    opcionales: 'Adaugă actul de identitate sau telefonul',
    opcional: '(opțional)',
    para: 'Către',
    asunto: 'Subiect',
    mensaje: 'Mesaj',
    sinDpd: '[e-mailul DPO]',
    abrirCorreo: 'Deschide în e-mailul meu',
    copiar: 'Copiază',
    copiarDpd: 'Copiază e-mailul DPO',
    copiarAsunto: 'Copiază subiectul',
    copiarMensaje: 'Copiază mesajul',
    copiado: 'Copiat',
    largo: 'Mesajul este prea lung pentru programul tău de e-mail. La deschidere copiem textul: lipește-l în corpul mesajului.',
    sinCorreo: 'Nu se deschide e-mailul sau textul apare tăiat? Copiază destinatarul, subiectul și mesajul și lipește-le într-un e-mail nou.',
    sinJs: 'Căutarea și formularul au nevoie de JavaScript, deoarece scrisoarea este pregătită în browserul tău.',
    falta: (cosas: string[]) => `Lipsește ${cosas.join(', ').replace(/, ([^,]*)$/, ' și $1')}.`,
    faltas: {
      entidad: 'numele entității',
      dpd: 'e-mailul DPO',
      nombre: 'numele tău',
      correo: 'e-mailul tău',
      fechaSolicitud: 'data cererii tale',
    },
    plazoVigente: (hasta: string) => `Nu a trecut încă o lună de la cererea ta. Așteaptă până la sfârșitul termenului, cu excepția cazului în care ai primit deja un răspuns insuficient. Termen-limită: ${hasta}.`,
    listoEnviar: 'Gata de trimis.',
    listoCopiar: 'Gata de copiat.',
    listoImprimir: 'Gata de tipărit și de trimis prin poștă.',
    autoridad: (enlace: string) => `Copiază-l și lipește-l în plângerea către ${enlace}. Atașează cererea ta și dovada că ai trimis-o.`,
    autoridadGenerica: 'Copiază-l și depune-l la autoritatea pentru protecția datelor din țara ta.',
    autoridadesUe: 'Lista autorităților din UE',
    plazo: 'Au o lună să răspundă.',
    plazoTexto: 'Păstrează o copie a e-mailului trimis: îți va trebui dacă va fi nevoie să depui o plângere la autoritate.',
    imprimir: 'Tipărește sau salvează ca PDF',
    recordar: 'Amintește-mi peste o lună',
    recordarAyuda: 'Descarcă un eveniment pentru calendarul tău. Conține doar numele entității și linkul către această pagină.',
    recordarTitulo: (entidad: string) => `Verifică dacă ${entidad || 'entitatea'} a răspuns la cererea mea`,
    recordarTexto: 'Dacă nu au răspuns, trimite reamintirea sau depune o plângere la autoritatea de supraveghere:',
    recordarArchivo: 'reamintire-dpo.ics',
    impresoFecha: 'Data',
    textoEscrito: 'Textul scrisorii',
  },

  privacidad: {
    titulo: 'Confidențialitate',
    descripcion: 'Ce date prelucrează acest site: niciuna dintre cele pe care le scrii.',
    h1: 'Nu păstrăm ce scrii',
    entradilla:
      'Acest site este un set de pagini statice. Modelele se completează în browserul tău și nu sunt trimise către niciun server al nostru.',
    h2a: 'Ce se întâmplă cu datele tale',
    puntos: [
      'Butonul „Deschide în e-mailul meu” transmite textul propriului tău program de e-mail. Tu decizi dacă îl trimiți.',
      'Nu există conturi, formulare care să fie trimise sau baze de date.',
      'Nu folosim cookie-uri și nu salvăm nimic în browserul tău.',
      'Nu există instrumente de analiză sau scripturi terțe. Fonturile sunt servite de pe acest site.',
      'Căutarea descarcă un index al încălcărilor de date și îl filtrează pe dispozitivul tău: ce scrii nu iese de pe el.',
      'Mementoul de calendar este creat în browserul tău și conține doar numele entității și linkul către pagină.',
    ],
    h2b: 'Ce se înregistrează totuși',
    parrafos: [
      'Pentru a-ți livra paginile și a le proteja de atacuri, adresa ta IP și alte date tehnice ale cererii trec prin Cloudflare, care distribuie site-ul, și prin serverul nostru. Serverul nostru este găzduit la Stackscale. Pe serverul nostru nu păstrăm un jurnal al vizitelor. Cloudflare poate păstra aceste date pentru o perioadă limitată, conform politicii sale de confidențialitate.',
      'Browserul tău se poate oferi să completeze automat numele sau e-mailul: este o funcție a sa, iar aceste date rămân pe dispozitivul tău.',
    ],
    h2c: 'Operator și drepturi',
    responsable: 'Operatorul acestui site:',
    derechos: [
      'Temeiul juridic este interesul legitim de a furniza site-ul și de a-l menține în siguranță (articolul 6 alineatul (1) litera (f) din RGPD). Cloudflare este o companie din Statele Unite, așa că aceste date pot fi prelucrate în afara Spațiului Economic European, cu garanțiile cerute de RGPD.',
      'Îți poți exercita drepturile de acces, ștergere, opoziție și celelalte drepturi prevăzute de RGPD scriind operatorului și poți depune o plângere la autoritatea ta de protecție a datelor. Deoarece nu păstrăm ce scrii, în mod normal nu avem date care să te identifice.',
      'Fișele conțin informații publice despre entități. Dacă în vreuna apare o dată personală a ta, scrie-ne și o verificăm.',
      'Dacă ne scrii, folosim adresa ta de e-mail și ceea ce ne spui doar pentru a-ți răspunde și a-ți rezolva cererea.',
    ],
  },

  como: {
    titulo: 'Cum depui o reclamație la DPO după o încălcare a securității datelor',
    descripcion:
      'Ce este responsabilul cu protecția datelor, ce îi poți cere după o încălcare a securității datelor, cât timp are să răspundă și ce poți face dacă nu răspunde.',
    h1: 'Cum depui o reclamație la DPO după o încălcare de date',
    entradilla:
      'Dacă o entitate a pierdut controlul asupra datelor tale, ai dreptul să știi ce s-a întâmplat cu ele. Regulamentul general privind protecția datelor (RGPD) se aplică la fel în toată Uniunea Europeană.',
    quien: 'Cine este DPO?',
    quienTexto:
      'Responsabilul cu protecția datelor (DPO) monitorizează modul în care entitatea prelucrează datele cu caracter personal și răspunde persoanelor care își exercită drepturile. Autoritățile și organismele publice, precum și multe companii, sunt obligate să desemneze unul și să publice datele lui de contact (articolele 37-39 din RGPD). De obicei apar în politica de confidențialitate.',
    que: 'Ce poți cere',
    queLista: [
      ['Acces', ' (art. 15): o copie a datelor tale, în ce scop sunt folosite și cu cine sunt împărtășite.'],
      ['Informații despre încălcare', ': dacă te afectează, ce date și ce măsuri s-au luat. Dacă încălcarea prezintă un risc ridicat, trebuie să te informeze (art. 34).'],
      ['Ștergere', ' (art. 17): să îți șteargă datele dacă nu mai au niciun motiv să le păstreze.'],
    ],
    plazos: 'Termene',
    plazosTexto:
      'Entitatea trebuie să răspundă în termen de o lună. Poate prelungi termenul cu încă două luni dacă justifică acest lucru și te informează în cursul primei luni (art. 12 alin. (3)). Răspunsul este gratuit.',
    noContesta: 'Dacă nu răspunde',
    noContestaTexto:
      'Trimite o reamintire și, dacă tot nu răspunde, depune o plângere la autoritatea de supraveghere din țara ta (art. 77). Atașează cererea ta și dovada că ai trimis-o.',
    autoridadPais: 'În Spania, aceasta este',
    boton: 'Caută o entitate',
  },

  noEncontrada: { titulo: 'Pagina nu a fost găsită', h1: 'Această pagină nu există', volver: 'Înapoi la căutare' },
}

export default ro
