import type { Paginas } from '../es/paginas'

const paginas: Paginas = {
  piePagina: {
    lema: 'Paprašykite paaiškinimo tų, kurie nutekino jūsų asmens duomenis, bet kurioje Europos Sąjungos šalyje.',
    navegacion: 'Poraštė',
    proyecto: 'Projektas',
    fuentes: 'Šaltiniai',
    participa: 'Prisidėkite',
    idioma: 'Kalba',
    autoridades: 'ES institucijos',
    codigo: 'Pirminis kodas',
    codigoPronto: 'Pirminis kodas (netrukus)',
    proponerDpd: 'Pasiūlyti DAP el. paštą',
    creado: 'Sukūrė',
    y: 'ir',
    alojamiento: 'Bendradarbiavimas privačiame debesijos talpinime su Stackscale.',
    cookies: 'Ši svetainė nenaudoja slapukų, išskyrus būtinuosius techninius slapukus,',
    cookiesEnlace: 'kuriuos gali įrašyti prieglobos paslaugų teikėjas',
    cookiesTitulo: 'Slapukai',
    cookiesTexto:
      'Ši svetainė neįrašo nei savo, nei trečiųjų šalių slapukų, nei reklaminių, nei analitinių. Tik svetainę platinantis ir saugantis tinklas (Cloudflare) kai kuriais atvejais gali naudoti būtinąjį techninį slapuką, kad apsaugotų svetainę nuo automatizuotų atakų. Jis nenaudojamas jums identifikuoti ar sekti, todėl mes neprašome sutikimo.',
  },

  manifiesto: {
    titulo: 'Manifestas',
    descripcion: 'Kodėl egzistuoja ši svetainė: klausti apie savo duomenis – tai teisė, ir tam neturėtų prireikti advokato.',
    h1: 'Jūsų duomenys, jūsų atsakymai',
    entradilla:
      'Kai įmonė praranda jūsų duomenis, dažniausiai gaunate bendro pobūdžio laišką arba net jo negaunate. Turite teisę į daugiau: žinoti, kurie duomenys, kas nutiko ir ką jie ketina daryti. Ši svetainė sukurta tam, kad pasinaudoti šia teise užtruktumėte penkias minutes.',
    principios: [
      ['Klausti – tai teisė', 'Bendrasis duomenų apsaugos reglamentas įpareigoja atsakyti per mėnesį ir nemokamai. Tai ne malonė ir ne skundas: tai įstatymas.'],
      ['Be advokatų ir begalinių formų', 'Aiškūs šablonai su nuorodomis į straipsnius, kuriuos galite perskaityti ir pakeisti prieš siųsdami.'],
      ['Jūsų duomenys – ne mūsų verslas', 'Be registracijos, be reklamos ir be profilių: skaičiuojame apsilankymus, ne žmones. Tai, ką rašote, neišeina už jūsų naršyklės ribų.'],
      ['Atviri ir nurodyti šaltiniai', 'Kiekvienas pažeidimas pateikiamas su nuoroda į pirminį šaltinį ir ta kalba, kuria buvo paskelbtas.'],
      ['Visa Europa', 'Tas pats reglamentas visose Sąjungos šalyse. Svetainė kalba keliomis kalbomis ir nori kalbėti dar daugiau.'],
      ['Atvirasis kodas', 'Bet kas gali patikrinti, kaip ji veikia, ją nukopijuoti ar patobulinti.'],
    ],
    cierre: 'Kuo daugiau žmonių klaus, tuo brangiau organizacijoms kainuos neapsaugoti duomenų.',
  },

  criterios: {
    titulo: 'Kriterijai',
    descripcion: 'Iš kur gaunami pažeidimai ir DAP el. pašto adresai, kaip jie pateikiami ir kas yra už šios svetainės.',
    h1: 'Kriterijai',
    entradilla: 'Ką skelbiame, iš kur tai gauname ir kokie yra apribojimai.',
    secciones: [
      {
        id: 'fuentes',
        h2: 'Iš kur gaunami pažeidimai',
        parrafos: [
          'ContactDPO: mūsų pačių aprašymai apie atvejus, daugiausia iš Ispanijos ir Prancūzijos, parengti pagal oficialius pranešimus ir spaudą, su nuoroda į kiekvieną šaltinį. Niekada nenaudojame nusikaltėlių skelbiamų aukų sąrašų. Jei yra, pirmiausia pateikiami opensecurity.es, revistacloud.com ir cloudnews.tech straipsniai; už šias žiniasklaidos priemones atsako tas pats asmuo kaip ir už šią svetainę.',
          'brechas.es: redakcinis pažeidimų, paveikusių žmones Ispanijoje, registras. Naudojame tik faktus (organizacija, data, duomenų rūšys ir duomenų apsaugos el. paštas) ir nuorodas; tekstas yra mūsų, ir visada nurodome pirminį įrašą.',
          'Bonjour la fuite: bendrai pildomas pažeidimų, paveikusių žmones Prancūzijoje, registras su MIT licencija. Naudojame jo duomenis ir nuorodas; tekstas yra mūsų, ir visada nurodome pirminį įrašą.',
          'Have I Been Pwned: viešas viso pasaulio duomenų nutekėjimų sąrašas, licencijuotas pagal CC BY 4.0. Neįtraukiame tų, kuriuos jis pažymi kaip jautrius, šlamšto sąrašų, išgalvotų ir pašalintų pažeidimų.',
          'Šaltiniai atnaujinami kaskart, kai paskelbiama nauja svetainės versija.',
          'Nei šie projektai, nei „ContactDPO“ nėra oficialus kanalas pranešti apie pažeidimus: tai daroma duomenų apsaugos institucijoje.',
        ],
      },
      {
        id: 'idioma',
        h2: 'Tekstų kalba',
        parrafos: [
          '„Have I Been Pwned“ tekstai pateikiami taip, kaip paskelbti. Kitus parašo „ContactDPO“ arba jie automatiškai sukuriami pagal kiekvieno atvejo faktus. Jie neverčiami, nurodoma jų kalba. Puslapiai ir šablonai išversti.',
        ],
      },
      {
        id: 'dpd',
        h2: 'DAP el. pašto adresai',
        parrafos: [
          'El. pašto adresas yra „patikrintas“, kai jį matėme pačios organizacijos svetainėje, paprastai jos privatumo politikoje. Išsaugome nuorodą ir datą.',
          'Jei jo nepatikrinome, bet jį nurodo brechas.es įrašas, jį rodome ir tai pažymime. Jei adreso nėra, laukas paliekamas tuščias, kad jį užpildytumėte patys.',
          'El. pašto adresai keičiasi: prieš siųsdami patikrinkite organizacijos privatumo politiką.',
        ],
      },
      {
        id: 'plantillas',
        h2: 'Šablonai',
        parrafos: [
          'Jie parengti remiantis Reglamentu (ES) 2016/679. Jie yra orientaciniai ir nepakeičia teisininko konsultacijos.',
          'Prieš siųsdami tekstą galite redaguoti. Už tai, ką siunčiate, atsakote jūs.',
        ],
      },
      {
        id: 'errores',
        h2: 'Klaidos',
        parrafos: [
          'Jei pastebėjote neteisingus duomenis, nebeveikiantį el. pašto adresą ar šabloną, kurį būtų galima patobulinti, praneškite mums per puslapį „Prisidėkite“.',
        ],
      },
      {
        id: 'responsable',
        h2: 'Kas už to stovi',
        parrafos: [
          'Tai asmeninis ir nemokamas projektas, be rėmėjų ir reklamos. Jis nesusijęs nei su čia minimomis organizacijomis, nei su duomenų apsaugos institucijomis.',
        ],
      },
    ],
  },

  colaborar: {
    titulo: 'Prisidėkite',
    descripcion: 'Kaip padėti: DAP el. pašto adresai, vertimai, pažeidimų šaltiniai, pataisymai ir kodas.',
    h1: 'Prisidėkite',
    entradilla: 'Svetainė tobulėja su kiekvienu patikrintu el. pašto adresu, kiekvienu peržiūrėtu vertimu ir kiekviena ištaisyta klaida.',
    secciones: [
      {
        id: 'dpd',
        h2: 'Pasiūlykite DAP el. pašto adresą',
        parrafos: [
          'Nurodykite organizaciją, el. pašto adresą ir pačios organizacijos puslapio, kuriame jis pateiktas, adresą, paprastai jos privatumo politikos. Be to puslapio negalime pažymėti adreso kaip patikrinto.',
        ],
      },
      {
        id: 'traducir',
        h2: 'Išverskite arba peržiūrėkite kalbą',
        parrafos: [
          'Išskyrus ispanų kalbą, svetainė išversta naudojant DI. Labiausiai laiškus turi peržiūrėti gimtakalbiai, išmanantys duomenų apsaugą: tai tekstai, kuriuos žmonės siunčia įmonėms ir institucijoms. Kiekviena kalba yra atskirame kodo aplanke, o vadovas TRANSLATING.md paaiškina, kaip ją peržiūrėti ar pridėti naują.',
        ],
      },
      {
        id: 'fuentes',
        h2: 'Pasiūlykite pažeidimų šaltinį',
        parrafos: [
          'Ieškome viešų pažeidimų registrų pagal organizacijas, su licencija, leidžiančia juos pakartotinai naudoti, ir automatiškai nuskaitomu formatu.',
        ],
      },
      {
        id: 'errores',
        h2: 'Ištaisykite klaidą',
        parrafos: [
          'Atmestas el. laiškas, neteisinga data, painus sakinys: svarbu viskas. Nurodykite šaltinį, kuris tai įrodo.',
        ],
      },
      {
        id: 'codigo',
        h2: 'Pirminis kodas',
        parrafos: ['Svetainė yra atvirojo kodo, licencijuota pagal MIT licenciją.'],
      },
    ],
    acceso: 'Kol kas saugykla privati. Prieigą suteikiame kvalifikuotiems žmonėms, norintiems padėti su vertimais, teisiniais tekstais ar kodu, kai patikriname, kad kontaktas tikras. Parašykite mums, kas esate, kuo norite padėti ir koks jūsų „GitHub“ naudotojo vardas.',
    contacto: 'Parašyti autoriui',
    repositorio: 'Peržiūrėti saugyklą',
  },

  avisoCompleto: {
    h2: 'Ar gautas pranešimas yra išsamus?',
    intro: 'Jei pažeidimas gali kelti jums didelį pavojų, organizacija turi jums apie tai pranešti nepagrįstai nedelsdama ir aiškia kalba (BDAR 34 straipsnis). Palyginkite pranešimą su šiuo sąrašu.',
    debe: 'BDAR reikalauja nurodyti',
    obligatorio: [
      'Kas nutiko: pažeidimo pobūdį.',
      'Ko klausti: DAP arba kito kontaktinio punkto duomenis.',
      'Kokios galimos pasekmės.',
      'Kokių priemonių imtasi ar bus imtasi pažeidimui pašalinti ir žalai sumažinti.',
    ],
    ademas: 'Ispanijos institucija taip pat prašo nurodyti',
    recomendado: [
      'Kada tai įvyko.',
      'Kurie asmens duomenys paveikti.',
      'Ką galite padaryti, kad apsisaugotumėte.',
    ],
    cierre: 'Jei ko nors trūksta, paprašykite: šios svetainės laiške dėl pažeidimo klausiama apie beveik visus šiuos dalykus. Ispanijos institucijos teigimu, neišsamus pranešimas gali būti laikomas nepateiktu, todėl išsaugokite jį, jei prireiktų teikti skundą. Jei didelio pavojaus nėra, jie gali neprivalėti jums pranešti, bet paklausti vis tiek galite.',
    enlace: 'Ar jums pranešė? Patikrinkite, ar pranešimas išsamus',
  },

  filtro: {
    nav: 'Filtruoti pagal šalį',
    todos: 'Visos šalys',
    buscar: 'Ieškoti šalies',
    ninguno: 'Nerasta atitinkančios šalies',
    brechas: 'Pažeidimai',
    empresas: 'Organizacijos',
    anios: 'Visi metai',
    riesgos: 'Visi rizikos lygiai',
    notaRiesgo: 'Rizika yra orientacinė ir priklauso nuo jautriausių kiekvieno atvejo duomenų: labai didelė, jei yra sveikatos ar kitų ypač saugomų duomenų arba visi kortelės duomenys; didelė, jei yra dokumentų numeriai, banko sąskaitos ar slaptažodžiai; vidutinė, jei yra kontaktiniai duomenys; maža, jei tik el. pašto adresas. Jei šaltinis nurodo savo rizikos lygį, rodome jį. Tai nepasako, kiek žmonių paveikta.',
    mas: 'Rodyti daugiau',
    filtros: 'Filtrai',
    limpiar: 'Išvalyti filtrus',
    nada: 'Pagal šiuos filtrus nieko nerasta.',
    nota: 'Šalis nustatoma pagal įrašą arba organizacijos svetainės adresą. Pažeidimai be aiškios šalies yra skiltyje „Visos šalys“.',
  },

  paginacion: {
    anterior: 'Ankstesnis',
    siguiente: 'Kitas',
    pagina: (n: number, total: number) => `${n} puslapis iš ${total}`,
    titulo: (n: number) => `Naujausi pažeidimai, ${n} puslapis`,
    nav: 'Puslapiavimas',
  },

  ico: {
    nombre: 'ICO (Jungtinė Karalystė)',
    titulo: 'Pranešimai ICO',
    texto: (n: number) =>
      `Ši organizacija pranešė ICO, Jungtinės Karalystės duomenų apsaugos institucijai, apie ${n === 1 ? 'kibernetinio saugumo incidentą' : `kibernetinio saugumo incidentus (${n})`}, susijusius su asmens duomenimis.`,
    aviso: 'ICO skelbia tik organizaciją, sektorių ir datas: nenurodo, kurie duomenys buvo paveikti ir kiek žmonių. Tai, kad apie incidentą pranešta, nereiškia, kad jis buvo rimtas; paklauskite DAP, ar jis susijęs su jumis.',
    uk: 'Jungtinėje Karalystėje taikomas UK GDPR, suteikiantis tas pačias teises kaip BDAR. Jei neatsako, skundas teikiamas ICO.',
    recibida: 'Pranešta',
    cerrada: 'ICO užbaigė nagrinėti',
    decision: 'Sprendimas',
    ref: 'Byla',
    sector: 'Sektorius',
    licencia: 'Pateikiama viešojo sektoriaus informacija, licencijuota pagal Open Government Licence v3.0.',
    noEncontrada: 'Šios organizacijos ICO duomenyse neradome.',
    criterio:
      'ICO (Jungtinė Karalystė): pažeidimų atvejai, apie kuriuos organizacijos praneša JK institucijai, kas ketvirtį skelbiami pagal Open Government Licence v3.0. Naudojame tik tuos, kurie pažymėti kaip kibernetinio saugumo incidentai, ir grupuojame juos pagal organizaciją. Juose nėra aprašymo ar duomenų rūšių.',
  },

  marco: {
    avisoSuspendida: 'Dėmesio: kai tikrinome, ši institucija buvo laikinai sustabdžiusi skundų priėmimą. Patikrinkite jos puslapį.',
    avisoLander: (enlace: string) => `Vokietijoje privačias įmones prižiūri kiekvienos federalinės žemės institucija: ${enlace}.`,
    listaLander: 'žemių (Länder) institucijų sąrašas',
    idioma: 'Laiško kalba',
    idiomaAyuda: 'Pagal numatytuosius nustatymus – svetainės kalba. Pakeiskite ją, jei organizacija yra kitoje šalyje.',
    entidad: 'Kur yra organizacija?',
    entidadAyuda: 'Nuo to priklauso, kokį teisės aktą cituoja laiškas. Jei nežinote, cituojamas tik BDAR, galiojantis visoje ES.',
    residencia: 'Kur gyvenate?',
    residenciaAyuda: 'Nuo to priklauso, kuriai institucijai galite pateikti skundą, jei neatsakys: visada galite tai padaryti savo šalyje, net jei organizacija yra kitoje.',
    noSe: 'Nežinau',
    elige: 'Pasirinkite savo šalį',
    ue: 'Europos Sąjunga',
    eee: 'Europos ekonominė erdvė',
    otros: 'Kitos',
    fuera: 'Už Europos ribų',
    autoridadDe: (enlace: string) => `Nukopijuokite jį į skundą savo duomenų apsaugos priežiūros institucijai: ${enlace}. Pridėkite savo prašymą ir įrodymą, kad jį išsiuntėte.`,
    tambienIco: (enlace: string) => `Kadangi organizacija yra Jungtinėje Karalystėje, skundą taip pat galite pateikti šiai institucijai: ${enlace}.`,
    autonomicas: (lista: string) => `Skundas dėl Andalūzijos, Katalonijos ar Baskų krašto regioninės arba vietos viešosios įstaigos teikiamas to regiono institucijai, o ne AEPD: ${lista}.`,
    fueraAyuda: 'Jei gyvenate už Europos ribų, skundą galite pateikti šalies, kurioje yra organizacija arba kurioje įvyko pažeidimas, institucijai.',
  },

  blf: {
    volumen: 'Paveikta',
    subcontratista: 'Per',
    reivindicada: 'Apie tai paskelbė tie, kurie teigia turintys duomenis; organizacija to nepatvirtino.',
    sensibles: 'Apima specialių kategorijų duomenis (BDAR 9 str.): sveikatos, įsitikinimų, kilmės…',
  },

  requisitos: {
    h2: 'Kai kurių institucijų reikalavimai',
    intro:
      'Kiekviena institucija turi savo procedūrą. Šiuos skirtumus patikrinome 2026 m. gruodžio 20 d.; prieš teikdami skundą visada patikrinkite savo institucijos puslapį.',
    lista: [
      ['Vengrija, Lenkija ir Bulgarija', 'norint pateikti skundą internetu, reikalauja tos šalies elektroninės atpažinties priemonės arba elektroninio parašo. Jų neturint, reikia rinktis kitą būdą, pavyzdžiui, paštą: patikrinkite jų puslapį.'],
      ['Latvija, Slovėnija, Rumunija ir Vokietija', 'neturi interneto formos. Skundas teikiamas atsisiunčiamu dokumentu, el. paštu ar paprastu paštu arba PDF dokumentu.'],
      ['Vokietija', 'privačias įmones prižiūri kiekvienos federalinės žemės (Land) institucija, o ne federalinė.'],
      ['Švedija', 'reikalauja, kad pirmiausia būtumėte kreipęsi į organizaciją ir palaukę mėnesį, kaip ir siūlo ši svetainė.'],
      ['Belgija', 'kai tikrinome, buvo laikinai sustabdžiusi skundų priėmimą.'],
    ],
  },

  traduccion: {
    aviso: 'Šis vertimas atliktas naudojant DI ir laukia gimtakalbio peržiūros.',
    revisar: 'Padėkite jį peržiūrėti',
    todos: 'Visos kalbos',
  },
}

export default paginas
