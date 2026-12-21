import type { Casos } from '../es/casos'

const casos: Casos = {
  proveedores: {
    titulo: 'Napadnuti dobavljači',
    lema: 'Ponekad napad nije usmjeren na tvrtku koju poznajete, nego na drugu koja radi za nju.',
    de: 'Pogođene organizacije: {x}',
    texto: 'Ako ste imali posla s nekom od ovih organizacija, vaši su podaci možda iscurili iz sustava dobavljača {x}, čak i ako vam to ime ništa ne znači. Može biti riječ o više napada.',
    quien: 'Kome pisati? Obično organizaciji s kojom ste imali posla: ona je angažirala uslugu i ona vam treba odgovoriti.',
    ficha: 'Stranica: {x}',
    otros: 'Drugi dobavljači',
  },
  estados: {
    estado: 'Status',
    confirmada: 'Potvrđeno',
    pendiente: 'Nije potvrđeno',
    anunciada: 'Prema tvrdnji napadača',
    todos: 'Svi statusi',
    nota: '„Potvrđeno” znači da o tome izvještava organizacija, nadležno tijelo, tisak ili izvorni registar. „Prema tvrdnji napadača” znači da organizacija to nije potvrdila.',
  },
  consulta: {
    titulo: 'Ima li smisla već sada pisati?',
    ayuda: 'Tri pitanja koja vam mogu pomoći. Ne spremamo vaše odgovore.',
    p1: 'Jeste li ili ste bili kupac, korisnik ili zaposlenik ove organizacije?',
    p2: 'Je li vas obavijestila ili potvrdila koji su podaci zahvaćeni?',
    p3: 'Jeste li joj već pisali?',
    si: 'Da',
    no: 'Ne',
    inicio: 'Odgovorite i predložit ćemo sljedeći korak. Odluka je vaša.',
    ajeno: 'Ako nikad niste imali veze s organizacijom, možda se to ne odnosi na vas. Ako ste primili obavijest, najprije provjerite je li autentična.',
    puedes: 'Možete je pitati jeste li pogođeni i o kojim je podacima riječ. Prije slanja pažljivo pročitajte dopis.',
    escrito: 'Ako je prošao mjesec dana bez odgovora, možete poslati podsjetnik ili se obratiti tijelu za zaštitu podataka.',
  },
  queHacer: {
    titulo: 'Što učiniti za svaku vrstu podataka',
    lema: 'Označite podatke navedene u obavijesti i vidjet ćete što prvo učiniti. Vaš odabir ne spremamo.',
    pregunta: 'Koji su vaši podaci iscurili?',
    despues: 'Želite pitati organizaciju? Potražite je i provjerite ima li smisla već sada pisati.',
    datos: {
      clave: { nombre: 'Lozinka', primero: 'Promijenite je na toj usluzi i svugdje drugdje gdje je koristite.', luego: 'Zatim uključite provjeru u dva koraka.' },
      tarjeta: { nombre: 'Bankovna kartica', primero: 'Obavijestite banku i pitajte treba li karticu blokirati.', luego: 'Provjerite terećenja i što prije reklamirajte ona koja ne prepoznajete.' },
      banco: { nombre: 'Bankovni račun', primero: 'Obavijestite banku da je iscurio broj vašeg računa i provjerite promet.', luego: 'Ona koja niste odobrili reklamirajte banci.' },
      documento: { nombre: 'Osobni dokument ili OIB', primero: 'Pripazite na ugovore ili kredite na vaše ime koje niste zatražili.', luego: 'Ako je iscurila kopija, pitajte policiju trebate li to prijaviti i zamijeniti dokument. Ako se netko koristi vašim identitetom, prijavite to policiji.' },
      salud: { nombre: 'Zdravstveni podaci', primero: 'Ne vjerujte nikome tko ih spominje kako bi tražio novac ili dodatne podatke.', luego: 'Čak i ako zna stvarne pojedinosti, može biti riječ o prijevari.' },
      contacto: { nombre: 'Telefon, e-pošta ili adresa', primero: 'Ne vjerujte pozivima i porukama koje spominju slučaj i traže lozinke ili plaćanja.', luego: 'Službenu stranicu otvorite sami, a ne putem poslane poveznice.' },
    },
  },
  baja: {
    titulo: 'Više niste korisnik?',
    texto: 'Možete zatražiti brisanje podataka o vama koji im više ne trebaju. Tako će biti manje za izgubiti ako se ponovi.',
    retener: 'Smiju zadržati ono što zakon nalaže, primjerice račune, ali vam moraju reći što i zašto.',
    bloqueo: 'U Španjolskoj ono što se mora čuvati po zakonu, primjerice račune, treba blokirati kako se ne bi koristilo u druge svrhe.',
    cliente: 'Ako ste još korisnik, najprije morate otkazati račun ili ugovor.',
    consejo: 'Pišite s adrese e-pošte pod kojom vas poznaju i ne prilažite osobni dokument ako ga ne traže uz obrazloženje.',
    modelo: '{x}: službeni obrazac',
    web: '{x}: službena stranica',
  },
  correccion: {
    titulo: 'Je li nešto pogrešno na ovoj stranici?',
    texto: 'Možete nam pisati, no stranice ažuriramo prema onome što objavi pogođena organizacija, stranice koje prate curenja podataka i mediji. Ako to ubuduće budemo radili drukčije, javit ćemo to ovdje.',
    entidad: 'Ako zastupate organizaciju, najkorisnije je objaviti priopćenje: povezat ćemo ga uz ostale izvore.',
    escribir: 'Pišite ContactDPO-u',
    asunto: 'Stranica: {x}',
  },
}

export default casos
