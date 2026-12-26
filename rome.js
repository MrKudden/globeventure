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
