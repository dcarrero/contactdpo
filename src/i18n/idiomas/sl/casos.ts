import type { Casos } from '../es/casos'

const casos: Casos = {
  proveedores: {
    titulo: 'Napadeni dobavitelji',
    lema: 'Včasih napad ni usmerjen v podjetje, ki ga poznate, temveč v drugo, ki dela zanj.',
    de: 'Prizadete organizacije: {x}',
    texto: 'Če ste imeli opravka s katero od teh organizacij, so vaši podatki morda ušli iz sistemov dobavitelja {x}, tudi če vam to ime nič ne pove. Lahko gre za več kot en napad.',
    quien: 'Komu pisati? Običajno organizaciji, s katero ste imeli opravka: ona je najela storitev in ona vam mora odgovoriti.',
    ficha: 'Stran: {x}',
    otros: 'Drugi dobavitelji',
  },
  estados: {
    estado: 'Stanje',
    confirmada: 'Potrjeno',
    pendiente: 'Še nepotrjeno',
    anunciada: 'Po navedbah napadalca',
    todos: 'Vsa stanja',
    nota: '»Potrjeno« pomeni, da o tem poroča organizacija, organ, tisk ali izvorni register. »Po navedbah napadalca« pomeni, da organizacija tega ni potrdila.',
  },
  consulta: {
    titulo: 'Ali je smiselno pisati že zdaj?',
    ayuda: 'Tri vprašanja za usmeritev. Vaših odgovorov ne shranjujemo.',
    p1: 'Ste ali ste bili stranka, uporabnik ali zaposleni v tej organizaciji?',
    p2: 'Vas je obvestila ali potrdila, kateri podatki so prizadeti?',
    p3: 'Ste ji že pisali?',
    si: 'Da',
    no: 'Ne',
    inicio: 'Odgovorite in predlagali bomo naslednji korak. Odločitev je vaša.',
    ajeno: 'Če z organizacijo nikoli niste imeli stika, vas to morda ne zadeva. Če ste prejeli obvestilo, najprej preverite, ali je pristno.',
    puedes: 'Vprašate jo lahko, ali ste prizadeti in za katere podatke gre. Pred pošiljanjem dopis natančno preberite.',
    escrito: 'Če je minil mesec brez odgovora, lahko pošljete opomnik ali se obrnete na organ za varstvo podatkov.',
  },
  queHacer: {
    titulo: 'Kaj storiti pri posamezni vrsti podatkov',
    lema: 'Označite podatke, navedene v obvestilu, in videli boste, kaj storiti najprej. Vaše izbire ne shranjujemo.',
    pregunta: 'Kateri vaši podatki so ušli?',
    despues: 'Želite vprašati organizacijo? Poiščite jo in preverite, ali je smiselno pisati že zdaj.',
    datos: {
      clave: { nombre: 'Geslo', primero: 'Spremenite ga v tej storitvi in povsod drugje, kjer ga uporabljate.', luego: 'Nato vklopite preverjanje v dveh korakih.' },
      tarjeta: { nombre: 'Bančna kartica', primero: 'Obvestite banko in vprašajte, ali je treba kartico blokirati.', luego: 'Preverite bremenitve in tiste, ki jih ne prepoznate, čim prej reklamirajte.' },
      banco: { nombre: 'Bančni račun', primero: 'Obvestite banko, da je ušla številka vašega računa, in preverite promet.', luego: 'Tiste, ki jih niste odobrili, reklamirajte pri banki.' },
      documento: { nombre: 'Osebni dokument ali EMŠO', primero: 'Bodite pozorni na pogodbe ali posojila na vaše ime, za katera niste zaprosili.', luego: 'Če je ušla kopija, vprašajte policijo, ali morate to prijaviti in dokument zamenjati. Če nekdo uporablja vašo identiteto, to prijavite policiji.' },
      salud: { nombre: 'Zdravstveni podatki', primero: 'Ne zaupajte nikomur, ki jih omenja, da bi dobil denar ali dodatne podatke.', luego: 'Tudi če pozna resnične podrobnosti, gre lahko za prevaro.' },
      contacto: { nombre: 'Telefon, e-pošta ali naslov', primero: 'Ne zaupajte klicem in sporočilom, ki omenjajo primer in zahtevajo gesla ali plačila.', luego: 'Uradno spletno mesto odprite sami, ne prek poslane povezave.' },
    },
  },
}

export default casos
