# Globeventure v0.15.0 – Tokyo

Utvecklingsgrenen `dev/tokyo-v0.15` utgår från `3168c0b` på main. Den versionen innehåller Kairos visuella restaureringspussel och de rättade kartikonerna. Ingen publicering på main före integration och kontroll av originalgrafiken.

Starta en lokal utvecklingsserver med `python -m http.server 8000`. Välj Tokyo som startstad eller res dit via världsatlasen. Använd en separat testadress för att skydda en pågående resa.

## Sju originalbilder

Alla filer ska ligga lokalt i `assets/` i WebP-format. Måtten följer Rom och Kairo. Använd samma illustrerade resedagbokskänsla, med tydliga konturer och varma toner.

| Fil | Bredd × höjd i pixlar | Motiv |
|---|---:|---|
| `tokyo.webp` | 1400 × 788 | Stadskarta med samtliga sex sevärdheter, station, restauranger och flygplats. Lämna utrymme för knappar. Inga inritade markörer eller texter. |
| `arrivalTokyo.webp` | 1400 × 788 | Ankomstscen i gatunivå med Tokyos tåg, stadsljus och Skytree i bakgrunden. |
| `stampTokyo.webp` | 420 × 280 | Röd japansk passstämpel med sol, Fuji, TOKYO och JAPAN. Håll motivet inom bildytan. |
| `kenji.webp` | 292 × 480 | Kenji Tanaka, sushikock vid en träbänk med sushibricka. |
| `yuki.webp` | 292 × 480 | Yuki Nakamura i stationsuniform med bagageetikett och perrong i bakgrunden. |
| `haruto.webp` | 292 × 480 | Haruto Sato i en komponentbutik i Akihabara med en radio i handen. |
| `aiko.webp` | 292 × 480 | Aiko Mori, kulturguide i Asakusa med anteckningsbok och röd tempelport bakom sig. |

## Inför bildintegration

1. Kontrollera filnamn, pixelmått och fullständig avkodning av alla sju bilderna. Lägg till sökvägarna i `FILES` i `sw.js`. Höj cacheversionen och samtliga resursversioner i `sw.js` och `index.html` samtidigt.
2. Sätt `tokyoArtReady` i `tokyo.js` till `true`. Utvecklingsversionen visar tills dess en platslista med spelets befintliga ikoner och en röd vektorstämpel. Den gör inga nätanrop för saknade bilder.
3. Anpassa procentkoordinater i `tokyoSights` och `tokyoPlaces` till kartan. Väster om centrum ligger Meiji Jingū och Shibuya. Palatset och Tokyo station ligger centralt. Lägg Akihabara, Asakusa och Skytree nordost och Haneda i söder.
4. Kontrollera alla 14 markörer. Ikon 0 gäller sevärdheter, 1 arbeten, 2 uppdrag, 3 mat, 4 boende och 6 internationell resa. Kenjis kök är arbetsplatsen. Mat säljs separat vid Tsukijis matstånd och Harajukus tehus.
5. Uppdatera testerna från platslista och vektorstämpel till karta, originalstämpel, porträtt och ankomstbild. Prova tryckytor och texter i båda skärmriktningarna och offline innan publicering.

## Spelflöden

- `tokyo-questions.js` innehåller 100 stadsfrågor, 25 per sevärdhet och 20 per uppdrag. Haruto behöver elektronikdelar och Aiko leder en kulturvandring. Två rätt av tre ger 350 kr och 70 XP en gång per uppdrag.
- `tokyo-work.js` har 40 intervjufrågor och 100 arbetsfrågor per yrke. Sushikock ger erfarenhet i Restaurang och stationsanställd i Industri, precis som de befintliga köks- och sorteringsjobben.
- `tokyo-games.js` innehåller fem sushiorder och sex sorteringsuppgifter per pass. Spelaren får två försök per uppgift. Fel i köket behåller rätt del av receptet. I stationens övning delar flera väskfack stad eller kod och ofullständiga etiketter går till Kontroll. Koderna är lokala för övningen.
- Varje minispel kan slutföras en gång per speldag, oberoende av intervjujobbet. Ett pass tar fyra timmar och 20 energi med spelets vanliga hungerregler. Varje löst uppgift ger 100 kr och 10 XP i både karriär och resenärsnivå. Ett felfritt pass ger 100 kr extra. Avbrutna pass betalas inte.
- Sparnyckeln är oförändrad. De valfria fälten `harutoQuest` och `aikoQuest` sätts först när uppdragen klaras. Resor, rekord och arbete använder befintliga sparfält.
- `globeventure-0150` omfattar även `cairo-games.js?v=0150`. Bilder som ännu inte levererats ska inte läggas i förhandslagringen eftersom en saknad fil kan avbryta hela cacheinstallationen.

## Test

Kör `python tests/tokyo.py` och `python tests/cairo.py` från projektroten med Python Playwright, Chromium och Git-historik för `3168c0b` och `82f4545`. Testerna använder isolerade sparningar på lokala testservrar. De kontrollerar frågestrukturen, spelresultat, resor, sparningar, pekinmatning och offlinefunktion. Frågornas faktainnehåll granskas inte av testprogrammet.

## Slutpolering inför v1.0 – Kairos restaureringspussel

- Förbättra rotationskontrollerna med tydlig markering och vridning åt båda håll.
- Låt rätt placerade skärvor fogas ihop visuellt så att motivet blir sammanhängande.
- Ersätt det återanvända motivet med separata illustrationer av skål, kakelplatta, relief och krus.
- Lägg till en kort interaktiv introduktion där spelaren provar att markera, byta plats, vrida och sammanfoga skärvor.
