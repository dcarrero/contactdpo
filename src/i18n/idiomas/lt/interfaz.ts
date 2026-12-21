/** Textos de la interfaz: menús, portada, ficha, formulario… */
import { formatoFecha } from '../../comun'
import type { Interfaz } from '../es/interfaz'
import plantillas, { fecha, locale } from './plantillas'

const lt: Interfaz = {
  codigo: 'lt',
  nombre: 'Lietuvių',
  locale,
  fecha,
  fechaCorta: (iso: string) => formatoFecha(locale, iso, 'corta'),
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  /** Qué hace la web, en este idioma; la marca (ContactDPO) es la misma en todos. */
  descriptor: 'Kreipimaisi į DAP',
  saltar: 'Pereiti prie turinio',
  inicio: 'pradžia',
  idioma: 'Kalba',
  nav: { escribir: 'Rašyti DAP', como: 'Kaip tai veikia', privacidad: 'Privatumas' },
  pie: {
    lema: 'Nemokamai, be registracijos ir nesaugant to, ką rašote.',
    fuentes: 'Pažeidimų šaltiniai',
    aviso: 'Prieš siųsdami skundą įsitikinkite, kad savo atveju galite jį pateikti. Ši svetainė neteikia teisinių konsultacijų ir nerekomenduoja nieko siųsti: ji tik parodo, ką galėtumėte daryti, jei tai jums taikoma.',
  },

  portada: {
    titulo: 'ContactDPO: sužinokite, kas nutiko jūsų nutekintiems duomenims',
    antetitulo: 'Nemokamai · Be registracijos · Jūsų duomenys nesaugomi',
    lema: 'Paklauskite tų, kurie nutekino jūsų duomenis, kas su jais nutiko.',
    entradilla:
      'Suraskite organizaciją, įrašykite savo duomenis, ir mes parengsime laišką jos duomenų apsaugos pareigūnui (DAP) su nuorodomis į teisės aktus. Jį išsiunčiate patys, iš savo el. pašto.',
    buscar: 'Įmonė ar institucija',
    buscarAyuda: (total: string, conBrechasEs: boolean, conBonjour: boolean) =>
      `Paieška tarp ${total} pažeidimų iš mūsų pačių šaltinių, įmonių ir žiniasklaidos, ${conBrechasEs ? 'brechas.es, ' : ''}${conBonjour ? 'Bonjour la fuite, ' : ''}Have I Been Pwned ir JK ICO. Tai, ką rašote, neišeina už jūsų naršyklės ribų.`,
    sinResultados: 'Tokios organizacijos neradome. Vis tiek galite parašyti jos DAP pagal bendrąjį šabloną.',
    escribirSinBrecha: 'Rašyti bet kuriai organizacijai',
    resultados: (n: number) => (n ? `Rezultatų: ${n}` : 'Rezultatų nėra'),
    conDpd: 'Yra DAP el. paštas',
    recientes: 'Naujausi pažeidimai',
    noEsta: 'Jūsų organizacijos nėra? Rašykite bet kuriai organizacijai →',
  },

  pasos: {
    titulo: 'Kaip tai veikia',
    lista: [
      { t: 'Suraskite organizaciją', d: 'Įmonę ar instituciją, kurioje įvyko pažeidimas arba kuri turi jūsų duomenis.' },
      { t: 'Pasirinkite ir užpildykite', d: 'Skundas, susipažinimas, ištrynimas ar priminimas. Laišką matote rašydami.' },
      { t: 'Išsiųskite patys', d: 'Jis atsidaro jūsų el. pašte, jau adresuotas DAP. Atsakyti jie turi per mėnesį.' },
    ],
  },

  ficha: {
    titulo: (entidad: string) => `Duomenų saugumo pažeidimas: ${entidad}. Kreipkitės į DAP`,
    descripcion: (entidad: string, f: string) =>
      `Kas žinoma apie ${fecha(f)} pažeidimą (${entidad}) ir kaip paklausti duomenų apsaugos pareigūno, ar jis susijęs su jumis.`,
    volver: 'Ieškoti kitos organizacijos',
    antetitulo: 'Duomenų saugumo pažeidimas',
    aviso: 'Pranešimas',
    publicada: 'Paskelbta',
    incidente: 'Incidentas',
    cuentas: 'Paveiktos paskyros',
    riesgo: 'Rizika',
    riesgos: { 'muy-alto': 'Labai didelė', alto: 'Didelė', medio: 'Vidutinė', bajo: 'Maža' },
    dpd: 'DAP',
    dpdOk: 'El. paštas patikrintas',
    dpdFuente: 'El. paštą nurodo brechas.es',
    dpdNo: 'El. paštas dar nerastas',
    dpdDerechos: 'El. paštas teisėms įgyvendinti',
    dpdPostal: 'Tik paštu',
    pendiente: 'Mastas nepatvirtintas: organizacija dar nepatikslino, kurie duomenys buvo paveikti.',
    esperar: 'Kol kas nėra prasmės siųsti rašto dėl pažeidimo: organizacija galbūt dar nežino, ar jis jus paveikė. Palaukite, kol ji tai patikslins arba jums praneš.',
    noVerificada: 'Have I Been Pwned nepavyko patvirtinti šio pažeidimo.',
    quePaso: 'Kas nutiko',
    datos: 'Kurie duomenys buvo paveikti',
    respuesta: 'Ką padarė organizacija',
    consejo: 'Ką galite padaryti',
    fuentes: 'Šaltiniai',
    fichaDe: 'Šaltinio įrašas:',
    textoEn: (idioma: string) => `Tekstas pateiktas taip, kaip jį paskelbė šaltinis (kalba: ${idioma}).`,
    /** Fichas escritas por nosotros. */
    textoPropio: (idioma: string, revisado: string) => `Teksto kalba: ${idioma}. Jį parašė „ContactDPO“, remdamasi nurodytais šaltiniais. Paskutinį kartą tikrinta: ${revisado}.`,
    textoGenerado: (idioma: string, fuente: string) => `Teksto kalba: ${idioma}. Jį sukūrė „ContactDPO“, remdamasi ${fuente} surinktais faktais.`,
  },

  escribir: {
    titulo: 'Rašykite bet kurios organizacijos DAP',
    descripcion:
      'Šablonai, kuriais galite pasinaudoti savo teisėmis į duomenų apsaugą bet kurioje įmonėje ar institucijoje, net jei jos nėra mūsų pažeidimų sąraše.',
    antetitulo: 'Jūsų teisės',
    entradilla:
      'Net jei pažeidimo nebuvo, turite teisę žinoti, kokius jūsų duomenis saugo įmonė ar institucija, kam juos naudoja, ir prašyti juos ištrinti.',
  },

  generador: {
    titulo: 'Parenkite savo laišką',
    privacidad: 'Tai, ką rašote, neišeina už jūsų naršyklės ribų: laiškas atsidaro jūsų el. pašto programoje.',
    paso1: 'Ko norite paprašyti?',
    grupos: { inicial: 'Pirmasis prašymas', seguimiento: 'Jei jums neatsakė' },
    paso2: 'Kam jis skirtas?',
    paso2Autoridad: 'Dėl ko skundžiatės?',
    paso3: 'Jūsų duomenys',
    paso3Ayuda: 'Pagal juos organizacija jus identifikuoja. Jie niekur nesaugomi.',
    paso4: 'Peržiūrėkite ir išsiųskite',
    obligatorio: 'privaloma',
    paraEnviar: 'norint išsiųsti el. paštu',
    campos: {
      nombre: 'Vardas ir pavardė',
      correo: 'Jūsų el. paštas',
      documento: 'Asmens dokumento numeris',
      telefono: 'Telefonas',
      entidad: 'Organizacija',
      fechaAviso: 'Pranešimo apie pažeidimą data',
      fechaSolicitud: 'Kada išsiuntėte prašymą',
    },
    ejemplos: { nombre: 'Vardenis Pavardenis', correo: 'jusu@pastas.lt', dpd: 'dap@imone.lt', documento: '', telefono: '+370 600 00000' },
    cambiarEntidad: 'Keisti organizaciją',
    correoDpd: 'DAP el. paštas',
    dpdComprobado: (enlace: string) => `Patikrinta: ${enlace}. Įsitikinkite, kad jis vis dar galioja.`,
    dpdPolitica: 'jos privatumo politika',
    dpdDeBrechas: 'Nurodyta brechas.es įraše. Patikrinkite jį organizacijos privatumo politikoje.',
    dpdAyuda: 'Jį rasite organizacijos svetainės privatumo politikoje. Dažnai jis prasideda žodžiais „dap“, „dpo“, „privatumas“ ar „duomenu.apsauga“.',
    derechosAyuda: 'Šį adresą organizacija nurodo teisėms įgyvendinti; tai ne jos DAP adresas.',
    postalTitulo: 'DAP pašto adresas',
    postalAyuda: 'Neradome DAP el. pašto. Išspausdinkite laišką, pasirašykite jį ir išsiųskite registruotu paštu. Išsaugokite kvitą.',
    buscarDpd: 'Ieškoti jos privatumo politikos',
    buscarDpdConsulta: (entidad: string) => `${entidad} privatumo politika duomenų apsaugos pareigūnas`,
    otraPestana: '(atsidaro naujame skirtuke)',
    errorCorreo: 'Panašu, kad el. pašto adresas neteisingas. Patikrinkite, ar jame yra @ ir domenas.',
    errorDocumento: 'Raidė neatitinka numerio. Patikrinkite.',
    ayudaCorreo: 'Tas pats, pagal kurį jus pažįsta organizacija: taip jie gali jus surasti neprašydami asmens dokumento.',
    ayudaDocumento: 'Tik jei organizacija negali jūsų identifikuoti kitaip. Nesiųskite dokumento kopijos, nebent jos paprašytų nurodydami priežastį.',
    opcionales: 'Pridėti asmens dokumento numerį ar telefoną',
    opcional: '(neprivaloma)',
    para: 'Kam',
    asunto: 'Tema',
    mensaje: 'Laiškas',
    sinDpd: '[DAP el. paštas]',
    abrirCorreo: 'Atidaryti mano el. pašte',
    copiar: 'Kopijuoti',
    copiarDpd: 'Kopijuoti DAP el. paštą',
    copiarAsunto: 'Kopijuoti temą',
    copiarMensaje: 'Kopijuoti laišką',
    copiado: 'Nukopijuota',
    largo: 'Laiškas per ilgas jūsų el. pašto programai. Ją atveriant nukopijuojame tekstą: įklijuokite jį į laišką.',
    sinCorreo: 'El. paštas neatsidaro arba tekstas nukirptas? Nukopijuokite gavėją, temą ir laišką ir įklijuokite į naują el. laišką.',
    sinJs: 'Paieškai ir formai reikia „JavaScript“, nes raštas parengiamas jūsų naršyklėje.',
    falta: (cosas: string[]) => `Trūksta ${cosas.join(', ').replace(/, ([^,]*)$/, ' ir $1')}.`,
    faltas: {
      entidad: 'organizacijos pavadinimo',
      dpd: 'DAP el. pašto',
      nombre: 'jūsų vardo ir pavardės',
      correo: 'jūsų el. pašto',
      fechaSolicitud: 'prašymo datos',
    },
    plazoVigente: (hasta: string) => `Nuo jūsų prašymo dar nepraėjo mėnuo. Palaukite termino pabaigos, nebent jau gavote nepakankamą atsakymą. Terminas: ${hasta}.`,
    listoEnviar: 'Galima siųsti.',
    listoCopiar: 'Galima kopijuoti.',
    listoImprimir: 'Galima spausdinti ir siųsti paštu.',
    autoridad: (enlace: string) => `Nukopijuokite ir įklijuokite į skundą, kurį teikiate: ${enlace}. Pridėkite savo prašymą ir įrodymą, kad jį išsiuntėte.`,
    autoridadGenerica: 'Nukopijuokite jį ir pateikite savo šalies duomenų apsaugos priežiūros institucijai.',
    autoridadesUe: 'ES duomenų apsaugos institucijų sąrašas',
    plazo: 'Atsakyti jie turi per mėnesį.',
    plazoTexto: 'Išsaugokite išsiųsto laiško kopiją: jos prireiks, jei teks teikti skundą priežiūros institucijai.',
    imprimir: 'Spausdinti arba išsaugoti PDF',
    recordar: 'Priminti po mėnesio',
    recordarAyuda: 'Atsiunčia įvykį jūsų kalendoriui. Jame yra tik organizacijos pavadinimas ir nuoroda į šį puslapį.',
    recordarTitulo: (entidad: string) => `Patikrinti, ar atsakė į mano prašymą: ${entidad || 'organizacija'}`,
    recordarTexto: 'Jei neatsakė, išsiųskite priminimą arba pateikite skundą priežiūros institucijai:',
    recordarArchivo: 'dap-priminimas.ics',
    impresoFecha: 'Data',
    textoEscrito: 'Laiško tekstas',
  },

  privacidad: {
    titulo: 'Privatumas',
    descripcion: 'Kokius duomenis tvarko ši svetainė: nė vieno iš tų, kuriuos rašote.',
    h1: 'Nesaugome to, ką rašote',
    entradilla:
      'Ši svetainė – tai statinių puslapių rinkinys. Šablonai užpildomi jūsų naršyklėje ir nesiunčiami į jokį mūsų serverį.',
    h2a: 'Kas vyksta su jūsų duomenimis',
    puntos: [
      'Mygtukas „Atidaryti mano el. pašte“ perduoda tekstą jūsų el. pašto programai. Jūs sprendžiate, ar jį siųsti.',
      'Nėra paskyrų, siunčiamų formų ar duomenų bazės.',
      'Nenaudojame slapukų ir nieko nesaugome jūsų naršyklėje.',
      'Nėra analitikos ar trečiųjų šalių scenarijų. Šriftai teikiami iš šios pačios svetainės.',
      'Paieška atsisiunčia pažeidimų rodyklę ir ją filtruoja jūsų įrenginyje: tai, ką rašote, iš jo neišeina.',
      'Kalendoriaus priminimas sukuriamas jūsų naršyklėje, jame yra tik organizacijos pavadinimas ir nuoroda į puslapį.',
    ],
    h2b: 'Kas vis dėlto registruojama',
    parrafos: [
      'Kad puslapiai jus pasiektų ir būtų apsaugoti nuo atakų, jūsų IP adresas ir kiti techniniai užklausos duomenys perduodami per „Cloudflare“, kuri platina svetainę, ir per mūsų serverį. Mūsų serveris talpinamas pas „Stackscale“. Savo serveryje apsilankymų žurnalo nesaugome. „Cloudflare“ šiuos duomenis gali saugoti ribotą laiką pagal savo privatumo politiką.',
      'Jūsų naršyklė gali pasiūlyti automatiškai įrašyti jūsų vardą ar el. paštą: tai jos funkcija, o tie duomenys lieka jūsų įrenginyje.',
    ],
    h2c: 'Duomenų valdytojas ir jūsų teisės',
    responsable: 'Šios svetainės duomenų valdytojas:',
    derechos: [
      'Teisinis pagrindas yra teisėtas interesas teikti svetainę ir užtikrinti jos saugumą (BDAR 6 straipsnio 1 dalies f punktas). „Cloudflare“ yra Jungtinių Valstijų įmonė, todėl šie duomenys gali būti tvarkomi už Europos ekonominės erdvės ribų, taikant BDAR reikalaujamas garantijas.',
      'Teisę susipažinti su duomenimis, juos ištrinti, nesutikti ir kitas BDAR numatytas teises galite įgyvendinti parašę duomenų valdytojui, taip pat galite pateikti skundą savo duomenų apsaugos institucijai. Kadangi nesaugome to, ką rašote, paprastai neturime duomenų, pagal kuriuos būtų galima nustatyti jūsų tapatybę.',
      'Pažeidimų puslapiuose pateikiama vieša informacija apie organizacijas. Jei kuriame nors yra jūsų asmens duomenų, parašykite mums ir tai peržiūrėsime.',
      'Jei mums parašysite, jūsų el. pašto adresą ir pateiktą informaciją naudosime tik tam, kad atsakytume ir išspręstume jūsų prašymą.',
    ],
  },

  como: {
    titulo: 'Kaip kreiptis į DAP po duomenų saugumo pažeidimo',
    descripcion:
      'Kas yra duomenų apsaugos pareigūnas, ko galite jo paprašyti po pažeidimo, per kiek laiko jis turi atsakyti ir ką daryti, jei neatsako.',
    h1: 'Kaip kreiptis į DAP po pažeidimo',
    entradilla:
      'Jei organizacija prarado jūsų duomenų kontrolę, turite teisę žinoti, kas su jais nutiko. Bendrasis duomenų apsaugos reglamentas (BDAR) vienodai taikomas visoje Europos Sąjungoje.',
    quien: 'Kas yra DAP?',
    quienTexto:
      'Duomenų apsaugos pareigūnas (DAP) prižiūri, kaip organizacija tvarko asmens duomenis, ir atsako asmenims, kurie naudojasi savo teisėmis. Valdžios institucijos ir daugelis įmonių privalo jį paskirti ir paskelbti jo kontaktinius duomenis (BDAR 37–39 straipsniai). Paprastai jie nurodomi privatumo politikoje.',
    que: 'Ko galite paprašyti',
    queLista: [
      ['Susipažinti su duomenimis', ' (15 str.): jūsų duomenų kopija, kokiais tikslais jie naudojami ir kam perduodami.'],
      ['Informacijos apie pažeidimą', ': ar jis susijęs su jumis, kurie duomenys paveikti ir kokių priemonių imtasi. Jei dėl pažeidimo kyla didelė rizika, jie privalo jums apie tai pranešti (34 str.).'],
      ['Ištrinti duomenis', ' (17 str.): kad jūsų duomenys būtų ištrinti, jei nebėra pagrindo jų saugoti.'],
    ],
    plazos: 'Terminai',
    plazosTexto:
      'Organizacija turi atsakyti per mėnesį. Šį terminą ji gali pratęsti dar dviem mėnesiais, jei tai pagrindžia ir jums apie tai praneša per pirmąjį mėnesį (12 str. 3 d.). Atsakymas yra nemokamas.',
    noContesta: 'Jei neatsako',
    noContestaTexto:
      'Išsiųskite priminimą, o jei vis tiek neatsako, pateikite skundą savo šalies priežiūros institucijai (77 str.). Pridėkite savo prašymą ir įrodymą, kad jį išsiuntėte.',
    autoridadPais: 'Ispanijoje tai –',
    boton: 'Ieškoti organizacijos',
  },

  noEncontrada: { titulo: 'Puslapis nerastas', h1: 'Tokio puslapio nėra', volver: 'Grįžti į paiešką' },
}

export default lt
