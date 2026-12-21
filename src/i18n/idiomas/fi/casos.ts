import type { Casos } from '../es/casos'

const casos: Casos = {
  proveedores: {
    titulo: 'Hyökkäyksen kohteeksi joutuneet toimittajat',
    lema: 'Joskus hyökkäys ei kohdistu tuntemaasi yritykseen vaan toiseen, joka työskentelee sille.',
    de: 'Tietovuodot toimittajan {x} kautta',
    texto: 'Jos olet asioinut jonkin näistä organisaatioista kanssa, tietosi ovat voineet vuotaa toimittajan {x} järjestelmistä, vaikka nimi ei olisi sinulle tuttu. Hyökkäyksiä voi olla useampi kuin yksi.',
    quien: 'Kenelle kirjoittaa? Yleensä organisaatiolle, jonka kanssa asioit: se hankki palvelun, ja sen kuuluu vastata sinulle.',
    ficha: 'Sivu: {x}',
    otros: 'Muut toimittajat',
  },
  estados: {
    estado: 'Tila',
    confirmada: 'Vahvistettu',
    pendiente: 'Vahvistamatta',
    anunciada: 'Hyökkääjän väittämä',
    todos: 'Kaikki tilat',
    nota: '”Vahvistettu” tarkoittaa, että asiasta kertoo organisaatio, viranomainen, lehdistö tai alkuperäinen rekisteri. ”Hyökkääjän väittämä” tarkoittaa, ettei organisaatio ole vahvistanut sitä.',
  },
  consulta: {
    titulo: 'Kannattaako jo kirjoittaa?',
    ayuda: 'Kolme kysymystä avuksesi. Emme tallenna vastauksiasi.',
    p1: 'Oletko tai oletko ollut organisaation asiakas, käyttäjä tai työntekijä?',
    p2: 'Onko se ilmoittanut sinulle tai vahvistanut, mitä tietoja asia koskee?',
    p3: 'Oletko jo kirjoittanut sille?',
    si: 'Kyllä',
    no: 'Ei',
    inicio: 'Vastaa, niin ehdotamme seuraavaa vaihetta. Päätös on sinun.',
    ajeno: 'Jos et ole koskaan ollut tekemisissä organisaation kanssa, asia ei ehkä koske sinua. Jos olet saanut ilmoituksen, tarkista ensin, että se on aito.',
    puedes: 'Voit kysyä, koskeeko asia sinua ja mitä tietojasi. Lue kirje huolellisesti ennen lähettämistä.',
    escrito: 'Jos kuukausi on kulunut ilman vastausta, voit lähettää muistutuksen tai kääntyä tietosuojaviranomaisen puoleen.',
  },
}

export default casos
