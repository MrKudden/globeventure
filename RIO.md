# Globeventure v0.19.0 – Rio de Janeiro

Utvecklingsgrenen `dev/rio-v0.19` bygger på New York v0.18.1 från `main` vid `cb3f0c3`. Atlasen och sparfilen använder den befintliga nyckeln `Rio`. Håll grenen utanför main tills originalgrafiken har integrerats och testats.

Under utvecklingen visas 14 platser med befintliga spelikoner och en smaragdgrön vektorstämpel. Inga externa bilder eller saknade WebP-filer hämtas.

## Sju originalbilder

Använd samma illustrerade resedagbok och bildformat som i New York. Spara filerna i `assets/` med exakt angivna namn. Undvik inritade knappar, kartmarkörer och logotyper. Behåll luft runt huvud och händer. Jämför de fyra porträtten sida vid sida i mobilstorlek så att huvudvinkel, hållning, uttryck och personlighet skiljer sig tydligt.

| Filnamn | Mått i pixlar | Motiv |
|---|---:|---|
| `rio.webp` | 1400 × 788 | Solbelyst fågelperspektiv över staden med Atlanten i söder och Guanabarabukten i öster. Grönskande berg kring Corcovado, Sockertoppens silhuett, en linbanekabin, Copacabanas strandbåge och svartvita vågmosaik. Ge de 14 platserna nedan egna tydliga motiv. |
| `arrivalRio.webp` | 1400 × 788 | Ankomst från havet i gyllene morgonljus. En liten segelbåt i förgrunden, Sockertoppen vid inloppet, stadens färger längs vattnet och Kristusstatyn på Corcovado längre bort. |
| `stampRio.webp` | 420 × 280 | Smaragdgrönt passavtryck med Kristusstatyns utsträckta armar till vänster, Sockertoppen till höger och vågor nedanför. Tydlig text RIO DE JANEIRO och BRASIL. Hela avtrycket inom bildytan. |
| `rafaelCosta.webp` | 292 × 480 | Rafael Costa, erfaren sambamusiker. Energisk trekvartsprofil åt vänster, huvudet lätt bakåt och ett öppet skratt. Vridna axlar, ena armen lyft med mjuk klubba över en surdo. Färggranna instrument i repetitionslokalen. |
| `beatrizAlmeida.webp` | 292 × 480 | Beatriz Almeida i tydlig högerprofil med hakan lätt sänkt, fokuserad blick och slutna läppar. Rak hållning i tjänsteskjorta, ena handen vid radion medan hon följer en ankommande kabin genom stationsfönstret. |
| `antonioFerreira.webp` | 292 × 480 | Antônio Ferreira, äldre lokalhistoriker med silvergrått hår. Sitter framåtlutad vid ett arkivbord, huvudet på sned och blicken upp över glasögonen med frågande höjt ögonbryn. Håller ett gammalt fotografi av Lapas bågar. |
| `camilaSantos.webp` | 292 × 480 | Camila Santos, gatukock med förkläde och mönstrad huvudduk. Ansiktet rakt mot gästen, stadig ögonkontakt och ett lugnt självsäkert leende. Ena handen i sidan medan den andra räcker fram en lunchskål vid det egna matståndet. |

## Stadskartans 14 markörer

Kartan är schematisk. Lämna utrymme för knappar och statusmärken även i mobilstorlek. De preliminära koordinaterna i `rioSights` och `rioPlaces` anges i procent av bredd och höjd.

| Ikon | Platser och motiv |
|---|---|
| 0 · Sevärdhet | Kristusstatyn på Corcovado i västcentrala delen, Sockertoppen vid buktens inlopp, Copacabana längs södra stranden, Escadaria Selaróns röda kakel vid Lapa, Maracanãstadions ovala tak i nordväst och Jardim Botânicos palmallé i sydväst |
| 1 · Arbete | Rafaels sambaskola med synliga trummor nära paradstråket i norr och Beatriz linbanestation vid Praia Vermelha nedanför Sockertoppen |
| 2 · Uppdrag | Antônios stadsarkiv i ett äldre hus i centrum och Camilas marknadsrunda bland råvarustånd i väster |
| 3 · Mat | Camilas gatukök med en gryta under en markis och Strandkiosken i Rio med kokosnötter på strandpromenaden |
| 4 · Boende | Rio vandrarhem med färgglad fasad i söder |
| 6 · Resa | Galeão flygplats på Ilha do Governador i nordost |

Skilj marknadsstånden från Camilas servering och ge linbanestationen utrymme bredvid bergets markör.

## Integrera originalen

1. Kontrollera filnamn, fullständig WebP-avkodning och pixelmått. Lägg alla sju sökvägar i `FILES` i `sw.js` och sätt `rioArtReady` i `rio.js` till true.
2. Ersätt platslistans `rioList` med kartklass enligt New Yorks `nyMap`. Lägg till klassen i de gemensamma reglerna i `tokyo.css`. Justera alla koordinater mot originalkartan.
3. Uppdatera versionsnummer, resursparametrar och cache tillsammans. Byt testet för platslistan och SVG-stämpeln mot bildtester. Kontrollera de 14 knapparna, porträtten, ankomstbilden och stämpeln på femte passidan.
4. Prova på dator och mobil i båda riktningarna, med och utan nät. Kontrollera ljudfördröjning och pekrespons även på fysisk telefon och i Safari före publicering.

## Spelfunktioner

- 100 stadsfrågor, sex sevärdheter med 25 frågor var samt två uppdrag med 20 frågor var. Antônio och Camila ger vardera 350 kr och 70 XP en gång vid minst två rätt av tre. Sparfälten `antonioQuest` och `camilaQuest` är valfria.
- Slagverkare använder Kultur och linbaneoperatör använder Industri. Varje yrke har 40 intervjufrågor och 100 arbetsfrågor. Löner, XP, statistik, rekord, ljud och dagsgränser följer New York.
- Sambaskolan har tio egna rytmfigurer över fem nivåer. Surdo, tamborim och agogô har olika symboler, namn, färger och korta syntetiserade slag i spelets befintliga effektkanal. Visa rytm demonstrerar. Första slaget startar tidtagningen. Ett streck betyder en tyst puls. Egen takt låter spelaren följa ordningen utan tidspress. Båda lägena fungerar med ljudet avstängt.
- Linbanan använder påhittade övningsvärden och förenklade destinationsnamn. De beskriver inga verkliga driftgränser. Hela grupper väljs till samma mål. Fyll alla platser, räkna gruppvikten inklusive bagage och håll dig under eller på maxvikten. Alla giltiga planer godkänns. Ledtråd visar ett möjligt nästa val eller en grupp att ta bort.
- Rios nio förbindelser fungerar i båda riktningarna med två flygval per sträcka. Priser och tider är spelvärden. Offline-cachen heter `globeventure-0190`.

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

Rio-testet kontrollerar bland annat uppgradering från v0.18.1, frågestruktur, resor, minispel, ljudavstängning, ekonomin och fem skärmstorlekar. Det räknar självständigt ut alla tillåtna kabinplaner. Rytmernas tidsfönster testas med en simulerad klocka. Testerna ersätter inte en separat faktagranskning eller lyssning på fysiska enheter.
