import type { Guias } from '../es/guias'

const guias: Guias = {
  guias: {
    titulo: 'Gidai',
    lema: 'Trumpi atsakymai į tai, kas po duomenų nutekėjimo neramina labiausiai.',
    todas: 'Visi gidai',
    otras: 'Kiti gidai',
    fuentes: 'Kuo remiamės',
    lista: {
      documento: {
        ruta: 'nutekejo-mano-asmens-dokumentas',
        titulo: 'Nutekėjo mano asmens dokumentas: ką daryti?',
        lema: 'Turint dokumento kopiją lengviau apsimesti jumis nei turint tik numerį. Štai ką verta stebėti.',
        partes: [
          { t: 'Išsiaiškinkite, kas nutekėjo', p: ['Paklauskite organizacijos, ar nutekėjo tik numeris, ar ir dokumento nuotrauka arba kopija.'] },
          { t: 'Stebėkite, kas daroma jūsų vardu', p: ['Tikrinkite savo sąskaitas ir atsargiai vertinkite laiškus, sąskaitas ar pranešimus apie skolas, kurių neatpažįstate.', 'Paprašykite savo šalies kredito ir skolininkų registrų duomenų, kuriuos jie turi apie jus. Pirmoji kopija nemokama.'] },
          { t: 'Jei kas nors jau pasinaudojo jūsų tapatybe', p: ['Praneškite policijai ir pasilikite pareiškimo kopiją.', 'Nusiųskite ją įmonei, kurioje jūsų vardu kas nors sudaryta, ir paprašykite tai anuliuoti bei panaikinti skolą.'] },
          { t: 'Kada jį pakeisti', p: ['Jei nutekėjo kopija, paklauskite policijos arba dokumentą išduodančios įstaigos, ar reikia jį pakeisti. Kai kuriose šalyse numeris nesikeičia.'] },
        ],
      },
      banco: {
        ruta: 'jie-turi-mano-saskaitos-numeri',
        titulo: 'Jie turi mano sąskaitos numerį: ką jie gali padaryti?',
        lema: 'Jie gali mėginti nurašyti pinigus tiesioginiu debetu arba apsimesti jūsų banku.',
        partes: [
          { t: 'Pirmiausia', p: ['Praneškite bankui ir dažnai tikrinkite operacijas, net ir mažas.', 'Paklauskite, ar galite apriboti, kurios įmonės gali nurašyti pinigus tiesioginiu debetu.'] },
          { t: 'Jei matote mokėjimą, kurio nepatvirtinote', p: ['Praneškite bankui vos jį pamatę: ilgiausias terminas yra trylika mėnesių.', 'Bankas turi grąžinti pinigus ne vėliau kaip iki kitos darbo dienos pabaigos. Vėluoti jis gali tik tada, jei turi pagrindo įtarti, kad sukčiavote jūs.', 'Tiesioginį debetą eurais, kurį buvote patvirtinę, galima susigrąžinti per aštuonias savaites. Dėl kitų valiutų klauskite banko.'] },
          { t: 'Saugokitės skambučio iš „banko“', p: ['Turintis jūsų vardą ir sąskaitos numerį gali apsimesti, kad skambina iš jūsų banko. Nesakykite kodų ar slaptažodžių ir neperveskite pinigų į „saugią sąskaitą“.', 'Padėkite ragelį ir patys paskambinkite numeriu, nurodytu ant jūsų kortelės.'] },
        ],
      },
      clave: {
        ruta: 'nutekejo-mano-slaptazodis',
        titulo: 'Nutekėjo mano slaptažodis: kuriuos keisti pirmiausia?',
        lema: 'Pavojus gresia ne tik paveiktai paskyrai, bet ir visoms, kurių slaptažodis toks pat.',
        partes: [
          { t: 'Pirmiausia pakeiskite šiuos', p: ['Paveiktos paslaugos ir savo el. pašto, nes per jį atkuriami kiti.', 'Tada banko, parduotuvių, kuriose išsaugota jūsų kortelė, ir socialinių tinklų, jei naudojote tą patį ar panašų slaptažodį.'] },
          { t: 'Pašalinkite jau prisijungusius', p: ['Atsijunkite kituose įrenginiuose. El. pašte patikrinkite, ar niekas nepakeitė atkūrimo duomenų ir nepridėjo persiuntimo.'] },
          { t: 'Net jei jis buvo užšifruotas', p: ['Užšifruotus slaptažodžius kartais galima iššifruoti, ypač trumpus ar dažnus. Vis tiek jį pakeiskite.'] },
          { t: 'Įjunkite patvirtinimą dviem veiksmais', p: ['Tada turinčiam jūsų slaptažodį trūks antrojo veiksmo. Paprastai tai yra paskyros saugumo nustatymuose.'] },
          { t: 'Kiekvienai svetainei vis kitas', p: ['Slaptažodžių tvarkyklė juos sukuria ir įsimena už jus.'] },
        ],
      },
      mensajes: {
        ruta: 'kaip-atpazinti-netikra-zinute',
        titulo: 'Kaip atpažinti netikrą žinutę po duomenų nutekėjimo',
        lema: 'Su tikrais jūsų duomenimis apgaulė atrodo daug įtikinamesnė.',
        partes: [
          { t: 'Pavojaus ženklai', p: ['Ji jus skubina arba gąsdina.', 'Ji prašo slaptažodžio, kodo arba mokėjimo.', 'Ji nori, kad atidarytumėte nuorodą arba ką nors įdiegtumėte.', 'Ji naudoja jūsų duomenis, kad atrodytų patikima. Tai, kad kas nors juos žino, neįrodo, kas jis yra.'] },
          { t: 'Kaip patikrinti', p: ['Neatsakykite ir nesinaudokite nuoroda. Patys atverkite oficialią svetainę arba skambinkite numeriu, kurį jau žinote.', 'Organizacija tikrai gali jums pranešti el. paštu, bet tam jai nereikia jūsų slaptažodžio.'] },
          { t: 'Jei jau spustelėjote arba pateikėte duomenis', p: ['Jei ką nors įdiegėte, atjunkite įrenginį nuo interneto, nesijunkite juo prie savo paskyrų ir paprašykite pagalbos.', 'Jei pateikėte kortelės duomenis arba kodą, iškart skambinkite bankui.', 'Jei įvedėte slaptažodį, pakeiskite jį visur, kur naudojate, iš įrenginio, kuriuo pasitikite.', 'Išsaugokite žinutę ir praneškite apie ją.'] },
        ],
      },
      preguntar: {
        ruta: 'kaip-paklausti-imones-apie-savo-duomenis',
        titulo: 'Kaip paklausti įmonės apie savo duomenis',
        lema: 'Turite teisę žinoti, kokius duomenis ji apie jus turi, o ji privalo jums pranešti, jei pažeidimas jums kelia didelį pavojų. Klausti galima nemokamai.',
        partes: [
          { t: 'Kam rašyti', p: ['Duomenų apsaugos pareigūnui, jei organizacija jį turi. El. paštas dažniausiai nurodytas privatumo politikoje. Jei jo nerandate, rašykite klientų aptarnavimo skyriui.'] },
          { t: 'Ko prašyti', p: ['Ar paveikti jūsų duomenys ir kurie.', 'Kas nutiko, nuo kada ir kas padaryta, kad tai būtų ištaisyta.', 'Duomenų, kuriuos jie turi apie jus, kopijos ir su kuo jais pasidalyta.'] },
          { t: 'Kaip tai padaryti', p: ['Rašykite iš el. pašto, kuriuo jus pažįsta, ir pasilikite kopiją. Nesiųskite asmens dokumento, jei jo nepaprašo nurodydami priežastį.'] },
          { t: 'Kiek laiko jie turi', p: ['Vieną mėnesį. Jei atvejis sudėtingas, gali pratęsti dar dviem, bet turi jums apie tai pranešti per pirmąjį mėnesį.', 'Jei jie neatsako arba atsakymas jūsų neįtikina, galite pateikti skundą duomenų apsaugos institucijai.'] },
        ],
      },
      dinero: {
        ruta: 'is-manes-reikalauja-pinigu-arba-siulo-kompensacija',
        titulo: 'Iš manęs reikalauja pinigų arba siūlo kompensaciją',
        lema: 'Po duomenų nutekėjimo gali nutikti ir viena, ir kita. Būkite atsargūs: dažnai tai apgaulė.',
        partes: [
          { t: 'Jei grasina paskelbti jūsų duomenis', p: ['Nemokėkite ir neatsakykite: sumokėjus niekas negarantuoja, kad duomenys bus ištrinti, ir gali atsirasti naujų reikalavimų.', 'Išsaugokite žinutes ir praneškite policijai.'] },
          { t: 'Jei jums siūlo kompensaciją', p: ['Būkite atsargūs, jei jos neprašėte, jei pridėta nuoroda arba jei prašo slaptažodžio ar išankstinio mokėjimo.', 'Patikrinkite oficialioje organizacijos svetainėje, nesinaudodami žinutės nuoroda.'] },
          { t: 'Kada iš tiesų galima jos reikalauti', p: ['Duomenų apsaugos teisė suteikia jums teisę į kompensaciją, jei organizacija ją pažeidė ir dėl to patyrėte turtinės arba neturtinės žalos.', 'Vien nutekėjimo nepakanka: žalą turite įrodyti. Pagrįsta baimė, kad jūsų duomenimis bus piktnaudžiaujama, gali būti įskaityta.', 'Jos reikalaujama iš organizacijos arba teisme. Duomenų apsaugos institucija gali skirti sankcijas, bet kompensacijų paprastai nepriteisia. Išsaugokite sąskaitas, pareiškimus ir žinutes, o pirmiausia pasitarkite su teisininku arba vartotojų organizacija.'] },
        ],
      },
    },
  },
  meses: {
    titulo: 'Mėnuo skaičiais',
    lema: 'Kiekvieno mėnesio santrauka pagal mūsų renkamus atvejus.',
    casos: 'Mėnesio atvejai',
    anterior: 'Ankstesnis mėnuo: {x}',
    destacados: 'Didžiausios rizikos atvejai',
    nota: 'Skaičiai gali šiek tiek pasikeisti, jei apie to mėnesio atvejus paaiškės vėliau.',
    base: 'Šio mėnesio atvejai, kai žinoma duomenų rūšis: {x}.',
    otros: 'Kiti mėnesiai',
  },
}

export default guias
