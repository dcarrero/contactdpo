import type { Guias } from '../es/guias'

const guias: Guias = {
  guias: {
    titulo: 'Ghiduri',
    lema: 'Răspunsuri scurte la ce îngrijorează cel mai mult după o încălcare de date.',
    todas: 'Toate ghidurile',
    otras: 'Alte ghiduri',
    fuentes: 'Pe ce ne bazăm',
    lista: {
      documento: {
        ruta: 'mi-a-fost-expus-actul-de-identitate',
        titulo: 'Mi-a fost expus actul de identitate: ce fac',
        lema: 'Cu o copie a actului, cineva se poate da mai ușor drept tine decât doar cu numărul. Iată la ce să fii atent.',
        partes: [
          { t: 'Află ce a fost expus', p: ['Întreabă organizația dacă a fost expus doar numărul sau și o fotografie ori o copie a actului.'] },
          { t: 'Urmărește ce se face în numele tău', p: ['Verifică-ți conturile și ai grijă la scrisori, facturi sau somații pe care nu le recunoști.', 'Cere birourilor de credit și registrelor de datornici din țara ta datele pe care le au despre tine. Prima copie este gratuită.'] },
          { t: 'Dacă cineva ți-a folosit deja identitatea', p: ['Depune plângere la poliție și păstrează o copie.', 'Trimite-o firmei la care s-a contractat ceva în numele tău și cere anularea contractului și ștergerea datoriei.'] },
          { t: 'Când să îl schimbi', p: ['Dacă a fost expusă o copie, întreabă poliția sau instituția care îl eliberează dacă trebuie să îl schimbi. În unele țări, numărul rămâne același.'] },
        ],
      },
      banco: {
        ruta: 'au-numarul-meu-de-cont',
        titulo: 'Au numărul meu de cont: ce pot face',
        lema: 'Pot încerca să îți ia bani prin debitare directă sau să se dea drept banca ta.',
        partes: [
          { t: 'Mai întâi', p: ['Anunță banca și verifică des tranzacțiile, inclusiv pe cele mici.', 'Întreabă dacă poți limita firmele care îți pot lua bani prin debitare directă.'] },
          { t: 'Dacă vezi o plată pe care nu ai autorizat-o', p: ['Contest-o la bancă imediat ce o vezi: termenul maxim este de treisprezece luni.', 'Banca trebuie să îți dea banii înapoi cel târziu până la sfârșitul următoarei zile lucrătoare. Poate întârzia doar dacă are motive să suspecteze că tu ai comis frauda.', 'O debitare directă în euro pe care ai autorizat-o poate fi rambursată timp de opt săptămâni. Pentru alte monede, întreabă banca.'] },
          { t: 'Atenție la apelul de la „bancă”', p: ['Cine are numele și numărul tău de cont se poate preface că sună de la banca ta. Nu da coduri sau parole și nu muta bani într-un „cont sigur”.', 'Închide și sună tu la numărul de pe cardul tău.'] },
        ],
      },
      clave: {
        ruta: 'mi-a-fost-expusa-parola',
        titulo: 'Mi-a fost expusă parola: pe care le schimb mai întâi',
        lema: 'Pericolul nu este doar contul afectat, ci toate cele cu aceeași parolă.',
        partes: [
          { t: 'Schimbă mai întâi aceste parole', p: ['Cea a serviciului afectat și cea a e-mailului, pentru că prin el se recuperează celelalte.', 'Apoi banca, magazinele cu cardul tău salvat și rețelele sociale, dacă foloseai aceeași parolă sau una asemănătoare.'] },
          { t: 'Scoate-i pe cei care au intrat deja', p: ['Închide sesiunile deschise pe alte dispozitive. În e-mail, verifică dacă nu a schimbat cineva datele de recuperare sau nu a adăugat o redirecționare.'] },
          { t: 'Chiar dacă era criptată', p: ['Parolele criptate pot fi uneori sparte, mai ales cele scurte sau obișnuite. Schimb-o oricum.'] },
          { t: 'Activează verificarea în doi pași', p: ['Astfel, celui care are parola ta îi va lipsi al doilea pas. De obicei se află în setările de securitate ale contului.'] },
          { t: 'Una diferită pentru fiecare site', p: ['Un manager de parole le creează și le ține minte pentru tine.'] },
        ],
      },
      mensajes: {
        ruta: 'cum-recunosti-un-mesaj-fals',
        titulo: 'Cum recunoști un mesaj fals după o încălcare de date',
        lema: 'Cu datele tale reale, o înșelătorie pare mult mai credibilă.',
        partes: [
          { t: 'Semne de alarmă', p: ['Te grăbește sau te sperie.', 'Îți cere o parolă, un cod sau o plată.', 'Vrea să deschizi un link sau să instalezi ceva.', 'Folosește datele tale ca să pară de încredere. Faptul că le știe nu dovedește cine este.'] },
          { t: 'Cum verifici', p: ['Nu răspunde și nu folosi linkul. Intră tu pe site-ul oficial sau sună la un număr pe care îl știi deja.', 'Organizația te poate anunța cu adevărat prin e-mail, dar nu are nevoie de parola ta pentru asta.'] },
          { t: 'Dacă ai dat deja clic sau ai dat date', p: ['Dacă ai instalat ceva, deconectează dispozitivul de la internet, nu intra de pe el în conturile tale și cere ajutor.', 'Dacă ai dat datele cardului sau un cod, sună imediat la bancă.', 'Dacă ai scris o parolă, schimb-o peste tot unde o folosești, de pe un dispozitiv de încredere.', 'Păstrează mesajul și raportează-l.'] },
        ],
      },
      preguntar: {
        ruta: 'cum-intrebi-o-firma-despre-datele-tale',
        titulo: 'Cum întrebi o firmă despre datele tale',
        lema: 'Ai dreptul să știi ce date are despre tine, iar firma trebuie să te anunțe dacă o încălcare înseamnă un risc ridicat pentru tine. Întrebarea este gratuită.',
        partes: [
          { t: 'Cui să scrii', p: ['Responsabilului cu protecția datelor, dacă organizația are unul. E-mailul se află de obicei în politica de confidențialitate. Dacă nu îl găsești, scrie serviciului de clienți.'] },
          { t: 'Ce să ceri', p: ['Dacă datele tale sunt afectate și care anume.', 'Ce s-a întâmplat, de când și ce au făcut ca să remedieze.', 'O copie a datelor pe care le au despre tine și cui le-au transmis.'] },
          { t: 'Cum să faci', p: ['Scrie de pe e-mailul cu care te cunosc și păstrează o copie. Nu trimite actul de identitate dacă nu ți-l cer cu un motiv.'] },
          { t: 'Cât timp au', p: ['O lună. O pot prelungi cu încă două dacă situația este complexă, dar trebuie să te anunțe în prima lună.', 'Dacă nu răspund sau răspunsul nu te convinge, poți depune plângere la autoritatea de protecție a datelor.'] },
        ],
      },
      dinero: {
        ruta: 'mi-se-cer-bani-sau-mi-se-ofera-despagubiri',
        titulo: 'Mi se cer bani sau mi se oferă despăgubiri',
        lema: 'După o încălcare de date se pot întâmpla ambele. Ai grijă: de multe ori este o înșelătorie.',
        partes: [
          { t: 'Dacă amenință că îți publică datele', p: ['Nu plăti și nu răspunde: plata nu garantează că le șterg și poate aduce alte cereri.', 'Păstrează mesajele și depune plângere la poliție.'] },
          { t: 'Dacă îți oferă o despăgubire', p: ['Ai grijă dacă nu ai cerut-o, dacă vine cu un link sau dacă ți se cere o parolă ori o plată în avans.', 'Verifică pe site-ul oficial al organizației, fără să folosești linkul din mesaj.'] },
          { t: 'Când poți cere cu adevărat', p: ['Legea privind protecția datelor îți dă dreptul la despăgubiri dacă organizația a încălcat-o și asta ți-a cauzat un prejudiciu, material sau moral.', 'Încălcarea de date singură nu ajunge: trebuie să dovedești prejudiciul. Teama întemeiată că datele îți vor fi folosite abuziv poate conta.', 'Se cere organizației sau în instanță. Autoritatea de protecție a datelor poate aplica sancțiuni, dar de obicei nu acordă despăgubiri. Păstrează facturi, plângeri și mesaje și consultă mai întâi un avocat sau o asociație de consumatori.'] },
        ],
      },
    },
  },
  meses: {
    titulo: 'Luna în cifre',
    lema: 'Un rezumat al fiecărei luni, făcut din cazurile pe care le adunăm.',
    casos: 'Cazurile lunii',
    anterior: 'Luna anterioară: {x}',
    destacados: 'Cazurile cu cel mai mare risc',
    nota: 'Cifrele se pot schimba puțin dacă mai târziu se află de alte cazuri din acea lună.',
    base: 'Cazuri din această lună în care se cunoaște tipul de date: {x}.',
    otros: 'Alte luni',
  },
}

export default guias
