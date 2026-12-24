import type { Guias } from '../es/guias'

const guias: Guias = {
  guias: {
    titulo: 'Oppaat',
    lema: 'Lyhyitä vastauksia siihen, mikä tietovuodon jälkeen huolettaa eniten.',
    todas: 'Kaikki oppaat',
    otras: 'Muita oppaita',
    fuentes: 'Mihin tiedot perustuvat',
    lista: {
      documento: {
        ruta: 'henkiloasiakirjani-on-vuotanut',
        titulo: 'Henkilöasiakirjani on vuotanut: mitä teen?',
        lema: 'Asiakirjan kopiolla on helpompi esiintyä sinuna kuin pelkällä numerolla. Näitä kannattaa seurata.',
        partes: [
          { t: 'Selvitä, mitä vuoti', p: ['Kysy organisaatiolta, vuotiko vain numero vai myös kuva tai kopio asiakirjasta.'] },
          { t: 'Seuraa, mitä nimissäsi tehdään', p: ['Tarkista tilisi ja suhtaudu varauksella kirjeisiin, laskuihin tai maksuvaatimuksiin, joita et tunnista.', 'Pyydä maasi luottotietorekistereiltä tiedot, joita niillä on sinusta. Ensimmäinen kopio on maksuton.'] },
          { t: 'Jos joku on jo käyttänyt henkilöllisyyttäsi', p: ['Tee rikosilmoitus poliisille ja säilytä siitä kopio.', 'Lähetä se yritykselle, jonka kanssa nimissäsi on tehty sopimus, ja pyydä perumaan sopimus ja poistamaan velka.'] },
          { t: 'Milloin se kannattaa uusia', p: ['Jos kopio on vuotanut, kysy poliisilta tai asiakirjan myöntäjältä, pitääkö se uusia. Joissakin maissa numero ei vaihdu.'] },
        ],
      },
      banco: {
        ruta: 'heilla-on-tilinumeroni',
        titulo: 'Heillä on tilinumeroni: mitä he voivat tehdä?',
        lema: 'He voivat yrittää veloittaa tiliäsi suoraveloituksella tai esiintyä pankkinasi.',
        partes: [
          { t: 'Ensimmäiseksi', p: ['Ilmoita pankillesi ja tarkista tilitapahtumat usein, myös pienet.', 'Kysy, voitko rajata, mitkä yritykset saavat käyttää suoraveloitusta.'] },
          { t: 'Jos näet veloituksen, jota et ole hyväksynyt', p: ['Ilmoita siitä pankille heti, kun näet sen: määräaika on enintään kolmetoista kuukautta.', 'Pankin on palautettava rahat viimeistään seuraavan työpäivän loppuun mennessä. Se saa viivyttää palautusta vain, jos sillä on syytä epäillä, että olet itse tehnyt petoksen.', 'Hyväksymäsi euromääräisen suoraveloituksen voi palauttaa kahdeksan viikon ajan. Kysy muista valuutoista pankistasi.'] },
          { t: 'Varo ”pankin” puhelua', p: ['Se, jolla on nimesi ja tilinumerosi, voi väittää soittavansa pankistasi. Älä anna koodeja tai salasanoja äläkä siirrä rahaa ”turvatilille”.', 'Katkaise puhelu ja soita itse kortissasi olevaan numeroon.'] },
        ],
      },
      clave: {
        ruta: 'salasanani-on-vuotanut',
        titulo: 'Salasanani on vuotanut: mitkä vaihdan ensin?',
        lema: 'Vaarassa ei ole vain vuodon kohteena ollut tili vaan kaikki, joissa on sama salasana.',
        partes: [
          { t: 'Vaihda ensin nämä', p: ['Vuodon kohteena olleen palvelun ja sähköpostisi salasana, sillä sähköpostilla palautetaan muut.', 'Sitten pankki, kaupat, joihin korttisi on tallennettu, ja sosiaalinen media, jos käytit samaa tai samankaltaista salasanaa.'] },
          { t: 'Poista ne, jotka ovat jo päässeet sisään', p: ['Kirjaudu ulos muilta laitteilta. Tarkista sähköpostista, ettei kukaan ole muuttanut palautustietoja tai lisännyt edelleenlähetystä.'] },
          { t: 'Vaikka se olisi ollut salattu', p: ['Salattuja salasanoja voidaan joskus murtaa, varsinkin lyhyitä tai yleisiä. Vaihda se silti.'] },
          { t: 'Ota käyttöön kaksivaiheinen vahvistus', p: ['Silloin salasanasi haltijalta puuttuu toinen vaihe. Se löytyy yleensä tilin turvallisuusasetuksista.'] },
          { t: 'Jokaiselle sivustolle oma', p: ['Salasanojen hallintaohjelma luo ja muistaa ne puolestasi.'] },
        ],
      },
      mensajes: {
        ruta: 'tunnista-vaarennetty-viesti',
        titulo: 'Tunnista väärennetty viesti tietovuodon jälkeen',
        lema: 'Oikeiden tietojesi avulla huijaus näyttää paljon uskottavammalta.',
        partes: [
          { t: 'Varoitusmerkit', p: ['Se hoputtaa tai pelottelee.', 'Se pyytää salasanaa, koodia tai maksua.', 'Se haluaa sinun avaavan linkin tai asentavan jotain.', 'Se käyttää tietojasi näyttääkseen luotettavalta. Se, että joku tuntee ne, ei todista, kuka hän on.'] },
          { t: 'Näin tarkistat', p: ['Älä vastaa äläkä käytä linkkiä. Mene itse viralliselle sivustolle tai soita numeroon, jonka jo tunnet.', 'Organisaatio voi oikeasti ilmoittaa sinulle sähköpostilla, mutta se ei tarvitse siihen salasanaasi.'] },
          { t: 'Jos olet jo klikannut tai antanut tietoja', p: ['Jos asensit jotain, irrota laite verkosta, älä kirjaudu sillä tileillesi ja pyydä apua.', 'Jos annoit korttitietosi tai koodin, soita heti pankkiisi.', 'Jos kirjoitit salasanan, vaihda se kaikkialla, missä käytät sitä, luotettavalta laitteelta.', 'Säilytä viesti ja ilmoita siitä.'] },
        ],
      },
      preguntar: {
        ruta: 'kysy-yritykselta-tiedoistasi',
        titulo: 'Näin kysyt yritykseltä tiedoistasi',
        lema: 'Sinulla on oikeus tietää, mitä tietoja sillä on sinusta, ja sen on ilmoitettava sinulle, jos vuodosta aiheutuu sinulle suuri riski. Kysyminen on maksutonta.',
        partes: [
          { t: 'Kenelle kirjoitat', p: ['Tietosuojavastaavalle, jos organisaatiolla on sellainen. Sähköpostiosoite on yleensä tietosuojaselosteessa. Jos et löydä sitä, kirjoita asiakaspalveluun.'] },
          { t: 'Mitä voit pyytää', p: ['Koskeeko vuoto tietojasi ja mitä niistä.', 'Mitä on tapahtunut, mistä lähtien ja mitä asian korjaamiseksi on tehty.', 'Kopion tiedoista, joita heillä on sinusta, ja tiedon siitä, kenelle ne on annettu.'] },
          { t: 'Näin teet sen', p: ['Kirjoita sähköpostista, josta sinut tunnetaan, ja säilytä kopio. Älä lähetä henkilöasiakirjaasi, ellei sitä pyydetä perustellusti.'] },
          { t: 'Paljonko heillä on aikaa', p: ['Kuukausi. Monimutkaisessa tapauksessa he voivat jatkaa sitä kahdella, mutta siitä on ilmoitettava ensimmäisen kuukauden aikana.', 'Jos he eivät vastaa tai vastaus ei vakuuta, voit tehdä valituksen tietosuojaviranomaiselle.'] },
        ],
      },
      dinero: {
        ruta: 'minulta-vaaditaan-rahaa-tai-tarjotaan-korvausta',
        titulo: 'Minulta vaaditaan rahaa tai tarjotaan korvausta',
        lema: 'Tietovuodon jälkeen kumpikin on mahdollista. Ole varovainen: usein kyse on huijauksesta.',
        partes: [
          { t: 'Jos uhataan julkaista tietosi', p: ['Älä maksa äläkä vastaa: maksu ei takaa tietojen poistamista ja voi johtaa uusiin vaatimuksiin.', 'Säilytä viestit ja tee rikosilmoitus.'] },
          { t: 'Jos sinulle tarjotaan korvausta', p: ['Ole varovainen, jos et ole pyytänyt sitä, jos mukana on linkki tai jos pyydetään salasanaa tai ennakkomaksua.', 'Tarkista asia organisaation viralliselta sivustolta käyttämättä viestin linkkiä.'] },
          { t: 'Milloin korvausta voi oikeasti vaatia', p: ['Tietosuojalainsäädäntö antaa oikeuden korvaukseen, jos organisaatio on rikkonut sitä ja siitä on aiheutunut sinulle vahinkoa, taloudellista tai aineetonta.', 'Pelkkä vuoto ei riitä: vahinko on osoitettava. Perusteltu pelko tietojesi väärinkäytöstä voidaan ottaa huomioon.', 'Korvausta vaaditaan organisaatiolta tai tuomioistuimessa. Tietosuojaviranomainen voi määrätä seuraamuksia, mutta ei yleensä myönnä korvauksia. Säilytä laskut, rikosilmoitukset ja viestit ja kysy ensin neuvoa juristilta tai kuluttajajärjestöltä.'] },
        ],
      },
    },
  },
  meses: {
    titulo: 'Kuukausi lukuina',
    lema: 'Yhteenveto jokaisesta kuukaudesta keräämiemme tapausten pohjalta.',
    casos: 'Kuukauden tapaukset',
    anterior: 'Edellinen kuukausi: {x}',
    destacados: 'Suurimman riskin tapaukset',
    nota: 'Luvut voivat hieman muuttua, jos kuukauden tapauksia tulee ilmi myöhemmin.',
    base: 'Tämän kuukauden tapaukset, joissa tietojen tyyppi on tiedossa: {x}.',
    otros: 'Muut kuukaudet',
  },
}

export default guias
