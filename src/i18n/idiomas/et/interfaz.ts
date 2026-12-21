/** Textos de la interfaz: menús, portada, ficha, formulario… */
import type { Interfaz } from '../es/interfaz'
import plantillas, { fecha, locale } from './plantillas'

const et: Interfaz = {
  codigo: 'et',
  nombre: 'Eesti',
  locale,
  fecha,
  fechaCorta: fecha,
  numero: (n: number) => n.toLocaleString(locale),
  plantillas,

  /** Qué hace la web, en este idioma; la marca (ContactDPO) es la misma en todos. */
  descriptor: 'Küsi andmekaitseametnikult',
  saltar: 'Liigu sisu juurde',
  inicio: 'avaleht',
  idioma: 'Keel',
  nav: { escribir: 'Kirjuta andmekaitseametnikule', como: 'Kuidas see toimib', privacidad: 'Privaatsus' },
  pie: {
    lema: 'Tasuta, registreerimata ja ilma sinu kirjutatut salvestamata.',
    fuentes: 'Rikkumiste allikad',
    aviso: 'Need mallid on üksnes juhendava iseloomuga ega asenda õigusnõustamist.',
  },

  portada: {
    titulo: 'ContactDPO: uuri, mis juhtus sinu lekkinud andmetega',
    antetitulo: 'Tasuta · Registreerimata · Sinu andmed jäävad sinu kätte',
    lema: 'Küsi sellelt, kes sinu andmed lekitas, mis nendega juhtus.',
    entradilla:
      'Otsi organisatsioon, sisesta oma andmed ja me koostame kirja selle andmekaitseametnikule koos viidetega õigusaktile. Saadad selle ise, oma e-postist.',
    buscar: 'Ettevõte või asutus',
    buscarAyuda: (total: string, conBrechasEs: boolean, conBonjour: boolean) =>
      `Otsing hõlmab ${total} rikkumist meie enda allikatest, ettevõtetelt ja meediast ning allikatest ${conBrechasEs ? 'brechas.es, ' : ''}${conBonjour ? 'Bonjour la fuite, ' : ''}Have I Been Pwned ja ICO. See, mida kirjutad, ei lahku sinu brauserist.`,
    sinResultados: 'Me ei leidnud seda organisatsiooni. Võid siiski kirjutada selle andmekaitseametnikule üldise malli abil.',
    escribirSinBrecha: 'Kirjuta mis tahes organisatsioonile',
    resultados: (n: number) => (n ? `${n} ${n === 1 ? 'tulemus' : 'tulemust'}` : 'Tulemusi ei ole'),
    conDpd: 'Andmekaitseametniku e-post olemas',
    recientes: 'Viimased rikkumised',
    noEsta: 'Organisatsiooni pole loendis? Kirjuta mis tahes organisatsioonile →',
  },

  pasos: {
    titulo: 'Kuidas see toimib',
    lista: [
      { t: 'Otsi organisatsioon', d: 'Ettevõte või avalik asutus, kus rikkumine toimus või kellel on sinu andmed.' },
      { t: 'Vali ja täida', d: 'Teabenõue, andmetega tutvumine, kustutamine või meeldetuletus. Näed kirja juba kirjutamise ajal.' },
      { t: 'Saada ise', d: 'Kiri avaneb sinu e-postis, juba andmekaitseametnikule adresseerituna. Neil on vastamiseks üks kuu.' },
    ],
  },

  ficha: {
    titulo: (entidad: string) => `Rikkumine: ${entidad} – küsi andmekaitseametnikult`,
    descripcion: (entidad: string, f: string) =>
      `Mida on teada rikkumisest (${entidad}, ${fecha(f)}) ja kuidas küsida organisatsiooni andmekaitseametnikult, kas see puudutab sind.`,
    volver: 'Otsi teist organisatsiooni',
    antetitulo: 'Andmetega seotud rikkumine',
    aviso: 'Teade',
    publicada: 'Avaldatud',
    incidente: 'Rikkumise kuupäev',
    cuentas: 'Mõjutatud kontod',
    riesgo: 'Risk',
    riesgos: { 'muy-alto': 'Väga suur', alto: 'Suur', medio: 'Keskmine', bajo: 'Väike' },
    dpd: 'Andmekaitseametnik',
    dpdOk: 'E-post kontrollitud',
    dpdFuente: 'E-post brechas.es-ist',
    dpdNo: 'E-posti pole veel leitud',
    pendiente: 'Ulatus selgitamata: organisatsioon ei ole veel täpsustanud, milliseid andmeid rikkumine puudutas.',
    noVerificada: 'Have I Been Pwned ei ole saanud seda rikkumist kinnitada.',
    quePaso: 'Mis juhtus',
    datos: 'Mõjutatud andmed',
    respuesta: 'Mida organisatsioon tegi',
    consejo: 'Mida sa saad teha',
    fuentes: 'Allikad',
    fichaDe: 'Teate allikas',
    textoEn: (idioma: string) => `Tekst keeles: ${idioma}, nii nagu allikas selle avaldas.`,
    /** Fichas escritas por nosotros. */
    textoPropio: (idioma: string, revisado: string) => `Tekst keeles: ${idioma}. Selle kirjutas ContactDPO viidatud allikate põhjal. Viimati üle vaadatud: ${revisado}.`,
  },

  escribir: {
    titulo: 'Kirjuta mis tahes organisatsiooni andmekaitseametnikule',
    descripcion:
      'Mallid oma andmekaitseõiguste kasutamiseks mis tahes ettevõtte või avaliku asutuse suhtes, isegi kui seda pole meie rikkumiste registris.',
    antetitulo: 'Sinu õigused',
    entradilla:
      'Ka ilma rikkumiseta on sul õigus teada, milliseid andmeid ettevõte või avalik asutus sinu kohta töötleb ja milleks, ning paluda need kustutada.',
  },

  generador: {
    titulo: 'Koosta oma kiri',
    privacidad: 'See, mida kirjutad, ei lahku sinu brauserist: kiri avaneb sinu enda e-posti rakenduses.',
    paso1: 'Mida soovid küsida?',
    grupos: { inicial: 'Esimene taotlus', seguimiento: 'Kui nad ei ole vastanud' },
    paso2: 'Kellele kiri on?',
    paso2Autoridad: 'Kelle kohta kaebus on?',
    paso3: 'Sinu andmed',
    paso3Ayuda: 'Nende abil saab organisatsioon sind tuvastada. Neid ei salvestata kuhugi.',
    paso4: 'Kontrolli ja saada',
    obligatorio: 'kohustuslik',
    paraEnviar: 'e-postiga saatmiseks',
    campos: {
      nombre: 'Ees- ja perekonnanimi',
      correo: 'Sinu e-posti aadress',
      documento: 'Isikut tõendava dokumendi number',
      telefono: 'Telefon',
      entidad: 'Organisatsioon',
      fechaAviso: 'Rikkumisest teatamise kuupäev',
      fechaSolicitud: 'Millal saatsid oma taotluse',
    },
    ejemplos: { nombre: 'Eesnimi Perekonnanimi', correo: 'nimi@naide.ee', dpd: 'andmekaitse@ettevote.ee', documento: '', telefono: '' },
    cambiarEntidad: 'Muuda organisatsiooni',
    correoDpd: 'Andmekaitseametniku e-post',
    dpdComprobado: (enlace: string) => `Kontrollitud allikas: ${enlace}. Veendu, et see kehtib endiselt.`,
    dpdPolitica: 'organisatsiooni privaatsuspoliitika',
    dpdDeBrechas: 'Esitatud brechas.es-i teates. Kontrolli seda organisatsiooni privaatsuspoliitikast.',
    dpdAyuda: 'Leiad selle organisatsiooni veebilehe privaatsuspoliitikast. Sageli algab see sõnaga „andmekaitse“, „privacy“ või „dpo“.',
    buscarDpd: 'Otsi organisatsiooni privaatsuspoliitikat',
    buscarDpdConsulta: (entidad: string) => `${entidad} privaatsuspoliitika andmekaitseametnik`,
    otraPestana: '(avaneb uuel vahelehel)',
    errorCorreo: 'See ei paista olevat kehtiv e-posti aadress. Kontrolli, et selles oleks @ ja domeen.',
    errorDocumento: 'Täht ei vasta numbrile. Palun kontrolli.',
    ayudaCorreo: 'Kasuta aadressi, mille järgi organisatsioon sind tunneb, et sind saaks leida isikut tõendavat dokumenti küsimata.',
    ayudaDocumento: 'Ainult siis, kui organisatsioon ei saa sind muul viisil tuvastada. Ära saada isikut tõendava dokumendi koopiat, kui seda põhjendatult ei küsita.',
    opcionales: 'Lisa dokumendi number või telefon',
    opcional: '(valikuline)',
    para: 'Saaja',
    asunto: 'Teema',
    mensaje: 'Sõnum',
    sinDpd: '[andmekaitseametniku e-post]',
    abrirCorreo: 'Ava minu e-postis',
    copiar: 'Kopeeri',
    copiarDpd: 'Kopeeri andmekaitseametniku e-post',
    copiarAsunto: 'Kopeeri teema',
    copiarMensaje: 'Kopeeri sõnum',
    copiado: 'Kopeeritud',
    largo: 'Sõnum on sinu e-posti rakenduse jaoks liiga pikk. Avamisel kopeerime teksti: kleebi see kirja sisusse.',
    sinCorreo: 'Kas e-post ei avane või on tekst poolik? Kopeeri saaja, teema ja sõnum ning kleebi need uude e-kirja.',
    sinJs: 'Otsing ja vorm vajavad JavaScripti, sest kiri koostatakse sinu brauseris.',
    falta: (cosas: string[]) => `Veel puudu: ${cosas.join(', ').replace(/, ([^,]*)$/, ' ja $1')}.`,
    faltas: {
      entidad: 'organisatsiooni nimi',
      dpd: 'andmekaitseametniku e-post',
      nombre: 'sinu nimi',
      correo: 'sinu e-posti aadress',
      fechaSolicitud: 'sinu taotluse kuupäev',
    },
    plazoVigente: (hasta: string) => `Sinu taotlusest ei ole veel kuu aega möödunud. Oota tähtaja lõpuni, välja arvatud juhul, kui oled juba saanud ebapiisava vastuse. Tähtaeg: ${hasta}.`,
    listoEnviar: 'Valmis saatmiseks.',
    listoCopiar: 'Valmis kopeerimiseks.',
    autoridad: (enlace: string) => `Kopeeri see oma kaebusse, mille esitad sellele asutusele: ${enlace}. Lisa oma taotlus ja tõend selle saatmise kohta.`,
    autoridadGenerica: 'Kopeeri see ja esita oma riigi andmekaitseasutusele.',
    autoridadesUe: 'ELi andmekaitseasutuste loetelu',
    plazo: 'Neil on vastamiseks üks kuu.',
    plazoTexto: 'Hoia saadetud e-kirjast koopia alles: seda on vaja, kui pead esitama kaebuse järelevalveasutusele.',
    imprimir: 'Prindi või salvesta PDF-ina',
    recordar: 'Tuleta mulle kuu aja pärast meelde',
    recordarAyuda: 'Laadib alla sündmuse sinu kalendri jaoks. See sisaldab ainult organisatsiooni nime ja selle lehe linki.',
    recordarTitulo: (entidad: string) => `Kontrolli, kas ${entidad || 'organisatsioon'} on minu taotlusele vastanud`,
    recordarTexto: 'Kui vastust ei ole tulnud, saada meeldetuletus või esita kaebus järelevalveasutusele:',
    recordarArchivo: 'meeldetuletus-andmekaitseametnik.ics',
    impresoFecha: 'Kuupäev',
    textoEscrito: 'Kirja tekst',
  },

  privacidad: {
    titulo: 'Privaatsus',
    descripcion: 'Milliseid andmeid see veebisait töötleb: mitte midagi sellest, mida sa kirjutad.',
    h1: 'Me ei salvesta seda, mida sa kirjutad',
    entradilla:
      'See veebisait koosneb staatilistest lehtedest. Mallid täidetakse sinu brauseris ja neid ei saadeta kunagi ühelegi meie serverile.',
    h2a: 'Mis juhtub sinu andmetega',
    puntos: [
      'Nupp „Ava minu e-postis“ annab teksti edasi sinu enda e-posti rakendusele. Sina otsustad, kas selle saadad.',
      'Kontosid, saadetavaid vorme ega andmebaasi ei ole.',
      'Me ei kasuta küpsiseid ega salvesta midagi sinu brauserisse.',
      'Analüütikat ega kolmandate osapoolte skripte ei ole. Fondid laaditakse sellelt veebisaidilt.',
      'Otsing laadib alla rikkumiste indeksi ja filtreerib seda sinu seadmes: see, mida kirjutad, sealt ei lahku.',
      'Kalendri meeldetuletus luuakse sinu brauseris ja see sisaldab ainult organisatsiooni nime ja lehe linki.',
    ],
    h2b: 'Mida logitakse',
    parrafos: [
      'Lehtede edastamiseks ja rünnete eest kaitsmiseks liiguvad sinu IP-aadress ja muud päringu tehnilised andmed läbi Cloudflare’i, mis veebisaiti levitab, ja läbi meie serveri. Meie server on majutatud Stackscale’is. Oma serveris me külastuste logi ei pea. Cloudflare võib neid andmeid piiratud aja jooksul säilitada oma privaatsuspoliitika kohaselt.',
      'Sinu brauser võib pakkuda sinu nime või e-posti aadressi automaatset täitmist: see on brauseri funktsioon ja andmed jäävad sinu seadmesse.',
    ],
    h2c: 'Vastutav töötleja ja sinu õigused',
    responsable: 'Selle veebisaidi vastutav töötleja:',
    derechos: [
      'Õiguslik alus on õigustatud huvi veebisaiti pakkuda ja turvalisena hoida (IKÜM artikli 6 lõike 1 punkt f). Cloudflare on Ameerika Ühendriikide ettevõte, seega võidakse neid andmeid töödelda väljaspool Euroopa Majanduspiirkonda IKÜM-i nõutavate kaitsemeetmetega.',
      'Oma õigust andmetega tutvuda, neid kustutada lasta, töötlemisele vastu vaielda ja muid IKÜM-i kohaseid õigusi saad kasutada, kirjutades vastutavale töötlejale. Samuti võid esitada kaebuse oma andmekaitseasutusele. Kuna me ei salvesta seda, mida kirjutad, ei ole meil tavaliselt andmeid, mis sind tuvastaksid.',
      'Rikkumiste lehed sisaldavad avalikku teavet organisatsioonide kohta. Kui mõnel neist on sinu isikuandmeid, kirjuta meile ja me vaatame selle üle.',
      'Kui meile kirjutad, kasutame sinu e-posti aadressi ja edastatud teavet ainult sulle vastamiseks ja sinu pöördumise lahendamiseks.',
    ],
  },

  como: {
    titulo: 'Kuidas küsida andmekaitseametnikult andmetega seotud rikkumise kohta',
    descripcion:
      'Kes on andmekaitseametnik, mida saad pärast rikkumist küsida, kui kiiresti peavad nad vastama ja mida teha, kui vastust ei tule.',
    h1: 'Kuidas küsida andmekaitseametnikult pärast rikkumist',
    entradilla:
      'Kui organisatsioon on kaotanud kontrolli sinu andmete üle, on sul õigus teada, mis nendega juhtus. Isikuandmete kaitse üldmäärust (IKÜM) kohaldatakse kogu Euroopa Liidus ühtemoodi.',
    quien: 'Kes on andmekaitseametnik?',
    quienTexto:
      'Andmekaitseametnik jälgib, kuidas organisatsioon isikuandmeid töötleb, ja tegeleb oma õigusi kasutavate inimeste taotlustega. Avalik-õiguslikud asutused ja paljud ettevõtted peavad andmekaitseametniku määrama ja avaldama tema kontaktandmed (IKÜM artiklid 37–39). Tavaliselt leiad need privaatsuspoliitikast.',
    que: 'Mida saad taotleda',
    queLista: [
      ['Andmetega tutvumine', ' (art 15): koopia sinu andmetest, milleks neid kasutatakse ja kellega neid jagatakse.'],
      ['Teave rikkumise kohta', ': kas see puudutab sind, milliseid andmeid ja milliseid meetmeid on võetud. Kui rikkumine toob kaasa suure riski, peavad nad sind sellest teavitama (art 34).'],
      ['Kustutamine', ' (art 17): sinu andmete kustutamine, kui organisatsioonil pole enam põhjust neid säilitada.'],
    ],
    plazos: 'Tähtajad',
    plazosTexto:
      'Organisatsioon peab vastama ühe kuu jooksul. Ta võib tähtaega pikendada veel kahe kuu võrra, kui ta seda põhjendab ja teavitab sind sellest esimese kuu jooksul (art 12 lg 3). Vastamine on tasuta.',
    noContesta: 'Kui nad ei vasta',
    noContestaTexto:
      'Saada meeldetuletus ja kui vastust ikka ei tule, esita kaebus oma riigi järelevalveasutusele (art 77). Lisa oma taotlus ja tõend selle saatmise kohta.',
    autoridadPais: 'Hispaanias on selleks',
    boton: 'Otsi organisatsiooni',
  },

  noEncontrada: { titulo: 'Lehte ei leitud', h1: 'Seda lehte ei ole olemas', volver: 'Tagasi otsingusse' },
}

export default et
