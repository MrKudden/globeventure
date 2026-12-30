/* Rome content draft: not loaded until city art and integration are ready. */
const romeBanks13={
  "colosseum": [
    [
      "Vad hette amfiteatern ursprungligen?",
      "Flaviska amfiteatern",
      "Circus Maximus",
      "Marcellusteatern"
    ],
    [
      "Vilken kejsare inledde bygget?",
      "Vespasianus",
      "Augustus",
      "Hadrianus"
    ],
    [
      "Vilket år invigdes den?",
      "80 e.Kr.",
      "27 f.Kr.",
      "312 e.Kr."
    ]
  ],
  "forum": [
    [
      "Vad var Forum Romanum?",
      "Ett politiskt och religiöst centrum",
      "En hamn",
      "En kapplöpningsbana"
    ],
    [
      "Vilken väg gick genom forumet?",
      "Via Sacra",
      "Via Appia",
      "Via Flaminia"
    ],
    [
      "Vilken gudinna hade ett runt tempel där?",
      "Vesta",
      "Diana",
      "Minerva"
    ]
  ],
  "pantheon": [
    [
      "Vad kallas öppningen i kupolen?",
      "Oculus",
      "Atrium",
      "Portik"
    ],
    [
      "Vem lät bygga om Pantheon på 100-talet?",
      "Hadrianus",
      "Nero",
      "Trajanus"
    ],
    [
      "Vilken renässanskonstnär är begravd där?",
      "Rafael",
      "Botticelli",
      "Donatello"
    ]
  ],
  "trevi": [
    [
      "Vem ritade huvuddelen av fontänen?",
      "Nicola Salvi",
      "Gian Lorenzo Bernini",
      "Filippo Brunelleschi"
    ],
    [
      "Vilken figur står i mitten?",
      "Oceanus",
      "Mars",
      "Apollo"
    ],
    [
      "Vilken akvedukt förser fontänen med vatten?",
      "Acqua Vergine",
      "Aqua Claudia",
      "Aqua Marcia"
    ]
  ],
  "peters": [
    [
      "I vilken stat ligger basilikan?",
      "Vatikanstaten",
      "San Marino",
      "Italien"
    ],
    [
      "Vem skapade Pietà i basilikan?",
      "Michelangelo",
      "Rafael",
      "Caravaggio"
    ],
    [
      "Vem utformade torgets kolonnader?",
      "Bernini",
      "Borromini",
      "Bramante"
    ]
  ],
  "navona": [
    [
      "Vilken antik anläggning låg här?",
      "Domitianus stadion",
      "Colosseum",
      "Caracallas termer"
    ],
    [
      "Vem skapade Fyrflodsfontänen?",
      "Bernini",
      "Donatello",
      "Giotto"
    ],
    [
      "Vilken flod representerar Europa i fontänen?",
      "Donau",
      "Tibern",
      "Rhen"
    ]
  ],
  "trattoria": [
    [
      "Vad betyder al dente?",
      "Med tuggmotstånd",
      "Välstekt",
      "Kall"
    ],
    [
      "Vilken ost används traditionellt i cacio e pepe?",
      "Pecorino romano",
      "Gorgonzola",
      "Mascarpone"
    ],
    [
      "Vad är guanciale?",
      "Lufttorkad griskind",
      "Kalvlever",
      "Rökt lax"
    ],
    [
      "Vad betyder il conto?",
      "Notan",
      "Förrätten",
      "Bordet"
    ],
    [
      "Vilken pasta är rörformad?",
      "Rigatoni",
      "Tagliatelle",
      "Farfalle"
    ]
  ],
  "romeQuest": [
    [
      "Vilken flod rinner genom Rom?",
      "Tibern",
      "Arno",
      "Po"
    ],
    [
      "Vilket år blev Rom Italiens huvudstad?",
      "1871",
      "1861",
      "1918"
    ],
    [
      "Vilken kulle förknippas med stadens grundande?",
      "Palatinen",
      "Aventinen",
      "Quirinalen"
    ]
  ]
};
const romeLocations13=[
  {
    "name": "Colosseum",
    "bank": "colosseum"
  },
  {
    "name": "Forum Romanum",
    "bank": "forum"
  },
  {
    "name": "Pantheon",
    "bank": "pantheon"
  },
  {
    "name": "Fontana di Trevi",
    "bank": "trevi"
  },
  {
    "name": "Peterskyrkan",
    "bank": "peters"
  },
  {
    "name": "Piazza Navona",
    "bank": "navona"
  },
  {
    "name": "Trattoria",
    "bank": "trattoria"
  },
  {
    "name": "Arkeologiskt uppdrag",
    "bank": "romeQuest"
  }
];

const romeCityKnowledge13=[
  [
    "Vilket italienskt namn har Rom?",
    "Roma",
    "Rimini",
    "Ravenna"
  ],
  [
    "Vilken region ligger Rom i?",
    "Lazio",
    "Toscana",
    "Lombardiet"
  ],
  [
    "Vilket hav ligger närmast Rom?",
    "Tyrrenska havet",
    "Adriatiska havet",
    "Joniska havet"
  ],
  [
    "Vad betyder SPQR?",
    "Senaten och det romerska folket",
    "Roms heliga palats",
    "Kejsarens romerska armé"
  ],
  [
    "Vilka tvillingar förknippas med Roms grundande?",
    "Romulus och Remus",
    "Castor och Pollux",
    "Apollo och Artemis"
  ],
  [
    "Vilket djur sägs ha diat grundartvillingarna?",
    "Varginna",
    "Lejoninna",
    "Get"
  ],
  [
    "Vilket år grundades Rom enligt traditionen?",
    "753 f.Kr.",
    "509 f.Kr.",
    "44 f.Kr."
  ],
  [
    "Vilken väg kallas ofta vägarnas drottning?",
    "Via Appia",
    "Via Veneto",
    "Via del Corso"
  ],
  [
    "Vad heter Roms stora centralstation?",
    "Termini",
    "Centrale",
    "Santa Lucia"
  ],
  [
    "Vilken flygplats är uppkallad efter Leonardo da Vinci?",
    "Fiumicino",
    "Ciampino",
    "Malpensa"
  ],
  [
    "Vilken stadsdel ligger på andra sidan Tibern från den historiska stadskärnan?",
    "Trastevere",
    "Monti",
    "Esquilino"
  ],
  [
    "Vilken borg var ursprungligen Hadrianus mausoleum?",
    "Castel Sant’Angelo",
    "Castel Nuovo",
    "Castel dell’Ovo"
  ],
  [
    "Vilken trädgårdspark rymmer Galleria Borghese?",
    "Villa Borghese",
    "Villa d’Este",
    "Villa Adriana"
  ],
  [
    "Vilken trappa leder upp till Trinità dei Monti?",
    "Spanska trappan",
    "Kapitolinska trappan",
    "Scala Santa"
  ],
  [
    "Vilket torg ligger vid foten av Spanska trappan?",
    "Piazza di Spagna",
    "Piazza del Popolo",
    "Piazza Venezia"
  ],
  [
    "Vilken romersk maträtt innehåller ägg, ost och guanciale?",
    "Carbonara",
    "Pesto alla genovese",
    "Risotto alla milanese"
  ],
  [
    "Vad är supplì?",
    "Friterad risboll",
    "Söt mandelkaka",
    "Grillad fisk"
  ],
  [
    "Vilken grönsak är central i carciofi alla romana?",
    "Kronärtskocka",
    "Aubergine",
    "Sparris"
  ],
  [
    "Vad heter Roms antika kapplöpningsarena?",
    "Circus Maximus",
    "Forum Boarium",
    "Ara Pacis"
  ],
  [
    "Vilken kulle ligger Kapitolinska museerna på?",
    "Kapitolium",
    "Palatinen",
    "Celio"
  ],
  [
    "Vilken kejsare förknippas med ett stort badkomplex söder om centrum?",
    "Caracalla",
    "Caligula",
    "Claudius"
  ],
  [
    "Vilken romersk triumfbåge står nära Colosseum?",
    "Konstantinbågen",
    "Augustusbågen i Rimini",
    "Trajanusbågen i Benevento"
  ],
  [
    "Vad kallas underjordiska antika begravningsgångar?",
    "Katakomber",
    "Akvedukter",
    "Basilikor"
  ],
  [
    "Vilken italiensk film från 1960 har en berömd scen vid Trevifontänen?",
    "La dolce vita",
    "Cinema Paradiso",
    "Il postino"
  ],
  [
    "Vilken regissör gjorde La dolce vita?",
    "Federico Fellini",
    "Sergio Leone",
    "Roberto Rossellini"
  ],
  [
    "Vilket område är känt för Roms stora filmstudio?",
    "Cinecittà",
    "Testaccio",
    "Prati"
  ],
  [
    "Vad heter ön i Tibern nära Trastevere?",
    "Isola Tiberina",
    "Isola Bella",
    "Isola Madre"
  ],
  [
    "Vilket monument är tillägnat Viktor Emanuel II?",
    "Vittoriano",
    "Ara Pacis",
    "Pantheon"
  ],
  [
    "Vilken gata är känd för modebutiker nära Spanska trappan?",
    "Via dei Condotti",
    "Via Appia Antica",
    "Via Ostiense"
  ],
  [
    "Vilken antik hamnstad kan besökas utanför Rom?",
    "Ostia Antica",
    "Pompeji",
    "Paestum"
  ]
];

for(const [key,rows] of Object.entries({"colosseum":[["Vilken dynasti byggde Colosseum?","Flaviska","Julisk-claudiska","Severiska"],["Vilken kejsare invigde arenan?","Titus","Nerva","Marcus Aurelius"],["Vad kallas de underjordiska gångarna?","Hypogeum","Impluvium","Peristyl"],["Vilken form har arenans grundplan?","Ellips","Triangel","Kvadrat"],["Vilket stenmaterial användes i ytterfasaden?","Travertin","Skiffer","Granit"],["Vad kallades solskyddet över läktarna?","Velarium","Atrium","Caldarium"],["Vilket palatsområde upptog tidigare platsen?","Domus Aurea","Domus Augustana","Villa Borghese"],["Vilken typ av strider hölls på arenan?","Gladiatorspel","Riddartorneringar","Fäktningstävlingar med florett"],["Vad användes arenans underjordiska utrymmen till?","Djur och scenutrustning","Senatens möten","Myntprägling"],["Vilket material täckte arenagolvet?","Sand","Marmor","Mosaik"],["Vilken kejsare färdigställde delar av hypogeum?","Domitianus","Augustus","Nero"],["Vad betyder amfiteater i arkitektonisk mening?","Teater med läktare runt arenan","Halvcirkelformad teater","Täckt konserthus"],["Vilken triumfbåge står intill?","Konstantinbågen","Titusbågen","Septimius Severusbågen"],["Vilken antik kolossalstaty gav sannolikt arenan dess senare namn?","Neros koloss","Marcus Aurelius ryttarstaty","Augustus från Prima Porta"],["Vad visar numren över flera entrébågar?","Ingångarnas nummer","Kejsarnas ålder","Byggår"],["Vilken naturhändelse bidrog till stora skador 1349?","Jordbävning","Vulkanutbrott","Tsunami"],["Vilken byggnadsteknik syns i fasaden?","Bågar i flera våningar","Flygande strävpelare","Korsvirke"],["Vad skiljde publikens sittplatser åt?","Social ställning","Födelsemånad","Favoritfärg"],["Vilket latinskt ord betyder sand och ligger bakom ordet arena?","Harena","Aqua","Via"],["Vilket århundrade byggdes Colosseum?","Första århundradet e.Kr.","Tredje århundradet f.Kr.","Femte århundradet e.Kr."],["Vilket material användes för många inre valv?","Romersk betong","Träpanel","Gjutjärn"],["Vilken av dessa byggnader är också en antik amfiteater?","Arenan i Verona","Pantheon","Caracallas termer"]],"forum":[["Vad var Curia Julia?","Senatens mötesbyggnad","Ett badhus","Ett spannmålsmagasin"],["Vad kallades talarplattformen?","Rostra","Tablinum","Odeon"],["Vilken gud tillägnades templet med åtta kvarstående kolonner nära Kapitolium?","Saturnus","Merkurius","Neptunus"],["Vilka vårdade den heliga elden?","Vestalerna","Pretorianerna","Konsulerna"],["Vilken triumfbåge restes till minne av segern i Judéen?","Titusbågen","Konstantinbågen","Janusbågen"],["Vad var Basilica Julia?","En offentlig rätts- och mötesbyggnad","En kristen katedral","En amfiteater"],["Vilken romersk ledare tillägnades ett tempel på platsen för sitt bål?","Julius Caesar","Nero","Trajanus"],["Vilken kulle ligger söder om forumet?","Palatinen","Pincio","Quirinalen"],["Vilken gudom förknippades med templet där statskassan förvarades?","Saturnus","Venus","Apollo"],["Vilken byggnad var vestalernas bostad?","Atrium Vestae","Domus Aurea","Curia Julia"],["Vad var en romersk basilika ursprungligen?","Offentlig hall","Befästning","Gravkammare"],["Vilken kejsares triumfbåge står nära Curia Julia?","Septimius Severus","Hadrianus","Tiberius"],["Vilken kolonn restes år 608?","Fokaskolonnen","Trajanuskolonnen","Marcus Aureliuskolonnen"],["Vilken byggnad hade två gudomliga tvillingar som beskyddare?","Castor och Pollux tempel","Saturnustemplet","Vestatemplet"],["Vilken forntida avloppsanläggning dränerade området?","Cloaca Maxima","Aqua Virgo","Via Sacra"],["Vad kallas den svarta stenbeläggningen nära Rostra?","Lapis Niger","Pietra Serena","Rosso Antico"],["Vilken högtid förknippades med Saturnus?","Saturnalierna","Lupercalierna","Floralia"],["Vad betyder forum på latin i detta sammanhang?","Offentlig plats","Hamn","Skog"],["Vilken kejsares basilika färdigställdes av Konstantin?","Maxentius","Titus","Claudius"],["Vilken verksamhet bedrevs i forumets basilikor?","Rättskipning","Gladiatorspel","Skeppsbygge"],["Vilken romersk titel hade två årligen valda högsta ämbetsmän under republiken?","Konsul","Tribun","Centurion"],["Vilken typ av procession gick längs Via Sacra?","Triumftåg","Karnevalståg","Medeltida riddartåg"]]}))romeBanks13[key].push(...rows);

for(const [key,rows] of Object.entries({"pantheon":[["Vilket byggnadsmaterial dominerar kupolens konstruktion?","Romersk betong","Gjutjärn","Trä"],["Vilken form har huvudrummet?","Cirkel","Oktagon","Rektangel"],["Vad betyder Pantheon ungefär?","Alla gudar","Helig väg","Kungens hus"],["Vems namn står på portikens inskrift?","Marcus Agrippa","Julius Caesar","Marcus Aurelius"],["Vilken romersk kejsare regerade när nuvarande byggnad färdigställdes?","Hadrianus","Nero","Konstantin"],["Vilket år invigdes byggnaden som kyrka?","609","1099","1506"],["Vilken påve invigde den som kyrka?","Bonifatius IV","Julius II","Leo X"],["Vad heter kyrkan officiellt?","Santa Maria ad Martyres","Santa Maria Maggiore","Santa Maria in Trastevere"],["Vad kallas kupolens nedsänkta dekorativa fält?","Kassetter","Friser","Metoper"],["Hur kommer dagsljuset främst in i rotundan?","Genom oculus","Genom sidofönster","Genom glastak"],["Vad händer när det regnar genom oculus?","Vattnet leds bort genom golvets avlopp","Öppningen stängs automatiskt","Vattnet samlas i en bassäng"],["Vilken italiensk kung är begravd här?","Viktor Emanuel II","Karl Albert","Umberto II"],["Vilken typ av kolonnkapitäl har portiken?","Korintiska","Doriska","Joniska"],["Vilket torg ligger framför Pantheon?","Piazza della Rotonda","Piazza Venezia","Piazza Barberini"],["Hur stor är kupolens diameter ungefär?","43 meter","23 meter","83 meter"],["Hur förhåller sig rotundans höjd till dess diameter?","De är ungefär lika","Höjden är dubbelt så stor","Diametern är tre gånger höjden"],["Vilken lätt vulkanisk sten ingår i kupolens övre betong?","Pimpsten","Basalt","Gnejs"],["Vilken form har oculus?","Rund","Oval","Kvadratisk"],["Vilken sorts sten består många av portikens kolonnskaft av?","Granit","Kalktuff","Skiffer"],["Vilket århundrade levde Marcus Agrippa?","Första århundradet f.Kr.","Tredje århundradet e.Kr.","Femte århundradet f.Kr."],["Vilken italiensk kung ligger begravd här tillsammans med drottning Margherita?","Umberto I","Viktor Emanuel III","Karl Albert"],["Vad bidrog kyrkans användning till under medeltiden?","Att byggnaden bevarades","Att kupolen revs","Att portiken flyttades"]],"trevi":[["Vilket år färdigställdes fontänen?","1762","1662","1862"],["Vilken konststil dominerar fontänen?","Barock","Gotik","Futurism"],["Vilket palats bildar fontänens bakgrund?","Palazzo Poli","Palazzo Farnese","Palazzo Venezia"],["Vilka djur drar Oceanus vagn?","Havshästar","Delfiner","Lejon"],["Vilka mytologiska figurer leder havshästarna?","Tritoner","Kentaurer","Satyrer"],["Vilket material dominerar fontänens arkitektur?","Travertin","Tegel","Granit"],["Vad symboliserar de två havshästarnas olika temperament?","Havets lugn och storm","Årstiderna","Dag och natt"],["Vilken skulptör utförde huvudfiguren Oceanus?","Pietro Bracci","Antonio Canova","Benvenuto Cellini"],["Vem färdigställde fontänen efter Salvis död?","Giuseppe Pannini","Carlo Maderno","Giacomo della Porta"],["Vilken påve utlyste tävlingen om fontänens utformning 1732?","Clemens XII","Urban VIII","Pius IX"],["Vilken tradition förknippas med ett kastat mynt?","Att återvända till Rom","Att få ett nytt arbete","Att bli italiensk medborgare"],["Vilken axel kastas myntet traditionellt över?","Vänster","Höger","Ingen"],["Vilken hand används traditionellt för myntkastet?","Höger","Vänster","Båda"],["Vilken organisation har traditionellt fått mynten till välgörenhet?","Caritas","Unesco","Interpol"],["Vilken skådespelerska badar i fontänen i La dolce vita?","Anita Ekberg","Sophia Loren","Anna Magnani"],["Vilken skådespelare spelar Marcello i samma film?","Marcello Mastroianni","Vittorio Gassman","Alberto Sordi"],["Vad avbildar reliefen med en ung kvinna som visar soldater en källa?","Legenden om akveduktens ursprung","Roms grundande","Slaget vid Actium"],["Vilken antik ledare förknippas med byggandet av Aqua Virgo?","Marcus Agrippa","Sulla","Pompejus"],["Vilket år invigdes den antika Aqua Virgo enligt traditionell datering?","19 f.Kr.","79 e.Kr.","312 f.Kr."],["Vilken stadsdel ligger fontänen i?","Trevi","Trastevere","Testaccio"],["Vad kallas fontänens stora centrala arkitektoniska öppning?","Nisch","Oculus","Krypta"],["Vilken av följande är en allegorisk sidogestalt vid fontänen?","Överflödet","Kriget","Musiken"]],"peters":[["Vilket år började bygget av den nuvarande basilikan?","1506","1206","1806"],["Vilket år invigdes den nuvarande basilikan?","1626","1526","1726"],["Vilken påve inledde bygget?","Julius II","Gregorius XIII","Pius XII"],["Vem var den första huvudarkitekten för nybygget?","Donato Bramante","Carlo Maderno","Bernini"],["Vem ritade huvuddelen av den nuvarande fasaden?","Carlo Maderno","Rafael","Borromini"],["Vem färdigställde kupolen efter Michelangelos död tillsammans med Domenico Fontana?","Giacomo della Porta","Giotto","Palladio"],["Vad kallas Berninis stora bronskonstruktion över högaltaret?","Baldakin","Altarskåp","Predikstol"],["Vilken apostel förknippas med platsens gravtradition?","Petrus","Andreas","Jakob"],["Vilken romersk kejsare lät uppföra den äldre basilikan?","Konstantin","Augustus","Trajanus"],["Vilket material är Michelangelos Pietà huggen i?","Marmor","Brons","Trä"],["Vilka personer avbildas i Pietà?","Maria och Jesus","Petrus och Paulus","Maria och Elisabet"],["Vad kallas den stora öppna platsen framför basilikan?","Petersplatsen","Piazza Navona","Campo de’ Fiori"],["Vilken forntida civilisation kommer obelisken på torget från?","Egypten","Persien","Grekland"],["Vilken påve lät flytta obelisken till dess nuvarande plats 1586?","Sixtus V","Leo X","Pius XI"],["Vilken arkitekt ledde flytten av obelisken?","Domenico Fontana","Bramante","Maderno"],["Vad symboliserar Berninis kolonnader enligt den vanliga tolkningen?","Kyrkans omfamnande armar","Romerska legioner","Fyra årstider"],["Vilken helig dörr öppnas traditionellt under jubelår?","Porta Santa","Porta Pia","Porta Maggiore"],["Vilken typ av kyrkobyggnad är Peterskyrkan?","Påvlig större basilika","Roms domkyrka","Klosterkapell"],["Vilken kyrka är Roms egentliga domkyrka?","Lateranbasilikan","Peterskyrkan","Pantheon"],["Vilket material dominerar Berninis baldakin?","Brons","Silver","Marmor"],["Vilken konststil präglar Berninis inredningsarbeten?","Barock","Romansk","Jugend"],["Vilken flod passerar öster om Vatikanstaten?","Tibern","Arno","Adige"]],"navona":[["Vilken form har torget huvudsakligen?","Avlång","Rund","Triangulär"],["Vilken kejsare lät bygga stadion på platsen?","Domitianus","Nero","Hadrianus"],["Vilket århundrade byggdes stadion?","Första århundradet e.Kr.","Fjärde århundradet f.Kr.","Sjätte århundradet e.Kr."],["Vilken typ av tävlingar hölls främst på stadion?","Friidrott","Vagnkapplöpning","Sjöslag"],["Vilket år invigdes Fyrflodsfontänen?","1651","1551","1751"],["Vilken påve beställde Fyrflodsfontänen?","Innocentius X","Julius II","Leo X"],["Vilken flod representerar Afrika i fontänen?","Nilen","Kongo","Niger"],["Vilken flod representerar Asien i fontänen?","Ganges","Mekong","Eufrat"],["Vilken flod representerar Amerika i fontänen?","Río de la Plata","Amazonas","Mississippi"],["Vilken av flodfigurerna har huvudet täckt?","Nilen","Donau","Ganges"],["Vad symboliserar Nilens täckta huvud?","Att källorna då var okända för européerna","En solförmörkelse","En översvämning"],["Vilket monument reser sig över Fyrflodsfontänen?","En obelisk","Ett klocktorn","En triumfbåge"],["Vilken fågel finns överst på obelisken?","Duva","Örn","Svan"],["Vilken påvefamiljs symbol är duvan med olivkvist?","Pamphili","Medici","Borgia"],["Vilken kyrka ligger vid torget?","Sant’Agnese in Agone","Santa Maria Maggiore","San Clemente"],["Vilken arkitekt arbetade med kyrkans barockfasad?","Francesco Borromini","Filippo Brunelleschi","Andrea Palladio"],["Vilken fontän ligger vid torgets norra ände?","Neptunusfontänen","Morfontänen","Trevifontänen"],["Vilken fontän ligger vid torgets södra ände?","Morfontänen","Neptunusfontänen","Sköldpaddsfontänen"],["Vilken familj hade ett palats vid torget under Innocentius X?","Pamphili","Sforza","Este"],["Vilken konststil präglar torgets stora 1600-talsverk?","Barock","Gotik","Nyklassicism"],["Vad brukade torget tillfälligt fyllas med under somrar förr?","Vatten","Sand","Snö"],["Var kan rester av den antika stadion ses?","Under gatunivån vid torget","På Peterskyrkans tak","I Colosseums hypogeum"]]}))romeBanks13[key].push(...rows);

romeCityKnowledge13.push(...[["Vilken kulle förknippas med presidentpalatset?","Quirinalen","Celio","Aventinen"],["Vad heter Italiens presidentpalats?","Palazzo del Quirinale","Palazzo Pitti","Palazzo Ducale"],["Vilken byggnad hyser deputeradekammaren?","Palazzo Montecitorio","Palazzo Madama","Palazzo Barberini"],["Vilket palats hyser Italiens senat?","Palazzo Madama","Palazzo Farnese","Palazzo Chigi"],["Vilket palats är regeringschefens officiella arbetsplats?","Palazzo Chigi","Palazzo Poli","Palazzo Venezia"],["Vilket torg har en obelisk och två liknande kyrkor?","Piazza del Popolo","Piazza Navona","Campo de’ Fiori"],["Vilken filosof har en staty på Campo de’ Fiori?","Giordano Bruno","Galileo Galilei","Thomas Aquinas"],["Vilken konstnär skapade skulpturen Apollo och Dafne?","Bernini","Canova","Cellini"],["På vilket museum finns Apollo och Dafne?","Galleria Borghese","MAXXI","Kapitolinska museerna"],["Vilken arkitekt ritade MAXXI?","Zaha Hadid","Renzo Piano","Norman Foster"],["Vilken målare skapade Matteus kallelse i San Luigi dei Francesi?","Caravaggio","Rafael","Tizian"],["Vilken konstnär målade Sixtinska kapellets tak?","Michelangelo","Botticelli","Perugino"],["Vilken påve gav namn åt Sixtinska kapellet?","Sixtus IV","Sixtus V","Pius IV"],["Vilken konstnär målade Skolan i Aten?","Rafael","Giotto","Tintoretto"],["Vilket museum visar den kapitolinska varginnan?","Kapitolinska museerna","Galleria Borghese","MAXXI"],["Vilken kejsare avbildas i den berömda antika ryttarstatyn på Kapitolium?","Marcus Aurelius","Nero","Titus"],["Vilken arkitekt formgav Piazza del Campidoglio?","Michelangelo","Bernini","Bramante"],["Vilken fredsgudinna tillägnades Ara Pacis?","Pax","Victoria","Fortuna"],["Vilken kejsare hedrades genom Ara Pacis?","Augustus","Claudius","Hadrianus"],["Vilken kejsares kolonn skildrar fälttåg i Dakien?","Trajanus","Tiberius","Nerva"],["Vilket antikt folk gav namn åt Dakien?","Dakerna","Etruskerna","Sabinerna"],["Vilken romersk ledare mördades år 44 f.Kr.?","Julius Caesar","Cicero","Augustus"],["Vid vilket komplex mördades Caesar?","Pompejus teater","Colosseum","Pantheon"],["Vilket år brukar den romerska republiken sägas ha grundats?","509 f.Kr.","753 f.Kr.","27 f.Kr."],["Vilken titel fick Octavianus år 27 f.Kr.?","Augustus","Pontius","Romulus"],["Vilken kejsare regerade vid Roms stora brand år 64?","Nero","Titus","Vespasianus"],["Vilket språk talades i antikens romerska administration i väst?","Latin","Arabiska","Fornnordiska"],["Vad betyder det latinska ordet urbs?","Stad","Hav","Berg"],["Vad var en insula i antikens Rom?","Flerbostadshus","Tempel","Akvedukt"],["Vad var en domus?","Privat stadshus","Offentlig arena","Gravfält"],["Vad var ett atrium i ett romerskt hus?","Centralt rum","Källare","Balkong"],["Vad transporterade akvedukterna?","Vatten","Spannmål","Vin"],["Vad var ett caldarium?","Varmbad","Kallbad","Bibliotek"],["Vad var ett frigidarium?","Kallbad","Ångbad","Kök"],["Vilken antik väg leder mot Brindisi?","Via Appia","Via Cassia","Via Aurelia"],["Vilket träd präglar ofta Roms silhuett?","Pinje","Björk","Gran"],["Vad kallas Roms små offentliga dricksfontäner?","Nasoni","Campanili","Logge"],["Vilken färg har många av Roms traditionella taxibilar?","Vit","Gul","Grön"],["Vilket transportmedel använder stationen Spagna?","Tunnelbana","Färja","Linbana"],["Vilken tunnelbanelinje trafikerar Colosseo?","B","A","C"],["Vilken tunnelbanelinje trafikerar Ottaviano?","A","B","C"],["Vilket område är känt för en konstgjord kulle av antika amforaskärvor?","Testaccio","Prati","Parioli"],["Vad användes många av amfororna i Monte Testaccio till?","Olivolja","Dricksvatten","Vete"],["Vilken romersk pastarätt innehåller svartpeppar och pecorino?","Cacio e pepe","Pasta alla Norma","Pasta al pesto"],["Vilken pastarätt innehåller traditionellt tomat och guanciale?","Amatriciana","Gricia","Carbonara"],["Vilken pastarätt liknar amatriciana utan tomat?","Gricia","Puttanesca","Arrabbiata"],["Vad är maritozzo?","Söt bulle med grädde","Friterad ansjovis","Fylld pasta"],["Vad är saltimbocca alla romana?","Kalvkött med skinka och salvia","Pasta med musslor","Friterad aubergine"],["Vad är puntarelle?","Cikoriaskott","Små potatisar","En sorts oliver"],["Vad betyder pizza al taglio?","Pizza som säljs i bitar","Friterad pizza","Pizza utan ost"],["Vad betyder gelato?","Glass","Kaffe","Bröd"],["Vad är en espresso macchiato?","Espresso med lite mjölk","Kaffe med citron","Iskaffe med choklad"],["Vilken romersk fotbollsklubb har varg som symbol?","AS Roma","SS Lazio","AC Milan"],["Vilken arena delar Roma och Lazio?","Stadio Olimpico","San Siro","Allianz Stadium"],["Vilket år hölls sommar-OS i Rom?","1960","1948","1972"],["Vilken stadsdel planerades inför en världsutställning 1942?","EUR","Monti","Trastevere"],["Vad kallas Palazzo della Civiltà Italiana ofta?","Det fyrkantiga Colosseum","Det vita Pantheon","Den nya Ara Pacis"],["Vilket museum ligger i ett tidigare kraftverk?","Centrale Montemartini","Galleria Borghese","Palazzo Altemps"],["Vilken ö är förbunden med Ponte Fabricio?","Isola Tiberina","Sardinien","Elba"],["Vilken bro leder mot Castel Sant’Angelo?","Ponte Sant’Angelo","Ponte Milvio","Ponte Sisto"],["Vilken kulle erbjuder utsikt från en terrass nära Trastevere?","Janiculum","Esquilinen","Viminalen"],["Vilken park på Aventinen är känd för sina apelsinträd?","Giardino degli Aranci","Villa Ada","Villa Torlonia"],["Vilken kyrka är känd för Bocca della Verità?","Santa Maria in Cosmedin","San Clemente","Santa Cecilia"],["Vad föreställer Bocca della Verità?","Ett ansikte","En häst","En örn"],["Vilket romerskt monument har en spiralformad relief om markomannerkrigen?","Marcus Aureliuskolonnen","Fokaskolonnen","Trajanusmarknaden"],["Vilken byggnad förknippas med den okände soldatens grav i Rom?","Vittoriano","Pantheon","Palazzo Farnese"],["Vilket år blev Vatikanstaten självständig genom Lateranfördragen?","1929","1870","1946"],["Vilken italiensk högtid firas den 2 juni?","Republikens dag","Befrielsedagen","Ferragosto"],["Vilket datum firas traditionellt Roms födelsedag?","21 april","2 juni","15 augusti"],["Vilket smeknamn har Rom?","Den eviga staden","Den flytande staden","Den röda staden"]]);

romeBanks13.trattoria.push(...[["Vilken ingrediens ger pesto genovese dess gröna färg?","Basilika","Persilja","Spenat"],["Vilken ost används traditionellt på pizza Margherita?","Mozzarella","Taleggio","Gorgonzola"],["Vad är passata?","Passerade tomater","Torkad pasta","Riven ost"],["Vad är semola?","Mannagryn av durumvete","Majsstärkelse","Rismjöl"],["Vad är farfalle?","Fjärilsformad pasta","Rörformad pasta","Fylld pasta"],["Vad är orecchiette?","Öronformad pasta","Platta lasagneblad","Långa nudlar"],["Vad är bucatini?","Lång ihålig pasta","Små pastakorn","Fyllda pastakuddar"],["Vad är pappardelle?","Breda pastaband","Små pastaringar","Korta pastarör"],["Vad är ravioli?","Fyllda pastakuddar","Friterade risbollar","Grillade grönsaker"],["Vad är gnocchi di patate?","Potatisbaserade degknyten","Friterat bröd","Fyllda paprikor"],["Vad betyder soffritto?","Fräst aromatisk grönsaksbas","Kall tomatsås","Kokt pasta"],["Vilka grönsaker ingår ofta i soffritto?","Lök morot selleri","Gurka sallat tomat","Potatis rödbeta kål"],["Vad är pancetta?","Saltat sidfläsk","Lufttorkat nötkött","Rökt kalkon"],["Vad är bresaola?","Lufttorkat nötkött","Kokt fläsk","Färsk korv"],["Vad är mortadella?","Italiensk kokt korv","Hårdost","Fiskpaté"],["Vad är prosciutto crudo?","Lufttorkad skinka","Kokt skinka","Rå korvfärs"],["Vilken mjölk används i pecorino?","Fårmjölk","Komjölk","Getmjölk"],["Vilken ost har blåmögel?","Gorgonzola","Ricotta","Mozzarella"],["Vad framställs ricotta traditionellt av?","Vassle","Grädde","Smör"],["Vad är burrata fylld med?","Grädde och oststrimlor","Tomatsås","Pesto"],["Vad är mascarpone?","Krämig färskost","Lagrad hårdost","Blåmögelost"],["Vilken dessert innehåller ofta mascarpone och kaffe?","Tiramisù","Panna cotta","Cannoli"],["Vad betyder panna cotta?","Kokt grädde","Vispad äggvita","Fryst mjölk"],["Vad är cannoli?","Friterade rör med söt fyllning","Kokta pastarör","Små pizzor"],["Vad är zabaglione?","Vispad äggulekräm","Tomatsoppa","Ostsås"],["Vad är affogato?","Glass med espresso","Kaffe med isbitar","Chokladpudding"],["Vad är biscotti?","Kakor som ofta bakas två gånger","Friterade munkar","Mjuka bullar"],["Vad betyder antipasto?","Förrätt","Efterrätt","Huvudrätt"],["Vad är primo i en italiensk måltid?","Första varma rätten","Desserten","Kaffet"],["Vad är secondo?","Andra huvudrätten","Brödkorgen","Förrätten"],["Vad betyder contorno?","Tillbehör","Dryck","Nota"],["Vad betyder dolce på menyn?","Dessert","Soppa","Sallad"],["Vad betyder acqua frizzante?","Kolsyrat vatten","Stilla vatten","Varmt vatten"],["Vad betyder senza latte?","Utan mjölk","Extra mjölk","Med grädde"],["Vad betyder da asporto?","För avhämtning","För två personer","På husets bekostnad"],["Vad betyder prenotazione?","Bokning","Bestick","Dricks"],["Vad är bruschetta?","Rostat bröd med topping","Friterad pasta","Kokt ris"],["Vad är focaccia?","Platt jästbröd","Söt paj","Fylld pasta"],["Vad är grissini?","Smala brödpinnar","Små oliver","Pastaringar"],["Vad är polenta?","Gröt av majsmjöl","Potatispuré","Kokt korn"],["Vad är risotto?","Krämig risrätt","Kall pastasallad","Friterat bröd"],["Vilken rissort passar till risotto?","Arborio","Basmati","Jasminris"],["Vad är brodo?","Buljong","Ostsås","Bröd"],["Vad är minestrone?","Grönsakssoppa","Fiskgryta","Chokladkräm"],["Vad är caprese?","Tomat mozzarella basilika","Potatis ägg lök","Pasta svamp grädde"],["Vad är parmigiana di melanzane?","Auberginegratäng","Kalvstek","Ostbröd"],["Vad är arancini?","Friterade risbollar","Söta apelsinklyftor","Grillade räkor"],["Vad är frittata?","Italiensk omelett","Friterad pizza","Kall soppa"],["Vad är ossobuco?","Bräserad kalvlägg","Grillad kyckling","Kokt torsk"],["Vad är carpaccio?","Tunt skivad råvara som ofta serveras rå","Långkokt kött","Friterad ost"],["Vad är calamari?","Bläckfisk","Musslor","Räkor"],["Vad är vongole?","Venusmusslor","Ostron","Kräftor"],["Vad är acciughe?","Ansjovis","Tonfisk","Lax"],["Vad är funghi porcini?","Karljohanssvamp","Kantareller","Champinjoner"],["Vad är capperi?","Kapris","Oliver","Ärtor"],["Vad är peperoncino?","Chili","Paprikaost","Svartpeppar"],["Vad är origano?","Oregano","Timjan","Rosmarin"],["Vad är rosmarino?","Rosmarin","Salvia","Mynta"],["Vad är prezzemolo?","Persilja","Basilika","Dill"],["Vad är aglio?","Vitlök","Gul lök","Purjolök"],["Vad är cipolla?","Lök","Morot","Selleri"],["Vad är olio extravergine?","Extra jungfruolivolja","Rapsolja","Smält smör"],["Vad gör jästen i pizzadegen?","Bildar koldioxid som får degen att jäsa","Gör degen kall","Förhindrar glutenbildning"],["Vad ger gluten degen?","Elasticitet","Sötma","Syra"],["Varför får pizzadegen vila?","För jäsning och avslappning av degen","För att stoppa all jäsning","För att torka ut den"],["Vad är en pizzaspade till för?","Flytta pizza in och ur ugnen","Riva ost","Skära tomater"],["Vad gör man med en deg som fastnar på spaden?","Lossar den försiktigt före gräddning","Häller vatten över den","Pressar fast den hårdare"],["Varför används en het pizzaugn?","För snabb gräddning och bra skorpa","För att kyla fyllningen","För att förhindra jäsning före bakning"],["Varför ska mozzarella ibland rinna av före gräddning?","För att undvika för mycket vätska","För att göra den saltare","För att ta bort allt fett"],["Varför sparar man lite pastavatten?","Stärkelsen hjälper såsen att binda","Det kyler såsen","Det tar bort all sälta"],["När bör man tillsätta färsk basilika för att bevara aromen?","Mot slutet","Flera timmar före kokning","Efter att maten kastats"],["Vad betyder mise en place?","Förberedda ingredienser och redskap","Diskning efter stängning","Bordsbokning"],["Vilket redskap används för att kontrollera kärntemperatur?","Termometer","Timer","Våg"],["Hur undviks korskontaminering mellan rå kyckling och sallad?","Separata rena redskap och arbetsytor","Samma skärbräda utan disk","Enbart extra salt"],["När ska händer tvättas efter hantering av rått kött?","Innan andra livsmedel hanteras","Vid dagens slut","Bara om händerna ser smutsiga ut"],["Hur ska en allergibeställning hanteras?","Kontrollera ingredienser och förhindra korskontakt","Plocka bort synlig allergen efter tillagning","Gissa utifrån rättens namn"],["Vilket allergen finns i vanlig vetepasta?","Vete","Fisk","Selleri"],["Vilket allergen finns i vanlig mozzarella?","Mjölk","Soja","Sesam"],["Vilket allergen finns i traditionell äggpasta?","Ägg","Jordnötter","Fisk"],["Vilken nöt används traditionellt ofta i pesto genovese?","Pinjenöt","Valnöt","Hasselnöt"],["Vad innebär FIFO i ett lager?","Äldsta lämpliga varor används först","Nyaste varor används först","Varor sorteras efter färg"],["Hur förvaras kylvaror säkrast?","Vid kontrollerad kyltemperatur","I direkt solljus","Bredvid varm ugn"],["Hur tinas fryst kött säkrast?","I kylskåp","På varm köksbänk hela dagen","I solen"],["Vad gör man med ett trasigt glas nära mat?","Kasserar mat som kan ha fått glassplitter och rengör","Plockar bara synliga bitar","Serverar maten direkt"],["Hur hanteras en felaktig beställning?","Bekräfta felet och ordna rätt beställning","Skyll på gästen","Ändra notan utan att säga något"],["Vad bör man göra om köket är försenat?","Informera gästen om väntetiden","Lova omedelbar servering","Undvika bordet"],["Hur bärs rena bestick hygieniskt?","I handtagen","I delarna som gästen stoppar i munnen","I en smutsig trasa"],["Vad kontrolleras innan en rätt lämnar köket?","Att rätt beställning och eventuella specialkrav stämmer","Bara tallrikens färg","Endast priset"],["Vad gör man om en gäst uppger akut allergisk reaktion?","Tillkalla akut hjälp","Be gästen vänta till stängning","Servera mer av samma rätt"],["Vad betyder coperto?","Kuvertavgift","Dricks","Rabatt"],["Vad betyder piccante?","Starkt kryddad","Söt","Fryst"],["Vad betyder vegetariano?","Vegetarisk","Utan kolhydrater","Extra salt"],["Vad betyder senza glutine?","Utan gluten","Utan mjölk","Utan ägg"],["Vad betyder ben cotto?","Välstekt","Rå","Kall"],["Vad betyder il menù del giorno?","Dagens meny","Dryckeslista","Barnstol"]]);
romeBanks13.romeQuest.push(...[["Vad kallas en arkeologisk utgrävnings olika jordlager?","Stratigrafi","Typografi","Kalligrafi"],["Vad är en amfora?","Antikt kärl med två handtag","Romersk sandal","Stenpelare"],["Vad är en tessera i en mosaik?","Liten mosaikbit","Stor staty","Träbalk"],["Vad är en fibula?","Dräktspänne","Vattenledning","Skrivtavla"],["Vad är en inskrift på latin en källa till?","Språk och historisk information","Exakt väderprognos","Modern valutakurs"],["Vad kallas studiet av gamla mynt?","Numismatik","Botanik","Optik"],["Vad är en denar?","Romerskt silvermynt","Romersk hjälm","Romersk väg"],["Vad användes vaxtavlor till?","Skrift","Matlagning","Vattenförvaring"],["Vad är en stylus?","Skrivredskap","Dryckeskärl","Sandal"],["Vad är en sarkofag?","Stenkista","Badhus","Bro"],["Vad är en relief?","Skulpterad bild som höjer sig från underlaget","Fristående pelare","Målad duk"],["Vad är en fresk?","Målning på fuktig puts","Gravyr på metall","Vävd matta"],["Vad betyder proveniens för ett föremål?","Dess ursprung och ägarhistoria","Dess vikt","Dess färg"],["Varför dokumenteras fyndets position?","För att bevara dess arkeologiska sammanhang","För att göra fyndet tyngre","För att ändra dess ålder"],["Vad gör en konservator?","Bevarar och vårdar föremål","Säljer fynd privat","Bygger nya ruiner"],["Vad används kol-14-datering främst på?","Organiskt material","Granit","Rent guld"],["Vad bör man göra med ett möjligt arkeologiskt fynd på en skyddad plats?","Låta det ligga och kontakta ansvarig personal","Ta med det som souvenir","Tvätta det med stark syra"]]);

const romeInterview13=[["En gäst säger att hon är allergisk mot mjölk. Vad gör du?","Kontrollerar recept och korskontakt med köket","Rekommenderar laktosfri ost utan kontroll","Tar bort osten från färdig pizza"],["Två beställningar har nästan samma innehåll. Hur undviker du förväxling?","Kontrollerar ordernummer och specialönskemål","Utgår från vilken tallrik som står närmast","Serverar båda till samma bord"],["En kollega ber dig hjälpa till under rusningen. Vad gör du?","Stämmer av prioriteringar och hjälper där det behövs","Byter arbetsstation utan att meddela någon","Lämnar alla egna beställningar utan överlämning"],["En gäst vill ha en ingrediens som tagit slut. Hur svarar du?","Förklarar läget och erbjuder alternativ","Byter ingrediens utan att fråga","Lovar att ingrediensen finns"],["En pizza kommer ut bränd. Vad gör du?","Meddelar köket och ordnar en ny","Skär bort kanten utan att fråga","Serverar den med extra topping"],["Du är osäker på hur ugnen fungerar. Vad gör du?","Ber ansvarig visa säker användning","Provar olika inställningar under rusningen","Låter ugnen stå på högsta effekt"],["En leverans anländer med skadad förpackning. Vad gör du?","Kontrollerar varan och rapporterar avvikelsen","Lägger den direkt i lagret","Byter förpackning utan kontroll"],["Du märker att kylskåpet är för varmt. Vad gör du?","Rapporterar och följer rutinen för temperaturavvikelse","Sänker temperaturen och ignorerar varornas historik","Flyttar varorna till arbetsbänken"],["En gäst klagar på väntetiden. Vad gör du?","Kontrollerar orderstatus och ger realistisk information","Lovar en tid utan att kontrollera","Ber gästen fråga kocken själv"],["En beställning saknar bordsnummer. Vad gör du?","Kontrollerar med den som tog beställningen","Gissar vilket bord som väntar","Lägger undan maten tills någon frågar"],["Du spiller olja på golvet. Vad gör du?","Säkrar området och rengör direkt","Täcker fläcken med en kartong","Väntar tills restaurangen stänger"],["Du får ett litet sår på handen. Vad gör du?","Rengör och täcker såret enligt hygienrutinen","Sköljer handen och fortsätter utan skydd","Använder samma handske hela passet"],["En gäst frågar om en rätt innehåller ägg och du är osäker. Vad säger du?","Jag kontrollerar ingredienserna","Det gör den förmodligen inte","Det syns inga ägg"],["En kollega glömmer att märka en öppnad förpackning. Vad gör du?","Kontrollerar uppgifterna och följer märkningsrutinen","Skriver dagens datum utan att veta","Lägger tillbaka förpackningen omärkt"],["Du upptäcker att en råvara passerat sista förbrukningsdag. Vad gör du?","Tar den ur användning enligt rutinen","Luktar på den och använder den om den verkar bra","Blandar den med ny råvara"],["En gäst vill dela notan. Vad gör du?","Kontrollerar hur gästerna vill fördela beloppet","Delar alltid lika utan att fråga","Skriver ut samma totalbelopp till alla"],["Du har tagit fel betalt. Vad gör du?","Meddelar ansvarig och korrigerar enligt kassareglerna","Jämnar ut beloppet med nästa kund","Ändrar kvittot för hand utan registrering"],["En gäst tappar sitt bestick. Vad gör du?","Hämtar ett rent bestick","Torkar av det tappade besticket med servett","Ber gästen använda någon annans"],["En kollega använder samma tång för rått och tillagat kött. Vad gör du?","Stoppar korskontakten och följer hygienrutinen","Byter tång först efter nästa portion","Torkar tången med en torr trasa"],["Du märker att en beställning saknar specialtopping. Vad gör du?","Kontrollerar ordern och rättar till innan servering","Låter gästen upptäcka det","Lägger till en slumpmässig topping"],["En gäst vill ändra en beställning som redan tillagas. Vad gör du?","Kontrollerar med köket vad som är möjligt","Lovar att ändringen går att göra","Avbryter tillagningen utan att meddela köket"],["En stor grupp kommer utan bokning. Vad gör du?","Kontrollerar kapacitet och väntetid","Lovar plats direkt","Flyttar bokade gästers bord utan att fråga"],["Du behöver lämna arbetsstationen. Vad gör du?","Meddelar kollegan och lämnar över pågående arbete","Går utan att säga till","Stänger av all utrustning även om andra använder den"],["En ingrediens har okänd öppningsdag. Vad gör du?","Kontrollerar dokumentation och följer kassationsrutinen","Gissar datum efter utseendet","Märker den med morgondagens datum"],["Du upptäcker ett fel i menyns allergeninformation. Vad gör du?","Rapporterar felet och säkerställer korrekt information","Väntar till nästa menytryckning","Stryker allergenet från alla rätter"],["En gäst är missnöjd med smaken. Vad gör du?","Lyssnar och erbjuder en lösning enligt rutinen","Förklarar att gästen har fel smak","Tar bort tallriken utan att fråga"],["En het panna står med handtaget ut i gången. Vad gör du?","Flyttar handtaget till säker position","Låter den stå eftersom den snart ska användas","Täcker handtaget med papper"],["Du måste bära en het plåt. Vad använder du?","Torra värmeskyddande handskar","En våt handduk","Tunna plasthandskar"],["En beställning är märkt glutenfri. Vad kontrollerar du?","Ingredienser och separering från gluten","Bara att pizzabottnen är glutenfri","Bara att såsen saknar mjöl"],["En gäst frågar efter en vegansk rätt. Vad gör du?","Kontrollerar att alla ingredienser är växtbaserade","Utgår från att vegetarisk alltid är vegansk","Tar bort köttet men behåller osten"],["Du får flera beställningar samtidigt. Hur prioriterar du?","Följer kökets orderflöde och samordnar tillagning","Börjar alltid med den dyraste","Väljer den enklaste och glömmer resten"],["En kollega verkar överbelastad. Vad gör du?","Frågar vad som behöver avlastas","Tar över utan kommunikation","Väntar på att kollegan gör ett misstag"],["En gäst lämnar en värdesak. Vad gör du?","Lämnar den till ansvarig enligt hittegodsrutinen","Förvarar den privat till nästa besök","Lägger den på ett ledigt bord"],["Du upptäcker skadedjur i förrådet. Vad gör du?","Rapporterar direkt och skyddar berörda livsmedel","Sprayar bekämpningsmedel nära öppna råvaror","Flyttar problemet till ett annat förråd"],["Du har magsjukesymtom före arbetet. Vad gör du?","Meddelar ansvarig och följer sjukdomsrutinen","Arbetar med handskar ändå","Tar medicin och säger inget"],["En gäst vill veta var osten kommer ifrån. Vad gör du?","Kontrollerar produktinformationen","Gissar utifrån ostens namn","Säger att all italiensk ost kommer från Rom"],["En ny kollega frågar om en säkerhetsrutin. Vad gör du?","Visar den fastställda rutinen eller hänvisar till ansvarig","Visar en snabb genväg som inte är godkänd","Ber kollegan lista ut den själv"],["En köksmaskin låter ovanligt. Vad gör du?","Stoppar användningen säkert och rapporterar felet","Ökar hastigheten för att testa den","Fortsätter tills den stannar"],["En gäst behöver ett kvitto. Vad gör du?","Tar fram korrekt registrerat kvitto","Skriver ett ungefärligt belopp på en servett","Använder föregående gästs kvitto"],["Vad gör du när arbetspasset är slut?","Rengör stationen och lämnar över viktig information","Går direkt när sista beställningen är klar","Lämnar öppna råvaror framme"]];


const pizzaRecipes13=[
 ['Margherita',[0,1,2]],['Marinara',[0,3,4]],['Funghi',[0,1,5]],['Prosciutto',[0,1,6]],['Diavola',[0,1,7]],['Capricciosa',[0,1,5,6,8]],['Ortolana',[0,1,8,9]]
];
const pizzaIngredients13=['Tomat','Mozzarella','Basilika','Vitlök','Oregano','Svamp','Skinka','Salami','Kronärtskocka','Paprika'];
function pizzaShift13(){
 if(!can(0,20))return;
 let served=0,wrong=0,missed=0,points=0,tip=0,streak=0,chosen=new Set(),done=false,order,deadline,last=-1;
 const start=performance.now(),limit=60000;
 show('Trattoria Roma · Pizzapass','<div id="pizza13" style="display:grid;gap:8px"><div style="display:flex;justify-content:space-between"><b id="p13time">60 s</b><span id="p13score"></span></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div><b id="p13order"></b><p id="p13recipe"></p><progress id="p13patience" max="1" value="1" style="width:100%"></progress><p id="p13notice" aria-live="polite"></p></div><div id="p13pie" style="margin:auto;width:min(130px,30dvh);aspect-ratio:1;border:8px solid #c8914c;border-radius:50%;background:#f4d494;position:relative"></div></div><div id="p13ingredients" style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px"></div><div style="display:flex;gap:8px"><button id="p13clear">Rensa</button><button id="p13serve" style="flex:1">Grädda och servera</button></div></div>',[]);
 const root=$('pizza13'),colors=['#bc4934','#fff4d4','#39884a','#eee0bc','#64814b','#9c7959','#dc9a91','#a63232','#7c9a50','#e4aa37'];
 const patience=()=>s.difficulty===10000?18000:14000;
 function next(now){let max=served<3?5:pizzaRecipes13.length;let n=Math.floor(Math.random()*max);if(n===last)n=(n+1)%max;last=n;order=pizzaRecipes13[n];deadline=now+patience();chosen.clear();$('p13order').textContent=order[0];$('p13recipe').textContent=order[1].map(i=>pizzaIngredients13[i]).join(' · ');draw()}
 function draw(){for(let b of $('p13ingredients').children){let on=chosen.has(+b.dataset.i);b.setAttribute('aria-pressed',String(on));b.style.background=on?'#c5a267':'';b.style.color=on?'#243c36':''}let pie=$('p13pie');pie.style.background=chosen.has(0)?'#bd4934':'#f4d494';pie.replaceChildren();for(let i of chosen){if(i===0)continue;for(let j=0;j<5;j++){let d=document.createElement('span'),a=(j*72+i*29)*Math.PI/180,rad=24+(i%3)*5;Object.assign(d.style,{position:'absolute',left:(50+Math.cos(a)*rad)+'%',top:(50+Math.sin(a)*rad)+'%',width:'13%',height:'13%',borderRadius:i===2?'25% 80%':'50%',background:colors[i],transform:'translate(-50%,-50%)'});pie.append(d)}}$('p13score').textContent=served+' pizzor · '+points+' poäng'}
 function end(){if(done)return;done=true;let wage=100+served*65+tip,xp=20+served*5;s.records??={};let record=points>(s.records['Pizzabagare']||0);s.records['Pizzabagare']=Math.max(points,s.records['Pizzabagare']||0);s.cash+=wage;s.earned+=wage;s.xp+=xp;s.career.Restaurang=(s.career.Restaurang||0)+served*8;s.used.push('Trattoria Roma');s.jobs['Pizzabagare'+Math.floor(s.time/24)]=true;tick(3,20);finish('Pizzapasset är klart.',{title:'Grazie!',message:'Marco: Tack för hjälpen vid pizzaugnen!',rows:[['Serverade pizzor',served],['Felbeställningar',wrong],['Missade beställningar',missed],['Poäng',points+(record?' · Nytt rekord!':'')],['Dricks','+'+tip+' kr'],['Lön','+'+wage+' kr'],['Resenärs-XP','+'+xp],['Arbetstid','3 timmar']]})}
 $('p13ingredients').innerHTML=pizzaIngredients13.map((name,i)=>'<button data-i="'+i+'" style="font-size:clamp(10px,2.6dvh,15px);padding:5px 2px;min-height:36px"><span style="display:block;margin:auto;width:12px;height:12px;border-radius:50%;background:'+colors[i]+'"></span>'+name+'</button>').join('');
 $('p13ingredients').onclick=e=>{let b=e.target.closest('button');if(!b||done)return;let i=+b.dataset.i;if(chosen.has(i))chosen.delete(i);else chosen.add(i);draw()};
 $('p13clear').onclick=()=>{chosen.clear();draw()};
 $('p13serve').onclick=()=>{let now=performance.now();if(done||now>=deadline||now-start>=limit)return;let correct=chosen.size===order[1].length&&order[1].every(i=>chosen.has(i));if(correct){served++;streak++;let bonus=Math.round(25*Math.max(0,deadline-now)/patience());tip+=bonus;points+=100+bonus+(streak>1?15:0);$('p13notice').textContent='Perfetto! Rätt pizza.';next(now)}else{wrong++;streak=0;deadline-=2000;$('p13notice').textContent='Fel ingredienser. Försök igen!';chosen.clear();draw()}};
 next(start);$('p13notice').textContent='Välj exakt ingredienserna i beställningen.';
 function frame(now){if(done||!modal.open||$('pizza13')!==root)return;if(now-start>=limit){end();return}if(now>=deadline){missed++;streak=0;$('p13notice').textContent='Beställningen hann gå ut.';next(now)}$('p13time').textContent=Math.ceil((limit-now+start)/1000)+' s';$('p13patience').value=Math.max(0,(deadline-now)/patience());requestAnimationFrame(frame)}
 requestAnimationFrame(frame)
}


/* Rome integration module, loaded only when assets are available. */
const romeConvert13=rows=>rows.map(([t,a,b,c,explanation])=>({t,a:[a,b,c],c:0,...(explanation?{explanation}:{})}));
function initRome13(){
 Object.assign(A,Object.fromEntries(['rome','arrivalRome','stampRome','marco','giulia','vittorio','sofia'].map(n=>[n,'assets/'+n+'.webp'])));
 for(const [k,v] of Object.entries(romeBanks13))banks[k]=romeConvert13(v);
 interview11.trattoria=romeConvert13(romeInterview13);
 cityKnowledge11.Rom=romeConvert13(romeCityKnowledge13);
 const pins=[
 ['Peterskyrkan',19,28,0,()=>sight('Peterskyrkan','peters')],
 ['Pantheon',51,23,0,()=>sight('Pantheon','pantheon')],
 ['Piazza Navona',76,23,0,()=>sight('Piazza Navona','navona')],
 ['Fontana di Trevi',53,43,0,()=>sight('Fontana di Trevi','trevi')],
 ['Colosseum',83,48,0,()=>sight('Colosseum','colosseum')],
 ['Forum Romanum',70,70,0,()=>sight('Forum Romanum','forum')],
 ['Trattoria Roma',25,53,3,romeTrattoria13],
 ['Giulias utgrävning',44,76,2,romeQuest13],
 ['Vittorios stadsvandring',62,12,2,()=>show('Vittorio Ricci',pic('vittorio')+'<p>Rom byggdes inte på en dag. Vill du upptäcka stadens historia?</p>',[['Stadsquiz',cityKnowledgeMenu11]])],
 ['Sofias gelateria',88,82,3,()=>show('Sofia Romano',pic('sofia')+'<p>En glasspaus i solen?</p>',[['Gelato · 35 kr',()=>buy('Gelato',35,18,0,1)]])],
 ['Rom vandrarhem',10,72,4,sleep],
 ['Roma Termini',91,16,6,world]];
 for(const [n,x,y,i,fn] of pins){let b=document.createElement('button');b.className='pin';b.dataset.place=n;b.dataset.city='Rom';b.style.left=x+'%';b.style.top=y+'%';b.style.display='none';b.innerHTML='<img src="'+A['i'+i]+'" alt=""><span>'+n+'</span>';b.onclick=()=>{if(s.ended){passport();return}if(!s.seen.includes(n))s.seen.push(n);updatePins();save();fn()};$('map').append(b)}
}
function romeTrattoria13(){show('Marco Bellini',pic('marco')+'<p>Välkommen till min trattoria! Vi behöver hjälp i köket.</p>',[['Restaurangjobb',()=>job('Trattoriabiträde','trattoria','marco',650,'Restaurang')],['Baka pizza',()=>{let k='Pizzabagare'+Math.floor(s.time/24);if(s.jobs[k]){show('Pizzabagare','<p>Dagens pass är tillsatt.</p>',[]);return}if(!can(0,23))return;quiz('Arbetsintervju',interview11.trattoria,2,r=>{tick(1,3);if(r<1){finish('Försök igen senare.');return}show('Du fick jobbet!','<p>Välj rätt ingredienser och servera så många pizzor du kan på 60 sekunder.</p>',[['Börja arbetspasset',pizzaShift13]])})}],['Ät pizza · 95 kr',()=>buy('Pizza',95,55,0,1)],...(developerMode?[['Servering · prototyp',kitchen25.open]]:[])])}
function romeQuest13(){show('Giulia Conti',pic('giulia')+'<p>Jag behöver hjälp att katalogisera fynd från utgrävningen.</p>',s.romeQuest?[['Redan slutfört',()=>modal.close()]]:[['Hjälp Giulia',()=>{if(!can(0,8))return;quiz('Arkeologens uppdrag',banks.romeQuest,3,r=>{tick(2,8);if(r>=2){s.romeQuest=true;s.cash+=350;s.xp+=70;finish('Uppdrag slutfört!',{title:'Fynden är katalogiserade!',message:'Giulia: Tack för din hjälp!',rows:[['Rätta svar',r+'/3'],['Belöning','+350 kr'],['Resenärs-XP','+70']]})}else finish('Försök igen senare.',{title:'Fler ledtrådar behövs',ok:false,message:'Giulia: Vi behöver undersöka fynden lite närmare.',rows:[['Rätta svar',r+'/3']]})})}]])}

initRome13();
