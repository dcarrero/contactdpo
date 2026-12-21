import type { Casos } from '../es/casos'

const casos: Casos = {
  proveedores: {
    titulo: 'Soláthraithe a ndearnadh ionsaí orthu',
    lema: 'Uaireanta ní ar an gcuideachta a bhfuil aithne agat uirthi a dhéantar an t-ionsaí, ach ar cheann eile a oibríonn di.',
    de: 'Eagraíochtaí a ndearnadh difear dóibh: {x}',
    texto: 'Má bhí baint agat le haon cheann de na heagraíochtaí seo, d’fhéadfadh do shonraí a bheith sceite ó chórais {x}, fiú mura n-aithníonn tú an t-ainm. D’fhéadfadh níos mó ná ionsaí amháin a bheith i gceist.',
    quien: 'Cé dó ar cheart scríobh? De ghnáth, don eagraíocht a raibh baint agat léi: is í a d’fhostaigh an tseirbhís agus is í ba cheart freagra a thabhairt ort.',
    ficha: 'Leathanach: {x}',
    otros: 'Soláthraithe eile',
  },
  estados: {
    estado: 'Stádas',
    confirmada: 'Deimhnithe',
    pendiente: 'Le deimhniú',
    anunciada: 'Maíte ag an ionsaitheoir',
    todos: 'Gach stádas',
    nota: 'Ciallaíonn “Deimhnithe” go dtuairiscíonn an eagraíocht, údarás, an preas nó an clár bunaidh é. Ciallaíonn “Maíte ag an ionsaitheoir” nár dheimhnigh an eagraíocht é.',
  },
  consulta: {
    titulo: 'An fiú scríobh cheana féin?',
    ayuda: 'Trí cheist chun cabhrú leat. Ní stórálaimid do fhreagraí.',
    p1: 'An custaiméir, úsáideoir nó fostaí de chuid na heagraíochta seo thú, nó arbh ea riamh?',
    p2: 'Ar chuir sí ar an eolas thú nó ar dheimhnigh sí cé na sonraí atá i gceist?',
    p3: 'Ar scríobh tú chuici cheana?',
    si: 'Tá',
    no: 'Níl',
    inicio: 'Freagair agus molfaimid an chéad chéim eile. Fútsa atá an cinneadh.',
    ajeno: 'Mura raibh baint agat riamh leis an eagraíocht, b’fhéidir nach mbaineann sé leat. Má fuair tú fógra, seiceáil ar dtús go bhfuil sé fíor.',
    puedes: 'Is féidir leat fiafraí an ndearnadh difear duit agus cé na sonraí atá i gceist. Léigh an litir go cúramach sula seolann tú í.',
    escrito: 'Má tá mí caite gan freagra, is féidir leat meabhrúchán a sheoladh nó dul chuig an údarás cosanta sonraí.',
  },
  queHacer: {
    titulo: 'Cad is ceart a dhéanamh le gach cineál sonraí',
    lema: 'Roghnaigh na sonraí a luaitear san fhógra agus feicfidh tú cad ba cheart a dhéanamh ar dtús. Ní stórálaimid do roghanna.',
    pregunta: 'Cé na sonraí de do chuid a sceitheadh?',
    despues: 'Ar mhaith leat ceist a chur ar an eagraíocht? Cuardaigh í agus féach an fiú scríobh cheana féin.',
    datos: {
      clave: { nombre: 'Pasfhocal', primero: 'Athraigh é sa tseirbhís sin agus gach áit eile a n-úsáideann tú é.', luego: 'Ansin cuir fíorú dhá chéim ar siúl.' },
      tarjeta: { nombre: 'Cárta bainc', primero: 'Cuir do bhanc ar an eolas agus fiafraigh ar cheart an cárta a chur ar ceal.', luego: 'Seiceáil na híocaíochtaí agus déan agóid a luaithe is féidir fúthu siúd nach n-aithníonn tú.' },
      banco: { nombre: 'Cuntas bainc', primero: 'Inis do do bhanc gur sceitheadh uimhir do chuntais agus seiceáil na hidirbhearta.', luego: 'Déan agóid le do bhanc fúthu siúd nár údaraigh tú.' },
      documento: { nombre: 'Doiciméad aitheantais nó UPSP', primero: 'Bí ar an airdeall faoi chonarthaí nó iasachtaí i d’ainm nár iarr tú.', luego: 'Má sceitheadh cóip, fiafraigh de na gardaí ar cheart é a thuairisciú agus an doiciméad a athnuachan. Má úsáideann duine d’aitheantas, tuairiscigh é.' },
      salud: { nombre: 'Sonraí sláinte', primero: 'Bí amhrasach faoi dhuine ar bith a luann iad chun airgead nó tuilleadh sonraí a iarraidh.', luego: 'Fiú má tá mionsonraí fíora ar eolas aige, d’fhéadfadh gur camscéim atá ann.' },
      contacto: { nombre: 'Fón, ríomhphost nó seoladh', primero: 'Bí amhrasach faoi ghlaonna agus teachtaireachtaí a luann an cás chun pasfhocail nó íocaíochtaí a iarraidh.', luego: 'Téigh chuig an suíomh oifigiúil tú féin, ní trí nasc a sheoltar chugat.' },
    },
  },
  baja: {
    titulo: 'Nach custaiméir thú a thuilleadh?',
    texto: 'Is féidir leat iarraidh orthu na sonraí fút nach bhfuil gá acu leo a thuilleadh a scriosadh. Beidh níos lú le cailleadh má tharlaíonn sé arís.',
    retener: 'Féadfaidh siad an méid a éilíonn an dlí a choinneáil, mar shampla sonraisc, ach caithfidh siad a rá leat cad é agus cén fáth.',
    bloqueo: 'Sa Spáinn, an méid is gá a choinneáil de réir dlí, mar shampla sonraisc, caithfear é a bhlocáil ionas nach n-úsáidfear chun críocha eile é.',
    cliente: 'Má tá tú fós i do chustaiméir, beidh ort do chuntas nó do chonradh a dhúnadh ar dtús.',
    consejo: 'Scríobh ón seoladh ríomhphoist lena n-aithníonn siad thú, agus ná cuir do dhoiciméad aitheantais leis mura n-iarrann siad é le cúis.',
    modelo: '{x}: teimpléad oifigiúil',
    web: '{x}: suíomh oifigiúil',
  },
  correccion: {
    titulo: 'An bhfuil rud éigin mícheart ar an leathanach seo?',
    texto: 'Is féidir leat scríobh chugainn, ach nuashonraímid na leathanaigh leis an méid a fhoilsíonn an eagraíocht lena mbaineann, suíomhanna a leanann sceitheanna sonraí agus na meáin. Má dhéanaimid é ar bhealach eile amach anseo, inseoimid anseo é.',
    entidad: 'Má dhéanann tú ionadaíocht ar an eagraíocht, is fearr ráiteas a fhoilsiú: cuirfimid nasc leis in éineacht leis na foinsí eile.',
    escribir: 'Scríobh chuig ContactDPO',
    asunto: 'Leathanach: {x}',
  },
}

export default casos
