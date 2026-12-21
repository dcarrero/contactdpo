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
}

export default casos
