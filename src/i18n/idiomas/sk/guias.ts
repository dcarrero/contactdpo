import type { Guias } from '../es/guias'

const guias: Guias = {
  guias: {
    titulo: 'Sprievodcovia',
    lema: 'Krátke odpovede na to, čo po úniku údajov trápi najviac.',
    todas: 'Všetci sprievodcovia',
    otras: 'Ďalší sprievodcovia',
    fuentes: 'Z čoho vychádzame',
    lista: {
      documento: {
        ruta: 'unikol-moj-doklad-totoznosti',
        titulo: 'Unikol môj doklad totožnosti: čo robiť',
        lema: 'S kópiou dokladu sa za vás možno vydávať ľahšie než len s číslom. Na toto si dajte pozor.',
        partes: [
          { t: 'Zistite, čo uniklo', p: ['Opýtajte sa organizácie, či uniklo iba číslo, alebo aj fotografia či kópia dokladu.'] },
          { t: 'Sledujte, čo sa deje vo vašom mene', p: ['Kontrolujte svoje účty a buďte obozretní pri listoch, faktúrach alebo upomienkach, ktoré nepoznáte.', 'Požiadajte úverové registre a registre dlžníkov vo svojej krajine o údaje, ktoré o vás majú. Prvá kópia je bezplatná.'] },
          { t: 'Ak už niekto vašu totožnosť zneužil', p: ['Oznámte to polícii a uschovajte si kópiu oznámenia.', 'Pošlite ju firme, v ktorej niekto niečo dohodol vo vašom mene, a požiadajte o zrušenie a výmaz dlhu.'] },
          { t: 'Kedy ho vymeniť', p: ['Ak unikla kópia, opýtajte sa polície alebo úradu, ktorý doklad vydáva, či ho máte vymeniť. V niektorých krajinách sa číslo výmenou nemení.'] },
        ],
      },
      banco: {
        ruta: 'maju-moje-cislo-uctu',
        titulo: 'Majú moje číslo účtu: čo môžu urobiť',
        lema: 'Môžu skúsiť strhávať peniaze inkasom alebo sa vydávať za vašu banku.',
        partes: [
          { t: 'Najskôr', p: ['Informujte banku a často kontrolujte pohyby, aj tie malé.', 'Opýtajte sa, či môžete obmedziť, ktoré firmy smú strhávať peniaze inkasom.'] },
          { t: 'Ak vidíte platbu, ktorú ste neschválili', p: ['Reklamujte ju v banke hneď, ako ju uvidíte: najdlhšia lehota je trinásť mesiacov.', 'Banka musí peniaze vrátiť najneskôr do konca nasledujúceho pracovného dňa. Odložiť to môže, len ak má dôvod podozrievať, že podvod ste spáchali vy.', 'Inkaso v eurách, ktoré ste schválili, možno vrátiť počas ôsmich týždňov. Pri iných menách sa opýtajte banky.'] },
          { t: 'Pozor na telefonát z „banky“', p: ['Kto má vaše meno a číslo účtu, môže predstierať, že volá z vašej banky. Neprezrádzajte kódy ani heslá a neprevádzajte peniaze na „bezpečný účet“.', 'Zložte a sami zavolajte na číslo uvedené na vašej karte.'] },
        ],
      },
      clave: {
        ruta: 'uniklo-moje-heslo',
        titulo: 'Uniklo moje heslo: ktoré zmeniť najskôr',
        lema: 'Ohrozený nie je len dotknutý účet, ale všetky s rovnakým heslom.',
        partes: [
          { t: 'Najskôr zmeňte tieto', p: ['Heslo k dotknutej službe a k e-mailu, pretože cezeň sa obnovujú ostatné.', 'Potom banku, obchody s uloženou kartou a sociálne siete, ak ste používali rovnaké alebo podobné heslo.'] },
          { t: 'Odhláste toho, kto sa už dostal dnu', p: ['Ukončite prihlásenia na iných zariadeniach. V e-maile overte, že nikto nezmenil údaje na obnovenie ani nepridal preposielanie.'] },
          { t: 'Aj keď bolo zašifrované', p: ['Zašifrované heslá sa niekedy dajú prelomiť, najmä krátke alebo bežné. Aj tak ho zmeňte.'] },
          { t: 'Zapnite dvojstupňové overenie', p: ['Tomu, kto má vaše heslo, potom bude chýbať druhý krok. Zvyčajne ho nájdete v nastaveniach zabezpečenia účtu.'] },
          { t: 'Pre každý web iné', p: ['Správca hesiel ich vytvorí a zapamätá si ich za vás.'] },
        ],
      },
      mensajes: {
        ruta: 'ako-spoznat-falosnu-spravu',
        titulo: 'Ako spoznať falošnú správu po úniku údajov',
        lema: 'S vašimi skutočnými údajmi pôsobí podvod oveľa vierohodnejšie.',
        partes: [
          { t: 'Varovné znaky', p: ['Súri vás alebo vás straší.', 'Chce heslo, kód alebo platbu.', 'Chce, aby ste otvorili odkaz alebo niečo nainštalovali.', 'Používa vaše údaje, aby pôsobila dôveryhodne. To, že ich niekto pozná, nedokazuje, kto to je.'] },
          { t: 'Ako si to overiť', p: ['Neodpovedajte a odkaz nepoužívajte. Sami choďte na oficiálny web alebo zavolajte na číslo, ktoré už poznáte.', 'Organizácia vás naozaj môže informovať e-mailom, ale vaše heslo na to nepotrebuje.'] },
          { t: 'Ak ste už klikli alebo zadali údaje', p: ['Ak ste niečo nainštalovali, odpojte zariadenie od internetu, neprihlasujte sa na ňom do svojich účtov a požiadajte o pomoc.', 'Ak ste poskytli údaje karty alebo kód, čo najskôr zavolajte do banky.', 'Ak ste zadali heslo, zmeňte ho všade, kde ho používate, zo zariadenia, ktorému dôverujete.', 'Správu si uložte a nahláste ju.'] },
        ],
      },
      preguntar: {
        ruta: 'ako-sa-opytat-firmy-na-svoje-udaje',
        titulo: 'Ako sa opýtať firmy na svoje údaje',
        lema: 'Máte právo vedieť, aké údaje o vás má, a musí vás informovať, ak pre vás únik znamená vysoké riziko. Otázka je bezplatná.',
        partes: [
          { t: 'Komu napísať', p: ['Zodpovednej osobe pre ochranu údajov, ak ju organizácia má. E-mail býva v zásadách ochrany súkromia. Ak ho nenájdete, napíšte zákazníckemu servisu.'] },
          { t: 'Na čo sa opýtať', p: ['Či sa únik týka vašich údajov a ktorých.', 'Čo sa stalo, odkedy a čo urobili na nápravu.', 'Kópiu údajov, ktoré o vás majú, a s kým ich zdieľali.'] },
          { t: 'Ako na to', p: ['Píšte z e-mailu, pod ktorým vás poznajú, a uschovajte si kópiu. Doklad totožnosti neposielajte, ak oň nepožiadajú a neuvedú dôvod.'] },
          { t: 'Koľko majú času', p: ['Jeden mesiac. Pri zložitom prípade ho môžu predĺžiť o ďalšie dva, ale musia vás o tom informovať počas prvého mesiaca.', 'Ak neodpovedia alebo vás odpoveď nepresvedčí, môžete podať sťažnosť na úrade na ochranu osobných údajov.'] },
        ],
      },
      dinero: {
        ruta: 'chcu-peniaze-alebo-ponukaju-odskodnenie',
        titulo: 'Chcú odo mňa peniaze alebo mi ponúkajú odškodnenie',
        lema: 'Po úniku sa môže stať oboje. Buďte obozretní: často ide o podvod.',
        partes: [
          { t: 'Ak sa vyhrážajú zverejnením vašich údajov', p: ['Neplaťte a neodpovedajte: platba nezaručí, že údaje vymažú, a môže priniesť ďalšie požiadavky.', 'Správy si uložte a oznámte to polícii.'] },
          { t: 'Ak vám ponúkajú odškodnenie', p: ['Buďte obozretní, ak ste oň nežiadali, ak prišlo s odkazom alebo ak chcú heslo či platbu vopred.', 'Overte si to na oficiálnom webe organizácie, bez použitia odkazu zo správy.'] },
          { t: 'Kedy ho naozaj možno žiadať', p: ['Právo na ochranu osobných údajov vám dáva nárok na odškodnenie, ak ho organizácia porušila a spôsobila vám tým ujmu, majetkovú alebo nemajetkovú.', 'Samotný únik nestačí: ujmu musíte preukázať. Dôvodná obava zo zneužitia vašich údajov sa môže počítať.', 'Žiada sa od organizácie alebo na súde. Úrad na ochranu osobných údajov môže ukladať sankcie, ale odškodnenie zvyčajne nepriznáva. Uschovajte si faktúry, oznámenia a správy a najskôr sa poraďte s právnikom alebo spotrebiteľskou organizáciou.'] },
        ],
      },
    },
  },
  meses: {
    titulo: 'Mesiac v číslach',
    lema: 'Súhrn každého mesiaca podľa prípadov, ktoré zhromažďujeme.',
    casos: 'Prípady v mesiaci',
    anterior: 'Predchádzajúci mesiac: {x}',
    destacados: 'Prípady s najvyšším rizikom',
    nota: 'Čísla sa môžu mierne zmeniť, ak sa o prípadoch z daného mesiaca dozvieme neskôr.',
    base: 'Prípady z tohto mesiaca, pri ktorých je známy druh údajov: {x}.',
    otros: 'Ďalšie mesiace',
  },
}

export default guias
