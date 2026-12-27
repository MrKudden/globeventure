# Globeventure v0.19.1 – Rio de Janeiro

Utvecklingsgrenen `dev/rio-v0.19` bygger på New York v0.18.1 från `main` vid `cb3f0c3`. Atlasen och sparfilen använder den befintliga nyckeln `Rio`.

## Sju originalbilder

Alla filer i `assets/` är byteidentiska med leveransen i `Rio_assets.zip`. Kartan är en illustration och inte skalenlig.

| Filnamn | Mått i pixlar | Motiv |
|---|---:|---|
| `rio.webp` | 1400 × 788 | Stadskarta med bergen, stranden och bukten |
| `arrivalRio.webp` | 1400 × 788 | Kvällsljus över Selaróntrappan, Kristusstatyn och kusten |
| `stampRio.webp` | 420 × 280 | Grönt passavtryck med Kristusstatyn, Sockertoppen och linbanan |
| `rafaelCosta.webp` | 292 × 480 | Skrattande slagverkare vid en trumma |
| `beatrizAlmeida.webp` | 292 × 480 | Operatör i profil med blicken mot linbanan |
| `antonioFerreira.webp` | 292 × 480 | Historiker med glasögon och en bok i famnen |
| `camilaSantos.webp` | 292 × 480 | Leende gatukock med huvudduk och en skål |

## Stadskartans 14 markörer

`rioSights` och `rioPlaces` anger knappens mittpunkt i procent från kartans vänstra och övre kant. `rioMap` använder samma responsiva regler som New York.

| Ikon | Platser och motiv |
|---|---|
| 0 · Sevärdhet | Kristusstatyn på Corcovado i västcentrala delen, Sockertoppen vid buktens inlopp, Copacabana längs södra stranden, Escadaria Selaróns röda kakel vid Lapa, Maracanãstadions ovala tak i nordväst och Jardim Botânicos palmallé i sydväst |
| 1 · Arbete | Rafaels sambaskola med synliga trummor nära paradstråket i norr och Beatriz linbanestation vid Praia Vermelha nedanför Sockertoppen |
| 2 · Uppdrag | Antônios stadsarkiv i ett äldre hus i centrum och Camilas marknadsrunda bland råvarustånd i väster |
| 3 · Mat | Camilas gatukök med en gryta under en markis och Strandkiosken i Rio med kokosnötter på strandpromenaden |
| 4 · Boende | Rio vandrarhem med färgglad fasad i söder |
| 6 · Resa | Galeão flygplats på Ilha do Governador i nordost |

## Spelfunktioner

- 100 stadsfrågor, sex sevärdheter med 25 frågor var samt två uppdrag med 20 frågor var. Antônio och Camila ger vardera 350 kr och 70 XP en gång vid minst två rätt av tre. Sparfälten `antonioQuest` och `camilaQuest` är valfria.
- Slagverkare använder Kultur och linbaneoperatör använder Industri. Varje yrke har 40 intervjufrågor och 100 arbetsfrågor. Löner, XP, statistik, rekord, ljud och dagsgränser följer New York.
- Sambaskolan har tio egna rytmfigurer över fem nivåer. Surdo, tamborim och agogô har olika symboler, namn, färger och korta syntetiserade slag i spelets befintliga effektkanal. Visa rytm demonstrerar. Första slaget startar tidtagningen. Ett streck betyder en tyst puls. Egen takt låter spelaren följa ordningen utan tidspress. Båda lägena fungerar med ljudet avstängt.
- Linbanan använder påhittade övningsvärden och förenklade destinationsnamn. De beskriver inga verkliga driftgränser. Hela grupper väljs till samma mål. Fyll alla platser, räkna gruppvikten inklusive bagage och håll dig under eller på maxvikten. Alla giltiga planer godkänns. Ledtråd visar ett möjligt nästa val eller en grupp att ta bort.
- Rios nio förbindelser fungerar i båda riktningarna med två flygval per sträcka. Priser och tider är spelvärden. Offline-cachen heter `globeventure-0191`.

## Testning

Starta lokalt med `python -m http.server 8000`. Kör testerna från projektroten med Python Playwright, Chromium och Git-historiken tillgänglig.

```sh
python tests/rio.py
python tests/newyork.py
python tests/sydney.py
python tests/bangkok.py
python tests/tokyo.py
python tests/cairo.py
```

Rio-testet kontrollerar bland annat uppgradering från v0.18.1 via v0.19.0, frågestruktur, resor, minispel, ljudavstängning, ekonomin och fem skärmstorlekar. Det räknar självständigt ut alla tillåtna kabinplaner. Alla tio rytmer testas med simulerad klocka. Dessutom jämförs ljudanrop och synliga markeringar i realtid under första demonstrationen och en rytm spelas med simulerade pektryck i realtid. Testerna ersätter inte en separat faktagranskning eller lyssning på fysiska enheter.

## Inför slutpoleringen av v1.0

Sambaskolans rytmspel behöver tydligare visuella rytmsignaler, längre tidsfönster för varje slag och en långsammare introduktion. Prova ändringarna med både påslaget och avstängt ljud på pekskärm. Detta är en planerad förbättring. Rytmspelet är oförändrat i v0.20.1.
