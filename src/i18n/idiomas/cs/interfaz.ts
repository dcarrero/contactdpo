/** Textos de la interfaz: menús, portada, ficha, formulario… */
import type { Interfaz } from '../es/interfaz'
import plantillas, { fecha, fechaCorta, locale } from './plantillas'

const cs: Interfaz = {
  codigo: 'cs',
  nombre: 'Čeština',
  locale,
  fecha,
  fechaCorta,
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  /** Qué hace la web, en este idioma; la marca (ContactDPO) es la misma en todos. */
  descriptor: 'Dotazy na pověřence',
  saltar: 'Přejít na obsah',
  inicio: 'úvod',
  idioma: 'Jazyk',
  nav: { escribir: 'Napsat pověřenci', como: 'Jak to funguje', privacidad: 'Soukromí' },
  pie: {
    lema: 'Zdarma, bez registrace a bez ukládání toho, co napíšete.',
    fuentes: 'Zdroje údajů o únicích',
    aviso: 'Tyto šablony jsou pouze orientační a nenahrazují radu právníka.',
  },

  portada: {
    titulo: 'ContactDPO: zeptejte se, co se stalo s vašimi uniklými údaji',
    antetitulo: 'Zdarma · Bez registrace · Bez ukládání vašich údajů',
    lema: 'Zeptejte se toho, kdo vaše údaje nechal uniknout, co se s nimi stalo.',
    entradilla:
      'Vyhledejte subjekt, vyplňte své údaje a my vám připravíme dopis jeho pověřenci pro ochranu osobních údajů s odkazem na právní předpisy. Odešlete ho sami, ze svého e-mailu.',
    buscar: 'Firma nebo instituce',
    buscarAyuda: (total: string, conBrechasEs: boolean, conBonjour: boolean) =>
      `Mezi ${total} úniky z vlastních zdrojů, firem a médií, ${conBrechasEs ? 'brechas.es, ' : ''}${conBonjour ? 'Bonjour la fuite, ' : ''}Have I Been Pwned a britského ICO. Co napíšete, neopustí váš prohlížeč.`,
    sinResultados: 'Tento subjekt jsme nenašli. Přesto můžete jeho pověřenci napsat pomocí obecné šablony.',
    escribirSinBrecha: 'Napsat jakémukoli subjektu',
    resultados: (n: number) => (n ? `${n} ${n === 1 ? 'výsledek' : n >= 2 && n <= 4 ? 'výsledky' : 'výsledků'}` : 'Žádné výsledky'),
    conDpd: 'S e-mailem pověřence',
    recientes: 'Nedávné úniky',
    noEsta: 'Ten váš tu není? Napište jakémukoli subjektu →',
  },

  pasos: {
    titulo: 'Jak to funguje',
    lista: [
      { t: 'Vyhledejte subjekt', d: 'Firmu nebo instituci, u které došlo k úniku nebo která má vaše údaje.' },
      { t: 'Vyberte a vyplňte', d: 'Žádost kvůli úniku, přístup, výmaz nebo upomínka. Dopis vidíte už při psaní.' },
      { t: 'Odešlete ho sami', d: 'Otevře se ve vašem e-mailu, už adresovaný pověřenci. Na odpověď mají měsíc.' },
    ],
  },

  ficha: {
    titulo: (entidad: string) => `${entidad}: únik dat – zeptejte se pověřence`,
    descripcion: (entidad: string, f: string) =>
      `${entidad}: co je známo o úniku dat ze dne ${fecha(f)} a jak se zeptat pověřence pro ochranu osobních údajů, zda se vás týká.`,
    volver: 'Vyhledat jiný subjekt',
    antetitulo: 'Únik dat',
    aviso: 'Oznámení',
    publicada: 'Zveřejněno',
    incidente: 'Incident',
    cuentas: 'Dotčené účty',
    riesgo: 'Riziko',
    riesgos: { 'muy-alto': 'Velmi vysoké', alto: 'Vysoké', medio: 'Střední', bajo: 'Nízké' },
    dpd: 'Pověřenec',
    dpdOk: 'E-mail ověřen',
    dpdFuente: 'E-mail uvedený na brechas.es',
    dpdNo: 'E-mail zatím nezjištěn',
    pendiente: 'Rozsah k potvrzení: subjekt zatím neupřesnil, kterých údajů se únik týkal.',
    noVerificada: 'Have I Been Pwned tento únik nedokázal ověřit.',
    quePaso: 'Co se stalo',
    datos: 'Kterých údajů se únik týkal',
    respuesta: 'Co subjekt udělal',
    consejo: 'Co můžete udělat',
    fuentes: 'Zdroje',
    fichaDe: 'Záznam na',
    textoEn: (idioma: string) => `Text v jazyce: ${idioma}, tak jak ho zveřejnil zdroj.`,
    /** Fichas escritas por nosotros. */
    textoPropio: (idioma: string, revisado: string) => `Text v jazyce: ${idioma}, napsaný ContactDPO podle uvedených zdrojů. Poslední kontrola: ${revisado}.`,
  },

  escribir: {
    titulo: 'Napište pověřenci jakéhokoli subjektu',
    descripcion:
      'Šablony k uplatnění vašich práv v oblasti ochrany osobních údajů vůči jakékoli firmě nebo instituci, i když není v našem přehledu úniků.',
    antetitulo: 'Vaše práva',
    entradilla:
      'I když k úniku nedošlo, máte právo vědět, jaké vaše údaje firma nebo instituce uchovává a k čemu je používá, a požádat o jejich výmaz.',
  },

  generador: {
    titulo: 'Připravte si dopis',
    privacidad: 'Co napíšete, neopustí váš prohlížeč: zpráva se otevře ve vašem e-mailovém programu.',
    paso1: 'O co chcete požádat?',
    grupos: { inicial: 'První žádost', seguimiento: 'Pokud vám neodpověděli' },
    paso2: 'Komu je dopis určen?',
    paso2Autoridad: 'Na koho si stěžujete?',
    paso3: 'Vaše údaje',
    paso3Ayuda: 'Podle nich vás subjekt identifikuje. Nikde se neukládají.',
    paso4: 'Zkontrolujte a odešlete',
    obligatorio: 'povinné',
    paraEnviar: 'pro odeslání e-mailem',
    campos: {
      nombre: 'Jméno a příjmení',
      correo: 'Váš e-mail',
      documento: 'Číslo dokladu totožnosti',
      telefono: 'Telefon',
      entidad: 'Subjekt',
      fechaAviso: 'Datum oznámení o úniku',
      fechaSolicitud: 'Kdy jste žádost odeslali',
    },
    ejemplos: { nombre: 'Jméno Příjmení', correo: 'vy@email.cz', dpd: 'poverenec@firma.cz', documento: '', telefono: '600 000 000' },
    cambiarEntidad: 'Změnit subjekt',
    correoDpd: 'E-mail pověřence',
    dpdComprobado: (enlace: string) => `Ověřeno: ${enlace}. Zkontrolujte, zda stále platí.`,
    dpdPolitica: 'zásady ochrany osobních údajů subjektu',
    dpdDeBrechas: 'Uvádí ho záznam na brechas.es. Ověřte ho v zásadách ochrany osobních údajů subjektu.',
    dpdAyuda: 'Najdete ho v zásadách ochrany osobních údajů na webu subjektu. Často začíná na „dpo“, „poverenec“, „gdpr“ nebo „osobniudaje“.',
    buscarDpd: 'Vyhledat zásady ochrany osobních údajů',
    buscarDpdConsulta: (entidad: string) => `${entidad} zásady ochrany osobních údajů pověřenec`,
    otraPestana: '(otevře se na nové kartě)',
    errorCorreo: 'Nevypadá to jako platný e-mail. Zkontrolujte, že obsahuje @ a doménu.',
    errorDocumento: 'Písmeno neodpovídá číslu. Zkontrolujte ho.',
    ayudaCorreo: 'Ten, pod kterým vás subjekt zná: tak vás dohledá, aniž by chtěl doklad totožnosti.',
    ayudaDocumento: 'Jen pokud vás subjekt nemůže identifikovat jinak. Kopii dokladu neposílejte, pokud o ni nepožádají s odůvodněním.',
    opcionales: 'Přidat číslo dokladu nebo telefon',
    opcional: '(nepovinné)',
    para: 'Komu',
    asunto: 'Předmět',
    mensaje: 'Zpráva',
    sinDpd: '[e-mail pověřence]',
    abrirCorreo: 'Otevřít v mém e-mailu',
    copiar: 'Kopírovat',
    copiarDpd: 'Kopírovat e-mail pověřence',
    copiarAsunto: 'Kopírovat předmět',
    copiarMensaje: 'Kopírovat zprávu',
    copiado: 'Zkopírováno',
    largo: 'Zpráva je pro váš e-mailový program příliš dlouhá. Při otevření text zkopírujeme: vložte ho do těla zprávy.',
    sinCorreo: 'Neotevřel se e-mail nebo je text zkrácený? Zkopírujte příjemce, předmět a zprávu a vložte je do nového e-mailu.',
    sinJs: 'Vyhledávání a formulář vyžadují JavaScript, protože dopis se připravuje ve vašem prohlížeči.',
    falta: (cosas: string[]) => `Chybí: ${cosas.join(', ').replace(/, ([^,]*)$/, ' a $1')}.`,
    faltas: {
      entidad: 'název subjektu',
      dpd: 'e-mail pověřence',
      nombre: 'vaše jméno',
      correo: 'váš e-mail',
      fechaSolicitud: 'datum vaší žádosti',
    },
    plazoVigente: (hasta: string) => `Od vaší žádosti ještě neuplynul měsíc. Počkejte do konce lhůty, pokud jste už nedostali nedostatečnou odpověď. Konec lhůty: ${hasta}.`,
    listoEnviar: 'Připraveno k odeslání.',
    listoCopiar: 'Připraveno ke zkopírování.',
    autoridad: (enlace: string) => `Zkopírujte ho a vložte do stížnosti, kterou podáváte (${enlace}). Přiložte svou žádost a doklad o jejím odeslání.`,
    autoridadGenerica: 'Zkopírujte ho a podejte u úřadu pro ochranu osobních údajů ve vaší zemi.',
    autoridadesUe: 'Seznam úřadů pro ochranu osobních údajů v EU',
    plazo: 'Na odpověď mají měsíc.',
    plazoTexto: 'Uschovejte si kopii odeslaného e-mailu: budete ji potřebovat, pokud budete podávat stížnost u úřadu.',
    imprimir: 'Vytisknout nebo uložit jako PDF',
    recordar: 'Připomenout za měsíc',
    recordarAyuda: 'Stáhne událost do vašeho kalendáře. Obsahuje jen název subjektu a odkaz na tuto stránku.',
    recordarTitulo: (entidad: string) => `Zkontrolovat odpověď na mou žádost (${entidad || 'subjekt'})`,
    recordarTexto: 'Pokud neodpověděli, pošlete upomínku nebo podejte stížnost u dozorového úřadu:',
    recordarArchivo: 'upominka-poverenec.ics',
    impresoFecha: 'Datum',
    textoEscrito: 'Text dopisu',
  },

  privacidad: {
    titulo: 'Soukromí',
    descripcion: 'Jaké údaje tento web zpracovává: žádné z těch, které napíšete.',
    h1: 'Neukládáme, co napíšete',
    entradilla:
      'Tento web je soubor statických stránek. Šablony se vyplňují ve vašem prohlížeči a neodesílají se na žádný náš server.',
    h2a: 'Co se děje s vašimi údaji',
    puntos: [
      'Tlačítko „Otevřít v mém e-mailu“ předá text vašemu e-mailovému programu. Zda ho odešlete, rozhodujete vy.',
      'Nejsou zde účty, odesílané formuláře ani databáze.',
      'Nepoužíváme cookies a nic neukládáme ve vašem prohlížeči.',
      'Nejsou zde analytické nástroje ani skripty třetích stran. Písma se načítají z tohoto webu.',
      'Vyhledávání stáhne rejstřík úniků a filtruje ho ve vašem zařízení: co napíšete, ho neopustí.',
      'Připomínka do kalendáře se vytváří ve vašem prohlížeči a obsahuje jen název subjektu a odkaz na stránku.',
    ],
    h2b: 'Co se zaznamenává',
    parrafos: [
      'Abychom vám stránky doručili a chránili je před útoky, prochází vaše IP adresa a další technické údaje požadavku přes Cloudflare, který web distribuuje, a přes náš server. Náš server je umístěn u společnosti Stackscale. Na našem serveru nevedeme záznam návštěv. Cloudflare může tyto údaje po omezenou dobu uchovávat podle svých zásad ochrany soukromí.',
      'Váš prohlížeč vám může nabídnout automatické vyplnění jména nebo e-mailu: je to jeho funkce a tyto údaje zůstávají ve vašem zařízení.',
    ],
    h2c: 'Správce a vaše práva',
    responsable: 'Správce tohoto webu:',
    derechos: [
      'Právním základem je oprávněný zájem na poskytování webu a jeho zabezpečení (čl. 6 odst. 1 písm. f) GDPR). Cloudflare je společnost ze Spojených států, takže tyto údaje mohou být zpracovávány mimo Evropský hospodářský prostor se zárukami, které GDPR vyžaduje.',
      'Svá práva na přístup, výmaz, námitku a další práva podle GDPR můžete uplatnit tak, že napíšete správci, a můžete také podat stížnost u svého úřadu pro ochranu osobních údajů. Protože neukládáme, co píšete, zpravidla nemáme údaje, které by vás identifikovaly.',
      'Stránky o únicích obsahují veřejné informace o subjektech. Pokud se v některé objeví váš osobní údaj, napište nám a prověříme to.',
      'Pokud nám napíšete, použijeme vaši e-mailovou adresu a to, co nám sdělíte, jen k odpovědi a vyřízení vaší žádosti.',
    ],
  },

  como: {
    titulo: 'Jak se po úniku dat obrátit na pověřence',
    descripcion:
      'Kdo je pověřenec pro ochranu osobních údajů, co po něm můžete po úniku žádat, kolik má času na odpověď a co dělat, když neodpoví.',
    h1: 'Jak se po úniku obrátit na pověřence',
    entradilla:
      'Pokud subjekt ztratil kontrolu nad vašimi údaji, máte právo vědět, co se s nimi stalo. Obecné nařízení o ochraně osobních údajů (GDPR) platí stejně v celé Evropské unii.',
    quien: 'Kdo je pověřenec?',
    quienTexto:
      'Pověřenec pro ochranu osobních údajů (DPO) monitoruje, jak subjekt zpracovává osobní údaje, a vyřizuje dotazy lidí, kteří uplatňují svá práva. Orgány veřejné moci a mnoho firem ho musí jmenovat a zveřejnit jeho kontaktní údaje (články 37 až 39 GDPR). Obvykle je najdete v zásadách ochrany osobních údajů.',
    que: 'O co můžete žádat',
    queLista: [
      ['Přístup', ' (čl. 15): kopii vašich údajů, k čemu je používají a komu je předávají.'],
      ['Informace o úniku', ': zda se vás týká, kterých údajů a jaká opatření byla přijata. Pokud únik představuje vysoké riziko, musí vám ho oznámit (čl. 34).'],
      ['Výmaz', ' (čl. 17): aby vaše údaje vymazali, pokud už nemají důvod je uchovávat.'],
    ],
    plazos: 'Lhůty',
    plazosTexto:
      'Subjekt musí odpovědět do jednoho měsíce. Lhůtu může prodloužit o další dva měsíce, pokud to odůvodní a oznámí vám to během prvního měsíce (čl. 12 odst. 3). Odpověď je zdarma.',
    noContesta: 'Pokud neodpoví',
    noContestaTexto:
      'Pošlete upomínku, a pokud stále neodpoví, podejte stížnost u dozorového úřadu ve vaší zemi (čl. 77). Přiložte svou žádost a doklad o jejím odeslání.',
    autoridadPais: 'Ve Španělsku je to',
    boton: 'Vyhledat subjekt',
  },

  noEncontrada: { titulo: 'Stránka nenalezena', h1: 'Tato stránka neexistuje', volver: 'Zpět na vyhledávání' },
}

export default cs
