import type { Casos } from '../es/casos'

const casos: Casos = {
  proveedores: {
    titulo: 'Furnizori atacați',
    lema: 'Uneori atacul nu vizează compania pe care o cunoști, ci alta care lucrează pentru ea.',
    de: 'Afectate prin {x}',
    texto: 'Dacă ai avut de-a face cu una dintre aceste entități, datele tale pot fi scurse din sistemele {x}, chiar dacă numele nu îți spune nimic. Poate fi vorba de mai multe atacuri.',
    quien: 'Cui să scrii? De obicei, entității cu care ai avut de-a face: ea a contractat serviciul și ea trebuie să îți răspundă.',
    ficha: 'Pagina despre {x}',
    otros: 'Alți furnizori',
  },
  estados: {
    estado: 'Stare',
    confirmada: 'Confirmată',
    pendiente: 'De confirmat',
    anunciada: 'Anunțată de atacator',
    todos: 'Toate stările',
    nota: '„Confirmată” înseamnă că este semnalată de entitate, de o autoritate, de presă sau de registrul de origine. „Anunțată de atacator” înseamnă că entitatea nu a confirmat-o.',
  },
  consulta: {
    titulo: 'Are sens să scrii deja?',
    ayuda: 'Trei întrebări care te orientează. Nu păstrăm răspunsurile tale.',
    p1: 'Ești sau ai fost client, utilizator ori angajat al acestei entități?',
    p2: 'Te-a anunțat sau a confirmat ce date sunt afectate?',
    p3: 'I-ai scris deja?',
    si: 'Da',
    no: 'Nu',
    inicio: 'Răspunde și îți sugerăm pasul următor. Decizia îți aparține.',
    ajeno: 'Dacă nu ai avut niciodată legătură cu entitatea, poate că nu ești afectat. Dacă ai primit o notificare, verifică mai întâi că este autentică.',
    puedes: 'O poți întreba dacă ești afectat și cu ce date. Citește cu atenție scrisoarea înainte de a o trimite.',
    escrito: 'Dacă a trecut o lună fără răspuns, poți trimite un memento sau te poți adresa autorității de protecție a datelor.',
  },
  queHacer: {
    titulo: 'Ce să faci pentru fiecare tip de date',
    lema: 'Bifează datele menționate în notificare și vezi ce să faci mai întâi. Nu păstrăm ce bifezi.',
    pregunta: 'Ce date ale tale au fost expuse?',
    despues: 'Vrei să întrebi entitatea? Caut-o și vezi dacă are sens să îi scrii deja.',
    datos: {
      clave: { nombre: 'Parolă', primero: 'Schimb-o în serviciul respectiv și peste tot unde o mai folosești.', luego: 'Apoi activează verificarea în doi pași.' },
      tarjeta: { nombre: 'Card bancar', primero: 'Anunță banca și întreabă dacă trebuie blocat.', luego: 'Verifică plățile și contestă cât mai repede pe cele pe care nu le recunoști.' },
      banco: { nombre: 'Cont bancar', primero: 'Anunță banca că numărul contului tău a fost expus și verifică tranzacțiile.', luego: 'Contestă la bancă pe cele pe care nu le-ai autorizat.' },
      documento: { nombre: 'Act de identitate sau CNP', primero: 'Fii atent la contracte sau credite pe numele tău pe care nu le-ai cerut.', luego: 'Dacă a fost expusă o copie, întreabă poliția dacă trebuie să o raportezi și să reînnoiești actul. Dacă cineva îți folosește identitatea, depune plângere.' },
      salud: { nombre: 'Date medicale', primero: 'Nu avea încredere în cine le menționează ca să îți ceară bani sau alte date.', luego: 'Chiar dacă știe detalii reale, poate fi o înșelătorie.' },
      contacto: { nombre: 'Telefon, e-mail sau adresă', primero: 'Nu avea încredere în apeluri și mesaje care invocă incidentul ca să îți ceară parole sau plăți.', luego: 'Intră tu pe site-ul oficial, nu prin linkul primit.' },
    },
  },
  baja: {
    titulo: 'Nu mai ești client?',
    texto: 'Poți cere ștergerea datelor despre tine de care nu mai au nevoie. Astfel va fi mai puțin de pierdut dacă se întâmplă din nou.',
    retener: 'Pot păstra ce le impune legea, de exemplu facturile, dar trebuie să îți spună ce și de ce.',
    bloqueo: 'În Spania, ce trebuie păstrat prin lege, de exemplu facturile, trebuie blocat ca să nu fie folosit în alte scopuri.',
    cliente: 'Dacă ești încă client, va trebui mai întâi să îți închizi contul sau contractul.',
    consejo: 'Scrie de pe adresa de e-mail cu care te cunosc și nu atașa actul de identitate dacă nu ți-l cer cu un motiv.',
    modelo: '{x}: model oficial',
    web: '{x}: site oficial',
  },
  correccion: {
    titulo: 'Este ceva greșit pe această pagină?',
    texto: 'Ne poți scrie, dar actualizăm fișele cu ce publică entitatea afectată, site-urile care urmăresc scurgerile de date și presa. Dacă pe viitor vom proceda altfel, vom anunța aici.',
    entidad: 'Dacă reprezinți entitatea, cel mai util este să publici un comunicat: îl vom include alături de celelalte surse.',
    escribir: 'Scrie-i ContactDPO',
    asunto: 'Pagina despre {x}',
  },
}

export default casos
