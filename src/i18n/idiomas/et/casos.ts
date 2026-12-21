import type { Casos } from '../es/casos'

const casos: Casos = {
  proveedores: {
    titulo: 'Rünnatud teenusepakkujad',
    lema: 'Mõnikord ei tabanud rünnak ettevõtet, mida tead, vaid teist, kes tema heaks töötab.',
    de: 'Puudutatud organisatsioonid: {x}',
    texto: 'Kui oled mõne sellise organisatsiooniga kokku puutunud, võisid sinu andmed lekkida teenusepakkuja {x} süsteemidest, isegi kui see nimi sulle midagi ei ütle. Tegu võib olla rohkem kui ühe rünnakuga.',
    quien: 'Kellele kirjutada? Tavaliselt organisatsioonile, kellega kokku puutusid: tema tellis teenuse ja tema peaks sulle vastama.',
    ficha: 'Leht: {x}',
    otros: 'Teised teenusepakkujad',
  },
  estados: {
    estado: 'Olek',
    confirmada: 'Kinnitatud',
    pendiente: 'Kinnitamata',
    anunciada: 'Ründaja väide',
    todos: 'Kõik olekud',
    nota: '„Kinnitatud“ tähendab, et sellest teatab organisatsioon, ametiasutus, ajakirjandus või algne register. „Ründaja väide“ tähendab, et organisatsioon ei ole seda kinnitanud.',
  },
  consulta: {
    titulo: 'Kas on mõtet juba kirjutada?',
    ayuda: 'Kolm küsimust, mis aitavad otsustada. Me ei salvesta sinu vastuseid.',
    p1: 'Kas oled või oled olnud selle organisatsiooni klient, kasutaja või töötaja?',
    p2: 'Kas ta on sind teavitanud või kinnitanud, milliseid andmeid see puudutab?',
    p3: 'Kas oled talle juba kirjutanud?',
    si: 'Jah',
    no: 'Ei',
    inicio: 'Vasta ja pakume välja järgmise sammu. Otsus on sinu.',
    ajeno: 'Kui sul pole selle organisatsiooniga kunagi sidet olnud, ei pruugi see sind puudutada. Kui oled saanud teate, kontrolli kõigepealt, kas see on ehtne.',
    puedes: 'Võid küsida, kas see puudutab sind ja milliseid andmeid. Loe kiri enne saatmist hoolikalt läbi.',
    escrito: 'Kui kuu aega on vastuseta möödunud, võid saata meeldetuletuse või pöörduda andmekaitseasutuse poole.',
  },
}

export default casos
