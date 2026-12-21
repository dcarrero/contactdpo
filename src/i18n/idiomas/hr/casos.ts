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
      tarjeta: { nombre: 'Bankovna kartica', primero: 'Provjerite terećenja i pitajte banku treba li je zamijeniti.', luego: 'Plaćanja koja ne prepoznajete što prije reklamirajte banci.' },
      banco: { nombre: 'Bankovni račun', primero: 'Provjerite izravna terećenja i promet na računu.', luego: 'Ona koja niste odobrili reklamirajte banci.' },
      documento: { nombre: 'Osobni dokument ili OIB', primero: 'Pripazite na ugovore ili kredite na vaše ime koje niste zatražili.', luego: 'Ako se takvo što pojavi, prijavite policiji i obavijestite tvrtku koja je to obradila.' },
      salud: { nombre: 'Zdravstveni podaci', primero: 'Ne vjerujte nikome tko ih spominje kako bi tražio novac ili dodatne podatke.', luego: 'Čak i ako zna stvarne pojedinosti, može biti riječ o prijevari.' },
      contacto: { nombre: 'Telefon, e-pošta ili adresa', primero: 'Ne vjerujte pozivima i porukama koje spominju slučaj i traže lozinke ili plaćanja.', luego: 'Službenu stranicu otvorite sami, a ne putem poslane poveznice.' },
    },
  },
}

export default casos
