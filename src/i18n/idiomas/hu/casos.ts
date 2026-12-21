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
  queHacer: {
    titulo: 'Mi a teendő az egyes adatoknál',
    lema: 'Jelölje be az értesítésben szereplő adatokat, és megmutatjuk, mit tegyen először. Választását nem tároljuk.',
    pregunta: 'Mely adatai szivárogtak ki?',
    despues: 'Szeretné megkérdezni a szervezetet? Keresse meg, és nézze meg, érdemes-e már most írni.',
    datos: {
      clave: { nombre: 'Jelszó', primero: 'Változtassa meg az adott szolgáltatásnál és mindenhol, ahol még használja.', luego: 'Ezután kapcsolja be a kétlépcsős azonosítást.' },
      tarjeta: { nombre: 'Bankkártya', primero: 'Értesítse bankját, és kérdezze meg, le kell-e tiltani a kártyát.', luego: 'Ellenőrizze a terheléseket, és mielőbb reklamálja meg az ismeretleneket.' },
      banco: { nombre: 'Bankszámla', primero: 'Jelezze bankjának, hogy kiszivárgott a számlaszáma, és ellenőrizze a számlamozgásokat.', luego: 'Amit nem Ön hagyott jóvá, azt reklamálja meg a banknál.' },
      documento: { nombre: 'Személyi okmány vagy TAJ-szám', primero: 'Figyeljen a nevére szóló olyan szerződésekre vagy hitelekre, amelyeket nem Ön kért.', luego: 'Ha másolat szivárgott ki, kérdezze meg a rendőrséget, kell-e bejelentést tennie és az okmányt cserélnie. Ha valaki visszaél a személyazonosságával, tegyen feljelentést.' },
      salud: { nombre: 'Egészségügyi adatok', primero: 'Ne bízzon abban, aki ezekre hivatkozva pénzt vagy további adatokat kér.', luego: 'Akkor is lehet csalás, ha valós részleteket ismer.' },
      contacto: { nombre: 'Telefon, e-mail vagy cím', primero: 'Ne bízzon az esetre hivatkozó hívásokban és üzenetekben, amelyek jelszót vagy fizetést kérnek.', luego: 'A hivatalos webhelyet maga nyissa meg, ne a kapott linken keresztül.' },
    },
  },
  baja: {
    titulo: 'Már nem ügyfél?',
    texto: 'Kérheti, hogy töröljék az Önre vonatkozó adatokat, amelyekre már nincs szükségük. Így kevesebb veszhet oda, ha újra megtörténik.',
    retener: 'Megtarthatják, amit jogszabály ír elő, például a számlákat, de meg kell mondaniuk, mit és miért.',
    bloqueo: 'Spanyolországban a törvény szerint megőrzendő adatokat, például a számlákat, zárolni kell, hogy más célra ne használják őket.',
    cliente: 'Ha még ügyfél, előbb meg kell szüntetnie a fiókját vagy a szerződését.',
    consejo: 'Arról az e-mail-címről írjon, amelyről ismerik, és ne csatoljon személyi okmányt, ha nem kérik indoklással.',
    modelo: '{x}: hivatalos minta',
    web: '{x}: hivatalos oldal',
  },
  correccion: {
    titulo: 'Hibás valami ezen az oldalon?',
    texto: 'Írhat nekünk, de az oldalakat az érintett szervezet közleményei, az adatszivárgásokat követő oldalak és a sajtó alapján frissítjük. Ha ezen a jövőben változtatunk, itt jelezzük.',
    entidad: 'Ha a szervezetet képviseli, a leghasznosabb egy közlemény kiadása: a többi forrás mellett hivatkozunk rá.',
    escribir: 'Írjon a ContactDPO-nak',
    asunto: 'Oldal: {x}',
  },
}

export default casos
