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
}

export default casos
