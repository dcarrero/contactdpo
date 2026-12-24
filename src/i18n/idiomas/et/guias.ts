import type { Guias } from '../es/guias'

const guias: Guias = {
  guias: {
    titulo: 'Juhendid',
    lema: 'Lühikesed vastused sellele, mis pärast andmeleket kõige rohkem muret teeb.',
    todas: 'Kõik juhendid',
    otras: 'Teised juhendid',
    fuentes: 'Millele tugineme',
    lista: {
      documento: {
        ruta: 'minu-isikut-toendav-dokument-lekkis',
        titulo: 'Minu isikut tõendav dokument lekkis: mida teha?',
        lema: 'Dokumendi koopiaga on lihtsam sinuna esineda kui ainult numbriga. Seda tasub jälgida.',
        partes: [
          { t: 'Uuri välja, mis lekkis', p: ['Küsi asutuselt, kas lekkis ainult number või ka dokumendi foto või koopia.'] },
          { t: 'Jälgi, mida sinu nimel tehakse', p: ['Kontrolli oma kontosid ja suhtu ettevaatusega kirjadesse, arvetesse või võlanõuetesse, mida sa ära ei tunne.', 'Küsi oma riigi krediidi- ja võlaregistritelt andmeid, mis neil sinu kohta on. Esimene koopia on tasuta.'] },
          { t: 'Kui keegi on sinu identiteeti juba kasutanud', p: ['Tee politseile avaldus ja hoia koopia alles.', 'Saada see ettevõttele, kus sinu nimel leping sõlmiti, ning palu leping tühistada ja võlg kustutada.'] },
          { t: 'Millal dokument uuendada', p: ['Kui lekkis koopia, küsi politseilt või dokumendi väljaandjalt, kas peaksid selle uuendama. Mõnes riigis number uuendamisel ei muutu.'] },
        ],
      },
      banco: {
        ruta: 'neil-on-minu-kontonumber',
        titulo: 'Neil on minu kontonumber: mida nad teha saavad?',
        lema: 'Nad võivad proovida raha otsekorraldusega võtta või esineda sinu pangana.',
        partes: [
          { t: 'Kõigepealt', p: ['Teavita panka ja kontrolli sageli kontoliikumisi, ka väikseid.', 'Küsi, kas saad piirata, millised ettevõtted tohivad otsekorraldusega raha võtta.'] },
          { t: 'Kui näed makset, mida sa ei kinnitanud', p: ['Teata sellest pangale kohe, kui seda märkad: pikim tähtaeg on kolmteist kuud.', 'Pank peab raha tagastama hiljemalt järgmise tööpäeva lõpuks. Ta võib viivitada ainult siis, kui tal on alust kahtlustada, et pettuse panid toime sina.', 'Eurodes otsekorraldust, mille olid kinnitanud, saab tagasi nõuda kaheksa nädala jooksul. Muude valuutade kohta küsi pangast.'] },
          { t: 'Ettevaatust „panga“ kõnega', p: ['See, kellel on sinu nimi ja kontonumber, võib teeselda, et helistab sinu pangast. Ära anna koode ega paroole ega kanna raha „turvalisele kontole“.', 'Lõpeta kõne ja helista ise oma kaardil olevale numbrile.'] },
        ],
      },
      clave: {
        ruta: 'minu-parool-lekkis',
        titulo: 'Minu parool lekkis: millised esimesena vahetada?',
        lema: 'Ohus pole ainult lekkinud konto, vaid kõik sama parooliga kontod.',
        partes: [
          { t: 'Vaheta kõigepealt need', p: ['Lekkinud teenuse ja oma e-posti parool, sest e-posti kaudu taastatakse teised.', 'Seejärel pank, poed, kuhu su kaart on salvestatud, ja sotsiaalmeedia, kui kasutasid sama või sarnast parooli.'] },
          { t: 'Logi välja need, kes on juba sisse pääsenud', p: ['Logi teistest seadmetest välja. Kontrolli e-postis, et keegi pole muutnud taastamisandmeid ega lisanud edasisuunamist.'] },
          { t: 'Isegi kui see oli krüpteeritud', p: ['Krüpteeritud paroole saab mõnikord lahti murda, eriti lühikesi või levinud paroole. Vaheta see ikkagi ära.'] },
          { t: 'Lülita sisse kaheastmeline kinnitamine', p: ['Nii jääb sellel, kellel on su parool, teine samm puudu. Tavaliselt leiad selle konto turvaseadetest.'] },
          { t: 'Igale saidile oma parool', p: ['Paroolihaldur loob need ja jätab need sinu eest meelde.'] },
        ],
      },
      mensajes: {
        ruta: 'kuidas-ara-tunda-voltssonumit',
        titulo: 'Kuidas ära tunda võltssõnumit pärast andmeleket',
        lema: 'Sinu päris andmetega tundub pettus palju usutavam.',
        partes: [
          { t: 'Ohumärgid', p: ['See kiirustab või hirmutab sind.', 'See küsib parooli, koodi või makset.', 'See tahab, et avaksid lingi või paigaldaksid midagi.', 'See kasutab sinu andmeid, et usaldusväärne näida. See, et keegi neid teab, ei tõesta, kes ta on.'] },
          { t: 'Kuidas kontrollida', p: ['Ära vasta ega kasuta linki. Mine ise ametlikule veebisaidile või helista numbrile, mida juba tead.', 'Asutus võib sind tõesti e-postiga teavitada, kuid selleks pole tal sinu parooli vaja.'] },
          { t: 'Kui oled juba klõpsanud või andmeid andnud', p: ['Kui paigaldasid midagi, ühenda seade internetist lahti, ära logi sellega oma kontodele sisse ja palu abi.', 'Kui andsid kaardiandmed või koodi, helista kohe panka.', 'Kui sisestasid parooli, vaheta see usaldusväärsest seadmest kõikjal, kus seda kasutad.', 'Hoia sõnum alles ja teata sellest.'] },
        ],
      },
      preguntar: {
        ruta: 'kuidas-kusida-ettevottelt-oma-andmeid',
        titulo: 'Kuidas küsida ettevõttelt oma andmete kohta',
        lema: 'Sul on õigus teada, millised andmed tal sinu kohta on, ja ta peab sind teavitama, kui leke tähendab sulle suurt ohtu. Küsimine on tasuta.',
        partes: [
          { t: 'Kellele kirjutada', p: ['Andmekaitseametnikule, kui asutusel see on. E-posti aadress on tavaliselt privaatsuspoliitikas. Kui sa seda ei leia, kirjuta klienditeenindusse.'] },
          { t: 'Mida küsida', p: ['Kas leke puudutab sinu andmeid ja milliseid.', 'Mis juhtus, mis ajast ja mida on selle lahendamiseks tehtud.', 'Koopiat andmetest, mis neil sinu kohta on, ja kellega nad on neid jaganud.'] },
          { t: 'Kuidas seda teha', p: ['Kirjuta e-posti aadressilt, mille järgi sind tuntakse, ja hoia koopia alles. Ära saada isikut tõendavat dokumenti, kui seda ei küsita põhjendusega.'] },
          { t: 'Kui palju neil aega on', p: ['Üks kuu. Keerulise juhtumi korral võivad nad seda kahe kuu võrra pikendada, kuid peavad sulle sellest esimese kuu jooksul teatama.', 'Kui nad ei vasta või vastus sind ei veena, võid esitada kaebuse andmekaitseasutusele.'] },
        ],
      },
      dinero: {
        ruta: 'minult-nouavad-raha-voi-pakuvad-huvitist',
        titulo: 'Minult nõutakse raha või pakutakse hüvitist',
        lema: 'Pärast andmeleket võib juhtuda mõlemat. Ole ettevaatlik: sageli on see pettus.',
        partes: [
          { t: 'Kui ähvardatakse sinu andmed avaldada', p: ['Ära maksa ega vasta: maksmine ei taga andmete kustutamist ja võib tuua uusi nõudmisi.', 'Hoia sõnumid alles ja tee politseile avaldus.'] },
          { t: 'Kui sulle pakutakse hüvitist', p: ['Ole ettevaatlik, kui sa pole seda küsinud, kui sellega on kaasas link või kui küsitakse parooli või ettemaksu.', 'Kontrolli seda asutuse ametlikul veebisaidil, kasutamata sõnumis olevat linki.'] },
          { t: 'Millal saab hüvitist tõesti nõuda', p: ['Andmekaitseõigus annab sulle õiguse hüvitisele, kui asutus on seda rikkunud ja see on sulle kahju tekitanud, kas varalist või mittevaralist.', 'Ainult lekkest ei piisa: kahju tuleb tõendada. Põhjendatud hirm, et sinu andmeid kuritarvitatakse, võib arvesse minna.', 'Seda nõutakse asutuselt või kohtus. Andmekaitseasutus võib määrata karistusi, kuid tavaliselt hüvitist välja ei mõista. Hoia alles arved, avaldused ja sõnumid ning küsi enne nõu juristilt või tarbijaorganisatsioonilt.'] },
        ],
      },
    },
  },
  meses: {
    titulo: 'Kuu arvudes',
    lema: 'Iga kuu kokkuvõte meie kogutud juhtumite põhjal.',
    casos: 'Kuu juhtumid',
    anterior: 'Eelmine kuu: {x}',
    destacados: 'Suurima riskiga juhtumid',
    nota: 'Arvud võivad veidi muutuda, kui selle kuu juhtumeid tuleb hiljem välja.',
    base: 'Selle kuu juhtumid, mille puhul on andmete liik teada: {x}.',
    otros: 'Teised kuud',
  },
}

export default guias
