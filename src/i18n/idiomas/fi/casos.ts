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
  queHacer: {
    titulo: 'Mitä tehdä kunkin tiedon kohdalla',
    lema: 'Merkitse ilmoituksessa mainitut tiedot, niin näet, mitä tehdä ensin. Emme tallenna valintojasi.',
    pregunta: 'Mitä tietojasi on vuotanut?',
    despues: 'Haluatko kysyä organisaatiolta? Etsi se ja katso, kannattaako sille jo kirjoittaa.',
    datos: {
      clave: { nombre: 'Salasana', primero: 'Vaihda se kyseisessä palvelussa ja kaikkialla muualla, missä käytät sitä.', luego: 'Ota sitten käyttöön kaksivaiheinen tunnistus.' },
      tarjeta: { nombre: 'Pankkikortti', primero: 'Ilmoita pankillesi ja kysy, pitäisikö kortti sulkea.', luego: 'Tarkista veloitukset ja reklamoi tuntemattomista mahdollisimman pian.' },
      banco: { nombre: 'Pankkitili', primero: 'Ilmoita pankillesi, että tilinumerosi on vuotanut, ja tarkista tapahtumat.', luego: 'Reklamoi pankille niistä, joita et ole hyväksynyt.' },
      documento: { nombre: 'Henkilöllisyystodistus tai henkilötunnus', primero: 'Tarkkaile nimissäsi tehtyjä sopimuksia tai lainoja, joita et ole hakenut.', luego: 'Jos asiakirjasta on vuotanut kopio, kysy poliisilta, pitäisikö siitä ilmoittaa ja uusia asiakirja. Jos joku käyttää henkilöllisyyttäsi, tee rikosilmoitus.' },
      salud: { nombre: 'Terveystiedot', primero: 'Suhtaudu epäillen jokaiseen, joka mainitsee ne pyytääkseen rahaa tai lisätietoja.', luego: 'Vaikka hän tietäisi todellisia yksityiskohtia, kyse voi olla huijauksesta.' },
      contacto: { nombre: 'Puhelin, sähköposti tai osoite', primero: 'Suhtaudu epäillen puheluihin ja viesteihin, joissa tapaukseen vedoten pyydetään salasanoja tai maksuja.', luego: 'Siirry viralliselle sivustolle itse, älä sinulle lähetetyn linkin kautta.' },
    },
  },
  baja: {
    titulo: 'Etkö ole enää asiakas?',
    texto: 'Voit pyytää poistamaan sinua koskevat tiedot, joita ei enää tarvita. Silloin menetettävää on vähemmän, jos sama toistuu.',
    retener: 'Lain vaatimat tiedot, kuten laskut, saa säilyttää, mutta sinulle on kerrottava, mitä ja miksi.',
    bloqueo: 'Espanjassa lain nojalla säilytettävät tiedot, kuten laskut, on lukittava, jottei niitä käytetä muihin tarkoituksiin.',
    cliente: 'Jos olet yhä asiakas, sinun on ensin lopetettava tili tai sopimus.',
    consejo: 'Kirjoita siitä sähköpostiosoitteesta, jolla sinut tunnetaan, äläkä liitä henkilöllisyystodistusta, ellei sitä pyydetä perustellusti.',
    modelo: '{x}: virallinen malli',
    web: '{x}: virallinen sivusto',
  },
  correccion: {
    titulo: 'Onko tällä sivulla virhe?',
    texto: 'Voit kirjoittaa meille, mutta päivitämme sivut sen perusteella, mitä asianomainen organisaatio julkaisee, tietovuotoja seuraavista sivustoista ja tiedotusvälineistä. Jos toimintatapamme muuttuu, kerromme siitä täällä.',
    entidad: 'Jos edustat organisaatiota, hyödyllisintä on julkaista tiedote: linkitämme sen muiden lähteiden rinnalle.',
    escribir: 'Kirjoita ContactDPO:lle',
    asunto: 'Sivu: {x}',
  },
}

export default casos
