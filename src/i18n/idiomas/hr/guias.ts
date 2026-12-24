import type { Guias } from '../es/guias'

const guias: Guias = {
  guias: {
    titulo: 'Vodiči',
    lema: 'Kratki odgovori na ono što nakon curenja podataka najviše brine.',
    todas: 'Svi vodiči',
    otras: 'Drugi vodiči',
    fuentes: 'Na čemu se temeljimo',
    lista: {
      documento: {
        ruta: 'procurila-je-moja-osobna-isprava',
        titulo: 'Procurila je moja osobna isprava: što učiniti',
        lema: 'S kopijom isprave lakše se predstaviti kao vi nego samo s brojem. Evo na što treba paziti.',
        partes: [
          { t: 'Saznajte što je procurilo', p: ['Pitajte organizaciju je li procurio samo broj ili i fotografija odnosno kopija isprave.'] },
          { t: 'Pratite što se radi u vaše ime', p: ['Provjeravajte svoje račune i budite oprezni s pismima, računima ili opomenama koje ne prepoznajete.', 'Zatražite od kreditnih registara i registara dužnika u svojoj zemlji podatke koje imaju o vama. Prva je kopija besplatna.'] },
          { t: 'Ako je netko već iskoristio vaš identitet', p: ['Prijavite to policiji i sačuvajte kopiju prijave.', 'Pošaljite je tvrtki kod koje je nešto ugovoreno u vaše ime i zatražite poništenje i brisanje duga.'] },
          { t: 'Kada je zamijeniti', p: ['Ako je procurila kopija, pitajte policiju ili ured koji izdaje ispravu trebate li je zamijeniti. U nekim se zemljama broj zamjenom ne mijenja.'] },
        ],
      },
      banco: {
        ruta: 'imaju-moj-broj-racuna',
        titulo: 'Imaju moj broj računa: što mogu učiniti',
        lema: 'Mogu pokušati naplatiti izravnim terećenjem ili se predstaviti kao vaša banka.',
        partes: [
          { t: 'Najprije', p: ['Obavijestite banku i često provjeravajte promet, i male iznose.', 'Pitajte možete li ograničiti koje tvrtke smiju naplaćivati izravnim terećenjem.'] },
          { t: 'Ako vidite terećenje koje niste odobrili', p: ['Prijavite ga banci čim ga vidite: najdulji je rok trinaest mjeseci.', 'Banka vam mora vratiti novac najkasnije do kraja sljedećeg radnog dana. Može odgoditi povrat samo ako ima razloga sumnjati da ste prijevaru počinili vi.', 'Izravno terećenje u eurima koje ste odobrili može se vratiti u roku od osam tjedana. Za druge valute pitajte banku.'] },
          { t: 'Oprez s pozivom iz „banke”', p: ['Tko ima vaše ime i broj računa može se pretvarati da zove iz vaše banke. Ne dajte kodove ni lozinke i ne prebacujte novac na „siguran račun”.', 'Prekinite i sami nazovite broj naveden na svojoj kartici.'] },
        ],
      },
      clave: {
        ruta: 'procurila-je-moja-lozinka',
        titulo: 'Procurila je moja lozinka: koje promijeniti najprije',
        lema: 'Nije ugrožen samo pogođeni račun, nego i svi s istom lozinkom.',
        partes: [
          { t: 'Najprije promijenite ove', p: ['Lozinku pogođene usluge i svoje e-pošte, jer se preko nje obnavljaju ostale.', 'Zatim banku, trgovine sa spremljenom karticom i društvene mreže, ako ste koristili istu ili sličnu lozinku.'] },
          { t: 'Izbacite onoga tko je već ušao', p: ['Odjavite se s drugih uređaja. U e-pošti provjerite je li tko promijenio podatke za oporavak ili dodao prosljeđivanje.'] },
          { t: 'Čak i ako je bila šifrirana', p: ['Šifrirane se lozinke ponekad mogu probiti, osobito kratke ili česte. Ipak je promijenite.'] },
          { t: 'Uključite potvrdu u dva koraka', p: ['Tako će onome tko ima vašu lozinku nedostajati drugi korak. Obično je u sigurnosnim postavkama računa.'] },
          { t: 'Druga za svaku stranicu', p: ['Upravitelj lozinki stvara ih i pamti umjesto vas.'] },
        ],
      },
      mensajes: {
        ruta: 'kako-prepoznati-laznu-poruku',
        titulo: 'Kako prepoznati lažnu poruku nakon curenja podataka',
        lema: 'S vašim stvarnim podacima prijevara izgleda mnogo uvjerljivije.',
        partes: [
          { t: 'Znakovi upozorenja', p: ['Požuruje vas ili plaši.', 'Traži lozinku, kod ili plaćanje.', 'Želi da otvorite poveznicu ili nešto instalirate.', 'Koristi vaše podatke da djeluje pouzdano. To što ih netko zna ne dokazuje tko je.'] },
          { t: 'Kako provjeriti', p: ['Ne odgovarajte i ne koristite poveznicu. Sami otvorite službenu stranicu ili nazovite broj koji već znate.', 'Organizacija vas doista može obavijestiti e-poštom, ali za to joj ne treba vaša lozinka.'] },
          { t: 'Ako ste već kliknuli ili dali podatke', p: ['Ako ste nešto instalirali, isključite uređaj s interneta, ne prijavljujte se s njega na svoje račune i potražite pomoć.', 'Ako ste dali podatke o kartici ili kod, odmah nazovite banku.', 'Ako ste upisali lozinku, promijenite je svugdje gdje je koristite, s uređaja kojem vjerujete.', 'Sačuvajte poruku i prijavite je.'] },
        ],
      },
      preguntar: {
        ruta: 'kako-pitati-tvrtku-za-svoje-podatke',
        titulo: 'Kako pitati tvrtku za svoje podatke',
        lema: 'Imate pravo znati koje podatke ima o vama, a mora vas obavijestiti ako povreda za vas znači visok rizik. Upit je besplatan.',
        partes: [
          { t: 'Kome pisati', p: ['Službeniku za zaštitu podataka, ako ga organizacija ima. E-adresa je obično u politici privatnosti. Ako je ne nađete, pišite službi za korisnike.'] },
          { t: 'Što zatražiti', p: ['Jesu li vaši podaci pogođeni i koji.', 'Što se dogodilo, otkad i što su učinili da to isprave.', 'Kopiju podataka koje imaju o vama i s kim su ih podijelili.'] },
          { t: 'Kako to učiniti', p: ['Pišite s e-adrese po kojoj vas poznaju i sačuvajte kopiju. Ne šaljite osobnu ispravu ako je ne zatraže uz obrazloženje.'] },
          { t: 'Koliko vremena imaju', p: ['Mjesec dana. Mogu ga produljiti za još dva ako je slučaj složen, ali vas moraju obavijestiti u prvom mjesecu.', 'Ako ne odgovore ili vas odgovor ne uvjeri, možete podnijeti pritužbu tijelu za zaštitu podataka.'] },
        ],
      },
      dinero: {
        ruta: 'traze-mi-novac-ili-mi-nude-odstetu',
        titulo: 'Traže mi novac ili mi nude odštetu',
        lema: 'Nakon curenja podataka može se dogoditi oboje. Budite oprezni: često je riječ o prijevari.',
        partes: [
          { t: 'Ako prijete objavom vaših podataka', p: ['Ne plaćajte i ne odgovarajte: plaćanje ne jamči da će ih izbrisati i može donijeti nove zahtjeve.', 'Sačuvajte poruke i prijavite to policiji.'] },
          { t: 'Ako vam nude odštetu', p: ['Budite oprezni ako je niste tražili, ako stiže s poveznicom ili ako traže lozinku ili plaćanje unaprijed.', 'Provjerite na službenoj stranici organizacije, bez korištenja poveznice iz poruke.'] },
          { t: 'Kada je zaista možete tražiti', p: ['Propisi o zaštiti podataka daju vam pravo na odštetu ako ih je organizacija prekršila i time vam prouzročila štetu, materijalnu ili nematerijalnu.', 'Samo curenje nije dovoljno: morate dokazati štetu. Osnovan strah od zlouporabe vaših podataka može se uzeti u obzir.', 'Traži se od organizacije ili na sudu. Tijelo za zaštitu podataka može izreći sankcije, ali obično ne dosuđuje odštetu. Sačuvajte račune, prijave i poruke te se najprije posavjetujte s odvjetnikom ili udrugom potrošača.'] },
        ],
      },
    },
  },
  meses: {
    titulo: 'Mjesec u brojkama',
    lema: 'Sažetak svakog mjeseca prema slučajevima koje prikupljamo.',
    casos: 'Slučajevi u mjesecu',
    anterior: 'Prethodni mjesec: {x}',
    destacados: 'Slučajevi najvećeg rizika',
    nota: 'Brojke se mogu malo promijeniti ako se poslije sazna za slučajeve iz tog mjeseca.',
    base: 'Slučajevi iz ovog mjeseca u kojima je poznata vrsta podataka: {x}.',
    otros: 'Drugi mjeseci',
  },
}

export default guias
