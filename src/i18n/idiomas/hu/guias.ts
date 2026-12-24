import type { Guias } from '../es/guias'

const guias: Guias = {
  guias: {
    titulo: 'Útmutatók',
    lema: 'Rövid válaszok arra, ami egy adatszivárgás után a legtöbb gondot okozza.',
    todas: 'Minden útmutató',
    otras: 'További útmutatók',
    fuentes: 'Mire támaszkodunk',
    lista: {
      documento: {
        ruta: 'kiszivargott-a-szemelyi-okmanyom',
        titulo: 'Kiszivárgott a személyi okmányom: mit tegyek?',
        lema: 'Az okmány másolatával könnyebb visszaélni a személyazonosságával, mint csak a számával. Ezekre érdemes figyelni.',
        partes: [
          { t: 'Tudja meg, mi szivárgott ki', p: ['Kérdezze meg a szervezettől, hogy csak az okmány száma szivárgott-e ki, vagy fénykép, illetve másolat is.'] },
          { t: 'Figyelje, mi történik az Ön nevében', p: ['Ellenőrizze a számláit, és legyen óvatos az ismeretlen levelekkel, számlákkal vagy fizetési felszólításokkal.', 'Kérje el az országában működő hitel- és adósnyilvántartásoktól az Önről tárolt adatokat. Az első másolat ingyenes.'] },
          { t: 'Ha valaki már visszaélt a személyazonosságával', p: ['Tegyen feljelentést a rendőrségen, és őrizze meg a másolatát.', 'Küldje el annak a cégnek, amelynél az Ön nevében szerződést kötöttek, és kérje a szerződés érvénytelenítését és a tartozás törlését.'] },
          { t: 'Mikor cserélje le', p: ['Ha másolat szivárgott ki, kérdezze meg a rendőrséget vagy a kiállító hivatalt, hogy le kell-e cserélnie. Egyes országokban a szám a cserével nem változik.'] },
        ],
      },
      banco: {
        ruta: 'megvan-nekik-a-szamlaszamom',
        titulo: 'Megvan nekik a számlaszámom: mit tehetnek?',
        lema: 'Megpróbálhatnak beszedéssel pénzt levonni, vagy a bankjának adhatják ki magukat.',
        partes: [
          { t: 'Először is', p: ['Értesítse a bankját, és nézze meg gyakran a számlaforgalmát, a kis összegeket is.', 'Kérdezze meg, korlátozhatja-e, hogy mely cégek vonhatnak le pénzt beszedéssel.'] },
          { t: 'Ha olyan terhelést lát, amelyet nem hagyott jóvá', p: ['Jelezze a banknak, amint észreveszi: a leghosszabb határidő tizenhárom hónap.', 'A banknak legkésőbb a következő munkanap végéig vissza kell adnia a pénzt. Csak akkor halaszthatja el, ha oka van azt gyanítani, hogy a csalást Ön követte el.', 'Az Ön által jóváhagyott, euróban történt beszedés nyolc hétig visszatéríttethető. Más pénznemnél kérdezze meg a bankját.'] },
          { t: 'Vigyázat, ha a „bank” telefonál', p: ['Aki tudja a nevét és a számlaszámát, úgy tehet, mintha a bankjától hívná. Ne adjon meg kódot vagy jelszót, és ne utaljon pénzt „biztonságos számlára”.', 'Tegye le, és hívja fel Ön a bankkártyáján szereplő számot.'] },
        ],
      },
      clave: {
        ruta: 'kiszivargott-a-jelszavam',
        titulo: 'Kiszivárgott a jelszavam: melyiket cseréljem le először?',
        lema: 'Nemcsak az érintett fiók van veszélyben, hanem minden olyan, amelynek ugyanaz a jelszava.',
        partes: [
          { t: 'Ezeket cserélje le először', p: ['Az érintett szolgáltatásét és az e-mail-fiókjáét, mert azon keresztül állítható vissza a többi.', 'Utána a bankét, a mentett kártyát tároló webáruházakét és a közösségi oldalakét, ha ugyanazt vagy hasonló jelszót használt.'] },
          { t: 'Zárja ki, aki már bejutott', p: ['Jelentkezzen ki a többi eszközön. Az e-mail-fiókjában ellenőrizze, hogy senki nem módosította-e a helyreállítási adatokat, és nem állított-e be továbbítást.'] },
          { t: 'Akkor is, ha titkosítva volt', p: ['A titkosított jelszavak néha feltörhetők, főleg a rövidek vagy gyakoriak. Így is cserélje le.'] },
          { t: 'Kapcsolja be a kétlépcsős azonosítást', p: ['Így annak, aki tudja a jelszavát, hiányozni fog a második lépés. Általában a fiók biztonsági beállításai között található.'] },
          { t: 'Minden oldalhoz másikat', p: ['Egy jelszókezelő létrehozza és megjegyzi őket Ön helyett.'] },
        ],
      },
      mensajes: {
        ruta: 'hamis-uzenet-felismerese',
        titulo: 'Hamis üzenet felismerése adatszivárgás után',
        lema: 'Az Ön valódi adataival egy csalás sokkal hihetőbbnek tűnik.',
        partes: [
          { t: 'Figyelmeztető jelek', p: ['Sürgeti vagy megijeszti.', 'Jelszót, kódot vagy fizetést kér.', 'Azt akarja, hogy nyisson meg egy linket, vagy telepítsen valamit.', 'Az Ön adataival próbál megbízhatónak tűnni. Attól, hogy ismeri őket, még nem bizonyított, hogy ki az.'] },
          { t: 'Hogyan ellenőrizze', p: ['Ne válaszoljon, és ne használja a linket. Keresse fel Ön a hivatalos weboldalt, vagy hívjon egy már ismert számot.', 'A szervezet valóban értesítheti e-mailben, de ehhez nincs szüksége a jelszavára.'] },
          { t: 'Ha már rákattintott vagy megadott adatokat', p: ['Ha telepített valamit, válassza le az eszközt az internetről, ne lépjen be róla a fiókjaiba, és kérjen segítséget.', 'Ha megadta a kártyaadatait vagy egy kódot, azonnal hívja a bankját.', 'Ha beírt egy jelszót, cserélje le mindenhol, ahol használja, egy megbízható eszközről.', 'Őrizze meg az üzenetet, és jelentse be.'] },
        ],
      },
      preguntar: {
        ruta: 'hogyan-kerdezzen-ra-az-adataira',
        titulo: 'Hogyan kérdezzen rá egy cégnél az adataira',
        lema: 'Joga van tudni, milyen adatokat tárol Önről, és értesítenie kell Önt, ha az incidens magas kockázattal jár Önre nézve. A kérdés ingyenes.',
        partes: [
          { t: 'Kinek írjon', p: ['Az adatvédelmi tisztviselőnek, ha van ilyen a szervezetnél. Az e-mail-címe általában az adatvédelmi tájékoztatóban található. Ha nem találja, írjon az ügyfélszolgálatnak.'] },
          { t: 'Mit kérdezzen', p: ['Érintettek-e az adatai, és melyek.', 'Mi történt, mióta, és mit tettek a megoldásáért.', 'Másolatot az Önről tárolt adatokról, és hogy kivel osztották meg őket.'] },
          { t: 'Hogyan tegye', p: ['Arról az e-mail-címről írjon, amelyen ismerik, és őrizzen meg egy másolatot. Ne küldje el a személyi okmányát, ha nem kérik indoklással.'] },
          { t: 'Mennyi idejük van', p: ['Egy hónap. Összetett esetben további kettővel meghosszabbíthatják, de erről az első hónapban értesíteniük kell.', 'Ha nem válaszolnak, vagy a válasz nem győzi meg, panaszt tehet az adatvédelmi hatóságnál.'] },
        ],
      },
      dinero: {
        ruta: 'penzt-kernek-vagy-karteritest-igernek',
        titulo: 'Pénzt kérnek tőlem, vagy kártérítést ígérnek',
        lema: 'Adatszivárgás után mindkettő előfordulhat. Legyen óvatos: gyakran csalás.',
        partes: [
          { t: 'Ha az adatai közzétételével fenyegetik', p: ['Ne fizessen, és ne válaszoljon: a fizetés nem garantálja a törlést, és újabb követelésekhez vezethet.', 'Őrizze meg az üzeneteket, és tegyen feljelentést a rendőrségen.'] },
          { t: 'Ha kártérítést ajánlanak', p: ['Legyen óvatos, ha nem Ön kérte, ha linkkel érkezik, vagy ha jelszót vagy előre fizetést kérnek.', 'Ellenőrizze a szervezet hivatalos weboldalán, az üzenetben lévő link használata nélkül.'] },
          { t: 'Mikor követelhető valóban', p: ['Az adatvédelmi jog alapján kártérítés jár, ha a szervezet megsértette a szabályokat, és ezzel vagyoni vagy nem vagyoni kárt okozott Önnek.', 'Az adatszivárgás önmagában nem elég: a kárt bizonyítania kell. Az adatokkal való visszaéléstől való megalapozott félelem számíthat.', 'A szervezettől vagy bíróságon követelheti. Az adatvédelmi hatóság szankciót szabhat ki, de kártérítést általában nem ítél meg. Őrizze meg a számlákat, feljelentéseket és üzeneteket, és előbb kérjen tanácsot ügyvédtől vagy fogyasztóvédelmi szervezettől.'] },
        ],
      },
    },
  },
  meses: {
    titulo: 'A hónap számokban',
    lema: 'Minden hónap összefoglalója az általunk gyűjtött esetek alapján.',
    casos: 'A hónap esetei',
    anterior: 'Előző hónap: {x}',
    destacados: 'A legkockázatosabb esetek',
    nota: 'A számok kissé változhatnak, ha az adott hónapból később újabb esetek derülnek ki.',
    base: 'E havi esetek, amelyeknél ismert az adatok típusa: {x}.',
    otros: 'További hónapok',
  },
}

export default guias
