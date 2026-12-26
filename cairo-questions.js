// Fråga | rätt svar | två distraktorer. Spelets quiz blandar alternativen.
const cairoRows = text => text.trim().split('\n').map(line => {
  const [t,...a] = line.split('|');
  return {t,a,c:0};
});

cityKnowledge11.Kairo = cairoRows(`
Vilket lands huvudstad är Kairo?|Egyptens|Sudans|Jordaniens
Vilken flod rinner genom Kairo?|Nilen|Tigris|Eufrat
Vad heter Kairo på standardarabiska?|Al-Qahira|Al-Quds|Al-Iskandariya
Vad betyder Al-Qahira ungefär?|Den segerrika|Den vita|Den heliga
På vilken kontinent ligger Kairo?|Afrika|Asien|Europa
Vilket hav mynnar Nilen ut i?|Medelhavet|Röda havet|Svarta havet
Vilket landskap breder ut sig norr om Kairo?|Nildeltat|Sinaiöknen|Nubiska bergen
Vilken stad gränsar till Kairo i väster över Nilen?|Giza|Suez|Luxor
Vilket är Egyptens officiella språk?|Arabiska|Turkiska|Persiska
Vad heter den lokala valutan?|Egyptiskt pund|Egyptisk dinar|Egyptisk dirham
Hur många piastrar går på ett egyptiskt pund?|100|10|60
Vilken valutakod ser du på växlingskontoret?|EGP|GBP|AED
Vilken sida av vägen ska bilister hålla sig på i Kairo?|Höger|Vänster|Olika beroende på veckodag
Vilket klimat har Kairo?|Hett ökenklimat|Tropiskt regnklimat|Kallt stäppklimat
När är dagstemperaturen oftast lägst?|I januari|I juni|I augusti
Vad för khamsinvinden ofta med sig?|Sand och damm|Hagel och snö|Kall havsdimma
När är khamsinvindar vanligast i Egypten?|Våren|Hösten|Midvintern
Vilken kuststad ligger nordväst om Kairo?|Alexandria|Hurghada|Aswan
Vilken kanal öster om Kairo förbinder två hav?|Suezkanalen|Panamakanalen|Korintkanalen
Vilken halvö ligger bortom Suezkanalen från Kairo sett?|Sinai|Anatolien|Krim
Vilket år började fatimiderna anlägga staden som fick namnet Al-Qahira?|969|641|1258
Vilken dynasti grundade Al-Qahira?|Fatimiderna|Abbasiderna|Osmanska dynastin
Vilken tidigare stad låg söder om det fatimidiska Kairo?|Fustat|Petra|Tyros
Vem grundade Fustat?|Amr ibn al-As|Saladin|Ramses II
Vilket fort i Gamla Kairo har romerska rötter?|Babylon|Qaitbay|Masada
Vilken kyrka är byggd över en port i Babylonfortet?|Hängande kyrkan|Födelsekyrkan|Gravkyrkan
Vilken kristen tradition präglar Gamla Kairo?|Koptisk|Luthersk|Anglikansk
Vad är Ben Ezra i Gamla Kairo?|En synagoga|En teater|En stadsport
Vad är Kairo-genizan känd för?|Bevarade handskrifter|Mumifierade katter|Romerska mosaiker
Vilken moské grundades i Fustat i samband med den arabiska erövringen på 600-talet?|Amr ibn al-As|Al-Azhar|Al-Rifai
Vilken av Kairos moskéer har en berömd yttre spiraltrappa på minareten?|Ibn Tuluns|Muhammad Alis|Al-Husseins
Vilken härskare lät bygga Kairos citadell på 1100-talet?|Saladin|Akhenaton|Ismail pascha
Vilka härskade i Kairo omedelbart före osmanernas erövring 1517?|Mamlukerna|Romarna|Hyksos
Vilket rike intog Kairo 1517?|Osmanska riket|Perserriket|Mongolväldet
Vilken fransk fältherre kom till Kairo 1798?|Napoleon Bonaparte|Charles de Gaulle|Jean d’Arc
Vilken europeisk stad inspirerade khediv Ismails nya centrum?|Paris|Aten|Lissabon
Vilket år togs historiska Kairo upp på Unescos världsarvslista?|1979|1902|2011
Vad är Bab Zuweila?|En stadsport|En hamn|En ö
Vilken gata genom historiska Kairo kantas av medeltida monument?|Al-Muizz|Talaat Harb|Corniche el-Nil
Vad betyder bab i många arabiska ortnamn?|Port|Flod|Klippa
Vad betyder Tahrir i torgets namn?|Befrielse|Marknad|Trädgård
Vilket torg blev centrum för protesterna 2011?|Tahrirtorget|Ramsestorget|Atabatorget
Vilket museum vid Tahrir öppnade 1902?|Egyptiska museet|Koptiska museet|Islamiska konstmuseet
Var ligger Grand Egyptian Museum?|Nära Gizas pyramider|På ön Roda|I citadellet
Vart gick faraonernas gyllene parad 2021?|Nationalmuseet för egyptisk civilisation|Operahuset|Kairotornet
Vad flyttades under den gyllene paraden?|Kungliga mumier|Obelisker|Tempelportar
I vilken del av Kairo finns civilisationsmuseet NMEC?|Fustat|Zamalek|Heliopolis
Vilken park anlades på en tidigare avfallshög i historiska Kairo?|Al-Azharparken|Hyde Park|Gabalayaparken
Vilken förstad grundades på initiativ av bland andra baron Édouard Empain i början av 1900-talet?|Heliopolis|Fustat|Bulaq
Vad inspirerade formen på baron Empains palats?|Hinduiska tempel|Gotiska katedraler|Romerska akvedukter
På vilken ö står Kairotornet?|Gezira|Roda|Elefantine
Vilken blomma inspirerade Kairotornets mönster?|Lotus|Ros|Tulpan
Hur högt är Kairotornet ungefär?|187 meter|67 meter|387 meter
Vilket område ligger på norra Gezira?|Zamalek|Maadi|Helwan
Vilken bro har lejonstatyer vid brofästena?|Qasr el-Nil|Tower Bridge|Galatabron
På vilken ö i Kairo finns den bevarade nilometern från 800-talet?|Roda|Gezira|Elefantine vid Aswan
Vad mätte nilometern?|Vattenstånd|Vindstyrka|Dygnets timmar
Varför var Nilens högvatten viktigt för bönderna?|Det lämnade bördigt slam|Det sänkte salthalten i havet|Det stoppade all avdunstning
Vilken damm reglerar numera Nilens flöde långt söder om Kairo?|Höga dammen i Aswan|Hooverdammen|Karibadammen
Vad är en feluck?|En segelbåt|En droska|En spårvagn
Vilken form har en traditionell felucks latinsegel?|Trekantig|Rund|Kvadratisk
Åt vilket håll går resan uppströms mot Luxor?|Söderut|Norrut|Västerut
Vilket transportmedel fick Kairo 1987 som första stad i Afrika?|Tunnelbana|Ångtåg|Elbuss
Vad heter Kairos stora centralstation i folkmun?|Ramsesstationen|Victoriastationen|Hedjazstationen
Vilken kod har Cairo International Airport?|CAI|CIA|CPT
I vilken riktning från centrum ligger Cairo International Airport?|Nordost|Sydväst|Nordväst
Vad är en corniche längs Nilen?|En strandväg|Ett vattenfall|En färjeterminal
Vilken stad når du med tåg norrut till Medelhavet?|Alexandria|Aswan|Luxor
Vilka två klubbar möts i det klassiska Kairoderbyt?|Al Ahly och Zamalek|Arsenal och Chelsea|Milan och Inter
Vilken färg förknippas med Al Ahlys hemmatröja?|Röd|Grön|Blå
Vilken författare skrev Kairotrilogin?|Naguib Mahfouz|Orhan Pamuk|Chinua Achebe
Vilket Nobelpris fick Mahfouz 1988?|Litteratur|Fred|Fysik
Vilken sångerska kallades Österns stjärna?|Umm Kulthum|Édith Piaf|Miriam Makeba
På vilken ö finns Kairos moderna operahus?|Gezira|Roda|Elefantine
Vilken bransch gav Kairo smeknamnet Arabvärldens Hollywood?|Film|Textil|Bilindustri
Vilket universitet växte fram kring en fatimidisk moské?|Al-Azhar|Kairos universitet|Ain Shams
Åt vilket håll läses arabisk löptext?|Från höger till vänster|Från vänster till höger|Uppifrån och ner
Hur säger man tack på arabiska?|Shukran|Sabah al-khayr|Ma'a salama
Vad betyder sabah al-khayr?|God morgon|God natt|Tack så mycket
Vad betyder Misr på arabiska som landsnamn?|Egypten|Marocko|Libanon
Vad är koshari?|Ris, linser och pasta med sås|Fyllda dadlar|Grillad fisk
Vad är huvudingrediensen i ful medames?|Bondbönor|Potatis|Fisk
Vad görs egyptisk taameya ofta av?|Bondbönor|Lammkött|Ris
Vad är aish baladi?|Ett platt bröd|En grön soppa|En ost
Vilken del av växten används i molokhia?|Bladen|Rötterna|Barken
Vad är karkadé gjort av?|Hibiskus|Kaffe|Kakao
Vilken dryck pressas direkt ur sockerrör?|Asab|Karkadé|Kaffe
Vad är Umm Ali på dessertmenyn?|En mjölkig brödpudding|En kryddig gryta|Ett örtte
Vad är feteer meshaltet?|Ett bakverk i tunna lager|En bönröra|En fiskrätt
Vilken ingrediens ger tahini sin smak?|Sesamfrön|Korianderblad|Tomater
Vilken månad förknippas med lyktor som kallas fanous?|Ramadan|Muharram|Shawwal
Vad kallas måltiden som bryter fastan vid solnedgången?|Iftar|Suhoor|Meze
Vad heter måltiden före gryningen under ramadan?|Suhoor|Iftar|Koshari
Vilken högtid markerar slutet på ramadan?|Eid al-fitr|Eid al-adha|Sham el-Nessim
Vilken egyptisk vårfest firas ofta med picknick?|Sham el-Nessim|Midsommar|Nowruz i Iran
Vilken veckodag hålls den stora gemensamma middagsbönen i moskén?|Fredag|Lördag|Söndag
Vad är en souk?|En marknad|En skola|En fontän
Vad såldes traditionellt på Kairos tältmakargata?|Textilier med påsydda tygmönster|Glasögon|Papyrusrullar från faraotiden
Vilken bergsrygg reser sig öster om historiska Kairo?|Mokattam|Atlasbergen|Taurusbergen
Vad syftar smeknamnet De tusen minareternas stad på?|Kairos många moskéer|Kairos broar|Kairos palmer
`);

Object.assign(banks, {
  giza: cairoRows(`
Hur många stora kungapyramider dominerar Giza?|Tre|Fem|Sju
Vems pyramid är störst i Giza?|Cheops|Chefren|Mykerinos
Vilket egyptiskt namn motsvarar det grekiska namnet Cheops?|Khufu|Khafre|Menkaure
Åt vilken farao byggdes den mellersta av Gizas tre stora pyramider?|Chefren|Djoser|Sneferu
Vilket namn motsvarar Mykerinos?|Menkaure|Khufu|Khafre
Vilken är minst av de tre stora pyramiderna?|Mykerinos pyramid|Cheopspyramiden|Chefrens pyramid
Under vilken period byggdes de tre stora pyramiderna?|Gamla riket|Mellersta riket|Nya riket
Vilken dynasti tillhörde Cheops?|Fjärde|Artonde|Trettionde
Under vilket årtusende byggdes Cheopspyramiden?|Tredje årtusendet f.Kr.|Första årtusendet f.Kr.|Första årtusendet e.Kr.
Hur hög var Cheopspyramiden ursprungligen?|Cirka 147 meter|Cirka 75 meter|Cirka 230 meter
Hur lång är en bassida på Cheopspyramiden ungefär?|230 meter|95 meter|500 meter
Vilken form har Cheopspyramidens bas?|Kvadrat|Triangel|Hexagon
Hur är Cheopspyramidens sidor orienterade?|Mot väderstrecken|Mot solståndens soluppgångar enbart|Mot Medelhavets kustlinje
Vilken sten dominerar pyramidernas murverk?|Kalksten|Marmor|Basalt
Vilken sten användes i Cheopspyramidens kungakammare?|Granit|Skiffer|Sandsten
Varifrån kom mycket av den fina vita beklädnadsstenen?|Tura|Kreta|Sinai
Vilken pyramid har kvar en tydlig slät beklädnad vid toppen?|Chefrens|Cheops|Mykerinos
Varför kan Chefrens pyramid verka högre än Cheops?|Den står på högre mark|Den är dubbelt så bred|Den har en modern påbyggnad
Vilket av antikens sju underverk står ännu kvar?|Cheopspyramiden|Fyrtornet på Faros|Kolossen på Rhodos
Vilken funktion hade kungapyramiderna i Gizas gravkomplex?|Kungliga gravmonument|Spannmålslager|Fyrtorn
Vad kallas de låga rektangulära gravarna vid pyramiderna?|Mastabor|Minareter|Pyloner
Vad fann man i den södra båtgraven vid Cheopspyramiden som öppnades 1954?|En båt i delar|Järnvägsspår|Romerska vagnar
Vad kallas den höga sluttande passagen i Cheopspyramiden?|Stora galleriet|Konungarnas dal|Processionsvägen
Vilken partikel har använts för att kartlägga hålrum i Cheopspyramiden?|Myon|Proton från en accelerator|Alfapartikel
På vilken sida av Nilen ligger Gizaplatån?|Västra|Östra|På en ö mitt i floden
`),
  sphinx: cairoRows(`
Vilket djur har gett Sfinxen dess kropp?|Lejon|Tjur|Falk
Vilket slags huvud har Stora sfinxen?|Människohuvud|Bagghuvud|Örnhuvud
Åt vilket håll blickar Sfinxen?|Öster|Väster|Norr
Vilken solhändelse kan man se rakt österut vid vårdagjämningen från Giza?|Soluppgången|Solnedgången|Polstjärnan
Hur lång är Sfinxen ungefär?|73 meter|23 meter|173 meter
Hur hög är Sfinxen ungefär?|20 meter|60 meter|5 meter
Vilken bergart består Sfinxens kärna av?|Kalksten|Granit|Marmor
Hur skapades huvuddelen av Sfinxen?|Höggs ur berggrunden|Göts i brons|Murades av lertegel
Vilken farao kopplas oftast till Sfinxen i forskningen?|Chefren|Tutankhamun|Kleopatra VII
Vilket kungligt byggnadskomplex ligger Sfinxen nära?|Chefrens|Djosers|Akhenatons
Vilken huvudduk bär Sfinxen?|Nemes|Fez|Turban
Vilken del av ansiktet saknas tydligast?|Näsan|Båda ögonen|Hela hakan
Vilket belägg visar att Sfinxens näsa saknades redan före Napoleons fälttåg?|Äldre bilder visar den redan skadad|Statyn byggdes efter Napoleon|Näsan finns kvar
Vilken färg har man hittat spår av i ansiktet?|Rött|Lila|Turkost
Vad har periodvis täckt stora delar av kroppen?|Flygsand|Lava|Glaciäris
Vad står mellan framtassarna?|Drömstelen|Rosettastenen|En obelisk från Luxor
Vem lät resa Drömstelen?|Thutmosis IV|Ramses III|Cheops
Vad utlovades enligt prinsens dröm?|Kungamakten|En ny flod|Ett långt sjöäventyr
Vad skulle prinsen göra enligt stelen?|Röja bort sand|Förgylla pyramiderna|Bygga en stadsmur
Vilket rike tillhör Drömstelen tidsmässigt?|Nya riket|Gamla riket|Romerska riket
Vad betyder det arabiska namnet Abu al-Hawl ungefär?|Skräckens fader|Sandens moder|Flodens väktare
Vilken hållning har lejonkroppen?|Liggande med utsträckta framtassar|Stående på bakbenen|Hopkrupen i en ring
Vad skiljer Gizas sfinx från många grekiska sfinxer?|Den saknar vingar|Den har fiskstjärt|Den har tre huvuden
Varför vittrar olika delar av kroppen olika fort?|Stenlagren har olika hårdhet|Hela kroppen är av metall|Alla lager är identiska
Vilken typ av byggnad finns direkt framför Sfinxen i öster?|Ett tempel|En teater|Ett badhus
`),
  tahrir: cairoRows(`
Vid vilket torg ligger det klassiska Egyptiska museet?|Tahrirtorget|Ramsestorget|Talaat Harb-torget
Vilket år öppnade museibyggnaden vid Tahrir?|1902|1798|1952
Vilken färg har museets välkända fasad?|Rosa|Blå|Grön
Vem ritade museet vid Tahrir?|Marcel Dourgnon|Gustave Eiffel|Hassan Fathy
Från vilket land kom arkitekten Dourgnon?|Frankrike|Grekland|Italien
Vilken stil präglar museets fasad?|Nyklassicism|Gotik|Brutalism
Vilken egyptolog grundade en föregångare till museet i Bulaq?|Auguste Mariette|Howard Carter|Arthur Evans
Var är Mariette begravd?|I museets trädgård|I Cheopspyramiden|I Konungarnas dal
Vad hotade det äldre museet i Bulaq 1878?|En översvämning|Ett vulkanutbrott|En lavin
Vilken samling är museet särskilt känt för?|Fornegyptiska föremål|Vikingaskepp|Renässansmålningar
Vilken kung avbildas på Narmerpaletten?|Narmer|Ramses II|Djoser
Vad brukar de två kronorna på Narmerpaletten symbolisera?|Övre och Nedre Egypten|Sommar och vinter|Sol och måne
Vilket djur gestaltar guden Horus på Narmerpaletten?|Falk|Krokodil|Schakal
Vilket material dominerar i statyparet Rahotep och Nofret?|Målad kalksten|Brons|Trä
Var hittades statyerna av Rahotep och Nofret?|Meidum|Alexandria|Abu Simbel
Vilket djur skyddar kungens huvud i den berömda sittande Chefrenstatyn?|En falk|En flodhäst|En katt
Vilken farao brukar en liten elfenbensfigur från Abydos identifieras som?|Cheops|Hatshepsut|Seti I
Vad är en sarkofag?|En kista för en död person|En våg|En skrivtavla
Vad var kanopkärl avsedda att förvara vid mumifiering?|Inre organ|Mynt|Lampolja
Vad är en ushebti?|En liten gravfigur|Ett tempeltak|En båttyp
Vad omsluter en kartusch i en inskrift?|Ett kungligt namn|Ett årshjul|En karta
Vad tillverkades papyrusark av?|Växtstjälkar|Djurhudar|Fårull
Vilket föremål är en stele i en egyptisk samling?|En rest tavla med bild eller text|En halskedja|En stridsvagn
Vem ledde utgrävningen som hittade Tutankhamuns grav 1922?|Howard Carter|Heinrich Schliemann|Jean-François Champollion
Vilket museum ska du välja för att se de kungliga mumier som flyttades från Tahrir 2021?|NMEC|Koptiska museet|Gayer-Anderson-museet
`),
  citadel: cairoRows(`
Vad var citadellets ursprungliga huvuduppgift?|Försvara Kairo|Bevattna odlingar|Lagra handelsvaror
Vilket århundrade påbörjades Saladins citadell?|1100-talet|700-talet|1700-talet
Vilken dynasti grundade Saladin?|Ayyubiderna|Ptoleméerna|Fatimiderna
Vilket yttre hot bidrog till att Saladin befäste Kairo?|Korsfarare|Vikingar|Spanska conquistadorer
Vid vilken höjd ligger citadellet?|Mokattam|Sinai berg|Karmel
Vilken fördel gav citadellets höga läge?|God överblick|Direkt tillgång till djuphamn|Skydd mot all vind
Vilka två stadsområden ville Saladin förena med murar?|Kairo och Fustat|Giza och Luxor|Suez och Port Said
Vilket annat namn har citadellet?|Saladins citadell|Karnak|Alhambra
Vad var citadellet utöver en fästning under flera sekler?|Regeringssäte|Endast en gravplats|Fiskehamn
Till vilket palats flyttade maktens centrum på 1800-talet?|Abdinpalatset|Vinterpalatset|Topkapipalatset
Vilken moské dominerar citadellets silhuett?|Muhammad Ali-moskén|Al-Azhar|Ibn Tuluns moské
Vad kallas Muhammad Ali-moskén också?|Alabastermoskén|Blå moskén|Guldmoskén
När började Muhammad Ali-moskén byggas?|1830|1230|1530
Vilken byggnadstradition inspirerade Muhammad Ali-moskén?|Osmansk|Romansk|Aztekisk
Hur många höga smala minareter har Muhammad Ali-moskén?|Två|En|Sex
Vilken form har takets centrala del i Muhammad Ali-moskén?|Kupol|Pyramid|Platt terrass
Vem är begravd i Alabastermoskén?|Muhammad Ali pascha|Saladin|Napoleon
Vilken fransk gåva finns på gården till Muhammad Ali-moskén?|Ett tornur|En orgel|Ett ånglok
På vilket torg står Luxorobelisken i Paris?|Place de la Concorde|Place Vendôme|Place des Vosges
Vad var Bir Yusuf i citadellet?|En brunn|Ett stall|En port
Vad löper ned runt delar av Josefs brunn?|En spiraltrappa|En järnväg|En vattenrutschbana
Vad ledde den historiska akvedukten till citadellet?|Vatten från Nilen|Sand från Giza|Olja från Suez
Vilken sultans moské från 1300-talet finns i citadellet?|Al-Nasir Muhammads|Suleiman den stores|Selim II:s
Vilken grupp drabbades av Muhammad Alis massaker i citadellet 1811?|Mamlukiska ledare|Romerska legionärer|Franska munkar
Vilket nationellt museum finns i citadellet?|Militärmuseet|Koptiska museet|Nubiska museet
`),
  khan: cairoRows(`
Vilken sorts plats är Khan el-Khalili?|En basar|En nekropol|Ett fort
Under vilket århundrade grundades basaren?|1300-talet|900-talet|1800-talet
Vem gav basaren dess namn?|Emiren Jaharkas al-Khalili|Sultan Saladin|Khediv Ismail
Vilka härskade i Egypten när basaren grundades?|Mamlukerna|Romarna|Osmanerna
Vad var en khan för långväga köpmän?|Ett handelshus med logi|En domstol|En kanal
Vad kallas en anläggning med logi för handelskaravaner och plats för deras djur?|Karavanseraj|Akropolis|Mastaba
Vad fanns på en del av området före basaren?|Fatimidiska gravar|En romersk cirkus|En flygplats
Vilken sultan lät omgestalta basaren kring 1500?|Al-Ghuri|Baybars|Saladin
Vilken moské ligger vid torget intill basaren?|Al-Hussein|Ibn Tulun|Muhammad Ali
Vilken historisk handelsgata löper väster om basarens kärna?|Al-Muizz|Champs-Élysées|Via Appia
Vad heter ett känt gammalt kafé i basaren?|El Fishawy|Florian|Les Deux Magots
Vilken Nobelpristagare skrev romanen Khan al-Khalili?|Naguib Mahfouz|Albert Camus|Ernest Hemingway
Vad heter gränden i en annan berömd Mahfouzroman från basarkvarteren?|Midaqgränden|Diagon Alley|Baker Street
Hur är de äldre butiksgatorna oftast utformade?|Smala gränder|Breda motorleder|Långa kajer
Vad är vanligt när priset på en souvenir är förhandlingsbart?|Att pruta vänligt|Att lämna utan betalning|Att betala tull på plats
Vad är ett vanligt hantverk i basarens metallverkstäder?|Gravering|Pappersvikning|Glasblåsning i trä
Vad heter en traditionell ramadanlykta i Egypten?|Fanous|Fez|Oud
Vad släpper ut ljus i en genombruten metallampa?|Utskurna öppningar|En tät stenplatta|Ett vattenlås
Vilka metaller ingår främst i mässing?|Koppar och zink|Järn och tenn|Silver och guld
Vad är en galabeya i en klädbutik?|En lång dräkt|Ett bälte|En sandal
Vad säljer en attar traditionellt i Egypten?|Kryddor och örter|Möbler|Vävstolar
Vilken krydda kan köpas efter vikt i kryddgränden?|Spiskummin|Mattor|Lampor
Vad används en liten kanaka till på kaféet?|Koka kaffe|Mala mjöl|Pressa oliver
Vilken blomma används till parfym i Egypten?|Jasmin|Granit|Bomullstyg
Vad bör du göra före ett närfoto av en hantverkare?|Fråga om lov|Använda blixt utan att fråga|Flytta arbetet själv
`),
  azhar: cairoRows(`
Vilken dynasti grundade Al-Azhar-moskén?|Fatimiderna|Ayyubiderna|Osmanerna
Vilket år påbörjades bygget av Al-Azhar-moskén?|970|1176|1517
När hölls den första fredagsbönen i Al-Azhar?|972|1250|1805
Vilken general ledde anläggandet av moskén?|Jawhar al-Siqilli|Amr ibn al-As|Tariq ibn Ziyad
Under vilken kalif grundades Al-Azhar?|Al-Muizz|Harun al-Rashid|Umar II
Vad betyder Al-Azhar ungefär?|Den strålande|Den tysta|Den höga
Vems tillnamn al-Zahra kopplas ofta till moskéns namn?|Fatimas|Kleopatras|Nefertitis
Vilken gren av islam förknippas med Al-Azhars fatimidiska grundare?|Ismailitisk shiaislam|Ibadism|Sunnitisk islam
Vilken islamisk tradition förknippas Al-Azhar främst med i dag?|Sunni|Ismailism|Ibadism
Vilken verksamhet har länge bedrivits här vid sidan av bön?|Undervisning|Myntprägling|Skeppsbygge
Vilken sorts institution växte fram ur undervisningen?|Ett universitet|En börs|Ett militärfort
Vilket språk är centralt för studier av Koranens originaltext?|Arabiska|Latin|Grekiska
Hur satt elever traditionellt i en halqa?|I en krets runt läraren|I slutna bås|På läktare utomhus enbart
Vad var en riwaq i Al-Azhars studentliv?|Utrymme för studenter ofta från samma region|En handelsvåg|En vattenklocka
Vad kallas moskéns öppna gård på arabiska?|Sahn|Minbar|Mihrab
Vad omger stora delar av Al-Azhars gård?|Arkader|Vallgravar|Obelisker
Vad kallas nischen som visar böneriktningen?|Mihrab|Minbar|Minaret
Mot vilken stad är bönen riktad?|Mecka|Kairo|Damaskus
Vad är en minbar?|En predikstol|En brunn|En kupol
Vad kallas moskétornet som traditionellt används för böneutrop?|Minaret|Mastaba|Madrasa
Vilken sultan lät bygga en minaret med två krön här?|Al-Ghuri|Saladin|Selim I
Vad visar moskéns olika minaretstilar?|Tillbyggnader under flera epoker|Att allt byggdes samtidigt|Att tornen flyttats från Rom
Vilken port kallas Barberarnas port?|Bab al-Muzayinin|Bab Zuweila|Bab al-Futuh
Vad gör besökare med skorna före bönesalen?|Tar av dem|Behåller dem på mattan|Ställer dem på predikstolen
Vilken marknad ligger nära Al-Azhar?|Khan el-Khalili|Grand Bazaar i Istanbul|Souk Waqif
`),
  nileGuide: cairoRows(`
Salma börjar vid Kairotornet. På vilken ö står gruppen?|Gezira|Roda|Philae
Vilken stadsdel visar Salma på norra delen av ön?|Zamalek|Fustat|Giza
Gruppen går från Gezira mot Tahrir. I vilken riktning?|Österut|Västerut|Norrut
Vilka djur ska gruppen leta efter på Qasr el-Nil-bron?|Lejon|Kameler|Falkar
Salma söker en scen för balett på Gezira. Vilken byggnad?|Operahuset|Citadellet|Ben Ezra
Vilken båt ska Salma boka för en traditionell segeltur på Nilen?|Feluck|Motorfärja|Kanot
Vad driver båten när seglet fylls?|Vind|Bensin|Ånga
Vad heter Nilens två huvudsakliga mynningsarmar i deltat?|Rosetta och Damietta|Blå Nilen och Vita Nilen|Tigris och Eufrat
Vilken kust når gruppen om den följer Nilen nedströms till havet?|Medelhavets|Röda havets|Atlantens
Vilken riktning går strömmen genom centrala Kairo i stort?|Norrut|Söderut|Västerut
Vilken ö ska gruppen till för att se Kairos nilometer?|Roda|Gezira|Rhodos
Vad berättar skalstrecken på nilometern om?|Flodens höjd|Vindriktningen|Klockslaget
Varför noterade man förr flodnivån inför skörden?|För att bedöma odlingsvillkor|För att välja veckodag|För att beräkna havsdjup
Vilken väg på kartan följer floden?|Corniche el-Nil|Ökenvägen till Suez|Al-Muizz
Hur når gruppen bäst en brygga på andra sidan en trafikerad väg?|Via ett övergångsställe|Mellan rullande bilar|Längs mittfilen
Vad bör Salma ordna före en båttur med barn?|Passande flytvästar|Extra segelduk|Tunga ryggsäckar
Vad gör Salma om skepparen avråder från segling i hård vind?|Flyttar turen|Kräver större segel|Tar båten själv
Var bör gruppen ta sin vattenpaus under middagshettan?|I skuggan|På öppen asfalt|I direkt sol
Vad ger bäst överblick över Nilens öar från ovan?|Kairotornet|Tunnelbanan|En källarbutik
Vilken strand ska gruppen välja för att fortsätta till pyramiderna?|Västra|Östra|Deltats havsstrand
`),
  foodTrail: cairoRows(`
Youssef vill servera en egyptisk bönfrukost. Vilken rätt?|Ful medames|Umm Ali|Baklava
Vilken böna ska Youssef köpa till traditionell taameya?|Bondböna|Kakaoböna|Kaffeböna
Vilket bröd passar till ful?|Aish baladi|Kanelbulle|Sockerkaka
Vad ska ligga överst för att ge koshari krispighet?|Rostad eller friterad lök|Yoghurt|Kokt potatis
Vilken baljväxt ingår ofta tillsammans med ris i koshari?|Linser|Vaniljstång|Senapsfrö
Vilken röd sås behövs till koshari?|Tomatsås|Jordgubbssås|Hallonsås
Vad ska Youssef mala till tahini?|Sesamfrön|Kaffebönor|Vetemjöl
Vilken allergen måste märkas ut för ren tahini?|Sesam|Mjölk|Ägg
Vilken råvara gör karkadé djupröd?|Hibiskus|Mynta|Citron
Vilken ört passar i ett glas shai bil nana?|Mynta|Dill|Gräslök
Vilken palmfrukt används ofta för att bryta fastan vid iftar?|Dadlar|Äpplen|Druvor
Vilken måltid annonseras vid solnedgång under ramadan?|Iftar|Suhoor|Brunch
Vilken dessert behöver Youssef mjölk och bakverk till?|Umm Ali|Ful|Molokhia
Vad används för att göra grön molokhia?|Hackade blad|Gröna äpplen|Gurkskal
Vilken dryck kräver en sockerrörspress?|Asab|Kaffe|Karkadé
Vilket redskap mäter upp ett halvt kilo ris?|Våg|Termometer|Timer
Hur många gram linser är ett kvarts kilo?|250|25|500
Vad bör Youssef göra om han inte vet om maten innehåller en gästs allergen?|Kontrollera innehållet före servering|Gissa efter färgen|Lova att den är säker
Hur håller Youssef brödet fritt från rå kycklingsaft?|Separata skärbrädor och rena händer|Gemensam smutsig kniv|Samma fat för båda
Vilken krydda heter kammun på arabiska?|Spiskummin|Kanel|Kardemumma
`)
});
