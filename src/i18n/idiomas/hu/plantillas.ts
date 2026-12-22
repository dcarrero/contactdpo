import { formatoFecha } from '../../comun'
import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'

export const locale = 'hu-HU'

/**
 * Fechas propias: formatoFecha (src/i18n/comun.ts) quita el primer punto, y en húngaro el punto tras el año
 * forma parte de la fecha («2026. december 1.»).
 */
const formato = (iso: string, mes: 'long' | 'short') => {
  const [a, m, d] = iso.split('-').map(Number)
  if (!a || !m || !d) return ''
  return new Intl.DateTimeFormat(locale, { year: 'numeric', month: mes, day: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(a, m - 1, d)),
  )
}
/** Si solo consta el mes (AAAA-MM), se escribe sin día. */
export const fecha = (iso: string) => (iso.length === 7 ? formatoFecha(locale, iso) : formato(iso, 'long'))
export const fechaCorta = (iso: string) => formato(iso, 'short')
const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

/** Bloque de identificación al pie. El documento y el teléfono solo aparecen si se rellenan. */
const firma = (d: Datos) =>
  [
    o(d.nombre, 'teljes név'),
    d.documento.trim() && `Személyazonosító okmány száma: ${d.documento.trim()}`,
    o(d.correo, 'az Ön e-mail-címe'),
    d.telefono.trim() && `Telefonszám: ${d.telefono.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

/** El nombre de la entidad va sin sufijos ni artículo, para que valga cualquier nombre. */
const destinatario = (d: Datos) =>
  `Címzett: ${o(d.entidad, 'a szervezet neve')} – adatvédelmi tisztviselő

Tisztelt Adatvédelmi Tisztviselő!`

const contexto = (d: Datos) =>
  d.fechaAviso
    ? `a ${fecha(d.fechaAviso)} napján bejelentett adatvédelmi incidenssel kapcsolatban`
    : 'az Önöket érintő adatvédelmi incidenssel kapcsolatban'

const nap = (iso: string) => (iso ? `${fecha(iso)} napján` : '[a kérelem dátuma] napján')

/**
 * Plantillas en húngaro para cualquier país de la UE: citan solo el RGPD, sin leyes nacionales.
 * Terminología de la versión húngara del Reglamento (EU) 2016/679 (adatvédelmi tisztviselő, adatkezelő,
 * felügyeleti hatóság, adatvédelmi incidens, érintett). Pendientes de revisión por una persona nativa.
 */
const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: 'Megkeresés adatvédelmi incidens miatt',
    descripcion: 'Mely adatait érintette az incidens, és mit tett a szervezet.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `Megkeresés adatvédelmi incidens ügyében - ${o(d.nombre, 'név')}`,
    cuerpo: (d) => `${destinatario(d)}

Esetlegesen érintettként fordulok Önökhöz ${contexto(d)}.

Az (EU) 2016/679 rendelet (GDPR) 15., 33. és 34. cikke alapján kérem, hogy egy hónapon belül írásban tájékoztassanak a következőkről:

1. Mikor történt az incidens, miben állt, és mikor szereztek róla tudomást.
2. Érintette-e az incidens a személyes adataimat, és ha igen, pontosan mely adataim sérültek.
3. Vannak-e ezek között belépési azonosítók, és ha igen, milyen védelemmel voltak ellátva a jelszavak.
4. Mikor jelentették be az incidenst a felügyeleti hatóságnak, és mi a bejelentés hivatkozási száma, ha van ilyen.
5. Milyen valószínű következményei lehetnek rám nézve, és mit javasolnak a védelmem érdekében.
6. Milyen intézkedéseket tettek az incidens megfékezésére, valamint a személyazonosság-lopás, a csalás és az adathalászat kockázatának csökkentésére.
7. Letiltották vagy megújították-e az érintett belépési azonosítókat, illetve egyéb azonosítókat.
8. Kérem továbbá a rólam kezelt személyes adatok másolatát a GDPR 15. cikkének (3) bekezdése alapján.

Fenntartom a jogomat arra, hogy panaszt tegyek a felügyeleti hatóságnál, és hogy a GDPR 82. cikke alapján az esetlegesen engem megillető kártérítést követeljem.

Ezen az e-mail-címen azonosíthatnak, amelyet az Önökkel fennálló kapcsolatomban is használok. Ha a beazonosításomhoz további adatra van szükségük, kérem, jelezzék, melyikre.

Tisztelettel:
${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: 'Hozzáférési jog',
    descripcion: 'Adatai másolata, és hogy mire használják és kivel osztják meg őket.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Hozzáférési jog gyakorlása (GDPR 15. cikk) - ${o(d.nombre, 'név')}`,
    cuerpo: (d) => `${destinatario(d)}

Az (EU) 2016/679 rendelet (GDPR) 15. cikke alapján kérem, hogy díjmentesen és egy hónapon belül bocsássák rendelkezésemre a következőket:

1. Tájékoztatást arról, hogy kezelnek-e rám vonatkozó személyes adatokat.
2. Ezen adatok másolatát.
3. Az adatkezelés céljait és az érintett személyes adatok kategóriáit.
4. Azokat a címzetteket, akikkel az adatokat közölték vagy közölni fogják, különösen az Európai Unión kívüli címzetteket.
5. Az adatok tárolásának tervezett időtartamát, vagy ha ez nem lehetséges, ezen időtartam meghatározásának szempontjait.
6. Az adatok forrását, ha azokat nem tőlem gyűjtötték.
7. Azt, hogy történik-e automatizált döntéshozatal, ideértve a profilalkotást is, és ha igen, az alkalmazott logikát.

Ezen az e-mail-címen azonosíthatnak. Ha további adatra van szükségük, kérem, jelezzék, melyikre.

Tisztelettel:
${firma(d)}`,
  },
  {
    tipo: 'supresion',
    grupo: 'inicial',
    titulo: 'Törléshez való jog',
    descripcion: 'Töröljék az adatait, ha már nincs okuk megőrizni őket.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Törléshez való jog gyakorlása (GDPR 17. cikk) - ${o(d.nombre, 'név')}`,
    cuerpo: (d) => `${destinatario(d)}

Az (EU) 2016/679 rendelet (GDPR) 17. cikke alapján kérem a rám vonatkozó, Önök által kezelt személyes adatok törlését, kivéve azokat, amelyeket jogszabály alapján meg kell őrizniük. Ebben az esetben kérem, tájékoztassanak arról, mely adatokat őrzik meg, melyik jogszabály írja ezt elő, és mennyi ideig.

Kérem továbbá, hogy a GDPR 19. cikke alapján értesítsék a törlésről mindazon címzetteket, akikkel az adataimat közölték, és egy hónapon belül írásban erősítsék meg, hogy a törlés megtörtént.

Tisztelettel:
${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    grupo: 'seguimiento',
    titulo: 'Emlékeztető',
    descripcion: 'Egy hónap telt el a kérelme óta, és nem kapott választ.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `Határidőben meg nem válaszolt kérelem - ${o(d.nombre, 'név')}`,
    cuerpo: (d) => `${destinatario(d)}

${nap(d.fechaSolicitud)} kérelmet küldtem Önöknek a személyes adataimmal kapcsolatban, amelyre nem kaptam választ.

Az (EU) 2016/679 rendelet (GDPR) 12. cikkének (3) bekezdése szerint egy hónapon belül kell válaszolniuk. Ez a határidő további két hónappal csak akkor hosszabbítható meg, ha ezt megindokolják, és erről az első hónapon belül tájékoztatnak.

Kérem, hogy mielőbb válaszoljanak. Ellenkező esetben panaszt teszek a felügyeleti hatóságnál.

Tisztelettel:
${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    grupo: 'seguimiento',
    titulo: 'Panasz a hatóságnál',
    descripcion: 'Szöveg a felügyeleti hatóság számára, ha továbbra sem válaszolnak, vagy a válasz nem elegendő.',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => 'Panasz érintetti kérelem megválaszolásának elmulasztása miatt',
    cuerpo: (d) => `Az (EU) 2016/679 rendelet (GDPR) 77. cikke alapján panaszt teszek a következő szervezettel szemben: ${o(d.entidad, 'a szervezet neve')}.

Tényállás:

${numerar([
  d.brecha && `${d.fechaAviso ? `${fecha(d.fechaAviso)} napján a szervezet olyan biztonsági incidenst jelentett be` : 'A szervezetnél olyan biztonsági incidens történt'}, amely érintheti a személyes adataimat.`,
  `${nap(d.fechaSolicitud)} kérelmet nyújtottam be a szervezet adatvédelmi tisztviselőjéhez a GDPR 15–22. cikke szerinti jogaim gyakorlására.`,
  !d.plazoVigente && `A GDPR 12. cikkének (3) bekezdésében előírt egyhónapos határidő teljes körű válasz nélkül telt el.`,
])}

${d.brecha ? `Kérem, hogy a hatóság kötelezze a szervezetet a kérelmem teljesítésére, és vizsgálja meg, hogy eleget tett-e az adatbiztonsággal és az incidensbejelentéssel kapcsolatos kötelezettségeinek (a GDPR 32., 33. és 34. cikke).` : `Kérem, hogy a hatóság kötelezze a szervezetet a kérelmem teljesítésére.`}

Mellékelem a kérelmem és – ha van ilyen – a kapott válasz másolatát.

${o(d.nombre, 'teljes név')}`,
  },
]

export default plantillas
