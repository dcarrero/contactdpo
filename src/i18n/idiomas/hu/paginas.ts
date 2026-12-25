import type { Paginas } from '../es/paginas'

const paginas: Paginas = {
  piePagina: {
    lema: 'Kérjen magyarázatot attól, aki kiszivárogtatta a személyes adatait, az Európai Unió bármely országában.',
    navegacion: 'Lábléc',
    proyecto: 'A projekt',
    fuentes: 'Források',
    participa: 'Közreműködés',
    idioma: 'Nyelv',
    autoridades: 'Uniós hatóságok',
    codigo: 'Forráskód',
    codigoPronto: 'Forráskód (hamarosan)',
    proponerDpd: 'DPO e-mail-cím javaslata',
    creado: 'Készítette:',
    y: 'és',
    alojamiento: 'Együttműködés a privát felhőalapú tárhelyben a Stackscale-lel.',
    cookies: 'Ez a weboldal nem használ sütiket, kivéve azokat a feltétlenül szükséges technikai sütiket,',
    cookiesEnlace: 'amelyeket a tárhelyszolgáltató elhelyezhet',
    cookiesTitulo: 'Sütik',
    cookiesTexto:
      'Ez a weboldal nem helyez el sem saját, sem harmadik féltől származó sütiket, sem reklám-, sem analitikai célra. Kizárólag a weboldalt terjesztő és védő hálózat (Cloudflare) használhat esetenként egy feltétlenül szükséges technikai sütit, hogy megvédje az oldalt az automatizált támadásoktól. Ez nem alkalmas az Ön azonosítására vagy követésére, ezért nem kérjük a hozzájárulását.',
  },

  manifiesto: {
    titulo: 'Kiáltvány',
    descripcion: 'Miért létezik ez a weboldal: az adatairól kérdezni jog, és nem kellene hozzá ügyvéd.',
    h1: 'Az Ön adatai, az Ön válaszai',
    entradilla:
      'Ha egy cég elveszíti az adatait, általában egy általános e-mailt kap, vagy még azt sem. Ennél többre jogosult: tudni, mely adatokról van szó, mi történt, és mit fognak tenni. Ez a weboldal azért létezik, hogy e joga gyakorlása öt percébe kerüljön.',
    principios: [
      ['Kérdezni jog', 'Az általános adatvédelmi rendelet egy hónapon belüli, díjmentes választ ír elő. Ez nem szívesség és nem panaszkodás: ez a törvény.'],
      ['Ügyvédek és végtelen űrlapok nélkül', 'Világos minták, a cikkekre való hivatkozással, amelyeket elküldés előtt elolvashat és módosíthat.'],
      ['Az Ön adatai nem a mi üzletünk', 'Regisztráció, reklámok és profilok nélkül: látogatásokat számolunk, nem embereket. Amit beír, nem hagyja el a böngészőjét.'],
      ['Nyílt, megjelölt források', 'Minden incidens az eredeti forrására hivatkozik, és azon a nyelven jelenik meg, amelyen közzétették.'],
      ['Egész Európa', 'Ugyanaz a rendelet az Unió minden országában. A weboldal több nyelven beszél, és még többen szeretne.'],
      ['Nyílt forráskód', 'Bárki megnézheti, hogyan működik, lemásolhatja vagy továbbfejlesztheti.'],
    ],
    cierre: 'Minél többen kérdeznek, annál drágább lesz a szervezeteknek, ha nem védik az adatokat.',
  },

  criterios: {
    titulo: 'Szempontok',
    descripcion: 'Honnan származnak az incidensek és a DPO-k e-mail-címei, hogyan jelennek meg, és ki áll a weboldal mögött.',
    h1: 'Szempontok',
    entradilla: 'Mit teszünk közzé, honnan származik, és milyen korlátokkal.',
    secciones: [
      {
        id: 'fuentes',
        h2: 'Honnan származnak az incidensek',
        parrafos: [
          'ContactDPO: saját leírások esetekről, főként Spanyolországból és Franciaországból, amelyeket hivatalos közlemények és sajtóhírek alapján írunk, minden forrásra mutató hivatkozással. A bűnözők által közzétett áldozatlistákat soha nem használjuk. Ha vannak ilyenek, elsőként a következő oldalak cikkei szerepelnek: opensecurity.es, revistacloud.com és cloudnews.tech. Ezeket ugyanaz működteti, mint ezt a weboldalt.',
          'brechas.es: a Spanyolországban élőket érintő incidensek szerkesztett nyilvántartása. Csak tényeket (szervezet, dátum, adattípusok és adatvédelmi e-mail-cím) és hivatkozásokat veszünk át; a szöveg a miénk, és mindig megjelöljük az eredeti adatlapot.',
          'Bonjour la fuite: a Franciaországban élőket érintő incidensek közösségi nyilvántartása, MIT-licenccel. Az adatait és a hivatkozásait vesszük át; a szöveg a miénk, és mindig megjelöljük az eredeti adatlapot.',
          'Have I Been Pwned: a világ adatszivárgásainak nyilvános listája, CC BY 4.0 licenccel. Kihagyjuk azokat, amelyeket érzékenynek jelöl, valamint a spamlistákat, a kitalált és a visszavont eseteket.',
          'A források a weboldal minden új verziójának közzétételekor frissülnek.',
          'Sem ezek a projektek, sem a ContactDPO nem hivatalos csatorna az incidensek bejelentésére: azt az adatvédelmi hatóságnál kell megtenni.',
        ],
      },
      {
        id: 'idioma',
        h2: 'A szövegek nyelve',
        parrafos: [
          'A Have I Been Pwned szövegei a közzétett formában jelennek meg. A többit a ContactDPO írja, vagy automatikusan készülnek az adott eset tényei alapján. Nem fordítjuk le őket, és feltüntetjük a nyelvüket. Az oldalak és a minták le vannak fordítva.',
        ],
      },
      {
        id: 'dpd',
        h2: 'A DPO-k e-mail-címei',
        parrafos: [
          'Egy e-mail-cím akkor „ellenőrzött”, ha a szervezet saját honlapján láttuk, általában az adatkezelési tájékoztatójában. A hivatkozást és a dátumot megőrizzük.',
          'Ha nem ellenőriztük, de a brechas.es adatlapja megadja, ezt jelezve megjelenítjük. Ha nincs ilyen, a mező üresen marad, hogy Ön töltse ki.',
          'Az e-mail-címek változnak: küldés előtt nézze meg a szervezet adatkezelési tájékoztatóját.',
        ],
      },
      {
        id: 'plantillas',
        h2: 'Minták',
        parrafos: [
          'Az (EU) 2016/679 rendeleten, a spanyol nyelvű változatban pedig a 3/2018. számú spanyol sarkalatos törvényen alapulnak. Tájékoztató jellegűek, és nem helyettesítik a jogi szakember tanácsát.',
          'Elküldés előtt szerkesztheti a szöveget. Azért, amit elküld, Ön felel.',
        ],
      },
      {
        id: 'errores',
        h2: 'Hibák',
        parrafos: [
          'Ha hibás adatot, már nem működő e-mail-címet vagy javítható mintát lát, jelezze nekünk a Közreműködés oldalon.',
        ],
      },
      {
        id: 'responsable',
        h2: 'Ki áll mögötte',
        parrafos: [
          'Személyes, ingyenes projekt, szponzorok és reklámok nélkül. Nem áll kapcsolatban sem a megjelenő szervezetekkel, sem az adatvédelmi hatóságokkal.',
        ],
      },
    ],
  },

  colaborar: {
    titulo: 'Közreműködés',
    descripcion: 'Hogyan segíthet: DPO e-mail-címek, fordítások, incidensforrások, javítások és kód.',
    h1: 'Működjön közre',
    entradilla: 'A weboldal minden ellenőrzött e-mail-címmel, minden átnézett fordítással és minden kijavított hibával jobb lesz.',
    secciones: [
      {
        id: 'dpd',
        h2: 'Javasoljon egy DPO e-mail-címet',
        parrafos: [
          'Adja meg a szervezetet, az e-mail-címet és a szervezet saját oldalának címét, ahol szerepel, általában az adatkezelési tájékoztatót. Ilyen oldal nélkül nem jelölhetjük ellenőrzöttnek.',
        ],
      },
      {
        id: 'traducir',
        h2: 'Fordítson vagy nézzen át egy nyelvet',
        parrafos: [
          'A spanyol kivételével a weboldalt mesterséges intelligenciával fordítottuk. A leveleket mindenekelőtt adatvédelemben jártas anyanyelvi beszélőknek kellene átnézniük: ezeket a szövegeket az emberek cégeknek és hatóságoknak küldik el. Minden nyelv a kód egy-egy mappájában található, a TRANSLATING.md útmutató pedig elmagyarázza, hogyan lehet átnézni vagy újat hozzáadni.',
        ],
      },
      {
        id: 'fuentes',
        h2: 'Javasoljon incidensforrást',
        parrafos: [
          'Szervezetenkénti, nyilvános incidensnyilvántartásokat keresünk, amelyek licence lehetővé teszi a további felhasználást, és amelyek formátuma gépileg olvasható.',
        ],
      },
      {
        id: 'errores',
        h2: 'Javítson ki egy hibát',
        parrafos: [
          'Egy visszapattanó e-mail, egy rossz dátum, egy zavaros mondat: minden számít. Adja meg a forrást, amely alátámasztja.',
        ],
      },
      {
        id: 'codigo',
        h2: 'Forráskód',
        parrafos: ['A weboldal nyílt forráskódú, MIT-licenccel.'],
      },
    ],
    acceso: 'A tároló egyelőre privát. Olyan hozzáértő személyeknek adunk hozzáférést, akik fordításokban, jogi szövegekben vagy a kódban szeretnének segíteni, miután ellenőriztük, hogy valódi kapcsolatfelvételről van szó. Írja meg nekünk, ki Ön, miben szeretne segíteni, és mi a GitHub-felhasználóneve.',
    contacto: 'Írjon a szerzőnek',
    repositorio: 'A tároló megtekintése',
  },

  avisoCompleto: {
    h2: 'Teljes az értesítés, amelyet kapott?',
    intro: 'Ha az incidens valószínűleg magas kockázattal jár Önre nézve, a szervezetnek indokolatlan késedelem nélkül, világosan tájékoztatnia kell (a GDPR 34. cikke). Hasonlítsa össze az üzenetet ezzel a listával.',
    debe: 'A GDPR szerint közölni kell',
    obligatorio: [
      'Mi történt: az incidens jellegét.',
      'Kihez lehet fordulni: a DPO vagy más kapcsolattartó elérhetőségét.',
      'Milyen következmények valószínűek.',
      'Milyen intézkedéseket tettek vagy terveznek az orvoslására és a károk enyhítésére.',
    ],
    ademas: 'A spanyol hatóság ezeken felül kéri',
    recomendado: [
      'Mikor történt.',
      'Mely személyes adatokat érinti.',
      'Mit tehet Ön a saját védelmében.',
    ],
    cierre: 'Ha valami hiányzik, kérdezzen rá: az oldal incidensről szóló levele szinte mindegyik pontra kitér. A spanyol hatóság szerint a hiányos értesítés úgy tekinthető, mintha meg sem történt volna, ezért őrizze meg egy esetleges panaszhoz. Ha nincs magas kockázat, lehet, hogy nem kötelesek értesíteni, de ettől még megkérdezheti őket.',
    enlace: 'Értesítették? Ellenőrizze, hogy teljes-e az üzenet',
  },

  filtro: {
    nav: 'Szűrés ország szerint',
    todos: 'Minden ország',
    buscar: 'Ország keresése',
    ninguno: 'Nincs találat',
    brechas: 'Incidensek',
    empresas: 'Szervezetek',
    anios: 'Minden év',
    riesgos: 'Minden kockázati szint',
    notaRiesgo: 'A kockázat tájékoztató jellegű, és az adott eset legérzékenyebb adatától függ: nagyon magas egészségügyi vagy más különösen védett adatoknál, illetve teljes kártyaadatoknál; magas okmányszámoknál, bankszámláknál vagy jelszavaknál; közepes elérhetőségi adatoknál; alacsony, ha csak e-mail-címről van szó. Ha a forrás maga is megad kockázatot, azt mutatjuk. Nem mondja meg, hány embert érint az eset.',
    mas: 'Továbbiak',
    filtros: 'Szűrők',
    limpiar: 'Szűrők törlése',
    nada: 'Nincs találat ezekkel a szűrőkkel.',
    nota: 'Az ország a bejegyzésből vagy a szervezet webcíméből származik. Az egyértelmű ország nélküli incidensek a „Minden ország” alatt találhatók.',
  },

  paginacion: {
    anterior: 'Előző',
    siguiente: 'Következő',
    pagina: (n: number, total: number) => `${n}. oldal / ${total}`,
    titulo: (n: number) => `Legutóbbi incidensek, ${n}. oldal`,
    nav: 'Lapozás',
  },

  ico: {
    nombre: 'ICO (Egyesült Királyság)',
    titulo: 'Bejelentések az ICO-nak',
    texto: (n: number) => `Ez a szervezet ${n === 1 ? 'egy személyes adatokat érintő kiberbiztonsági incidenst' : `${n} személyes adatokat érintő kiberbiztonsági incidenst`} jelentett be az ICO-nak, az Egyesült Királyság adatvédelmi hatóságának.`,
    aviso: 'Az ICO csak a szervezetet, az ágazatot és a dátumokat teszi közzé: nem közli, mely adatokat és hány embert érintett. Az, hogy bejelentették, nem jelenti azt, hogy súlyos volt; kérdezze meg a DPO-t, hogy érinti-e Önt.',
    uk: 'Az Egyesült Királyságban a UK GDPR van hatályban, ugyanazokkal a jogokkal, mint a GDPR. Ha nem válaszolnak, a panaszt az ICO-nál kell benyújtani.',
    recibida: 'Bejelentve',
    cerrada: 'Az ICO lezárta',
    decision: 'Döntés',
    ref: 'Ügyszám',
    sector: 'Ágazat',
    licencia: 'Az Open Government Licence v3.0 licenc alapján közzétett közszektorbeli információkat tartalmaz.',
    noEncontrada: 'Ezt a szervezetet nem találtuk az ICO adatai között.',
    criterio: 'ICO (Egyesült Királyság): a szervezetek által a brit hatóságnak bejelentett incidensek, amelyeket negyedévente tesznek közzé Open Government Licence v3.0 licenccel. Csak a kiberbiztonsági incidensként jelölteket használjuk, szervezetenként csoportosítva. Nem tartalmaznak leírást és adattípusokat.',
  },

  marco: {
    avisoSuspendida: 'Figyelem: amikor ellenőriztük, ez a hatóság ideiglenesen felfüggesztette a panaszok befogadását. Nézze meg az oldalát.',
    avisoLander: (enlace: string) => `Németországban a magáncégek felügyelete az egyes szövetségi tartományok hatóságainak feladata: ${enlace}.`,
    listaLander: 'a tartományi (Länder) hatóságok listája',
    idioma: 'A levél nyelve',
    idiomaAyuda: 'Alapértelmezés szerint a weboldal nyelve. Módosítsa, ha a szervezet másik országban van.',
    entidad: 'Hol van a szervezet?',
    entidadAyuda: 'Ettől függ, melyik jogszabályra hivatkozik a levél. Ha nem tudja, csak a GDPR-ra hivatkozik, amely az egész EU-ban érvényes.',
    residencia: 'Hol él?',
    residenciaAyuda: 'Ettől függ, melyik hatóságnál tehet panaszt, ha nem válaszolnak: a saját országában mindig megteheti, akkor is, ha a szervezet máshol van.',
    noSe: 'Nem tudom',
    elige: 'Válassza ki az országát',
    ue: 'Európai Unió',
    eee: 'Európai Gazdasági Térség',
    otros: 'Egyéb',
    fuera: 'Európán kívül',
    autoridadDe: (enlace: string) => `Másolja be az adatvédelmi hatóságához benyújtott panaszába: ${enlace}. Csatolja a kérelmét és annak igazolását, hogy elküldte.`,
    tambienIco: (enlace: string) => `Mivel a szervezet az Egyesült Királyságban van, panaszt tehet itt is: ${enlace}.`,
    autonomicas: (lista: string) => `Andalúzia, Katalónia vagy Baszkföld regionális vagy helyi közigazgatási szerve elleni panaszt az adott régió hatóságánál kell benyújtani, nem az AEPD-nél: ${lista}.`,
    fueraAyuda: 'Ha Európán kívül él, annak az országnak a hatóságánál tehet panaszt, ahol a szervezet található, vagy ahol a jogsértés történt.',
  },

  blf: {
    volumen: 'Érintettek',
    subcontratista: 'Közvetítő',
    reivindicada: 'Azok állítják, akik szerint náluk vannak az adatok; a szervezet nem erősítette meg.',
    sensibles: 'Különleges adatokat is tartalmaz (GDPR 9. cikk): egészségügyi adatok, vélemények, származás…',
  },

  requisitos: {
    h2: 'Egyes hatóságok követelményei',
    intro:
      'Minden hatóságnak saját eljárása van. Ezeket a különbségeket 2026. december 20-án ellenőriztük; panasztétel előtt mindig nézze meg a saját hatósága oldalát.',
    lista: [
      ['Magyarország, Lengyelország és Bulgária', 'az online panaszhoz az adott ország elektronikus azonosítását vagy aláírását kérik. Ennek hiányában más utat kell választani, például a postai levelet: nézze meg az oldalukat.'],
      ['Lettország, Szlovénia, Románia és Németország', 'nincs webes űrlapjuk. A panaszt letölthető dokumentummal, e-mailben vagy postán, illetve PDF-fájllal lehet benyújtani.'],
      ['Németország', 'a magáncégek felügyelete az egyes szövetségi tartományok (Land) hatóságainak feladata, nem a szövetségi hatóságé.'],
      ['Svédország', 'előírja, hogy előbb a szervezethez kell fordulni, és egy hónapot várni, ahogyan ez a weboldal is javasolja.'],
      ['Belgium', 'amikor ellenőriztük, ideiglenesen felfüggesztette a panaszok befogadását.'],
    ],
  },

  traduccion: {
    aviso: 'Ezt a fordítást mesterséges intelligencia készítette, és még anyanyelvi lektorálásra vár.',
    revisar: 'Segítsen átnézni',
    todos: 'Minden nyelv',
  },
}

export default paginas
