import type { Guias } from '../es/guias'

const guias: Guias = {
  guias: {
    titulo: 'Průvodci',
    lema: 'Krátké odpovědi na to, co po úniku dat trápí nejvíc.',
    todas: 'Všichni průvodci',
    otras: 'Další průvodci',
    fuentes: 'Z čeho vycházíme',
    lista: {
      documento: {
        ruta: 'unikl-muj-doklad-totoznosti',
        titulo: 'Unikl můj doklad totožnosti: co dělat',
        lema: 'S kopií dokladu se za vás lze vydávat snáz než jen s číslem. Na tohle si dejte pozor.',
        partes: [
          { t: 'Zjistěte, co uniklo', p: ['Zeptejte se organizace, zda uniklo jen číslo, nebo i fotografie či kopie dokladu.'] },
          { t: 'Sledujte, co se děje vaším jménem', p: ['Kontrolujte své účty a buďte obezřetní u dopisů, faktur nebo upomínek, které nepoznáváte.', 'Požádejte úvěrové registry a registry dlužníků ve své zemi o údaje, které o vás mají. První kopie je zdarma.'] },
          { t: 'Pokud už někdo vaši totožnost zneužil', p: ['Oznamte to policii a uschovejte si kopii oznámení.', 'Pošlete ji firmě, u které někdo něco sjednal vaším jménem, a požádejte o zrušení a výmaz dluhu.'] },
          { t: 'Kdy ho vyměnit', p: ['Pokud unikla kopie, zeptejte se policie nebo úřadu, který doklad vydává, zda ho máte vyměnit. V některých zemích se číslo výměnou nemění.'] },
        ],
      },
      banco: {
        ruta: 'maji-moje-cislo-uctu',
        titulo: 'Mají moje číslo účtu: co mohou udělat',
        lema: 'Mohou zkusit strhávat peníze inkasem nebo se vydávat za vaši banku.',
        partes: [
          { t: 'Nejdřív', p: ['Informujte banku a často kontrolujte pohyby, i ty malé.', 'Zeptejte se, zda můžete omezit, které firmy smějí strhávat peníze inkasem.'] },
          { t: 'Pokud vidíte platbu, kterou jste neschválili', p: ['Reklamujte ji v bance, jakmile ji uvidíte: nejdelší lhůta je třináct měsíců.', 'Banka musí peníze vrátit nejpozději do konce následujícího pracovního dne. Odložit to může, jen má-li důvod se domnívat, že jste podvod spáchali vy.', 'Inkaso v eurech, které jste schválili, lze vrátit po dobu osmi týdnů. U jiných měn se zeptejte banky.'] },
          { t: 'Pozor na telefonát z „banky“', p: ['Kdo má vaše jméno a číslo účtu, může předstírat, že volá z vaší banky. Nesdělujte kódy ani hesla a nepřevádějte peníze na „bezpečný účet“.', 'Zavěste a sami zavolejte na číslo uvedené na vaší kartě.'] },
        ],
      },
      clave: {
        ruta: 'uniklo-moje-heslo',
        titulo: 'Uniklo moje heslo: která změnit nejdřív',
        lema: 'Ohrožený není jen dotčený účet, ale všechny se stejným heslem.',
        partes: [
          { t: 'Nejdřív změňte tato', p: ['Heslo k dotčené službě a k e-mailu, protože přes něj se obnovují ostatní.', 'Potom banku, obchody s uloženou kartou a sociální sítě, pokud jste používali stejné nebo podobné heslo.'] },
          { t: 'Odhlaste toho, kdo se už dostal dovnitř', p: ['Ukončete přihlášení na jiných zařízeních. V e-mailu ověřte, že nikdo nezměnil údaje pro obnovení ani nepřidal přeposílání.'] },
          { t: 'I když bylo zašifrované', p: ['Zašifrovaná hesla lze někdy prolomit, hlavně krátká nebo běžná. Přesto ho změňte.'] },
          { t: 'Zapněte dvoufázové ověření', p: ['Tomu, kdo má vaše heslo, pak bude chybět druhý krok. Obvykle ho najdete v nastavení zabezpečení účtu.'] },
          { t: 'Pro každý web jiné', p: ['Správce hesel je vytvoří a zapamatuje si je za vás.'] },
        ],
      },
      mensajes: {
        ruta: 'jak-poznat-falesnou-zpravu',
        titulo: 'Jak poznat falešnou zprávu po úniku dat',
        lema: 'S vašimi skutečnými údaji působí podvod mnohem věrohodněji.',
        partes: [
          { t: 'Varovné znaky', p: ['Spěchá na vás nebo vás straší.', 'Chce heslo, kód nebo platbu.', 'Chce, abyste otevřeli odkaz nebo něco nainstalovali.', 'Používá vaše údaje, aby působila důvěryhodně. To, že je někdo zná, nedokazuje, kdo to je.'] },
          { t: 'Jak to ověřit', p: ['Neodpovídejte a odkaz nepoužívejte. Sami jděte na oficiální web nebo zavolejte na číslo, které už znáte.', 'Organizace vás opravdu může informovat e-mailem, ale vaše heslo k tomu nepotřebuje.'] },
          { t: 'Pokud jste už klikli nebo zadali údaje', p: ['Pokud jste něco nainstalovali, odpojte zařízení od internetu, nepřihlašujte se na něm ke svým účtům a požádejte o pomoc.', 'Pokud jste sdělili údaje karty nebo kód, co nejdřív zavolejte do banky.', 'Pokud jste zadali heslo, změňte ho všude, kde ho používáte, ze zařízení, kterému důvěřujete.', 'Zprávu si uložte a nahlaste ji.'] },
        ],
      },
      preguntar: {
        ruta: 'jak-se-zeptat-firmy-na-sve-udaje',
        titulo: 'Jak se zeptat firmy na své údaje',
        lema: 'Máte právo vědět, jaké údaje o vás má, a musí vás informovat, pokud pro vás únik znamená vysoké riziko. Dotaz je zdarma.',
        partes: [
          { t: 'Komu napsat', p: ['Pověřenci pro ochranu osobních údajů, pokud ho organizace má. E-mail bývá v zásadách ochrany soukromí. Když ho nenajdete, napište zákaznickému servisu.'] },
          { t: 'Na co se zeptat', p: ['Zda se únik týká vašich údajů a kterých.', 'Co se stalo, od kdy a co udělali pro nápravu.', 'O kopii údajů, které o vás mají, a s kým je sdíleli.'] },
          { t: 'Jak na to', p: ['Pište z e-mailu, pod kterým vás znají, a uschovejte si kopii. Doklad totožnosti neposílejte, pokud o něj nepožádají a neuvedou důvod.'] },
          { t: 'Kolik mají času', p: ['Jeden měsíc. U složitého případu ho mohou prodloužit o další dva, ale musí vás o tom informovat během prvního měsíce.', 'Pokud neodpoví nebo vás odpověď nepřesvědčí, můžete podat stížnost u úřadu pro ochranu osobních údajů.'] },
        ],
      },
      dinero: {
        ruta: 'chteji-penize-nebo-nabizeji-odskodneni',
        titulo: 'Chtějí po mně peníze nebo mi nabízejí odškodnění',
        lema: 'Po úniku se může stát obojí. Buďte obezřetní: často jde o podvod.',
        partes: [
          { t: 'Pokud vyhrožují zveřejněním vašich údajů', p: ['Neplaťte a neodpovídejte: platba nezaručí, že údaje smažou, a může přinést další požadavky.', 'Zprávy si uložte a oznamte to policii.'] },
          { t: 'Pokud vám nabízejí odškodnění', p: ['Buďte obezřetní, pokud jste o ně nežádali, pokud přišlo s odkazem nebo pokud chtějí heslo či platbu předem.', 'Ověřte si to na oficiálním webu organizace, bez použití odkazu ze zprávy.'] },
          { t: 'Kdy ho opravdu lze žádat', p: ['Právo na ochranu osobních údajů vám dává nárok na odškodnění, pokud ho organizace porušila a způsobila vám tím újmu, majetkovou nebo nemajetkovou.', 'Samotný únik nestačí: újmu musíte prokázat. Důvodná obava ze zneužití vašich údajů se může počítat.', 'Žádá se u organizace nebo u soudu. Úřad pro ochranu osobních údajů může ukládat sankce, ale odškodnění obvykle nepřiznává. Uschovejte si faktury, oznámení a zprávy a nejdřív se poraďte s právníkem nebo spotřebitelskou organizací.'] },
        ],
      },
    },
  },
  meses: {
    titulo: 'Měsíc v číslech',
    lema: 'Souhrn každého měsíce podle případů, které shromažďujeme.',
    casos: 'Případy v měsíci',
    anterior: 'Předchozí měsíc: {x}',
    destacados: 'Případy s nejvyšším rizikem',
    nota: 'Čísla se mohou mírně změnit, pokud se o případech z daného měsíce dozvíme později.',
    base: 'Případy z tohoto měsíce, u nichž je znám druh údajů: {x}.',
    otros: 'Další měsíce',
  },
}

export default guias
