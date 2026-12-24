import type { Guias } from '../es/guias'

const guias: Guias = {
  guias: {
    titulo: 'Gwidi',
    lema: 'Risposti qosra għal dak li l-aktar jinkwieta wara ksur ta’ data.',
    todas: 'Il-gwidi kollha',
    otras: 'Gwidi oħra',
    fuentes: 'Fuq xiex nibbażaw',
    lista: {
      documento: {
        ruta: 'id-dokument-tal-identita-tieghi-gie-zvelat',
        titulo: 'Id-dokument tal-identità tiegħi ġie żvelat: x’nagħmel?',
        lema: 'B’kopja tad-dokument hu aktar faċli li xi ħadd jagħmilha ta’ bir-ruħu li hu int milli bin-numru biss. Dan hu li għandek toqgħod attent għalih.',
        partes: [
          { t: 'Sir af x’ġie żvelat', p: ['Staqsi lill-organizzazzjoni jekk ġiex żvelat in-numru biss jew ukoll ritratt jew kopja tad-dokument.'] },
          { t: 'Segwi x’isir f’ismek', p: ['Iċċekkja l-kontijiet tiegħek u oqgħod attent għal ittri, kontijiet jew avviżi ta’ dejn li ma tagħrafx.', 'Itlob lir-reġistri tal-kreditu u tad-debituri f’pajjiżek id-data li għandhom dwarek. L-ewwel kopja hi bla ħlas.'] },
          { t: 'Jekk xi ħadd diġà uża l-identità tiegħek', p: ['Irrapportah lill-pulizija u żomm kopja tar-rapport.', 'Ibgħatha lill-kumpanija fejn sar xi ftehim f’ismek u itlobha tħassru u tneħħi d-dejn.'] },
          { t: 'Meta għandek iġġeddu', p: ['Jekk ġiet żvelata kopja, staqsi lill-pulizija jew lill-uffiċċju li joħorġu jekk għandekx iġġeddu. F’xi pajjiżi n-numru ma jinbidilx.'] },
        ],
      },
      banco: {
        ruta: 'ghandhom-in-numru-tal-kont-tieghi',
        titulo: 'Għandhom in-numru tal-kont tiegħi: x’jistgħu jagħmlu?',
        lema: 'Jistgħu jippruvaw jieħdu flus b’debitu dirett jew jagħmluha ta’ bir-ruħhom li huma l-bank tiegħek.',
        partes: [
          { t: 'L-ewwel nett', p: ['Għarraf lill-bank u ċċekkja t-tranżazzjonijiet ta’ spiss, anke dawk żgħar.', 'Staqsi jekk tistax tillimita liema kumpaniji jistgħu jieħdu flus b’debitu dirett.'] },
          { t: 'Jekk tara ħlas li ma awtorizzajtx', p: ['Irrapportah lill-bank malli tarah: l-itwal terminu hu ta’ tlettax-il xahar.', 'Il-bank irid jagħtik lura l-flus sa mhux aktar tard minn tmiem il-jum tax-xogħol ta’ wara. Jista’ jdewwem biss jekk ikollu raġunijiet biex jissuspetta li l-frodi għamiltha int.', 'Debitu dirett f’euro li kont awtorizzajt jista’ jingħata lura fi żmien tmien ġimgħat. Għal muniti oħra, staqsi lill-bank.'] },
          { t: 'Oqgħod attent għat-telefonata tal-“bank”', p: ['Min għandu ismek u n-numru tal-kont tiegħek jista’ jagħmilha ta’ bir-ruħu li qed iċempel mill-bank tiegħek. Tagħtix kodiċijiet jew passwords u ċċaqlaqx flus lejn “kont sigur”.', 'Aqta’ t-telefonata u ċempel int in-numru li hemm fuq il-kard tiegħek.'] },
        ],
      },
      clave: {
        ruta: 'il-password-tieghi-giet-zvelata',
        titulo: 'Il-password tiegħi ġiet żvelata: liema nibdel l-ewwel?',
        lema: 'Il-periklu mhux biss għall-kont milqut, iżda għal dawk kollha bl-istess password.',
        partes: [
          { t: 'Ibdel dawn l-ewwel', p: ['Dik tas-servizz milqut u dik tal-email tiegħek, għax permezz tagħha jiġu rkuprati l-oħrajn.', 'Imbagħad il-bank, il-ħwienet fejn hemm il-kard tiegħek issejvjata u n-networks soċjali, jekk kont tuża l-istess password jew waħda simili.'] },
          { t: 'Keċċi lil min diġà daħal', p: ['Oħroġ mill-kont fuq apparati oħra. Fl-email, iċċekkja li ħadd ma biddel id-dettalji tal-irkupru jew żied xi inoltru.'] },
          { t: 'Anke jekk kienet ikkriptata', p: ['Il-passwords ikkriptati kultant jistgħu jinkisru, speċjalment dawk qosra jew komuni. Ibdilha xorta waħda.'] },
          { t: 'Ixgħel il-verifika f’żewġ passi', p: ['B’hekk, min għandu l-password tiegħek ikun jonqsu t-tieni pass. Is-soltu tinsab fis-settings tas-sigurtà tal-kont.'] },
          { t: 'Waħda differenti għal kull sit', p: ['Password manager joħloqhom u jiftakarhom għalik.'] },
        ],
      },
      mensajes: {
        ruta: 'kif-taghraf-messagg-falz',
        titulo: 'Kif tagħraf messaġġ falz wara ksur ta’ data',
        lema: 'Bid-data vera tiegħek, scam jidher ħafna aktar kredibbli.',
        partes: [
          { t: 'Sinjali ta’ twissija', p: ['Jgħaġġlek jew ibeżżgħek.', 'Jitolbok password, kodiċi jew ħlas.', 'Iridek tiftaħ link jew tinstalla xi ħaġa.', 'Juża d-data tiegħek biex jidher affidabbli. Li xi ħadd ikun jafha ma jurix min hu.'] },
          { t: 'Kif tivverifika', p: ['Tirrispondix u tużax il-link. Mur int fis-sit uffiċjali jew ċempel numru li diġà taf.', 'L-organizzazzjoni tista’ tabilħaqq tgħarrfek bl-email, iżda m’għandhiex bżonn il-password tiegħek biex tagħmel dan.'] },
          { t: 'Jekk diġà kklikkjajt jew tajt data', p: ['Jekk installajt xi ħaġa, aqta’ l-apparat mill-internet, tużahx biex tidħol fil-kontijiet tiegħek u itlob l-għajnuna.', 'Jekk tajt id-dettalji tal-kard jew kodiċi, ċempel lill-bank minnufih.', 'Jekk daħħalt password, ibdilha kull fejn tużaha, minn apparat li tafda.', 'Żomm il-messaġġ u rrapportah.'] },
        ],
      },
      preguntar: {
        ruta: 'kif-tistaqsi-kumpanija-dwar-id-data-tieghek',
        titulo: 'Kif tistaqsi kumpanija dwar id-data tiegħek',
        lema: 'Għandek dritt tkun taf x’data għandha dwarek, u trid tgħarrfek jekk ksur ta’ data jfisser riskju għoli għalik. Tistaqsi b’xejn.',
        partes: [
          { t: 'Lil min tikteb', p: ['Lill-uffiċjal tal-protezzjoni tad-data, jekk l-organizzazzjoni għandha wieħed. L-email is-soltu tkun fil-politika tal-privatezza. Jekk ma ssibhiex, ikteb lis-servizz tal-klijenti.'] },
          { t: 'X’titlob', p: ['Jekk id-data tiegħek intlaqtitx u liema.', 'X’ġara, minn meta u x’għamlu biex isolvuh.', 'Kopja tad-data li għandhom dwarek u ma’ min qasmuha.'] },
          { t: 'Kif tagħmilha', p: ['Ikteb mill-email li jafuk biha u żomm kopja. Tibgħatx id-dokument tal-identità jekk ma jitolbuhx b’raġuni.'] },
          { t: 'Kemm għandhom żmien', p: ['Xahar. Jistgħu jtawluh b’xahrejn oħra jekk il-każ ikun kumpless, iżda jridu jgħarrfuk fl-ewwel xahar.', 'Jekk ma jirrispondux jew ir-risposta ma tikkonvinċikx, tista’ tressaq ilment lill-awtorità tal-protezzjoni tad-data.'] },
        ],
      },
      dinero: {
        ruta: 'qed-jitolbuni-flus-jew-joffruli-kumpens',
        titulo: 'Qed jitolbuni flus jew joffruli kumpens',
        lema: 'Wara ksur ta’ data jistgħu jiġru t-tnejn. Oqgħod attent: ħafna drabi jkun scam.',
        partes: [
          { t: 'Jekk jheddu li jippubblikaw id-data tiegħek', p: ['Tħallasx u tirrispondix: il-ħlas ma jiggarantixxix li jħassruha u jista’ jġib talbiet oħra.', 'Żomm il-messaġġi u rrapporta l-każ lill-pulizija.'] },
          { t: 'Jekk joffrulek kumpens', p: ['Oqgħod attent jekk ma tlabtux, jekk jasal b’link jew jekk jitolbuk password jew ħlas bil-quddiem.', 'Iċċekkja fuq is-sit uffiċjali tal-organizzazzjoni, mingħajr ma tuża l-link tal-messaġġ.'] },
          { t: 'Meta tista’ tabilħaqq titolbu', p: ['Il-liġi tal-protezzjoni tad-data tagħtik dritt għal kumpens jekk l-organizzazzjoni kisritha u dan ikkawżalek ħsara, materjali jew morali.', 'Il-ksur waħdu mhux biżżejjed: trid tipprova l-ħsara. Il-biża’ fondata li d-data tiegħek tintuża ħażin tista’ tgħodd.', 'Titolbu lill-organizzazzjoni jew fil-qorti. L-awtorità tal-protezzjoni tad-data tista’ timponi sanzjonijiet, iżda s-soltu ma tagħtix kumpens. Żomm kontijiet, rapporti u messaġġi, u l-ewwel ikkonsulta avukat jew assoċjazzjoni tal-konsumaturi.'] },
        ],
      },
    },
  },
  meses: {
    titulo: 'Ix-xahar f’numri',
    lema: 'Sommarju ta’ kull xahar, magħmul mill-każijiet li niġbru.',
    casos: 'Każijiet tax-xahar',
    anterior: 'Ix-xahar ta’ qabel: {x}',
    destacados: 'Każijiet bl-ogħla riskju',
    nota: 'Iċ-ċifri jistgħu jinbidlu ftit jekk aktar tard isiru magħrufa każijiet ta’ dak ix-xahar.',
    base: 'Każijiet ta’ dan ix-xahar fejn it-tip ta’ data hu magħruf: {x}.',
    otros: 'Xhur oħra',
  },
}

export default guias
