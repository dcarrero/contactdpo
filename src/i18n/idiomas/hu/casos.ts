import type { Casos } from '../es/casos'

const casos: Casos = {
  proveedores: {
    titulo: 'Megtámadott beszállítók',
    lema: 'A támadás néha nem az Ön által ismert céget éri, hanem egy másikat, amely neki dolgozik.',
    de: 'Érintett szervezetek: {x}',
    texto: 'Ha kapcsolatban állt e szervezetek valamelyikével, adatai kiszivároghattak a(z) {x} rendszereiből, még ha ez a név nem is mond Önnek semmit. Több támadásról is szó lehet.',
    quien: 'Kinek írjon? Általában annak a szervezetnek, amellyel kapcsolatban állt: az vette igénybe a szolgáltatást, és annak kell válaszolnia.',
    ficha: 'Oldal: {x}',
    otros: 'További beszállítók',
  },
  estados: {
    estado: 'Állapot',
    confirmada: 'Megerősítve',
    pendiente: 'Megerősítésre vár',
    anunciada: 'A támadó állítása',
    todos: 'Minden állapot',
    nota: 'A „Megerősítve” azt jelenti, hogy a szervezet, egy hatóság, a sajtó vagy az eredeti nyilvántartás beszámol róla. „A támadó állítása” azt jelenti, hogy a szervezet nem erősítette meg.',
  },
  consulta: {
    titulo: 'Érdemes már most írni?',
    ayuda: 'Három kérdés, amely segít eligazodni. Válaszait nem tároljuk.',
    p1: 'Ügyfele, felhasználója vagy alkalmazottja (volt) ennek a szervezetnek?',
    p2: 'Értesítette Önt, vagy megerősítette, mely adatok érintettek?',
    p3: 'Írt már neki?',
    si: 'Igen',
    no: 'Nem',
    inicio: 'Válaszoljon, és javasoljuk a következő lépést. A döntés az Öné.',
    ajeno: 'Ha soha nem állt kapcsolatban a szervezettel, lehet, hogy az eset nem érinti Önt. Ha értesítést kapott, előbb ellenőrizze, hogy valódi-e.',
    puedes: 'Megkérdezheti, hogy Ön érintett-e, és mely adatokkal. Küldés előtt olvassa át figyelmesen a levelet.',
    escrito: 'Ha egy hónap telt el válasz nélkül, küldhet emlékeztetőt, vagy fordulhat az adatvédelmi hatósághoz.',
  },
}

export default casos
