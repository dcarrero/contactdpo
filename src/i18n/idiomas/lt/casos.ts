import type { Casos } from '../es/casos'

const casos: Casos = {
  proveedores: {
    titulo: 'Užpulti paslaugų teikėjai',
    lema: 'Kartais atakuojama ne jums žinoma įmonė, o kita, kuri jai dirba.',
    de: 'Paveiktos organizacijos: {x}',
    texto: 'Jei turėjote reikalų su kuria nors iš šių organizacijų, jūsų duomenys galėjo nutekėti iš {x} sistemų, net jei šis pavadinimas jums nieko nesako. Atakų gali būti daugiau nei viena.',
    quien: 'Kam rašyti? Paprastai organizacijai, su kuria turėjote reikalų: ji užsakė paslaugą ir ji turi jums atsakyti.',
    ficha: 'Puslapis: {x}',
    otros: 'Kiti paslaugų teikėjai',
  },
  estados: {
    estado: 'Būsena',
    confirmada: 'Patvirtinta',
    pendiente: 'Dar nepatvirtinta',
    anunciada: 'Paskelbta užpuoliko',
    todos: 'Visos būsenos',
    nota: '„Patvirtinta“ reiškia, kad apie tai praneša organizacija, institucija, spauda arba pirminis registras. „Paskelbta užpuoliko“ reiškia, kad organizacija to nepatvirtino.',
  },
  consulta: {
    titulo: 'Ar verta rašyti jau dabar?',
    ayuda: 'Trys klausimai, kurie padės apsispręsti. Jūsų atsakymų nesaugome.',
    p1: 'Ar esate arba buvote šios organizacijos klientas, naudotojas ar darbuotojas?',
    p2: 'Ar ji jums pranešė arba patvirtino, kurie duomenys paveikti?',
    p3: 'Ar jau jai rašėte?',
    si: 'Taip',
    no: 'Ne',
    inicio: 'Atsakykite, ir pasiūlysime kitą žingsnį. Sprendimas jūsų.',
    ajeno: 'Jei niekada neturėjote ryšių su šia organizacija, galbūt tai jūsų neliečia. Jei gavote pranešimą, pirmiausia patikrinkite, ar jis tikras.',
    puedes: 'Galite paklausti, ar tai jus paveikė ir kurie duomenys susiję. Prieš siųsdami atidžiai perskaitykite raštą.',
    escrito: 'Jei per mėnesį negavote atsakymo, galite išsiųsti priminimą arba kreiptis į duomenų apsaugos instituciją.',
  },
  queHacer: {
    titulo: 'Ką daryti dėl kiekvienos rūšies duomenų',
    lema: 'Pažymėkite pranešime nurodytus duomenis ir sužinosite, ką daryti pirmiausia. Jūsų pasirinkimų nesaugome.',
    pregunta: 'Kokie jūsų duomenys nutekėjo?',
    despues: 'Norite paklausti organizacijos? Suraskite ją ir pažiūrėkite, ar verta rašyti jau dabar.',
    datos: {
      clave: { nombre: 'Slaptažodis', primero: 'Pakeiskite jį toje paslaugoje ir visur kitur, kur jį naudojate.', luego: 'Tada įjunkite dviejų veiksmų autentifikavimą.' },
      tarjeta: { nombre: 'Banko kortelė', primero: 'Praneškite bankui ir paklauskite, ar kortelę reikia užblokuoti.', luego: 'Patikrinkite nurašymus ir kuo greičiau užginčykite neatpažįstamus.' },
      banco: { nombre: 'Banko sąskaita', primero: 'Praneškite bankui, kad nutekėjo jūsų sąskaitos numeris, ir patikrinkite operacijas.', luego: 'Užginčykite banke tas, kurių neleidote.' },
      documento: { nombre: 'Asmens dokumentas arba asmens kodas', primero: 'Stebėkite, ar jūsų vardu nėra sutarčių ar paskolų, kurių neprašėte.', luego: 'Jei nutekėjo kopija, paklauskite policijos, ar reikia apie tai pranešti ir pakeisti dokumentą. Jei kas nors naudojasi jūsų tapatybe, praneškite policijai.' },
      salud: { nombre: 'Sveikatos duomenys', primero: 'Nepasitikėkite niekuo, kas juos mini prašydamas pinigų ar daugiau duomenų.', luego: 'Net jei žino tikras detales, tai gali būti sukčiavimas.' },
      contacto: { nombre: 'Telefonas, el. paštas arba adresas', primero: 'Nepasitikėkite skambučiais ir žinutėmis, kuriuose minimas šis atvejis ir prašoma slaptažodžių ar mokėjimų.', luego: 'Į oficialią svetainę eikite patys, o ne per atsiųstą nuorodą.' },
    },
  },
  baja: {
    titulo: 'Jau nebesate klientas?',
    texto: 'Galite paprašyti ištrinti jūsų duomenis, kurių jiems nebereikia. Tada bus mažiau ką prarasti, jei tai pasikartotų.',
    retener: 'Jie gali pasilikti tai, ką privalo saugoti pagal įstatymą, pavyzdžiui, sąskaitas, bet turi pasakyti, ką ir kodėl.',
    bloqueo: 'Ispanijoje tai, ką privaloma saugoti pagal įstatymą, pavyzdžiui, sąskaitos, turi būti užblokuota, kad nebūtų naudojama kitiems tikslams.',
    cliente: 'Jei vis dar esate klientas, pirmiausia turėsite uždaryti paskyrą ar nutraukti sutartį.',
    consejo: 'Rašykite iš el. pašto, kuriuo jus pažįsta, ir nepridėkite asmens dokumento, jei jo neprašoma nurodant priežastį.',
    modelo: '{x}: oficiali forma',
    web: '{x}: oficiali svetainė',
  },
  correccion: {
    titulo: 'Ar šiame puslapyje yra klaida?',
    texto: 'Galite mums parašyti, tačiau puslapius atnaujiname pagal tai, ką skelbia susijusi organizacija, nutekėjimus stebinčios svetainės ir žiniasklaida. Jei ateityje darysime kitaip, apie tai pranešime čia.',
    entidad: 'Jei atstovaujate organizacijai, naudingiausia paskelbti pranešimą: pateiksime nuorodą į jį šalia kitų šaltinių.',
    escribir: 'Rašyti ContactDPO',
    asunto: 'Puslapis: {x}',
  },
}

export default casos
