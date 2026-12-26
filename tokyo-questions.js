// Första alternativet är rätt före spelets slumpning.
function tokyoRows(text) {
  return text.trim().split('\n').map(line => {
    const [t,...a] = line.split('|');
    return {t,a,c:0};
  });
}

cityKnowledge11.Tokyo = tokyoRows(`
I vilket land ligger Tokyo?|Japan|Sydkorea|Kina
På vilken ö ligger centrala Tokyo?|Honshū|Shikoku|Kyūshū
Vilken region tillhör Tokyo?|Kantō|Kansai|Tōhoku
Vad heter slätten kring Tokyo?|Kantōslätten|Nōbislätten|Ishikarislätten
Vilken havsvik ligger vid Odaiba?|Tokyobukten|Osakabukten|Isebukten
Vilken ocean når man utanför Tokyobukten?|Stilla havet|Indiska oceanen|Atlanten
Vilken flod passerar Asakusa?|Sumida|Kamo|Shinano
Vilken flod skiljer delar av Tokyo från Kawasaki?|Tama|Yodo|Kiso
Vilket berg syns i västsydväst från Tokyo under klara dagar?|Fuji|Aso|Sakurajima
Vilken stor hamnstad ligger söder om Tokyo i Kanagawa?|Yokohama|Kobe|Nagasaki
Hur många specialstadsdelar har Tokyo?|23|12|47
Vilken ögrupp långt söderut förvaltas av Tokyo?|Ogasawaraöarna|Kurilerna|Yaeyamaöarna
Vilket berg i Hachiōji är ett populärt utflyktsmål?|Takao|Hiei|Rokkō
Vilken naturtyp dominerar i västra Okutama?|Bergsskog|Sandöken|Mangroveträsk
Vilket väderfenomen kan påverka Tokyos sensommar och höst?|Tyfoner|Polarnätter|Sandstormar från Sahara
Vad kallas regnperioden i början av sommaren?|Tsuyu|Hanami|Setsubun
När brukar körsbärsträden blomma i centrala Tokyo?|Mars–april|Juli–augusti|November–december
Vad heter traditionen att njuta av blomningen under träden?|Hanami|Origami|Ikebana
Vad kallas höstens färgade löv på japanska?|Kōyō|Sakura|Tsukimi
Vilken tidszon använder Tokyo året runt?|UTC+9|UTC+5|UTC+12
Vad hette Tokyo före 1868?|Edo|Heian|Naniwa
Vad betyder Tokyo ungefär?|Östra huvudstaden|Västra hamnen|Norra berget
Vilket år fick Edo namnet Tokyo?|1868|1603|1945
Vem grundade Tokugawashogunatet i Edo?|Tokugawa Ieyasu|Oda Nobunaga|Toyotomi Hideyoshi
Vilket år blev Ieyasu shogun?|1603|1185|1868
Vilken stad var kejsarens residensstad före flytten till Tokyo under Meijitiden?|Kyoto|Sapporo|Kobe
Vilken period följde direkt efter Edoperioden?|Meiji|Taishō|Shōwa
Vad kallades Japans militära ledare under Edoperioden?|Shogun|Daimyo|Geisha
Vad var en daimyo?|En länsherre|En handelsbåt|En teaterform
Vad krävde systemet sankin-kōtai av många länsherrar?|Växelvis vistelse i Edo och hemlänet|Permanent vistelse utomlands|Årliga sjöresor till Europa
Vilken bro var utgångspunkt för Edos fem huvudvägar?|Nihonbashi|Rainbow Bridge|Azumabashi
Vilken historisk väg förband Edo med Kyoto längs Stillahavskusten?|Tōkaidō|Nakasendō|Nikkō Kaidō
Vilken katastrof drabbade Tokyo den 1 september 1923?|Stora Kantōjordbävningen|Fujis senaste utbrott|En lavin
Vilket år inträffade den stora brandbombningen av Tokyo natten till den 10 mars?|1945|1918|1964
Vilket år höll Tokyo sommar-OS för första gången?|1964|1972|1988
Vilket kalenderår genomfördes Tokyo 2020?|2021|2020|2022
Vilken tåglinje invigdes inför OS 1964?|Tōkaidō Shinkansen|Hokkaidō Shinkansen|Kyūshū Shinkansen
Mellan vilka stationer öppnade Tokyos första tunnelbanesträcka 1927?|Asakusa och Ueno|Tokyo och Shinagawa|Shibuya och Shinjuku
Vilken tunnelbanelinje omfattar den ursprungliga sträckan från 1927?|Ginza-linjen|Hanzōmon-linjen|Fukutoshin-linjen
Vilken färg har Ginza-linjen på tunnelbanekartan?|Orange|Lila|Silver
Vilken JR-linje går i en ring genom centrala Tokyo?|Yamanote|Chūō|Keiyō
Vilken färg förknippas med Yamanotelinjen?|Ljusgrön|Mörkröd|Brun
Vilket av dessa är ett laddningsbart resekort i Tokyo?|Suica|Oyster|Navigo
Vad är PASMO för sorts kort?|Kontaktlöst betalkort för bland annat kollektivtrafik|Nationellt pass|Bibliotekskort för Kyoto
Vilket färdmedel är Shinkansen?|Höghastighetståg|Flodfärja|Linbana
Vilken flygplats ligger i stadsdelen Ōta?|Haneda|Narita|Kansai
I vilken prefektur ligger Narita flygplats?|Chiba|Saitama|Osaka
Vilken flygplats har koden HND?|Haneda|Narita|Fukuoka
Till vilken flygplats går Narita Express från Tokyo station?|Narita|Haneda|Chūbu
Vad kallas Tokyo stations västra sida med den röda tegelfasaden?|Marunouchi|Yaesu|Odaiba
Vilket år öppnade Tokyo station?|1914|1872|1964
Vilken sida av vägen kör trafiken på i Tokyo?|Vänster|Höger|Olika för varje stadsdel
Vad kallas en närbutik ofta i Japan?|Konbini|Ryokan|Sento
Vad heter Japans valuta?|Yen|Won|Yuan
Vilken kod har japanska yen?|JPY|CNY|KRW
Vilken symbol används för yen i japanska prisangivelser?|¥|₩|฿
Vad betyder eki på en japansk karta?|Station|Park|Sjukhus
Vad betyder higashi i ett stationsnamn?|Öster|Väster|Söder
Vad betyder nishi vid en utgång?|Väster|Norr|Öster
Vad betyder kita på en vägvisare?|Norr|Söder|Väster
Vad betyder minami i Minami-guchi?|Söder|Öster|Norr
Vilket skriftsystem används ofta för västerländska lånord?|Katakana|Hiragana|Hangul
Vad kallas tecknen av kinesiskt ursprung i japanskan?|Kanji|Kana|Rōmaji
Vad menas med rōmaji?|Japanska skriven med latinska bokstäver|En särskild sorts kimono|En kalender
Hur säger man tack på japanska?|Arigatō|Sayonara|Ohayō
Vilken fras används ofta för att artigt få någons uppmärksamhet?|Sumimasen|Itadakimasu|Oyasumi
Vad säger man traditionellt innan man börjar äta i Japan?|Itadakimasu|Tadaima|Okaeri
Vad är en bentō?|En portionsmåltid i låda|En tekanna|En träsandal
Vad är soba för slags mat?|Nudlar med bovete|Fyllda risbollar|Grillade kycklingspett
Vad görs udonnudlar huvudsakligen av?|Vetemjöl|Risgryn|Tång
Vad är monjayaki som förknippas med Tsukishima?|En lös smet med fyllning stekt på het platta|En kall dessert|En sorts grönt te
Vad är chankonabe som serveras runt Ryōgoku?|En gryträtt förknippad med sumobrottare|Ett bakverk|En inlagd grönsak
Vad är tempura?|Råvaror friterade i tunn frityrsmet|En sorts soppskål|Ångkokt ris
Vad föreställer bakverket taiyaki oftast?|En fisk|En katt|En solfjäder
Vad är matcha?|Finmalet grönt te|Fermenterade bönor|Torkad fisk
Vilken marknad tog över grossisthandeln med fisk från Tsukiji 2018?|Toyosu|Ameyoko|Nakamise
Vad kan man fortfarande besöka vid Tsukijis yttre marknad?|Matbutiker och restauranger|Kejsarens bostad|En internationell flygplats
Vilket område är känt för exklusiv shopping längs Chūō-dōri och teatern Kabuki-za?|Ginza|Ueno|Mitaka
Vilken scenkonst visas på Kabuki-za?|Kabuki|Balett enbart|Sumo
Vilken sport utövas i Ryōgoku Kokugikan under de stora turneringarna?|Sumo|Baseboll|Fäktning
Vilken sport förknippas med Yomiuri Giants i Tokyo Dome?|Baseboll|Ishockey|Rugby
Vilken park rymmer Tokyo National Museum och ett zoo?|Uenoparken|Yoyogiparken|Hibiyaparken
Vad är Ameyoko nära Ueno?|En marknadsgata|Ett berg|En sjö
Vilket område ligger vid Takeshita-dōri och är känt för ungdomsmode?|Harajuku|Marunouchi|Tsukiji
Vilken stadsdel har Tokyos storstadsförvaltnings två torn?|Shinjuku|Taitō|Sumida
Vem ritade Tokyo Metropolitan Government Building i Shinjuku?|Kenzō Tange|Antoni Gaudí|Gustave Eiffel
Vilken stor park nära Harajuku var olympisk by 1964?|Yoyogiparken|Uenoparken|Hamarikyū
Vilken bro leder från Shibaura mot Odaiba?|Rainbow Bridge|Tower Bridge|Nihonbashi
På vilken sorts mark byggdes stora delar av Odaiba?|Utfylld mark i bukten|En glaciär|En korallatoll
Vilken förarlös bana går över Rainbow Bridge?|Yurikamome|Yamanote|Ginza-linjen
Vilket rödvitt torn i Minato invigdes 1958?|Tokyo Tower|Tokyo Skytree|Kyoto Tower
Hur högt är Tokyo Tower ungefär?|333 meter|634 meter|120 meter
Vilken europeisk byggnad inspirerade Tokyo Tower?|Eiffeltornet|Big Ben|Colosseum
Vilken konstform förknippas med Hokusais berömda våg vid Kanagawa?|Japanskt träsnitt|Glasmålning|Mosaik
Vad betyder origami i praktiken?|Pappersvikning|Blomsterarrangemang|Bågskytte
Vad kallas japansk konst att arrangera blommor?|Ikebana|Karaoke|Haiku
Vad är en haiku?|En kort diktform|En trädgårdsbro|En sorts trumma
Vad är ett sentō?|Ett offentligt badhus|Ett höghus|En begravningsplats
Vad är ett ryokan?|Ett traditionellt japanskt värdshus|En tågbiljett|En tempelgård
Vad kallas den stora fyrverkerifestivalen vid floden nära Asakusa?|Sumidagawa Hanabi Taikai|Gion Matsuri|Sapporos snöfestival
`);

Object.assign(banks, {
  senso: tokyoRows(`
I vilket område ligger Sensō-ji?|Asakusa|Shibuya|Roppongi
Vilken specialstadsdel tillhör Sensō-ji?|Taitō|Minato|Chiyoda
Vilken religion tillhör Sensō-ji?|Buddhism|Shinto|Kristendom
Vilket år brukar anges för början på Sensō-jis grundarlegend?|628|1603|1868
Vilken bodhisattva är Sensō-ji tillägnat?|Kannon|Jizō|Monju
Vilken egenskap förknippas Kannon särskilt med?|Medkänsla|Handelsvinst|Krigföring
Vilka fann enligt legenden en staty av Kannon?|Två fiskande bröder|Tre kejsare|En grupp soldater
I vilken flod ska Kannonstatyn ha hittats?|Sumida|Tama|Kamo
Vad fångade bröderna enligt berättelsen statyn i?|Ett fiskenät|En lerkruka|Ett parasoll
Vad heter den berömda yttre porten mot huvudgatan?|Kaminarimon|Hōzōmon|Nandaimon
Vad betyder Kaminarimon ungefär?|Åskporten|Solporten|Guldporten
Vad hänger mitt i Kaminarimon?|En stor röd lykta|En bronsklocka|En stenbro
Vilket djur är snidat under Kaminarimons stora lykta?|En drake|En hjort|En sköldpadda
Vilka naturkrafter representerar Fūjin och Raijin vid porten?|Vind och åska|Sol och måne|Hav och berg
Vad heter butiksgatan mellan de två stora portarna?|Nakamise-dōri|Takeshita-dōri|Omotesandō
Vad säljs längs Nakamise till besökare?|Traditionella snacks och souvenirer|Enbart tågbiljetter|Bara industrimaskiner
Vilken port möter man efter Nakamise på väg mot huvudhallen?|Hōzōmon|Kaminarimon|Sakuradamon
Vad är de enorma waraji på Hōzōmons baksida?|Halmsandaler|Papperslyktor|Träsvärd
Hur många våningar har pagoden vid Sensō-ji?|Fem|Två|Nio
Vad brinner i det stora kärlet framför huvudhallen?|Rökelse|Stenkol för ett ånglok|Oljefacklor
Vad är en omikuji vid templet?|En spådom på papper|En typ av sko|En maträtt
Vad brukar man göra med en oturslapp vid Sensō-ji?|Knyta den vid en avsedd ställning|Limma den på porten|Kasta den i floden
Vad förstörde mycket av tempelområdet 1945?|Flyganfall|Ett vulkanutbrott|En tsunami från Indiska oceanen
Vilken shintohelgedom ligger intill Sensō-ji?|Asakusa-jinja|Meiji Jingū|Itsukushima
Vilken festival i Asakusa hör till helgedomen bredvid templet?|Sanja Matsuri|Aoi Matsuri|Nebuta Matsuri
`),
  skytree: tokyoRows(`
I vilken specialstadsdel står Tokyo Skytree?|Sumida|Chūō|Shinjuku
I vilket område i Sumida ligger Tokyo Skytree?|Oshiage|Harajuku|Kanda
Vilket år öppnade Tokyo Skytree för allmänheten?|2012|1958|1999
Hur hög är Tokyo Skytree inklusive antennen?|634 meter|333 meter|828 meter
Vilket historiskt provinsnamn anspelar talet 634 på i japansk ordlek?|Musashi|Yamato|Satsuma
Vilket var ett huvudsyfte med att bygga Skytree?|Sända digital radio och tv|Leda vatten till palatset|Fungera som flygledartorn
Varför behövdes en högre sändarplats i Tokyo?|Höghus kunde skymma signaler|Tågen hade blivit längre|Floden ändrade riktning
Vilket äldre torn hade länge varit Tokyos stora tv-sändartorn?|Tokyo Tower|Kyoto Tower|Port Tower i Kobe
Vilket är högst av Tokyos två stora tv-torn?|Skytree|Tokyo Tower|De är lika höga
Vad kallas utsiktsdäcket runt 350 meter?|Tembo Deck|Tembo Galleria|Sky Lobby i Yokohama
Ungefär hur högt ligger den övre besöksnivån Tembo Galleria?|450 meter|150 meter|630 meter
Vad utmärker gången i Tembo Galleria?|Den stiger i en spiral|Den går under floden|Den är en linbana
Vilket inslag på våning 340 ger fri sikt rakt ned?|Ett glasgolv|En spegel i taket|En filmduk
Hur tar sig besökare normalt upp till Tembo Deck?|Med höghastighetshiss|Med kugghjulståg|Med rulltrappa hela vägen
Vad heter shoppingområdet vid tornets fot?|Tokyo Solamachi|Ginza Six|Shibuya 109
Vilket akvarium finns i Tokyo Skytree Town?|Sumida Aquarium|Osaka Aquarium Kaiyukan|Okinawa Churaumi
Vilken form har tornets bas sedd uppifrån?|Triangel|Cirkel|Oktagon
Vilken form får tvärsnittet högt upp på tornet?|Cirkel|Kvadrat|Stjärna
Vilket material dominerar det yttre fackverket?|Stål|Bambu|Tegel
Vad består det centrala skaftet shinbashira huvudsakligen av?|Armerad betong|Massiv ek|Glas
Vilken traditionell byggnadstyp förknippas med namnet shinbashira?|Pagod|Tebod|Toriiport
Vad hjälper tornets dämpningssystem till att minska?|Svängningar under jordbävningar|Antalet besökare|Lufttrycket i Tokyo
Vilken grundfärg har tornets stålstomme?|Blåtonat vitt|Rödorange|Mörkgrönt
Vilken flod korsar man på väg från Sensō-ji österut till Skytree?|Sumida|Tama|Katsura
Vilket berg kan synas långt bort från utsiktsdäcken i klart väder?|Fuji|Etna|Kilimanjaro
`),
  crossing: tokyoRows(`
Vid vilken station ligger Shibuya Crossing?|Shibuya|Ueno|Asakusa
Vilket lokalt namn används om korsningen vid Hachikō?|Shibuya Scramble Kōsaten|Ginza Yonchōme|Nihonbashi
Vad är typiskt för en scramble crossing?|Gående kan korsa även diagonalt under sin fas|Bara cyklar får passera|Gående måste använda en tunnel
Vad gör biltrafiken under den gemensamma gångfasen?|Står still från alla håll|Kör i cirkel|Kör snabbare genom mitten
Vilken signal väntar du på innan du börjar gå över?|Grön gångsignal|Grön signal för bilar|Röd gångsignal
Vilket djur föreställer statyn vid den kända mötesplatsen?|En hund|En katt|En häst
Vad hette hunden vid Shibuya station?|Hachikō|Taro|Maru
Vilken ras tillhörde Hachikō?|Akita|Shiba|Chihuahua
Vem brukade Hachikō möta vid stationen?|Sin ägare professor Ueno|En lokförare från Osaka|En japansk kejsare
Varför blev Hachikō en symbol för trohet?|Han fortsatte att vänta efter ägarens död|Han vann en tävling|Han bar posten i området
Vilken utgång från JR-stationen leder till hundstatyn?|Hachikō-utgången|Nya södra utgången|Östra utgången mot Hikarie
Vilket år restes den första Hachikōstatyn medan hunden levde?|1934|1948|1989
Vad hände med den första bronsstatyn under andra världskriget?|Den togs till vara för metallen|Den skickades till Paris|Den flyttades till Fuji
Vilken station ligger direkt norr om Shibuya på Yamanotelinjen mot Shinjuku?|Harajuku|Ebisu|Meguro
Vilken station kommer direkt efter Shibuya på Yamanotelinjen mot Shinagawa?|Ebisu|Shinjuku|Ueno
Vilken byggnad vid Shibuya Crossing har en välkänd cylindrisk fasad med siffror på toppen?|Shibuya 109|Tokyo Dome|Tokyo station
Vilken tunnelbanelinje går direkt från Shibuya till Asakusa via Ginza?|Ginza-linjen|Marunouchi-linjen|Hibiya-linjen
Vad heter utsiktsplatsen på taket av Shibuya Scramble Square?|Shibuya Sky|Tembo Deck|Tokyo Dome
Vad syftar det engelska ordet crossing på i platsens namn?|En korsning|En tågperrong|Ett köpcentrum
Vilken livlig shoppinggata börjar nära korsningen och leder in bland butikerna?|Center-gai|Nakamise|Ameyoko
Vad lyser upp husfasaderna runt korsningen på kvällen?|Stora videoskärmar och ljusskyltar|Enbart stearinljus|Ljus från fiskebåtar
Var kan du se övergångsställenas mönster bäst?|Från en tillåten utsiktsplats ovanför gatan|I en tunnelbanevagn under marken|Från en källare utan fönster
Vad är en säker plats att stanna för att fotografera korsningen?|Vid sidan av gångflödet på trottoaren|Mitt på övergångsstället|I bussfilen
Vilken typ av vägmarkering leder gående över gatan?|Breda vita ränder|Enbart blå cirklar|Röda stopplinjer för tåg
Vad bör gruppen bestämma innan ni går över i rusningstid?|En mötesplats på andra sidan|Vem som ska stoppa trafiken|Var ni ska ställa väskorna i körbanan
`),
  meiji: tokyoRows(`
Vilken religion är Meiji Jingū helgad åt?|Shinto|Buddhism|Hinduism
Vilket kejsarpar hedras i Meiji Jingū?|Meiji och Shōken|Taishō och Teimei|Shōwa och Kōjun
När invigdes Meiji Jingū?|1920|1868|1964
I vilken specialstadsdel ligger Meiji Jingū?|Shibuya|Sumida|Chiyoda
Vilken JR-station ligger vid den södra entrén?|Harajuku|Ueno|Tokyo
Vilken stor park ligger intill helgedomens skog?|Yoyogiparken|Uenoparken|Hibiyaparken
Vad kallas de stora portarna på vägen in?|Torii|Pagoder|Tatami
Vad markerar en torii här?|Övergången till ett heligt område|En biljettspärr|En stadsgräns
Vilket material dominerar i de stora traditionella portarna vid Meiji Jingū?|Trä|Glas|Aluminium
Hur uppstod huvuddelen av skogen kring helgedomen?|Genom plantering av skänkta träd|Genom att en risodling översvämmades|Genom naturlig återväxt efter ett vulkanutbrott på platsen
Varifrån kom många av träden vid anläggningen?|Donationer från hela Japan|Endast en park i London|En enda trädgård i Osaka
Vilken dryck hör till de textprydda halmklädda tunnorna längs vägen?|Sake|Kaffe|Mjölk
Vilken europeisk dryck representeras av tunnor mittemot saketunnorna?|Vin från Bourgogne|Portvin från Portugal|Öl från Bayern
Vad kallas små trätavlor för önskningar?|Ema|Geta|Nori
Vad är en omamori från en helgedom?|En skyddsamulett|En tevisp|En risboll
Vad används vattenplatsen temizuya till?|Rituell rening före besöket|Tvätt av kläder|Matlagning
Hur många gånger klappar man normalt händerna i den vanliga böneritualen vid Meiji Jingū?|Två|Fem|Tio
Vad kallas årets första helgedoms- eller tempelbesök?|Hatsumōde|Hanami|Obon
När kommer särskilt många för hatsumōde?|Vid nyår|Vid midsommar|På höstdagjämningen enbart
Vilken familjehögtid kan man se som en procession i traditionella dräkter vid helgedomen?|Ett shintobröllop|En studentbal|En skolavslutning i december
Vilken blomma är den inre trädgården särskilt känd för i juni?|Iris|Julstjärna|Lavendel
Vad är Kiyomasa no Ido i den inre trädgården?|En brunn|Ett klocktorn|Ett museum
Var finns kejsar Meijis grav trots att han hedras i Tokyo?|I Kyoto|Under helgedomens port|På Hokkaidō
Vilken händelse ledde till återuppbyggnaden av huvudbyggnaderna 1958?|Förstörelse under andra världskriget|OS i Tokyo 1964|En tyfon 1991
Vilket museum visar personliga föremål från kejsarparet vid helgedomen?|Meiji Jingu Museum|Sumida Hokusai Museum|Edo-Tokyo Museum
`),
  kokyo: tokyoRows(`
Vad heter Kejserliga palatset i Tokyo på japanska?|Kōkyo|Kinkaku-ji|Kōfuku-ji
I vilken specialstadsdel ligger palatset?|Chiyoda|Taitō|Shibuya
Vilket äldre slott låg på platsen?|Edo slott|Osaka slott|Himeji slott
Vem hade sitt maktcentrum på Edo slott under Edoperioden?|Tokugawashogunerna|Portugisiska guvernörer|Kejsarna i Nara
Från vilken stad flyttade kejsarhovet till det tidigare Edo slott?|Kyoto|Nagasaki|Hiroshima
Vilken funktion har området i dag?|Kejsarfamiljens residens och plats för officiella ceremonier|Enbart en offentlig golfbana|Centralstation
Vad omger stora delar av palatsområdet?|Vallgravar och stenmurar|Sanddyner|Skidbackar
Vilken uppgift hade vallgravarna vid Edo slott?|Försvåra angrepp|Förvara ris|Landa flygplan
Vilken stor järnvägsstation ligger öster om palatset?|Tokyo station|Shibuya station|Ikebukuro station
Vilket affärsdistrikt ligger mellan Tokyo station och palatset?|Marunouchi|Akihabara|Harajuku
Vilken bred allé leder från Tokyo station mot palatsområdet?|Gyōkō-dōri|Takeshita-dōri|Nakamise-dōri
Vad heter den offentliga trädgårdsdelen i öster på engelska?|Imperial Palace East Gardens|Shinjuku Gyoen|Hamarikyu Gardens
Vilken port är en vanlig entré till de östra trädgårdarna?|Ōtemon|Kaminarimon|Hōzōmon
Vad står kvar av Edo slotts stora huvudtorn i östra trädgården?|Stenfundamentet|Hela trätornet|Bara ett koppartak
Vilken brand förstörde Edo slotts huvudtorn 1657?|Meirekibranden|Den stora branden i London|Branden efter Kantōskalvet 1923
Vad betyder Honmaru i ett japanskt slott?|Den centrala borggården|En hamn|En marknad utanför staden
Vad är Fujimi-yagura vid palatset?|Ett bevarat vakttorn|En modern skyskrapa|En tunnelbanestation
Vilket namn förknippas med brovyn från torget framför palatset?|Nijūbashi|Rainbow Bridge|Kachidokibashi
Vilken av broarna vid huvudentrén har två synliga stenvalv?|Den främre stenbron|Den bakre järnbron|En hängbro i trä
Vad speglas i vattnet vid den främre stenbron så att formen liknar glasögon?|Brons två valv|Två kopparkupoler|Tre torn
Vad heter den stora öppna parken framför palatset med klippta tallar?|Kōkyo Gaien|Ueno Kōen|Yoyogi Kōen
Vilken vallgrav nordväst om palatset är känd för körsbärsblom och roddbåtar?|Chidorigafuchi|Sumidafloden|Shinobazudammen
Ungefär hur lång är den populära löprundan runt palatsets vallgravar?|5 kilometer|500 meter|42 kilometer
När brukar allmänheten få hälsa kejsarfamiljen vid ett särskilt nyårstillfälle?|Den 2 januari|Den 1 april|Den 15 augusti
Hur får man normalt se delar av det inre området på en organiserad tur?|Följa palatsförvaltningens besöksrutiner|Gå genom valfri personalport|Simma över vallgraven
`),
  akiba: tokyoRows(`
Vad kallas Akihabara ofta i kortform?|Akiba|Bashi|Hara
Vad syftar smeknamnet Electric Town på?|Elektronikhandeln|Stadens första vattenkraftverk|En elbilstävling
Vilken stadsdel tillhör stationsområdet och stora delar av elektronikhandeln?|Chiyoda|Setagaya|Ōta
Vilken sorts komponenter bidrog till områdets uppsving efter andra världskriget?|Radiodelar|Delar till ånglok|Kvarnstenar
Vilka varor blev viktiga i Akihabara när japanska hem moderniserades på 1950-talet?|Elektriska hushållsapparater|Hästvagnar|Handskrivna pergament
Vilken sorts butik lockade datorbyggare till området under persondatorernas genombrott?|Butiker med datordelar|Blomsteraffärer|Fiskauktioner
Vilket engelskt namn står på JR-utgången mot elektronikområdet?|Electric Town Gate|Marunouchi South Gate|Hachiko Gate
Vad heter huvudgatan genom elektronikdistriktet?|Chūō-dōri|Nakamise-dōri|Omotesandō
Vad innebär ett hokōsha tengoku på huvudgatan?|Gatan stängs tillfälligt för biltrafik|Alla tåg gör uppehåll|Alla köp blir skattefria
Vilken typ av vara förknippas med Akihabaras små butiker under järnvägsspåren?|Elektroniska komponenter|Färsk fisk från auktion|Handvävda kimonobälten
Vilken JR-linje går västerut från Akihabara till Ochanomizu med lokaltåg?|Chūō–Sōbu|Yokosuka|Keiyō
Vilken tunnelbanelinje har en station med namnet Akihabara?|Hibiya|Ginza|Marunouchi
Vilken snabbjärnväg utgår från Akihabara mot en vetenskapsstad i Ibaraki?|Tsukuba Express|Narita Express|Tōkaidō Shinkansen
Vilken station ligger direkt söderut på Yamanotelinjen från Akihabara?|Kanda|Okachimachi|Ueno
Vilken helgedom på en höjd nära Akihabara säljer bland annat skyddsamuletter för IT-utrustning?|Kanda Myōjin|Meiji Jingū|Atsuta Jingū
Vilken flod rinner under Manseibron i områdets södra del?|Kandafloden|Tamafloden|Yodofloden
Vad fanns tidigare vid de röda tegelvalven vid Manseibashi?|En järnvägsstation|Ett kejsarpalats|En skidbacke
Vad är manga på butiksskyltarna?|Japanska serier|Ljudkablar|Tågkort
Vad syftar anime på i en svensk guide till Akihabara?|Japansk animation|En typ av batteri|En leksaksautomat
Vad är en gacha-automat?|En automat med överraskningar i kapslar|En uttagsautomat för sedlar|En biljettautomat för bussar
Vad hittar man i ett japanskt game center?|Arkadspel|Enbart kontorsmöbler|En fiskmarknad
Vad betyder begreppet cosplay här?|Att klä ut sig till en figur|Att programmera en radio|Att samla tågtider
Vad är en vanlig vara i en modellbyggesbutik i Akihabara?|Byggsatser i plast|Färsk fisk|Odlad mossa
Vilken nätspänning måste Haruto räkna med i vanliga vägguttag i Tokyo?|100 volt|230 volt|400 volt
Vilken nätfrekvens används i Tokyo till skillnad från stora delar av västra Japan?|50 Hz|60 Hz|100 Hz
`),
  harutoQuest: tokyoRows(`
Haruto vill bygga en enkel radio. I vilket område finns många komponentbutiker?|Akihabara|Tsukiji|Yoyogiparken
Vilken utgång föreslår Haruto för en träff på elektroniksidan av Akihabara station?|Electric Town|Hachikō|Marunouchi
Haruto behöver en komponent som begränsar strömmen. Vad köper han?|Ett motstånd|En högtalare|En antenn
Vilken enhet ser Haruto på sortimentslådan för motstånd?|Ohm|Liter|Hertz
Vilken komponent lyser när ström går genom den i rätt riktning?|Lysdiod|Strömbrytare|Säkring
Haruto vill omvandla elektriska signaler till hörbart ljud. Vad saknas?|Högtalare|Mikrofon|Kamera
Vilken del tar emot radiovågorna i Harutos byggsats?|Antennen|Volymratten|Batteriluckan
Vilken märkning visar hur hög spänning en adapter lämnar?|Output i volt|Tillverkningsår|Kabellängd i meter
Vad måste Haruto kontrollera innan han väljer reservbatteri till kameran?|Kompatibel modell och rätt specifikation|Bara förpackningens färg|Bara priset
En apparat är märkt 100 V enbart. Vad bör guiden säga om ett svenskt 230 V-uttag?|Anslut den inte direkt|En enkel kontaktadapter ändrar alltid spänningen|Spänningen saknar betydelse
Haruto söker ett minneskort till en kamera. Vad avgör vilket kort som passar?|Kamerans kortformat och kapacitetsstöd|Objektivets färg|Stativets längd
Vad behöver Haruto för att överföra foton från ett SD-kort till en dator utan kortplats?|En kompatibel kortläsare|En hörlursfördelare|En fjärrkontroll
En kabel kan bara ladda. Vad behövs för att också föra över filer?|En kabel med datastöd|En längre laddkabel utan dataledare|Enbart ett större batteri
Vad brukar beteckningen USB-C i första hand beskriva?|Kontakttypen|Garanterad lagringskapacitet|Skärmens upplösning
Haruto jämför begagnade kameror. Vilken kontroll är mest informativ?|Ta ett provfoto med säljarens lov|Räkna prislapparna|Välja tyngst kartong
Vad visar ordet chūko i en japansk elektronikbutik?|Begagnat|Nyutgåva|Gratis frakt
Haruto letar efter en manual för rätt produkt. Vilken uppgift hjälper mest?|Modellbeteckningen|Kassörens namn|Hyllans bredd
Vilken förvaring skyddar känsliga komponenter mot statisk elektricitet under transport?|ESD-skyddande förpackning|Lös plastfolie för mat|En ullstrumpa
Var lämnar Haruto uttjänta småbatterier enligt lokala regler?|På avsedd insamlingsplats|I floden|I avloppet
Vad bör Haruto fråga om innan han tar bilder i en liten komponentbutik?|Butikens fotoregler|Tågets spårnummer|Entrén till palatset
`),
  aikoQuest: tokyoRows(`
Aiko börjar sin kulturvandring vid en röd jättelykta i Asakusa. Vilken port?|Kaminarimon|Ōtemon|Sakuradamon
Vilken gata tar gruppen mellan åskporten och Hōzōmon?|Nakamise|Takeshita|Center-gai
Vilken byggnad pekar Aiko ut när hon visar fem tak ovanpå varandra vid Sensō-ji?|Pagoden|En torii|En bro
Vilket slags besöksmål är Sensō-ji på Aikos rutt?|Buddhistiskt tempel|Shintohelgedom|Kejsarresidens
En gäst vill klappa händerna vid en buddhistisk böneplats. Vilket råd ger Aiko?|För ihop händerna tyst|Klappa högt i en minut|Knacka på altaret
Vilket ord förklarar Aiko när gruppen ser en port med två stolpar och tvärbjälkar vid en shintohelgedom?|Torii|Ema|Haiku
Hur visar gruppen hänsyn när en ceremoni pågår?|Håller avstånd och talar lågt|Ställer sig mellan deltagarna|Ber prästen börja om
Aiko ser en överkryssad kamera. Vad berättar hon för gruppen?|Fotografering är förbjuden här|Bara selfies är tillåtna|Blixt är obligatorisk
Vad ska gruppen göra vid en skylt om att ta av skorna?|Följa anvisningen och använda skoplatsen|Ställa skorna på en tatamimatta|Gå in med uteskor
Vad är tatami som Aiko visar i ett traditionellt rum?|Golvmattor|Papperslyktor|Träskålar
Hur beskriver Aiko en shōji i ett traditionellt rum?|En ljusgenomsläpplig skärm med ram|En regnrock|En risgryta
Aiko visar ett rullmåleri i rummets tokonoma. Vad är tokonoma?|En alkov för utställda föremål|En köksugn|En tvättplats
Vad kallas det tunna bamburedskapet som vispar matcha vid teceremonin?|Chasen|Geta|Torii
Aiko beställer wagashi till teet. Vad får gruppen?|Japanska sötsaker|Salta nudlar|Rå fisk
Vilket plagg kan Aiko beskriva som en lätt sommarkimono?|Yukata|Hakama|Obi
Vad kallas den breda gördeln runt en kimono?|Obi|Tabi|Zōri
Aiko visar en solfjäder som kan fällas ihop. Vad heter den?|Sensu|Uchiwa|Daruma
Vilket hantverk tränar gruppen när den viker papperstranor?|Origami|Ikebana|Kalligrafi
Vilket redskap används för penseldrag i japansk shodō?|En skrivpensel|En sax|En rispaddel
Vilken fras kan gruppen använda för att tacka värden artigt efter besöket?|Arigatō gozaimashita|Ohayō gozaimasu|Itadakimasu
`)
});
