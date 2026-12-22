import { formatoFecha } from '../../comun'
import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'

export const locale = 'et-EE'
/** Eesti kirjades kasutatakse numbrilist kuupäeva (01.12.2026): see ei nõua lauses käänamist. */
export const fecha = (iso: string) => {
  // Solo consta el mes (AAAA-MM).
  if (iso.length === 7) return formatoFecha(locale, iso)
  const [a, m, d] = iso.split('-')
  return a && m && d ? `${d.padStart(2, '0')}.${m.padStart(2, '0')}.${a}` : ''
}
const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

/** Bloque de identificación al pie. El documento y el teléfono solo aparecen si se rellenan. */
const firma = (d: Datos) =>
  [
    o(d.nombre, 'ees- ja perekonnanimi'),
    d.documento.trim() && `Isikut tõendava dokumendi number: ${d.documento.trim()}`,
    o(d.correo, 'sinu e-posti aadress'),
    d.telefono.trim() && `Telefon: ${d.telefono.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

/** Aposición («organisatsiooni X andmekaitseametnik») para no tener que declinar el nombre de la entidad. */
const destinatario = (d: Datos) => `Adressaat: organisatsiooni ${o(d.entidad, 'organisatsioon')} andmekaitseametnik`

const contexto = (d: Datos) =>
  d.fechaAviso
    ? `seoses ${fecha(d.fechaAviso)} teatatud isikuandmetega seotud rikkumisega`
    : 'seoses teie organisatsiooni puudutava isikuandmetega seotud rikkumisega'

/**
 * Plantillas en estonio para cualquier país de la UE: citan solo el RGPD, sin leyes nacionales.
 * Pendientes de revisión por una persona nativa con conocimientos de protección de datos.
 */
const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: 'Teabenõue rikkumise kohta',
    descripcion: 'Milliseid sinu andmeid rikkumine puudutas ja mida organisatsioon on ette võtnud.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `Teabenõue isikuandmetega seotud rikkumise kohta - ${o(d.nombre, 'nimi')}`,
    cuerpo: (d) => `${destinatario(d)}

Pöördun teie poole kui võimalik mõjutatud andmesubjekt ${contexto(d)}.

Palun teil määruse (EL) 2016/679 (isikuandmete kaitse üldmäärus, IKÜM) artiklite 15, 33 ja 34 alusel teatada mulle kirjalikult ühe kuu jooksul:

1. Millal rikkumine toimus, milles see seisnes ja millal te sellest teada saite.
2. Kas rikkumine on puudutanud minu isikuandmeid ja kui jah, siis milliseid andmeid täpselt.
3. Kas nende hulgas on sisselogimisandmeid ja kui jah, siis kuidas olid paroolid kaitstud.
4. Kuupäev, mil teatasite rikkumisest järelevalveasutusele, ja teate viitenumber, kui see on olemas.
5. Tõenäolised tagajärjed minu jaoks ja mida soovitate mul enda kaitsmiseks teha.
6. Meetmed, mida olete võtnud rikkumise ohjeldamiseks ning identiteedivarguse, pettuse ja andmepüügi riski vähendamiseks.
7. Kas mõjutatud kasutajatunnused või identifikaatorid on blokeeritud või uuendatud.
8. Koopia minu kohta töödeldavatest isikuandmetest vastavalt IKÜM artikli 15 lõikele 3.

Jätan endale õiguse esitada kaebus järelevalveasutusele ja nõuda hüvitist, mis mulle võib IKÜM artikli 82 kohaselt kuuluda.

Mind on võimalik tuvastada selle e-posti aadressi järgi, mida kasutan suhtluses teiega. Kui vajate minu andmete leidmiseks lisateavet, palun andke teada, millist.

Lugupidamisega,
${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: 'Õigus tutvuda andmetega',
    descripcion: 'Koopia sinu andmetest, milleks neid kasutatakse ja kellega neid jagatakse.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Andmetega tutvumise taotlus (IKÜM artikkel 15) - ${o(d.nombre, 'nimi')}`,
    cuerpo: (d) => `${destinatario(d)}

Palun teil määruse (EL) 2016/679 (isikuandmete kaitse üldmäärus, IKÜM) artikli 15 alusel esitada mulle tasuta ja ühe kuu jooksul:

1. Kinnitus selle kohta, kas töötlete minuga seotud isikuandmeid.
2. Nende andmete koopia.
3. Töötlemise eesmärgid ja töödeldavate isikuandmete liigid.
4. Vastuvõtjad, kellele andmeid on avaldatud või avaldatakse, eelkõige väljaspool Euroopa Liitu.
5. Isikuandmete kavandatav säilitamise ajavahemik või, kui see ei ole võimalik, selle kindlaksmääramise kriteeriumid.
6. Andmete allikas, kui neid ei ole kogutud minult.
7. Teave automatiseeritud otsuste tegemise, sealhulgas profiilianalüüsi olemasolu ja kasutatava loogika kohta.

Mind on võimalik tuvastada selle e-posti aadressi järgi. Kui vajate lisateavet, palun andke teada, millist.

Lugupidamisega,
${firma(d)}`,
  },
  {
    tipo: 'supresion',
    grupo: 'inicial',
    titulo: 'Õigus andmete kustutamisele',
    descripcion: 'Palu oma andmed kustutada, kui organisatsioonil pole enam põhjust neid säilitada.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Andmete kustutamise taotlus (IKÜM artikkel 17) - ${o(d.nombre, 'nimi')}`,
    cuerpo: (d) => `${destinatario(d)}

Palun teil määruse (EL) 2016/679 (isikuandmete kaitse üldmäärus, IKÜM) artikli 17 alusel kustutada minuga seotud isikuandmed, mida töötlete, välja arvatud andmed, mida peate seaduse kohaselt säilitama. Sellisel juhul palun teatage, milliseid andmeid säilitate, milline õigusnorm seda nõuab ja kui kaua.

Samuti palun teil teatada kustutamisest vastuvõtjatele, kellele olete minu andmeid avaldanud, vastavalt IKÜM artiklile 19, ning kinnitada mulle kirjalikult ühe kuu jooksul, et andmed on kustutatud.

Lugupidamisega,
${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    grupo: 'seguimiento',
    titulo: 'Meeldetuletus',
    descripcion: 'Sinu taotlusest on möödunud kuu ja vastust ei ole tulnud.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `Taotlusele ei ole tähtaegselt vastatud - ${o(d.nombre, 'nimi')}`,
    cuerpo: (d) => `${destinatario(d)}

Saatsin teile ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[sinu taotluse kuupäev]'} oma isikuandmeid puudutava taotluse, millele ma ei ole vastust saanud.

Teil tuleb määruse (EL) 2016/679 (isikuandmete kaitse üldmäärus, IKÜM) artikli 12 lõike 3 kohaselt vastata ühe kuu jooksul. Seda tähtaega võib pikendada veel kahe kuu võrra ainult juhul, kui te seda põhjendate ja teavitate mind sellest esimese kuu jooksul.

Palun vastake võimalikult kiiresti. Vastasel juhul esitan kaebuse järelevalveasutusele.

Lugupidamisega,
${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    grupo: 'seguimiento',
    titulo: 'Kaebus järelevalveasutusele',
    descripcion: 'Tekst järelevalveasutusele, kui vastust ikka ei tule või see ei ole piisav.',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => 'Kaebus: andmekaitsealasele taotlusele ei ole vastatud',
    cuerpo: (d) => `Esitan määruse (EL) 2016/679 (isikuandmete kaitse üldmäärus, IKÜM) artikli 77 alusel kaebuse, mis puudutab organisatsiooni ${o(d.entidad, 'organisatsioon')}.

Asjaolud:

${numerar([
  d.brecha && `${d.fechaAviso ? `Organisatsioon teatas ${fecha(d.fechaAviso)} turvarikkumisest` : 'Organisatsioonis on toimunud turvarikkumine'}, mis võib puudutada minu isikuandmeid.`,
  `Esitasin ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[sinu taotluse kuupäev]'} organisatsiooni andmekaitseametnikule taotluse oma õiguste kasutamiseks IKÜM artiklite 15–22 alusel.`,
  !d.plazoVigente && `IKÜM artikli 12 lõikes 3 sätestatud ühekuuline tähtaeg on möödunud ilma täieliku vastuseta.`,
])}

${d.brecha ? `Palun kohustada organisatsiooni minu taotlusele vastama ning uurida, kas see on täitnud oma turvalisuse ja teavitamisega seotud kohustusi (IKÜM artiklid 32, 33 ja 34).` : `Palun kohustada organisatsiooni minu taotlusele vastama.`}

Lisan koopia oma taotlusest ja vajaduse korral saadud vastusest.

${o(d.nombre, 'ees- ja perekonnanimi')}`,
  },
]

export default plantillas
