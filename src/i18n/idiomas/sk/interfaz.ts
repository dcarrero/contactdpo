/** Textos de la interfaz: menús, portada, ficha, formulario… */
import type { Interfaz } from '../es/interfaz'
import plantillas, { fecha, fechaCorta, locale } from './plantillas'

const sk: Interfaz = {
  codigo: 'sk',
  nombre: 'Slovenčina',
  locale,
  fecha,
  fechaCorta,
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  /** Qué hace la web, en este idioma; la marca (ContactDPO) es la misma en todos. */
  descriptor: 'Žiadosti pre zodpovednú osobu',
  saltar: 'Prejsť na obsah',
  inicio: 'úvod',
  idioma: 'Jazyk',
  nav: { escribir: 'Napísať zodpovednej osobe', como: 'Ako to funguje', privacidad: 'Súkromie' },
  pie: {
    lema: 'Zadarmo, bez registrácie a bez ukladania toho, čo napíšete.',
    fuentes: 'Zdroje údajov o únikoch',
    aviso: 'Tieto šablóny sú len orientačné a nenahrádzajú radu právnika.',
  },

  portada: {
    titulo: 'ContactDPO: opýtajte sa, čo sa stalo s vašimi uniknutými údajmi',
    antetitulo: 'Zadarmo · Bez registrácie · Bez ukladania vašich údajov',
    lema: 'Opýtajte sa toho, kto nechal uniknúť vaše údaje, čo sa s nimi stalo.',
    entradilla:
      'Vyhľadajte subjekt, vyplňte svoje údaje a my vám pripravíme list pre jeho zodpovednú osobu s odkazom na právne predpisy. Odošlete ho sami, zo svojho e-mailu.',
    buscar: 'Firma alebo inštitúcia',
    buscarAyuda: (total: string, conBrechasEs: boolean, conBonjour: boolean) =>
      `Medzi ${total} únikmi z vlastných zdrojov, firiem a médií, ${conBrechasEs ? 'brechas.es, ' : ''}${conBonjour ? 'Bonjour la fuite, ' : ''}Have I Been Pwned a britského ICO. Čo napíšete, neopustí váš prehliadač.`,
    sinResultados: 'Tento subjekt sme nenašli. Napriek tomu môžete jeho zodpovednej osobe napísať pomocou všeobecnej šablóny.',
    escribirSinBrecha: 'Napísať akémukoľvek subjektu',
    resultados: (n: number) => (n ? `${n} ${n === 1 ? 'výsledok' : n >= 2 && n <= 4 ? 'výsledky' : 'výsledkov'}` : 'Žiadne výsledky'),
    conDpd: 'S e-mailom zodpovednej osoby',
    recientes: 'Nedávne úniky',
    noEsta: 'Ten váš tu nie je? Napíšte akémukoľvek subjektu →',
  },

  pasos: {
    titulo: 'Ako to funguje',
    lista: [
      { t: 'Vyhľadajte subjekt', d: 'Firmu alebo inštitúciu, v ktorej došlo k úniku alebo ktorá má vaše údaje.' },
      { t: 'Vyberte a vyplňte', d: 'Žiadosť k úniku, prístup, vymazanie alebo pripomienka. List vidíte už pri písaní.' },
      { t: 'Odošlite ho sami', d: 'Otvorí sa vo vašom e-maile, už adresovaný zodpovednej osobe. Na odpoveď majú mesiac.' },
    ],
  },

  ficha: {
    titulo: (entidad: string) => `${entidad}: únik údajov – opýtajte sa zodpovednej osoby`,
    descripcion: (entidad: string, f: string) =>
      `${entidad}: čo je známe o úniku údajov zo dňa ${fecha(f)} a ako sa opýtať zodpovednej osoby, či sa vás týka.`,
    volver: 'Vyhľadať iný subjekt',
    antetitulo: 'Únik údajov',
    aviso: 'Oznámenie',
    publicada: 'Zverejnené',
    incidente: 'Incident',
    cuentas: 'Dotknuté účty',
    riesgo: 'Riziko',
    riesgos: { 'muy-alto': 'Veľmi vysoké', alto: 'Vysoké', medio: 'Stredné', bajo: 'Nízke' },
    dpd: 'Zodpovedná osoba',
    dpdOk: 'E-mail overený',
    dpdFuente: 'E-mail uvedený na brechas.es',
    dpdNo: 'E-mail zatiaľ nezistený',
    pendiente: 'Rozsah treba potvrdiť: subjekt zatiaľ neobjasnil, ktorých údajov sa únik týkal.',
    noVerificada: 'Have I Been Pwned tento únik nedokázal overiť.',
    quePaso: 'Čo sa stalo',
    datos: 'Ktorých údajov sa únik týkal',
    respuesta: 'Čo subjekt urobil',
    consejo: 'Čo môžete urobiť',
    fuentes: 'Zdroje',
    fichaDe: 'Záznam na',
    textoEn: (idioma: string) => `Text v jazyku: ${idioma}, tak ako ho zverejnil zdroj.`,
    /** Fichas escritas por nosotros. */
    textoPropio: (idioma: string, revisado: string) => `Text v jazyku: ${idioma}, napísaný ContactDPO podľa uvedených zdrojov. Posledná kontrola: ${revisado}.`,
  },

  escribir: {
    titulo: 'Napíšte zodpovednej osobe akéhokoľvek subjektu',
    descripcion:
      'Šablóny na uplatnenie vašich práv v oblasti ochrany osobných údajov voči akejkoľvek firme alebo inštitúcii, aj keď nie je v našom prehľade únikov.',
    antetitulo: 'Vaše práva',
    entradilla:
      'Aj keď k úniku nedošlo, máte právo vedieť, aké vaše údaje firma alebo inštitúcia uchováva a na čo ich používa, a požiadať o ich vymazanie.',
  },

  generador: {
    titulo: 'Pripravte si list',
    privacidad: 'Čo napíšete, neopustí váš prehliadač: správa sa otvorí vo vašom e-mailovom programe.',
    paso1: 'O čo chcete požiadať?',
    grupos: { inicial: 'Prvá žiadosť', seguimiento: 'Ak vám neodpovedali' },
    paso2: 'Komu je list určený?',
    paso2Autoridad: 'Voči komu podávate sťažnosť?',
    paso3: 'Vaše údaje',
    paso3Ayuda: 'Podľa nich vás subjekt identifikuje. Nikde sa neukladajú.',
    paso4: 'Skontrolujte a odošlite',
    obligatorio: 'povinné',
    paraEnviar: 'na odoslanie e-mailom',
    campos: {
      nombre: 'Meno a priezvisko',
      correo: 'Váš e-mail',
      documento: 'Číslo dokladu totožnosti',
      telefono: 'Telefón',
      entidad: 'Subjekt',
      fechaAviso: 'Dátum oznámenia o úniku',
      fechaSolicitud: 'Kedy ste žiadosť odoslali',
    },
    ejemplos: { nombre: 'Meno Priezvisko', correo: 'vy@email.sk', dpd: 'dpo@firma.sk', documento: '', telefono: '0900 000 000' },
    cambiarEntidad: 'Zmeniť subjekt',
    correoDpd: 'E-mail zodpovednej osoby',
    dpdComprobado: (enlace: string) => `Overené: ${enlace}. Skontrolujte, či stále platí.`,
    dpdPolitica: 'zásady ochrany osobných údajov subjektu',
    dpdDeBrechas: 'Uvádza ho záznam na brechas.es. Overte ho v zásadách ochrany osobných údajov subjektu.',
    dpdAyuda: 'Nájdete ho v zásadách ochrany osobných údajov na webe subjektu. Často sa začína na „dpo“, „zodpovednaosoba“, „gdpr“ alebo „osobneudaje“.',
    buscarDpd: 'Vyhľadať zásady ochrany osobných údajov',
    buscarDpdConsulta: (entidad: string) => `${entidad} ochrana osobných údajov zodpovedná osoba`,
    otraPestana: '(otvorí sa na novej karte)',
    errorCorreo: 'Nevyzerá to ako platný e-mail. Skontrolujte, či obsahuje @ a doménu.',
    errorDocumento: 'Písmeno nezodpovedá číslu. Skontrolujte ho.',
    ayudaCorreo: 'Ten, pod ktorým vás subjekt pozná: tak vás vyhľadá bez toho, aby žiadal doklad totožnosti.',
    ayudaDocumento: 'Len ak vás subjekt nemôže identifikovať inak. Kópiu dokladu neposielajte, ak o ňu nepožiadajú s odôvodnením.',
    opcionales: 'Pridať číslo dokladu alebo telefón',
    opcional: '(nepovinné)',
    para: 'Komu',
    asunto: 'Predmet',
    mensaje: 'Správa',
    sinDpd: '[e-mail zodpovednej osoby]',
    abrirCorreo: 'Otvoriť v mojom e-maile',
    copiar: 'Kopírovať',
    copiarDpd: 'Kopírovať e-mail zodpovednej osoby',
    copiarAsunto: 'Kopírovať predmet',
    copiarMensaje: 'Kopírovať správu',
    copiado: 'Skopírované',
    largo: 'Správa je pre váš e-mailový program príliš dlhá. Pri otvorení text skopírujeme: vložte ho do tela správy.',
    sinCorreo: 'Neotvoril sa e-mail alebo je text skrátený? Skopírujte príjemcu, predmet a správu a vložte ich do nového e-mailu.',
    sinJs: 'Vyhľadávanie a formulár vyžadujú JavaScript, pretože list sa pripravuje vo vašom prehliadači.',
    falta: (cosas: string[]) => `Chýba: ${cosas.join(', ').replace(/, ([^,]*)$/, ' a $1')}.`,
    faltas: {
      entidad: 'názov subjektu',
      dpd: 'e-mail zodpovednej osoby',
      nombre: 'vaše meno',
      correo: 'váš e-mail',
      fechaSolicitud: 'dátum vašej žiadosti',
    },
    plazoVigente: (hasta: string) => `Od vašej žiadosti ešte neuplynul mesiac. Počkajte do konca lehoty, ak ste už nedostali nedostatočnú odpoveď. Koniec lehoty: ${hasta}.`,
    listoEnviar: 'Pripravené na odoslanie.',
    listoCopiar: 'Pripravené na skopírovanie.',
    autoridad: (enlace: string) => `Skopírujte ho a vložte do sťažnosti, ktorú podávate (${enlace}). Priložte svoju žiadosť a doklad o jej odoslaní.`,
    autoridadGenerica: 'Skopírujte ho a podajte ho úradu na ochranu osobných údajov vo svojej krajine.',
    autoridadesUe: 'Zoznam úradov na ochranu osobných údajov v EÚ',
    plazo: 'Na odpoveď majú mesiac.',
    plazoTexto: 'Uschovajte si kópiu odoslaného e-mailu: budete ju potrebovať, ak budete podávať sťažnosť úradu.',
    imprimir: 'Vytlačiť alebo uložiť ako PDF',
    recordar: 'Pripomenúť o mesiac',
    recordarAyuda: 'Stiahne udalosť do vášho kalendára. Obsahuje iba názov subjektu a odkaz na túto stránku.',
    recordarTitulo: (entidad: string) => `Skontrolovať odpoveď na moju žiadosť (${entidad || 'subjekt'})`,
    recordarTexto: 'Ak neodpovedali, pošlite pripomienku alebo podajte sťažnosť dozornému orgánu:',
    recordarArchivo: 'pripomienka-zodpovedna-osoba.ics',
    impresoFecha: 'Dátum',
    textoEscrito: 'Text listu',
  },

  privacidad: {
    titulo: 'Súkromie',
    descripcion: 'Aké údaje tento web spracúva: žiadne z tých, ktoré napíšete.',
    h1: 'Neukladáme, čo napíšete',
    entradilla:
      'Tento web je súbor statických stránok. Šablóny sa vypĺňajú vo vašom prehliadači a neodosielajú sa na žiadny náš server.',
    h2a: 'Čo sa deje s vašimi údajmi',
    puntos: [
      'Tlačidlo „Otvoriť v mojom e-maile“ odovzdá text vášmu e-mailovému programu. O tom, či ho odošlete, rozhodujete vy.',
      'Nie sú tu účty, odosielané formuláre ani databáza.',
      'Nepoužívame súbory cookie a nič neukladáme vo vašom prehliadači.',
      'Nie sú tu analytické nástroje ani skripty tretích strán. Písma sa načítavajú z tohto webu.',
      'Vyhľadávanie stiahne register únikov a filtruje ho vo vašom zariadení: čo napíšete, ho neopustí.',
      'Pripomienka do kalendára sa vytvára vo vašom prehliadači a obsahuje iba názov subjektu a odkaz na stránku.',
    ],
    h2b: 'Čo sa zaznamenáva',
    parrafos: [
      'Aby sme vám stránky doručili a chránili ich pred útokmi, vaša IP adresa a ďalšie technické údaje požiadavky prechádzajú cez Cloudflare, ktorý web distribuuje, a cez náš server. Náš server je umiestnený v spoločnosti Stackscale. Na našom serveri nevedieme záznam návštev. Cloudflare môže tieto údaje uchovávať obmedzený čas podľa svojich zásad ochrany súkromia.',
      'Váš prehliadač vám môže ponúknuť automatické vyplnenie mena alebo e-mailu: je to jeho funkcia a tieto údaje zostávajú vo vašom zariadení.',
    ],
    h2c: 'Prevádzkovateľ a vaše práva',
    responsable: 'Prevádzkovateľ tohto webu:',
    derechos: [
      'Právnym základom je oprávnený záujem na poskytovaní webu a jeho zabezpečení (čl. 6 ods. 1 písm. f) GDPR). Cloudflare je spoločnosť zo Spojených štátov, takže tieto údaje sa môžu spracúvať mimo Európskeho hospodárskeho priestoru so zárukami, ktoré GDPR vyžaduje.',
      'Svoje práva na prístup, vymazanie, námietku a ďalšie práva podľa GDPR môžete uplatniť tak, že napíšete prevádzkovateľovi, a môžete tiež podať sťažnosť na svojom úrade na ochranu osobných údajov. Keďže neukladáme, čo píšete, spravidla nemáme údaje, ktoré by vás identifikovali.',
      'Stránky o únikoch obsahujú verejné informácie o subjektoch. Ak sa v niektorej objaví váš osobný údaj, napíšte nám a preveríme to.',
      'Ak nám napíšete, použijeme vašu e-mailovú adresu a to, čo nám oznámite, iba na odpoveď a vybavenie vašej žiadosti.',
    ],
  },

  como: {
    titulo: 'Ako sa po úniku údajov obrátiť na zodpovednú osobu',
    descripcion:
      'Kto je zodpovedná osoba, čo od nej môžete po úniku žiadať, koľko má času na odpoveď a čo robiť, ak neodpovie.',
    h1: 'Ako sa po úniku obrátiť na zodpovednú osobu',
    entradilla:
      'Ak subjekt stratil kontrolu nad vašimi údajmi, máte právo vedieť, čo sa s nimi stalo. Všeobecné nariadenie o ochrane údajov (GDPR) platí rovnako v celej Európskej únii.',
    quien: 'Kto je zodpovedná osoba?',
    quienTexto:
      'Zodpovedná osoba (DPO) monitoruje, ako subjekt spracúva osobné údaje, a vybavuje žiadosti ľudí, ktorí uplatňujú svoje práva. Orgány verejnej moci a mnohé firmy ju musia určiť a zverejniť jej kontaktné údaje (články 37 až 39 GDPR). Zvyčajne ich nájdete v zásadách ochrany osobných údajov.',
    que: 'O čo môžete žiadať',
    queLista: [
      ['Prístup', ' (čl. 15): kópiu vašich údajov, na čo ich používajú a komu ich poskytujú.'],
      ['Informácie o úniku', ': či sa vás týka, ktorých údajov a aké opatrenia prijali. Ak únik predstavuje vysoké riziko, musia vám ho oznámiť (čl. 34).'],
      ['Vymazanie', ' (čl. 17): aby vaše údaje vymazali, ak už nemajú dôvod ich uchovávať.'],
    ],
    plazos: 'Lehoty',
    plazosTexto:
      'Subjekt musí odpovedať do jedného mesiaca. Lehotu môže predĺžiť o ďalšie dva mesiace, ak to odôvodní a oznámi vám to počas prvého mesiaca (čl. 12 ods. 3). Odpoveď je bezplatná.',
    noContesta: 'Ak neodpovie',
    noContestaTexto:
      'Pošlite pripomienku, a ak stále neodpovie, podajte sťažnosť dozornému orgánu vo svojej krajine (čl. 77). Priložte svoju žiadosť a doklad o jej odoslaní.',
    autoridadPais: 'V Španielsku je to',
    boton: 'Vyhľadať subjekt',
  },

  noEncontrada: { titulo: 'Stránka sa nenašla', h1: 'Táto stránka neexistuje', volver: 'Späť na vyhľadávanie' },
}

export default sk
