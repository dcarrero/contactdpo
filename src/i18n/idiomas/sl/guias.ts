import type { Guias } from '../es/guias'

const guias: Guias = {
  guias: {
    titulo: 'Vodniki',
    lema: 'Kratki odgovori na to, kar po uhajanju podatkov najbolj skrbi.',
    todas: 'Vsi vodniki',
    otras: 'Drugi vodniki',
    fuentes: 'Na kaj se opiramo',
    lista: {
      documento: {
        ruta: 'razkrit-je-bil-moj-osebni-dokument',
        titulo: 'Razkrit je bil moj osebni dokument: kaj storiti',
        lema: 'S kopijo dokumenta se je lažje izdajati za vas kot samo s številko. Na to bodite pozorni.',
        partes: [
          { t: 'Ugotovite, kaj je bilo razkrito', p: ['Vprašajte organizacijo, ali je bila razkrita samo številka ali tudi fotografija oziroma kopija dokumenta.'] },
          { t: 'Spremljajte, kaj se dogaja v vašem imenu', p: ['Preverjajte svoje račune in bodite previdni pri pismih, računih ali opominih, ki jih ne prepoznate.', 'Od kreditnih registrov in registrov dolžnikov v svoji državi zahtevajte podatke, ki jih imajo o vas. Prva kopija je brezplačna.'] },
          { t: 'Če je nekdo vašo identiteto že uporabil', p: ['Prijavite to policiji in shranite kopijo prijave.', 'Pošljite jo podjetju, pri katerem je bilo nekaj sklenjeno v vašem imenu, ter zahtevajte razveljavitev in izbris dolga.'] },
          { t: 'Kdaj ga zamenjati', p: ['Če je bila razkrita kopija, vprašajte policijo ali urad, ki dokument izdaja, ali ga morate zamenjati. V nekaterih državah se številka ob zamenjavi ne spremeni.'] },
        ],
      },
      banco: {
        ruta: 'imajo-mojo-stevilko-racuna',
        titulo: 'Imajo mojo številko računa: kaj lahko storijo',
        lema: 'Lahko poskusijo bremeniti vaš račun z direktno obremenitvijo ali se izdajajo za vašo banko.',
        partes: [
          { t: 'Najprej', p: ['Obvestite banko in pogosto preverjajte promet, tudi majhne zneske.', 'Vprašajte, ali lahko omejite, katera podjetja vas smejo bremeniti z direktno obremenitvijo.'] },
          { t: 'Če opazite bremenitev, ki je niste odobrili', p: ['Prijavite jo banki takoj, ko jo opazite: najdaljši rok je trinajst mesecev.', 'Banka vam mora denar vrniti najpozneje do konca naslednjega delovnega dne. To lahko odloži le, če ima razloge za sum, da ste goljufijo storili vi.', 'Direktno obremenitev v evrih, ki ste jo odobrili, je mogoče povrniti v osmih tednih. Za druge valute vprašajte banko.'] },
          { t: 'Pozor pri klicu iz »banke«', p: ['Kdor ima vaše ime in številko računa, se lahko pretvarja, da kliče iz vaše banke. Ne dajajte kod ali gesel in ne nakazujte denarja na »varen račun«.', 'Prekinite in sami pokličite številko, navedeno na vaši kartici.'] },
        ],
      },
      clave: {
        ruta: 'razkrito-je-bilo-moje-geslo',
        titulo: 'Razkrito je bilo moje geslo: katera zamenjati najprej',
        lema: 'Ogrožen ni le prizadeti račun, temveč vsi z enakim geslom.',
        partes: [
          { t: 'Najprej zamenjajte ta', p: ['Geslo prizadete storitve in svoje e-pošte, saj se prek nje obnavljajo druga.', 'Nato banko, trgovine s shranjeno kartico in družbena omrežja, če ste uporabljali enako ali podobno geslo.'] },
          { t: 'Odstranite vsakogar, ki je že vstopil', p: ['Odjavite se iz drugih naprav. V e-pošti preverite, da nihče ni spremenil podatkov za obnovitev ali dodal posredovanja.'] },
          { t: 'Tudi če je bilo šifrirano', p: ['Šifrirana gesla je včasih mogoče razbiti, zlasti kratka ali pogosta. Vseeno ga zamenjajte.'] },
          { t: 'Vklopite preverjanje v dveh korakih', p: ['Tako bo tistemu, ki ima vaše geslo, manjkal drugi korak. Običajno je v varnostnih nastavitvah računa.'] },
          { t: 'Za vsako spletno mesto drugo', p: ['Upravitelj gesel jih ustvari in si jih zapomni namesto vas.'] },
        ],
      },
      mensajes: {
        ruta: 'kako-prepoznati-lazno-sporocilo',
        titulo: 'Kako prepoznati lažno sporočilo po uhajanju podatkov',
        lema: 'Z vašimi resničnimi podatki je prevara videti veliko verjetnejša.',
        partes: [
          { t: 'Opozorilni znaki', p: ['Priganja vas ali straši.', 'Zahteva geslo, kodo ali plačilo.', 'Želi, da odprete povezavo ali nekaj namestite.', 'Uporablja vaše podatke, da bi delovalo zaupanja vredno. To, da jih nekdo pozna, ne dokazuje, kdo je.'] },
          { t: 'Kako preveriti', p: ['Ne odgovarjajte in ne uporabite povezave. Sami obiščite uradno spletno mesto ali pokličite številko, ki jo že poznate.', 'Organizacija vas res lahko obvesti po e-pošti, vendar za to ne potrebuje vašega gesla.'] },
          { t: 'Če ste že kliknili ali dali podatke', p: ['Če ste kaj namestili, napravo odklopite z interneta, z nje se ne prijavljajte v svoje račune in poiščite pomoč.', 'Če ste dali podatke o kartici ali kodo, takoj pokličite banko.', 'Če ste vpisali geslo, ga zamenjajte povsod, kjer ga uporabljate, z naprave, ki ji zaupate.', 'Sporočilo shranite in ga prijavite.'] },
        ],
      },
      preguntar: {
        ruta: 'kako-podjetje-vprasati-o-svojih-podatkih',
        titulo: 'Kako podjetje vprašati o svojih podatkih',
        lema: 'Pravico imate vedeti, katere podatke ima o vas, in obvestiti vas mora, če kršitev za vas pomeni veliko tveganje. Vprašanje je brezplačno.',
        partes: [
          { t: 'Komu pisati', p: ['Pooblaščeni osebi za varstvo podatkov, če jo organizacija ima. E-naslov je običajno v politiki zasebnosti. Če ga ne najdete, pišite službi za stranke.'] },
          { t: 'Kaj zahtevati', p: ['Ali so prizadeti vaši podatki in kateri.', 'Kaj se je zgodilo, od kdaj in kaj so storili, da bi to odpravili.', 'Kopijo podatkov, ki jih imajo o vas, in s kom so jih delili.'] },
          { t: 'Kako to storiti', p: ['Pišite z e-naslova, po katerem vas poznajo, in shranite kopijo. Osebnega dokumenta ne pošiljajte, če ga ne zahtevajo z obrazložitvijo.'] },
          { t: 'Koliko časa imajo', p: ['En mesec. Če je primer zapleten, ga lahko podaljšajo še za dva, vendar vas morajo o tem obvestiti v prvem mesecu.', 'Če ne odgovorijo ali vas odgovor ne prepriča, se lahko pritožite pri organu za varstvo podatkov.'] },
        ],
      },
      dinero: {
        ruta: 'zahtevajo-denar-ali-ponujajo-odskodnino',
        titulo: 'Zahtevajo denar ali mi ponujajo odškodnino',
        lema: 'Po uhajanju podatkov se lahko zgodi oboje. Bodite previdni: pogosto gre za prevaro.',
        partes: [
          { t: 'Če grozijo z objavo vaših podatkov', p: ['Ne plačajte in ne odgovarjajte: plačilo ne zagotavlja, da bodo podatke izbrisali, in lahko prinese nove zahteve.', 'Shranite sporočila in to prijavite policiji.'] },
          { t: 'Če vam ponujajo odškodnino', p: ['Bodite previdni, če je niste zahtevali, če pride s povezavo ali če zahtevajo geslo ali plačilo vnaprej.', 'Preverite na uradnem spletnem mestu organizacije, ne da bi uporabili povezavo iz sporočila.'] },
          { t: 'Kdaj jo res lahko zahtevate', p: ['Zakonodaja o varstvu podatkov vam daje pravico do odškodnine, če jo je organizacija kršila in vam s tem povzročila škodo, premoženjsko ali nepremoženjsko.', 'Samo uhajanje ni dovolj: škodo morate dokazati. Utemeljen strah pred zlorabo vaših podatkov lahko šteje.', 'Zahtevate jo od organizacije ali na sodišču. Organ za varstvo podatkov lahko izreče sankcije, vendar odškodnin običajno ne prisoja. Shranite račune, prijave in sporočila ter se najprej posvetujte z odvetnikom ali potrošniško organizacijo.'] },
        ],
      },
    },
  },
  meses: {
    titulo: 'Mesec v številkah',
    lema: 'Povzetek vsakega meseca na podlagi primerov, ki jih zbiramo.',
    casos: 'Primeri v mesecu',
    anterior: 'Prejšnji mesec: {x}',
    destacados: 'Primeri z največjim tveganjem',
    nota: 'Številke se lahko nekoliko spremenijo, če se za primere iz tega meseca izve pozneje.',
    base: 'Primeri iz tega meseca, pri katerih je znana vrsta podatkov: {x}.',
    otros: 'Drugi meseci',
  },
}

export default guias
