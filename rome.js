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
