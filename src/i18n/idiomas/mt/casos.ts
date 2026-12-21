import type { Casos } from '../es/casos'

const casos: Casos = {
  proveedores: {
    titulo: 'Fornituri attakkati',
    lema: 'Xi drabi l-attakk ma jkunx fuq il-kumpanija li taf, iżda fuq oħra li taħdem għaliha.',
    de: 'Entitajiet milquta permezz ta’ {x}',
    texto: 'Jekk kellek x’taqsam ma’ xi waħda minn dawn l-entitajiet, id-data tiegħek setgħet ħarġet mis-sistemi ta’ {x}, anki jekk dan l-isem ma jfissirlek xejn. Jista’ jkun hemm aktar minn attakk wieħed.',
    quien: 'Lil min tikteb? Normalment lill-entità li kellek x’taqsam magħha: hija li qabbdet is-servizz u hija li għandha twieġbek.',
    ficha: 'Paġna dwar {x}',
    otros: 'Fornituri oħra',
  },
  estados: {
    estado: 'Stat',
    confirmada: 'Ikkonfermat',
    pendiente: 'Għad irid jiġi kkonfermat',
    anunciada: 'Imħabbar mill-attakkant',
    todos: 'L-istati kollha',
    nota: '“Ikkonfermat” ifisser li ssemmih l-entità, awtorità, l-istampa jew ir-reġistru oriġinali. “Imħabbar mill-attakkant” ifisser li l-entità ma kkonfermatux.',
  },
  consulta: {
    titulo: 'Jagħmel sens li tikteb minn issa?',
    ayuda: 'Tliet mistoqsijiet biex jiggwidawk. Ma naħżnux ir-risposti tiegħek.',
    p1: 'Int jew kont klijent, utent jew impjegat ta’ din l-entità?',
    p2: 'Avżatek jew ikkonfermat liema data ntlaqtet?',
    p3: 'Diġà ktibtilha?',
    si: 'Iva',
    no: 'Le',
    inicio: 'Wieġeb u nissuġġerulek il-pass li jmiss. Id-deċiżjoni hija tiegħek.',
    ajeno: 'Jekk qatt ma kellek x’taqsam mal-entità, forsi ma ntlaqattx. Jekk irċevejt avviż, l-ewwel iċċekkja li hu ġenwin.',
    puedes: 'Tista’ tistaqsiha jekk intlaqattx u b’liema data. Aqra sew l-ittra qabel tibgħatha.',
    escrito: 'Jekk għadda xahar mingħajr risposta, tista’ tibgħat tfakkira jew tmur għand l-awtorità tal-protezzjoni tad-data.',
  },
  queHacer: {
    titulo: 'X’tagħmel għal kull tip ta’ data',
    lema: 'Immarka d-data msemmija fl-avviż u tara x’tagħmel l-ewwel. Ma naħżnux dak li timmarka.',
    pregunta: 'Liema data tiegħek ħarġet?',
    despues: 'Trid tistaqsi lill-entità? Fittixha u ara jekk jagħmilx sens li tikteb minn issa.',
    datos: {
      clave: { nombre: 'Password', primero: 'Ibdilha f’dak is-servizz u kull fejn tużaha.', luego: 'Imbagħad ixgħel il-verifika f’żewġ passi.' },
      tarjeta: { nombre: 'Kard tal-bank', primero: 'Avża lill-bank u staqsi jekk il-kard għandhiex titħassar.', luego: 'Iċċekkja l-ħlasijiet u kkontesta kemm jista’ jkun malajr dawk li ma tagħrafx.' },
      banco: { nombre: 'Kont tal-bank', primero: 'Avża lill-bank li n-numru tal-kont tiegħek ħareġ u ċċekkja t-tranżazzjonijiet.', luego: 'Ikkontesta mal-bank dawk li ma awtorizzajtx.' },
      documento: { nombre: 'Dokument tal-identità jew sigurtà soċjali', primero: 'Oqgħod attent għal kuntratti jew self f’ismek li ma tlabtx.', luego: 'Jekk ħarġet kopja, staqsi lill-pulizija jekk għandekx tirrapportaha u ġġedded id-dokument. Jekk xi ħadd juża l-identità tiegħek, irrapportah.' },
      salud: { nombre: 'Data dwar is-saħħa', primero: 'Tafdax lil min isemmiha biex jitolbok flus jew aktar data.', luego: 'Anki jekk jaf dettalji veri, tista’ tkun frodi.' },
      contacto: { nombre: 'Telefon, email jew indirizz', primero: 'Tafdax telefonati u messaġġi li jsemmu l-każ biex jitolbuk passwords jew ħlasijiet.', luego: 'Idħol int fis-sit uffiċjali, mhux minn link li jibagħtulek.' },
    },
  },
  baja: {
    titulo: 'M’intix aktar klijent?',
    texto: 'Tista’ titlob li jħassru d-data dwarek li m’għadhomx jeħtieġu. Hekk ikun hemm inqas x’titlef jekk jerġa’ jiġri.',
    retener: 'Jistgħu jżommu dak li titlob il-liġi, bħall-fatturi, iżda għandhom jgħidulek x’inhu u għaliex.',
    bloqueo: 'Fi Spanja, dak li għandu jinżamm bil-liġi, bħall-fatturi, irid jiġi mblokkat biex ma jintużax għal skopijiet oħra.',
    cliente: 'Jekk għadek klijent, l-ewwel trid tagħlaq il-kont jew il-kuntratt.',
    consejo: 'Ikteb mill-email li jafuk biha u tehmiżx dokument tal-identità jekk ma jitolbuhx b’raġuni.',
    modelo: '{x}: mudell uffiċjali',
    web: '{x}: sit uffiċjali',
  },
  correccion: {
    titulo: 'Hemm xi żball f’din il-paġna?',
    texto: 'Tista’ tiktbilna, iżda naġġornaw il-paġni b’dak li tippubblika l-entità kkonċernata, is-siti li jsegwu t-tnixxijiet tad-data u l-midja. Jekk fil-futur nagħmluha b’mod ieħor, ngħidu hawn.',
    entidad: 'Jekk tirrappreżenta l-entità, l-aktar utli hu li tippubblika stqarrija: nżidu link għaliha mal-fonti l-oħra.',
    escribir: 'Ikteb lil ContactDPO',
    asunto: 'Paġna dwar {x}',
  },
}

export default casos
