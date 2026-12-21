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
}

export default casos
