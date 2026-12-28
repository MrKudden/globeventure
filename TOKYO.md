# Globeventure v0.15.2 – Tokyo

Utvecklingsgrenen `dev/tokyo-v0.15` utgår från `3168c0b` på main. Den versionen innehåller Kairos visuella restaureringspussel och de rättade kartikonerna. Originalgrafiken är aktiverad i v0.15.2.

Starta en lokal utvecklingsserver med `python -m http.server 8000`. Välj Tokyo som startstad eller res dit via världsatlasen. Använd en separat testadress för att skydda en pågående resa.

## Sju originalbilder

Filerna ligger lokalt i `assets/` i WebP-format och laddas även i offline-läge.

| Fil | Bredd × höjd i pixlar | Motiv |
|---|---:|---|
| `tokyo.webp` | 1400 × 788 | Stadskarta med samtliga sex sevärdheter, station, restauranger och flygplats. |
| `arrivalTokyo.webp` | 1400 × 788 | Ankomstscen i gatunivå med Tokyos tåg, stadsljus och Skytree i bakgrunden. |
| `stampTokyo.webp` | 420 × 280 | Röd japansk passstämpel med sol, Fuji, TOKYO och JAPAN. Håll motivet inom bildytan. |
| `kenji.webp` | 292 × 480 | Kenji Tanaka, sushikock vid en träbänk med sushibricka. |
| `yuki.webp` | 292 × 480 | Yuki Nakamura i stationsuniform med bagageetikett och perrong i bakgrunden. |
| `haruto.webp` | 292 × 480 | Haruto Sato i en komponentbutik i Akihabara med en radio i handen. |
| `aiko.webp` | 292 × 480 | Aiko Mori, kulturguide i Asakusa med anteckningsbok och röd tempelport bakom sig. |

## Kartan

Koordinaterna i `tokyoSights` och `tokyoPlaces` anges i procent av kartbildens bredd och höjd. De följer illustrationens motiv. De är inte geografiska koordinater.

| Ikon | Platser |
|---|---|
| 0 · Sevärdhet | Sensō-ji, Tokyo Skytree, Shibuya Crossing, Meiji Jingū, Kejserliga palatset, Akihabara |
| 1 · Arbete | Kenjis sushikök och Yukis bagageservice |
| 2 · Uppdrag | Harutos elektronikbutik och Aikos kulturvandring |
| 3 · Mat | Tsukijis matstånd och Harajukus tehus |
| 4 · Boende | Tokyo vandrarhem |
| 6 · Resa | Haneda flygplats |

## Spelflöden

- `tokyo-questions.js` innehåller 100 stadsfrågor, 25 per sevärdhet och 20 per uppdrag. Haruto behöver elektronikdelar och Aiko leder en kulturvandring. Två rätt av tre ger 350 kr och 70 XP en gång per uppdrag.
- `tokyo-work.js` har 40 intervjufrågor och 100 arbetsfrågor per yrke. Sushikock ger erfarenhet i Restaurang och stationsanställd i Industri, precis som de befintliga köks- och sorteringsjobben.
- `tokyo-games.js` innehåller fem sushiorder. Bagagesorteringen i `sorting-collection.js` pågår i 45 sekunder. Spelaren får två försök per uppgift. Fel i köket behåller rätt del av receptet. I stationens övning delar flera väskfack stad eller kod och ofullständiga etiketter går till Kontroll. Koderna är lokala för övningen.
- Varje minispel kan slutföras en gång per speldag, oberoende av intervjujobbet. Ett pass tar fyra timmar och 20 energi med spelets vanliga hungerregler. Varje sushiorder ger 100 kr och 10 XP med 100 kr extra för ett felfritt pass. Varje rätt sorterad väska ger 25 kr och 5 XP i både Industri och resenärsnivå. Sex rätt från start utan fel eller miss ger 100 kr extra. Var femte rätt i följd ger 5 kr i kombobonus. Avbrutna pass betalas inte.
- Sparnyckeln är oförändrad. De valfria fälten `harutoQuest` och `aikoQuest` sätts först när uppdragen klaras. Resor, rekord och arbete använder befintliga sparfält.
- `globeventure-0152` omfattar även `cairo-games.js?v=0152`. Höj cacheversionen och resursversionerna i `sw.js` och `index.html` samtidigt vid nästa uppdatering.

## Test

Kör `python tests/tokyo.py` och `python tests/cairo.py` från projektroten med Python Playwright, Chromium och Git-historik för `90730cc`, `3168c0b` och `82f4545`. Testerna använder isolerade sparningar på lokala testservrar. De kontrollerar frågestrukturen, spelresultat, resor, sparningar, pekinmatning och offlinefunktion. Tokyo-testet öppnar samtliga 14 markörer och avkodar alla sju originalbilderna online och offline. Frågornas faktainnehåll granskas inte av testprogrammet.

## Slutpolering inför v1.0 – Kairos restaureringspussel

- Förbättra rotationskontrollerna med tydlig markering och vridning åt båda håll.
- Låt rätt placerade skärvor fogas ihop visuellt så att motivet blir sammanhängande.
- Ersätt det återanvända motivet med separata illustrationer av skål, kakelplatta, relief och krus.
- Lägg till en kort interaktiv introduktion där spelaren provar att markera, byta plats, vrida och sammanfoga skärvor.

## Bagagesortering v0.15.2
Saknad stad eller kod anges uttryckligen. Manuell kontroll är rätt val vid ofullständig etikett. Fjärde uppgiften är en guidad övning med övriga fack avstängda. Ingen gissning krävs.
