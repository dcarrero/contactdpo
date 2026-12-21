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
}

export default casos
