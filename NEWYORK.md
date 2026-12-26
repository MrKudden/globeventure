# Globeventure v0.18.0 – New York

Grenen `dev/newyork-v0.18` utgår från Sydney v0.17.1 på `main` vid `2e49c84`. Behåll ändringarna på utvecklingsgrenen tills originalbilderna har integrerats och testats. Spelet använder under tiden en platslista med ordinarie kartikoner och en mörkblå vektorstämpel med Frihetsgudinnan och Manhattan. Inga saknade bilder hämtas.

## Sju originalbilder

Använd samma illustrerade resedagbok och bildformat som i Sydney. Lägg filerna i `assets/` med exakt angivna namn. Undvik inritade knappar, kartmarkörer, logotyper och skylttexter. Ge de fyra porträtten olika huvudvinklar, kroppsställningar, uttryck och personligheter i linje med porträttöversynen inför v1.0.

| Filnamn | Mått i pixlar | Motiv |
|---|---:|---|
| `newyork.webp` | 1400 × 788 | Manhattan i fågelperspektiv med norr uppåt. Central Parks grönska i norr, Midtown med Empire State Building och Times Squares ljus, East River och Brooklyn Bridge i sydost. Frihetsgudinnan på en ö i sydväst. Lämna plats för alla 14 markörer. |
| `arrivalNewYork.webp` | 1400 × 788 | Ankomst över hamnen i gryningsljus. Frihetsgudinnan i förgrunden till vänster, en färja på vattnet och Lower Manhattans silhuett med One World Trade Center. |
| `stampNewYork.webp` | 420 × 280 | Mörkblått passavtryck med Frihetsgudinnans fackla och krona mot Manhattans silhuett. Tydliga ord NEW YORK och USA. Hela avtrycket inom bildytan med marginal. |
| `marcusReed.webp` | 292 × 480 | Marcus Reed, erfaren taxichaufför, vänd över axeln mot passageraren med ett tryggt leende. Gul taxi, backspegel och stadsljus. |
| `evelynBrooks.webp` | 292 × 480 | Evelyn Brooks i trekvartsprofil med koncentrerad blick på ljusbordet. Headset, en hand på reglagen, färgade käglor mot en Broadwayridå. |
| `arthurCohen.webp` | 292 × 480 | Arthur Cohen, äldre bokhandlare med glasögon, sitter lätt framåtlutad över en gammal stadskarta och tittar nyfiket upp. Bokhyllor med slitna ryggar i varmt ljus. |
| `isabellaRivera.webp` | 292 × 480 | Isabella Rivera, livlig deliägare i förkläde, möter gästen med ett brett leende medan hon räcker fram en inslagen lunch. Bagels och disk i en klassisk New York-deli. |

## Kartans 14 platser

Koordinaterna i `nySights` och `nyPlaces` är preliminära procenttal. Kompositionen får komprimera avstånden, särskilt till flygplatsen. Lämna tydligt mellanrum mellan teatern och Times Square samt mellan delins entré och cateringdisken.

| Ikon | Platser och läge |
|---|---|
| 0 · Sevärdhet | Frihetsgudinnan i hamnen, Empire State Building mitt på Manhattan, Central Park i norr, Times Square nordväst om skyskrapan, Brooklyn Bridge över East River och Metropolitan Museum of Art intill parkens östra sida |
| 1 · Arbete | Marcus taxistation vid en rad gula bilar i Midtown och Evelyns teater med upplyst entrétak väster om Times Square |
| 2 · Uppdrag | Arthurs bokhandel i Greenwich Village och Isabellas catering vid en lastplats med leveranscykel |
| 3 · Mat | Isabellas deli på Lower East Side och Brooklyn Pizza nära brons östra fäste |
| 4 · Boende | Manhattan vandrarhem i södra delen av Manhattan |
| 6 · Resa | JFK Airport med flygterminal i kartans högra del |

## Bildintegration inför publicering

1. Kontrollera filnamn, fullständig WebP-avkodning och pixelmått. Aktivera `nyArtReady` i `newyork.js` och lägg till exakt de sju bildsökvägarna i `FILES` i `sw.js`.
2. Ersätt `nyList` med kartläge enligt Sydneys `sydneyMap`. Lägg till den nya kartklassen i de gemensamma reglerna i `tokyo.css`. Rikta in alla markörer mot motiven och kontrollera att etiketter och tryckytor ryms.
3. Uppdatera versionsnumret i `index.html`, alla resursparametrar och cachen tillsammans. Ersätt testet för listan och SVG-stämpeln med kontroller av originalkarta, porträtt, ankomst och stämpeln på passets femte sida.
4. Testa även offline, i båda mobilriktningarna och på dator. Granska på fysisk telefon och i Safari före publicering.

## Spelfunktioner

- Stadsbanken innehåller 100 frågor. Varje sevärdhet har 25 frågor och varje uppdrag 20. Arthur och Isabella ger varsin engångsbelöning på 350 kr och 70 XP för minst två rätt av tre.
- Taxichaufför använder karriärspåret Industri som tidigare transportyrken. Ljustekniker använder Kultur. Båda har 40 intervjufrågor och 100 arbetsfrågor.
- Marcus gatunät är en schematisk övning. Varje siffra är gatans totala restid i minuter. Orange anger kö, pil anger enkelriktning och kryss stängd gata. Utan pil är gatan dubbelriktad. Alla snabbaste tillåtna rutter godkänns. Ledtråd visar ett optimalt nästa steg eller när spelaren bör ångra.
- På Broadway väljer spelaren lampa, färg och styrka för varje kort i ordning. Scenen visar både ljuskäglor och inställningar i text. Efter första felaktiga inlämningen behålls allt fram till första felet.
- Varje minispel har fem omgångar och använder samma tidsåtgång, energi, löner, bonusar, dagsgräns, ljud och rekord som Sydney. Uppdragen använder de valfria sparfälten `cohenQuest` och `riveraQuest`. Cachen heter `globeventure-0180`.

## Tester

Starta lokalt med `python -m http.server 8000`. Kör följande från projektroten med Python Playwright, Chromium och Git-historiken tillgänglig.

```sh
python tests/newyork.py
python tests/sydney.py
python tests/bangkok.py
python tests/tokyo.py
python tests/cairo.py
```

New York-testet läser en sparfil från v0.17.1, provar båda färdriktningarna mot åtta tidigare städer och kontrollerar att de 570 frågorna har unika texter och giltiga svarsalternativ. Det jämför taxins beräknade restider med en separat genomgång av möjliga vägar och löser båda minispelen med synlig information. Frågornas sakuppgifter behöver granskas separat inför publicering.
