// Each block pairs five related questions with their answers. The next two
// entries wrap around as distractors. The shared quiz shuffles the choices.
function rioQuestions(text){
  return text.trim().split(/\n\s*\n/).flatMap(block=>{
    const rows=block.split('\n').map(line=>line.split('|'));
    return rows.map(([t,answer],i)=>({t,a:[answer,rows[(i+1)%5][1],rows[(i+2)%5][1]],c:0}));
  });
}

cityKnowledge11.Rio=rioQuestions(`
I vilket land ligger Rio de Janeiro?|Brasilien
Vilket grannland till Brasilien har Montevideo som huvudstad?|Uruguay
Vilket grannland till Brasilien har Buenos Aires som huvudstad?|Argentina
Från vilket europeiskt land styrdes kolonin Brasilien under större delen av kolonialtiden?|Portugal
Vilket grannland väster om Brasilien har Lima som huvudstad?|Peru

Vilken stad blev Brasiliens federala huvudstad 1960?|Brasília
Vilken stad var kolonins huvudstad före Rio?|Salvador
Vilken brasiliansk storstad förknippas med Avenida Paulista?|São Paulo
Vilken stad ligger mittemot Rio på andra sidan Guanabarabukten?|Niterói
Vilken bergsstad norr om Rio har ett tidigare kejserligt sommarpalats?|Petrópolis

Vad betyder Rio de Janeiro ordagrant?|Januarifloden
Vad betyder Cidade Maravilhosa, smeknamnet på Rio?|Den underbara staden
Vad betyder Cidade Nova, namnet på en stadsdel i Rio?|Den nya staden
Vad betyder Zona Sul på en karta över Rio?|Södra zonen
Vad betyder Região dos Lagos i delstaten Rio de Janeiro?|Sjöregionen

Vilken månad nådde den portugisiska expeditionen Guanabarabukten 1502?|Januari
Under vilken månad firas Rios grundande den första dagen?|Mars
Vilken månad infaller Brasiliens nationaldag den sjunde?|September
I vilken månad börjar den astronomiska vintern i Rio?|Juni
I vilken månad firas jul i början av Rios astronomiska sommar?|December

Vilket år grundades staden São Sebastião do Rio de Janeiro?|1565
När blev Rio huvudstad i det portugisiska kolonialväldets Brasilien?|1763
När kom det portugisiska hovet till Rio på flykt undan Napoleonkrigen?|1808
Vilket år förklarade sig Brasilien självständigt från Portugal?|1822
När avskaffades slaveriet i Brasilien genom Lei Áurea?|1888

Vilket år blev Brasilien republik efter kejsardömet?|1889
Vilket år invigdes den stora bron mellan Rio och Niterói?|1974
Vilket år arrangerade Rio FN:s stora miljökonferens kallad Earth Summit?|1992
När togs Rios kulturlandskap mellan bergen och havet upp på Unescos världsarvslista?|2012
Vilket år höll Rio sommar-OS?|2016

Vem grundade staden Rio 1565?|Estácio de Sá
Vilken portugisisk prinsregent flyttade hovet till Rio och blev senare kung?|João VI
Vem blev Brasiliens första kejsare efter självständigheten?|Pedro I
Vilken prinsessa skrev under lagen som avskaffade slaveriet?|Isabel
Vilken brasiliansk kejsare avsattes vid republikens införande?|Pedro II

Vilken bukt ligger öster om Rios centrala delar?|Baía de Guanabara
Vad heter lagunen mellan Ipanema och Jardim Botânico?|Lagoa Rodrigo de Freitas
På vilken stor ö i Guanabarabukten ligger flygplatsen Galeão?|Ilha do Governador
Vilken ö i Guanabarabukten är känd för sin färja från Praça XV och förbud mot privata motorfordon?|Paquetá
Vilken stor vik ligger väster om Rio nära Santa Cruz?|Baía de Sepetiba

Vilken nationalpark omfattar Corcovado?|Tijuca
Vilken nationalpark på kusten vid Macaé är känd för sina laguner och sandiga kustmarker?|Restinga de Jurubatiba
Vilken nationalpark vid Teresópolis har klippan Dedo de Deus?|Serra dos Órgãos
Vilken nationalpark på gränsen mellan delstaterna Rio och Minas Gerais blev Brasiliens första?|Itatiaia
Vilken nationalpark ligger vid kuststaden Paraty och sträcker sig in i delstaten São Paulo?|Serra da Bocaina

Vad heter bergstoppen med Kristusstatyn?|Corcovado
Vad kallas berget Pão de Açúcar på svenska?|Sockertoppen
Vad heter den lägre toppen med linbanans mellanstation?|Morro da Urca
Vilken bergsformation med två toppar reser sig vid Leblon och Vidigal?|Dois Irmãos
Vilken stor klippa i Tijucaskogen har en karakteristisk platt topp nära São Conrado?|Pedra da Gávea

Vilken stadsdel är känd för bågarna och ett livligt nattliv i centrum?|Lapa
Vilken stadsdel på kullarna är känd för gula spårvagnar och konstnärsateljéer?|Santa Teresa
I vilken stadsdel finns Sockertoppen och Praia Vermelha?|Urca
Vilken stadsdel vid en bukt delar namn med en fotbollsklubb som har en ensam stjärna i sitt emblem?|Botafogo
Vilken stadsdel har fått ge namn åt en stor strandpark med Museu de Arte Moderna i närheten?|Flamengo

Vilken strand ligger direkt väster om Arpoador och öster om Leblon?|Ipanema
Vilken lång strand följer Avenida Atlântica?|Copacabana
Vilken strand väster om Ipanema skiljs från den av en kanal vid Jardim de Alah?|Leblon
Vilken strand vid foten av Morro da Urca har ett namn som betyder röda stranden?|Praia Vermelha
Vilken strand i västra Rio ligger i en stadsdel med stora köpcentrum och en olympisk park?|Barra da Tijuca

Varifrån går de traditionella passagerarfärjorna i centrum till Niterói?|Praça XV
Vilket torg vid hamnen ligger framför Museu do Amanhã?|Praça Mauá
Vilken bred aveny i centrum anlades som Avenida Central och fick senare namn efter en baron?|Avenida Rio Branco
Vilket centralt område förknippas med biografer och Theatro Municipal?|Cinelândia
Vilken plats i hamnkvarteren är förknippad med sambaträffar vid en klippa?|Pedra do Sal

Vilket museum vid vattnet i Rio berättar om framtidsfrågor och hållbarhet?|Museu do Amanhã
Vilket museum i Niterói ritat av Oscar Niemeyer liknar ett flygande tefat?|Museu de Arte Contemporânea de Niterói
Vilken stor kulturbyggnad vid Cinelândia har opera och balett på programmet?|Theatro Municipal
Vilken institution nära Cinelândia förvarar Brasiliens nationella boksamling?|Biblioteca Nacional
Vilken historisk kaj i Rio vittnar om den transatlantiska slavhandeln?|Cais do Valongo

Vad kallas en person från själva staden Rio de Janeiro?|Carioca
Vad kallas en person från delstaten Rio de Janeiro i allmänhet?|Fluminense
Vad kallas en person från staden São Paulo?|Paulistano
Vad kallas en person från delstaten Bahia?|Baiano
Vad kallas en person från Minas Gerais?|Mineiro

Vad betyder praia på skyltarna i Rio?|Strand
Vad betyder rua i en brasiliansk adress?|Gata
Vad betyder praça på en stadskarta?|Torg
Vad betyder ponte när du letar dig mot Niterói?|Bro
Vad betyder morro i många av Rios ortnamn?|Kulle

Vilket ord söker du på skylten till utgången?|Saída
Vilket portugisiskt ord markerar ingång?|Entrada
Vad står det ofta på en biljettlucka?|Bilheteria
Vilket ord betyder toalett på brasiliansk portugisiska?|Banheiro
Vilket portugisiskt ord betyder flygplats?|Aeroporto

Vilket trafikslag kallas metrô i Rio?|Tunnelbana
Vad är VLT för slags trafik i Rios centrum?|Spårväg
Vad är en barca i trafiken över Guanabarabukten?|Färja
Vad är en ônibus i Rios lokaltrafik?|Buss
Vilket färdmedel avses med teleférico vid Sockertoppen?|Linbana

Vad heter den stora paradarenan på Avenida Marquês de Sapucaí?|Sambódromo
Vad kallas en sambaskolas slagverkssektion?|Bateria
Vad kallas en karnevalsgrupp som festar och spelar på gatorna?|Bloco
Vad kallas samban som berättar om en skolas paradtema?|Samba-enredo
Vilken mjuk musikstil utvecklades i Rio under senare delen av 1950-talet?|Bossa nova

Vilken brasiliansk musiker och kompositör har gett namn åt Galeãoflygplatsen?|Antônio Carlos Jobim
Vilken arkitekt ritade Rios Sambódromo?|Oscar Niemeyer
Vilken landskapsarkitekt utformade stora delar av Copacabanas moderna strandpromenad?|Roberto Burle Marx
Vilken konstnär skapade den kända kakeltrappan mellan Lapa och Santa Teresa?|Jorge Selarón
Vilken brasiliansk författare född i Rio skrev romanen Dom Casmurro?|Machado de Assis
`);

Object.assign(banks,{
rioCristo:quizRows(`
Vad heter Kristusstatyn på portugisiska?|Cristo Redentor|Cristo Rei|Santa Cruz
Vad betyder Redentor i statyns namn?|Frälsare|Herde|Kung
Vilket berg bär statyn?|Corcovado|Sockertoppen|Dois Irmãos
Ungefär hur högt över havet ligger Corcovados topp?|710 meter|395 meter|1 800 meter
Vilken skog omger berget?|Tijucaskogen|Amazonas|Schwarzwald
När invigdes statyn?|1931|1884|1960
Vilken årsdag 1922 förknippas med projektets grundstensceremoni?|Hundra år av brasiliansk självständighet|Stadens femhundraårsjubileum|Hundra år som republik
Vilken brasiliansk ingenjör ledde projektet?|Heitor da Silva Costa|Oscar Niemeyer|Lúcio Costa
Vilken skulptör arbetade i Frankrike med statyns utformning?|Paul Landowski|Auguste Rodin|Pablo Picasso
Vilken skulptör av rumänskt ursprung arbetade med ansiktet?|Gheorghe Leonida|Constantin Brâncuși|Antônio Francisco Lisboa
Vilken stil förknippas med Kristusstatyn?|Art déco|Rokoko|Gotik
Vilken gest gör figuren?|Sträcker ut armarna åt sidorna|Håller en fackla|Korsar armarna
Hur hög är själva figuren ungefär?|30 meter|8 meter|75 meter
Hur hög är statyn med den åtta meter höga sockeln?|38 meter|30 meter|46 meter
Ungefär hur långt är det mellan fingertopparna?|28 meter|8 meter|65 meter
Vilket material bär upp statyn invändigt?|Armerad betong|Massiv koppar|Trä
Vilken sten täcker stora delar av utsidan?|Täljsten|Flinta|Sandsten
Vilken form har många av stenplattorna i mosaiken?|Trianglar|Cirklar|Femhörningar
Vilken väderrisk är särskilt stor för statyn på toppen?|Blixtnedslag|Sandstormar|Laviner
Vad finns i sockeln för religiösa besök?|Ett kapell|En katedral med torn|Ett kloster
Vad kallas turisttåget uppför Corcovado?|Trem do Corcovado|VLT Carioca|SuperVia Express
Var ligger bergstågets nedre station?|Cosme Velho|Ipanema|Urca
Hur klarar tåget den branta stigningen?|Med kuggstång|Med segel|Med magnetisk svävning
Vilket fanns på Corcovado redan före statyn?|Bergsjärnvägen|Linbanan från Urca till toppen av Corcovado|Tunnelbanestationen vid statyn
Vilket år valdes statyn in bland världens sju nya underverk i en internationell omröstning?|2007|1931|1980
`),
rioSugar:quizRows(`
Vad heter Sockertoppen på portugisiska?|Pão de Açúcar|Pedra Bonita|Morro Dois Irmãos
Vad påminner bergets namn om?|En kon av raffinerat socker|En sockerplantage på toppen|En sorts kokosnöt
Vilken stadsdel ligger närmast linbanans start?|Urca|Leblon|Tijuca
Vid vilken strand ligger den nedre stationen?|Praia Vermelha|Ipanema|Barra da Tijuca
Vid inloppet till vilken bukt ligger Sockertoppen?|Guanabara|Sepetiba|Todos os Santos
Vilket vatten syns bortom buktens mynning?|Atlanten|Stilla havet|Karibiska havet
Hur hög är Sockertoppen ungefär?|396 meter|710 meter|95 meter
Vilken typ av landform är Sockertoppen?|En brant restbergsklippa|En sanddyn|En aktiv vulkan
Vilken bergart är karakteristisk för Sockertoppen?|Gnejs|Krita|Stenkol
Vad har under lång tid format klippans rundade yta?|Vittring och erosion|Nya lavaflöden varje år|Moderna sprängningar enbart
Vad kallas Sockertoppens kabinbana ofta lokalt?|Bondinho|Barca|Metrô
Hur många linbanesträckor åker du normalt från Praia Vermelha till toppen?|Två|En|Fyra
Var byter besökare kabin på väg upp?|Morro da Urca|Corcovado|Pedra da Gávea
Hur hög är Morro da Urca ungefär?|220 meter|396 meter|830 meter
Vilket år öppnade första sträckan till Morro da Urca?|1912|1892|1952
När öppnade andra sträckan till Sockertoppen?|1913|1923|1973
Vem tog initiativ till linbanan som ingenjör och entreprenör?|Augusto Ferreira Ramos|Santos Dumont|Jorge Selarón
Vad användes bland annat i de tidiga kabinernas karosser?|Trä|Kolfiber|Transparent akryl enbart
Vad skiljer linbanan från tåget på Corcovado?|Kabinerna hänger i linor|Kabinerna följer räls på marken|Banan går under havet
Vilken flygplats för inrikestrafik nära centrum syns från berget?|Santos Dumont|Guarulhos|Congonhas
Vilket annat landmärke kan du se västerut vid klar sikt?|Kristusstatyn|Iguazúfallen|Brasílias katedral
Vilken aktivitet utövas på Sockertoppens branta väggar med särskild utrustning?|Klättring|Skidåkning|Surfing
Vilken vandring kan ersätta första delen av uppresan för vana besökare när leden är öppen?|Stigen upp på Morro da Urca|Leden till Corcovado|Strandpromenaden i Leblon
Vad händer med utsikten om låga moln omger toppen?|Sikten kan bli begränsad|Horisonten flyttas längre bort|Berget blir lägre
Varför kontrolleras vinden före en kabintur?|Sidvind kan sätta kabinen i rörelse|Vinden ändrar antalet sittplatser|Kabinen drivs av segel
`),
rioCopa:quizRows(`
I vilken del av Rio ligger Copacabana?|Zona Sul|Zona Norte|Zona Oeste
Vilket hav möter badgästerna vid Copacabana?|Atlanten|Medelhavet|Stilla havet
Vilken strand fortsätter åt nordost bortom Copacabana?|Leme|Leblon|Barra
Hur lång är den sammanhängande strandbågen vid Copacabana och Leme ungefär?|4 km|400 meter|24 km
Vilken aveny löper längs stranden?|Avenida Atlântica|Avenida Brasil|Avenida Presidente Vargas
Vad kallas den breda strandpromenaden på portugisiska?|Calçadão|Sambódromo|Bondinho
Vilka färger dominerar strandpromenadens vågmönster?|Svart och vitt|Blått och gult|Grönt och rosa
Vilket mönster följer stenläggningen vid stranden?|Böljande vågor|Schackrutor|Stjärnor
Vilken europeisk stenläggningstradition inspirerade promenaden?|Portugisisk mosaik|Romersk tegelmur|Schweizisk träpanel
Vilken landskapsarkitekt arbetade med utvidgningen av strandpromenaden omkring 1970?|Roberto Burle Marx|Oscar Niemeyer|Jorge Selarón
Vilket känt hotell öppnade vid stranden 1923?|Copacabana Palace|Hotel Nacional i São Conrado|Palácio da Alvorada
Vilken militärhistorisk plats ligger vid strandens sydvästra ände?|Forte de Copacabana|Forte do Leme|Paço Imperial
Vilken plats vid andra änden av strandbågen kallas även Forte Duque de Caxias?|Forte do Leme|Forte de Copacabana|Museu do Amanhã
Vilket ord används för strandens numrerade livräddningsposter?|Posto|Rua|Praça
Vad betyder quiosque på strandpromenaden?|Kiosk|Tunnel|Hotell
Vad kallas Rios stora nyårsfirande på stranden?|Réveillon|Festa Junina|Semana Santa
Vilken klädfärg väljer många under nyårsfirandet?|Vit|Svart|Brun
Hur många vågor hoppar många över enligt en nyårstradition?|Sju|Två|Tjugo
Vad brukar avfyras från pråmar utanför stranden vid nyår?|Fyrverkerier|Fallskärmar|Startpistoler för simning
Vilken olympisk bollsport spelades på sanden här 2016?|Beachvolleyboll|Handboll inomhus|Basket
Vad är futevôlei som spelas på stranden?|En nätsport där händer och armar inte används|Tennis med racket|Vattenpolo
Vad använder man i frescobol?|Racketar och en liten boll|En häst och klubba|En frisbee
Vilken dryck serveras ofta direkt ur en grön kokosnöt?|Água de coco|Kaffe|Sockerrörsjuice
Vilken station ligger i Copacabana på Rios tunnelbana?|Cardeal Arcoverde|Maracanã|Uruguai
Vad betyder en röd varningsflagga på stranden för dig som badgäst?|Hög risk, håll dig på land|Garanterat lugnt vatten|Enbart markering för glassförsäljning
`),
rioSteps:quizRows(`
Vad betyder escadaria på svenska?|Trappa|Bro|Katedral
Vilket efternamn bär trappans skapare?|Selarón|Niemeyer|Jobim
Vilket land kom konstnären från?|Chile|Portugal|Mexiko
Vilka områden binder trappan samman?|Lapa och Santa Teresa|Urca och Leblon|Barra och Tijuca
Vilken gata vid trappans nedre del används ofta som adress?|Rua Joaquim Silva|Avenida Atlântica|Avenida Niemeyer
Vilket år började Jorge Selarón renovera trappan?|1990|1930|2015
Varför valde Selarón just den här trappan?|Den låg vid hans bostad|Den var inne på ett museum|Den byggdes för OS 2016
Vad ville han hylla med arbetet enligt sin egen beskrivning?|Det brasilianska folket|Den franska flottan|En amerikansk fotbollsklubb
Vilket annat konstnärligt yrke hade Selarón?|Målare|Operasångare|Balettdansare
Hur finansierade han bland annat sitt arbete?|Genom att sälja målningar|Genom vägtullar|Genom en tunnelbaneavgift
Vilket material är trappan mest känd för?|Färgglatt kakel|Stora glasblock|Granit utan dekoration
Vad heter en dekorerad kakelplatta ofta på portugisiska?|Azulejo|Janela|Rua
Vad kallas konsten att lägga bilder av små bitar?|Mosaik|Gravyr|Akvarell
Vilken färg är särskilt framträdande längs trappans sidor?|Röd|Grå|Beige
Vilka färger från Brasiliens flagga använde han tidigt i projektet?|Grönt, gult och blått|Rött, vitt och svart|Orange, rosa och lila
Vad heter ett enskilt trappsteg på portugisiska?|Degrau|Praia|Ponte
Vilken typ av väg är Escadaria Selarón i första hand?|En gångförbindelse i en sluttning|En motorväg längs kusten|En cykeltunnel under bukten
Ungefär hur många kakelplattor brukar verket beskrivas ha?|Omkring 2 000|Omkring 20|Över en miljon
Hur kom plattor från många länder till platsen?|Besökare bidrog med kakel|Alla plattor kom från ett enda lokalt hus|De växte fram ur berggrunden
Varför förändrades trappans utseende under konstnärens liv?|Han bytte och lade till plattor efter hand|Hela trappan flyttades varje år|Färgen kom bara från projektioner
Vilket återkommande motiv målade Selarón på många plattor?|En gravid kvinna|Ett ånglok|En ensam rymdraket
Vilket år dog Jorge Selarón?|2013|1980|2023
Vilken vit bågkonstruktion kan du besöka i närheten?|Arcos da Lapa|Ponte Rio–Niterói|Brooklyn Bridge
Vilket historiskt färdmedel förknippas med Santa Teresa ovanför trappan?|Spårvagn|Tunnelbåt|Hästdragen linbana
Hur fotograferar du trappan med hänsyn till dem som bor där?|Lämnar fri passage|Spärrar av hela trappan|Kliver på utsmyckade sidomurar
`),
rioStadium:quizRows(`
Vad heter Maracanãstadion officiellt?|Estádio Jornalista Mário Filho|Estádio do Morumbi|Arena Fonte Nova
Vilket yrke hade Mário Filho?|Sportjournalist|Operasångare|Flygare
I vilken zon ligger Maracanãstadion?|Zona Norte|Zona Sul|Zona Oeste
Vilken vattenväg i närheten delar namn med arenan?|Rio Maracanã|Rio Amazonas|Rio Paraná
Vilken idrott är arenan mest känd för?|Fotboll|Ishockey|Baseboll
För vilket mästerskap byggdes arenan ursprungligen?|Fotbolls-VM 1950|Sommar-OS 2016|Copa América 2019
Vilket år invigdes stadion?|1950|1930|1970
Vilket lag besegrade Brasilien i den avgörande VM-matchen 1950?|Uruguay|Argentina|Italien
Vad blev resultatet för Uruguay mot Brasilien i den matchen?|2–1|1–0|4–2
Varför var matchen 1950 formellt ingen vanlig utslagsfinal?|VM avgjordes i en slutgrupp|Det var en träningsmatch|Turneringen avbröts
Vad kallas Brasiliens omskrivna förlust på Maracanã 1950?|Maracanazo|Fla-Flu|Mineirazo
Vilket år stod Maracanã värd för herrarnas VM-final i fotboll under 2000-talet?|2014|1994|2002
Vilken nation vann herrarnas VM-final här 2014?|Tyskland|Brasilien|Spanien
Vilket sydamerikanskt lag förlorade VM-finalen 2014 efter förlängning?|Argentina|Nederländerna|Uruguay
Vem gjorde segermålet i VM-finalen 2014?|Mario Götze|Lionel Messi|Neymar
När kom det enda målet i VM-finalen 2014?|I förlängningen|I första halvlek|I en straffläggning
Vilka klubbar spelar derbyt Fla-Flu?|Flamengo och Fluminense|Botafogo och Vasco|Santos och Palmeiras
Vilka färger förknippas med Flamengos klassiska randiga tröja?|Rött och svart|Grönt och vitt|Blått och gult
Vilka tre färger har Fluminense traditionellt på tröjan?|Vinrött, grönt och vitt|Orange, svart och gult|Blått, rött och lila
Vilken spelare gjorde sitt officiellt firade tusende mål här 1969?|Pelé|Zico|Romário
Vilka olympiska ceremonier arrangerades på Maracanã 2016?|Invigningen och avslutningen|Endast medaljceremonier i segling|Enbart fackeltändningen i Grekland
Vilket land vann herrarnas olympiska fotbollsfinal på arenan 2016?|Brasilien|Tyskland|Nigeria
Vilken mindre inomhusarena bredvid Maracanã används bland annat för volleyboll?|Maracanãzinho|Sambódromo|Engenhão
Vilken tunnelbanestation har samma namn som stadion?|Maracanã|Botafogo|Flamengo
Vad betyder arquibancada på en brasiliansk arena?|Läktare|Omklädningsrum|Mittcirkel
`),
rioGarden:quizRows(`
Vad betyder Jardim Botânico?|Botanisk trädgård|Stadshus|Järnvägsstation
När grundades Rios botaniska trädgård?|1808|1908|1708
Vem grundade trädgården som portugisisk prinsregent?|João, senare João VI|Pedro II|Getúlio Vargas
Vad var ett tidigt syfte med odlingarna?|Acklimatisera växter från andra delar av världen|Anlägga en fotbollsplan|Skapa en skidbacke
Vilken sorts handelsvaror ingick i de tidiga odlingsförsöken?|Kryddväxter|Järnmalm|Ulltyger
Vilken del av Rio ligger trädgården i?|Zona Sul|Zona Norte|Hamnen i centrum
Vilken stor lagun ligger nära trädgården?|Lagoa Rodrigo de Freitas|Lago Titicaca|Lago Paranoá
Vilken skogstyp finns i anslutning till trädgården?|Atlantregnskog|Boreal barrskog|Mediterran buskskog
Vad heter den brasilianska atlantregnskogen på portugisiska?|Mata Atlântica|Caatinga|Pampa
Vilka höga träd bildar trädgårdens berömda raka allé?|Kejsarpalmer|Björkar|Granar
Vad kallas samlingen med orkidéer på portugisiska?|Orquidário|Aquário|Planetário
Vilken växtfamilj har en egen samling kallad bromeliário?|Ananasväxter|Gräs|Rosväxter
Vilken välkänd ätlig växt tillhör bromeliorna?|Ananas|Äpple|Banan
Vad betyder det att en orkidé är epifyt?|Den växer på en annan växt som stöd|Den måste leva helt under vatten|Den saknar alltid rötter
Varför samlas det vatten i mitten av vissa bromelior?|Bladen bildar en tratt|Rötterna pumpar alltid upp en stråle|Blommorna producerar regn
Vilket kännetecken har jättenäckrosen vitória-régia?|Stora runda flytblad|Barr i klasar|En hög vedstam
Vilken växtgrupp i trädgården kan lagra vatten i tjocka stammar och har ofta taggar?|Kaktusar|Mossor|Ormbunkar
Vilken trädgårdsdel med östasiatisk inspiration kan besökaren hitta här?|Japanska trädgården|Engelska rosengården i London|Babylons hängande trädgårdar
Vilket träd gav Brasilien dess europeiska namn?|Pau-brasil|Kaffebusken|Gummiträdet
Vilken historisk produkt utvanns ur pau-brasil?|Rött färgämne|Vitt socker|Svartpeppar
Vad gör forskare i ett herbarium?|Studerar bevarade växtexemplar|Tränar fåglar|Odlar fisk
Varför står det latinska namn på skyltarna?|För att identifiera arter över språkgränser|För att ange pris|För att visa väderstreck
Vad kan en fröbank bidra till?|Bevara genetisk variation|Göra alla arter likadana|Ersätta alla vilda miljöer
Vilket djur kan pollinera blommor när det svävar och dricker nektar?|Kolibri|Kapibara|Bältdjur
Hur hjälper besökare till att skydda trädgårdens samlingar?|Låter frön och växtdelar vara kvar|Tar sticklingar utan lov|Flyttar artetiketter
`),
antonioQuest:quizRows(`
Vilket motiv passar först i Antônios tidslinje över Guanabarabukten?|Urfolkens samhällen före de portugisiska expeditionerna|En spårvagn i Santa Teresa|En olympisk segling
Vilket folk levde kring bukten när fransmän och portugiser konkurrerade om området på 1500-talet?|Tupinambá|Samer|Inuiter
Vilket år skriver Antônio på kartan över stadens grundande vid Urca?|1565|1965|1822
Vad var Arcos da Lapa ursprungligen byggt för att leda?|Vatten|Bilar|Olja
Vad rullar i dag över den gamla akveduktens bågar?|Spårvagnar|Godståg|Lastbilar
Vilket namn passar en bild av ett kungligt palats vid Praça XV?|Paço Imperial|Palácio da Alvorada|Copacabana Palace
Vilken historisk händelse hör ihop med det portugisiska hovets ankomst 1808?|Napoleonkrigen|Första världskriget|Brasiliens övergång till republik
Vilken tung del av historien måste nämnas vid bilden av Valongokajen?|Handeln med förslavade afrikaner|OS-invigningen|Den första flygningen till månen
Vilken lag undertecknade prinsessan Isabel 1888?|Lei Áurea|Magna Carta|Napoleons lagbok
Vilket styrelseskick ersatte kejsardömet 1889?|Republik|Absolut monarki|Feodal furstestat
Bilden visar Rios roll som federal huvudstad 1955. Vart flyttades huvudstaden fem år senare?|Brasília|Salvador|São Paulo
Vilken anläggning öppnade först av de tre på Antônios foton?|Linbanans första sträcka 1912|Kristusstatyn 1931|Maracanã 1950
Vilket år kan ett foto av en färdiginvigd Kristusstaty ha tagits?|1935|1915|1895
En bild visar en nyöppnad bro mellan Rio och Niterói. Vilket årtionde passar?|1970-talet|1870-talet|1920-talet
Vilken byggnad av Santiago Calatrava syns vid Praça Mauá på bilder från 2016?|Museu do Amanhã|Theatro Municipal|Biblioteca Nacional
Vilket arkivföremål ger en samtida ögonvittnesskildring av en parad?|En deltagares dagbok från dagen|En nutida fiktiv roman|En modern turistannons
Hur jämför Antônio den gamla och nya strandlinjen efter utfyllnader?|Lägger kartor i samma skala över varandra|Räknar moln på bilderna|Jämför bara pappersfärgen
Vilka uppgifter hjälper nästa forskare att hitta originalbilden?|Arkivnamn och signum|Ramens vikt|Antalet besökare
Vad gör Antônio när fotografens namn saknas?|Markerar okänd fotograf tills källan är verifierad|Hittar på en upphovsperson|Anger sig själv
Hur skyddar Antônio ett ljuskänsligt foto i skyltfönstret?|Visar en kopia och förvarar originalet skyddat|Lägger originalet i direkt sol|Viker originalet på mitten
`),
camilaQuest:quizRows(`
Vilken sorts bönor väljer Camila till en klassisk feijoada i Rio?|Svarta bönor|Kaffebönor|Kakaobönor
Vilken råvara ger mjölet till traditionell farofa de mandioca?|Kassava|Vete|Potatis
Vad är ett annat svenskt namn för kassava?|Maniok|Hirs|Durra
Vad är couve som ofta serveras strimlad till feijoada?|Bladkål|En fisk|Ett risgryn
Vilken citrusfrukt serveras ofta i skivor till feijoada?|Apelsin|Grapefrukt|Pomelo
Vad betyder arroz på Camilas inköpslista?|Ris|Salt|Olja
Vad köper du när Camila skriver feijão?|Bönor|Ägg|Smör
Vilken råvara är bas i pão de queijo utöver ost?|Tapiokastärkelse|Havregryn|Rågmjöl
Vad är queijo på svenska?|Ost|Kaffe|Socker
Vilket ord på en meny betyder kyckling?|Frango|Peixe|Carne bovina
Vad menas med peixe i fiskdisken?|Fisk|Fågel|Svamp
Vad pressar Camila för att göra caldo de cana?|Sockerrör|Kokoskött|Kaffebönor
Vilken färg har fruktkött från mörka açaíbär när det mixas?|Djuplila|Gyllengul|Klarvit
Vad är en brasiliansk pastel från marknadsståndet?|Ett friterat degknyte med fyllning|En kall grönsakssoppa|En kaffedryck
Vilket vanligt tillbehör till strandens iste heter biscoito de polvilho?|Ett sprött kex av kassavastärkelse|Ett kokt ägg|En skiva papaya
En gäst har mjölkallergi. Vad måste Camila kontrollera före servering?|Ingredienser och risk för korskontakt|Bara rättens färg|Om gästen tycker om ost
Hur transporterar Camila färsk fisk från marknaden?|Kyld och avskild från färdig mat|Öppet i solen|Tillsammans med tvättmedel
Camila behöver 2 kg ris och har 750 gram. Hur mycket fattas?|1 250 gram|750 gram|2 750 gram
Hur många halva apelsiner får Camila av nio hela?|18|9|27
En råvara kostar 12 reais och kunden ger 20 reais. Vad blir växeln?|8 reais|6 reais|12 reais
`)
});
