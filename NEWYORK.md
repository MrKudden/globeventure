# Globeventure v0.18.1 – New York

Grenen `dev/newyork-v0.18` utgår från Sydney v0.17.1 på `main` vid `2e49c84`. Version 0.18.1 använder sju lokala WebP-bilder från `NewYork_assets.zip`. Alla sju ingår i offline-cachen.

## Sju originalbilder

Originalen ligger i `assets/`. Filnamnen är skiftlägeskänsliga. Porträtten ingår i den planerade översynen för v1.0.

| Filnamn | Mått i pixlar | Motiv |
|---|---:|---|
| `newyork.webp` | 1400 × 788 | Manhattan i fågelperspektiv med norr uppåt. Central Parks grönska i norr, Midtown med Empire State Building och Times Squares ljus, East River och Brooklyn Bridge i sydost. Frihetsgudinnan på en ö i sydväst. Lämna plats för alla 14 markörer. |
| `arrivalNewYork.webp` | 1400 × 788 | Ankomst över hamnen med Frihetsgudinnan till vänster, Manhattans silhuett och Brooklyn Bridge i kvällsljus. |
| `stampNewYork.webp` | 420 × 280 | Mörkblått passavtryck med Frihetsgudinnans fackla och krona mot Manhattans silhuett. Texten NEW YORK under silhuetten. |
| `marcusReed.webp` | 292 × 480 | Marcus Reed, erfaren taxichaufför, vänd över axeln mot passageraren med ett tryggt leende. Keps och gul taxi. |
| `evelynBrooks.webp` | 292 × 480 | Evelyn Brooks med headset och blicken riktad mot scenbelysningen. |
| `arthurCohen.webp` | 292 × 480 | Arthur Cohen, äldre bokhandlare med glasögon, håller en inbunden bok och blickar uppåt. Bokhyllor med slitna ryggar i varmt ljus. |
| `isabellaRivera.webp` | 292 × 480 | Isabella Rivera, livlig deliägare i förkläde, möter gästen med ett brett leende bakom disken i en klassisk New York-deli. |

## Kartans 14 platser

Koordinaterna i `nySights` och `nyPlaces` anges i procent av kartbildens bredd och höjd. Kartan är schematisk. Isabellas deli ligger vid den randiga markisen och uppdraget vid leveranscykeln till höger. Teatern och Times Square har separata knappar.

| Ikon | Platser och läge |
|---|---|
| 0 · Sevärdhet | Frihetsgudinnan i hamnen, Empire State Building mitt på Manhattan, Central Park i norr, Times Square nordväst om skyskrapan, Brooklyn Bridge över East River och Metropolitan Museum of Art intill parkens östra sida |
| 1 · Arbete | Marcus taxistation vid en rad gula bilar i Midtown och Evelyns teater med upplyst entrétak väster om Times Square |
| 2 · Uppdrag | Arthurs bokhandel i Greenwich Village och Isabellas catering vid en lastplats med leveranscykel |
| 3 · Mat | Isabellas deli på Lower East Side och Brooklyn Pizza nära brons östra fäste |
| 4 · Boende | Manhattan vandrarhem i södra delen av Manhattan |
| 6 · Resa | JFK Airport med flygterminal i kartans högra del |

## Spelfunktioner

- Stadsbanken innehåller 100 frågor. Varje sevärdhet har 25 frågor och varje uppdrag 20. Arthur och Isabella ger varsin engångsbelöning på 350 kr och 70 XP för minst två rätt av tre.
- Taxichaufför använder karriärspåret Industri som tidigare transportyrken. Ljustekniker använder Kultur. Båda har 40 intervjufrågor och 100 arbetsfrågor.
- Marcus gatunät är en schematisk övning. Varje siffra är gatans totala restid i minuter. Orange anger kö, pil anger enkelriktning och kryss stängd gata. Utan pil är gatan dubbelriktad. Alla snabbaste tillåtna rutter godkänns. Ledtråd visar ett optimalt nästa steg eller när spelaren bör ångra.
- På Broadway väljer spelaren lampa, färg och styrka för varje kort i ordning. Scenen visar både ljuskäglor och inställningar i text. Efter första felaktiga inlämningen behålls allt fram till första felet.
- Varje minispel har fem omgångar och använder samma tidsåtgång, energi, löner, bonusar, dagsgräns, ljud och rekord som Sydney. Uppdragen använder de valfria sparfälten `cohenQuest` och `riveraQuest`. Cachen heter `globeventure-0181`.

## Tester

Starta lokalt med `python -m http.server 8000`. Kör följande från projektroten med Python Playwright, Chromium och Git-historiken tillgänglig.

```sh
python tests/newyork.py
python tests/sydney.py
python tests/bangkok.py
python tests/tokyo.py
python tests/cairo.py
```

New York-testet läser sparfiler från v0.17.1 och v0.18.0, provar båda färdriktningarna mot åtta tidigare städer och kontrollerar att de 570 frågorna har unika texter och giltiga svarsalternativ. Det jämför taxins beräknade restider med en separat genomgång av möjliga vägar och löser båda minispelen med synlig information. Alla 14 kartknappar öppnas och bildfilerna avkodas online och offline. Testerna körs i Chromium. Kontroll på fysisk telefon och i Safari återstår. Frågorna har granskats lokalt men saknar fullständig extern källkontroll.
