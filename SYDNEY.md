# Globeventure v0.17.1 – Sydney

Utvecklingsgrenen `dev/sydney-v0.17` utgår från `main` vid `34e2a1e` (Bangkok v0.16.1). Version 0.17.1 använder sju lokala WebP-bilder från `Sydney_assets.zip`. Alla bilder och skript ingår i offline-cachen `globeventure-0171`.

## Inför slutpoleringen av v1.0

De nuvarande karaktärsporträtten är preliminärt godkända. Se över samtliga porträtt i alla elva städer inför v1.0. Jämför dem sida vid sida och variera huvudvinklar, kroppsställningar och ansiktsuttryck. Låt varje karaktärs personlighet framgå av blick, hållning och gester. Bevara den gemensamma illustrationsstilen och kontrollera att uttrycken syns även på små skärmar.

## Sju originalbilder

Bilderna ligger i `assets/`. Namnen är skiftlägeskänsliga. Oliver Hayes har en egen bildnyckel eftersom London redan använder `oliver`.

| Filnamn | Mått i pixlar | Motiv |
|---|---:|---|
| `sydney.webp` | 1400 × 788 | Stadskarta i fågelperspektiv. Hamnens blågröna vatten, Harbour Bridge, operans vita tak, stenhusen i The Rocks, botaniska trädgårdens strand, Taronga Zoo och Bondis sandstrand. |
| `arrivalSydney.webp` | 1400 × 788 | Ankomst över hamnen i gyllene ljus med Harbour Bridge till vänster och operahuset till höger. |
| `stampSydney.webp` | 420 × 280 | Turkost, lätt patinerat passavtryck med operans tak framför brons båge. Texten SYDNEY under hamnmotivet. |
| `jackWilson.webp` | 292 × 480 | Jack Wilson, erfaren livräddare i rödgul tröja med radio och keps vid Bondis livräddartorn. Rödgula badflaggor i bakgrunden. |
| `emilyFoster.webp` | 292 × 480 | Emily Foster i grön skjorta med en koala på axeln. |
| `oliverHayes.webp` | 292 × 480 | Oliver Hayes, lokal historiker med hatt, glasögon och en historiebok i The Rocks. |
| `rubyMitchell.webp` | 292 × 480 | Ruby Mitchell, kaféägare i förkläde och keps på en ljus strandservering. |

## Kartans 14 platser

Kompositionen är schematisk. Markörernas procentkoordinater i `sydney.js` följer motiven i originalbilden. Sydney delar kartans knappstorlekar och etikettregler med Bangkok och Tokyo.

| Ikon | Platser och läge |
|---|---|
| 0 · Sevärdhet | Sydney Opera House på en udde centralt, Sydney Harbour Bridge nordväst om operan, The Rocks vid södra brofästet, Royal Botanic Garden sydost om operan, Taronga Zoo på norra stranden och Bondi Beach i öster |
| 1 · Arbete | Jacks livräddartorn i södra Bondi och Emilys djurstation nära djurparken |
| 2 · Uppdrag | Olivers hamnpromenad väster om The Rocks och Rubys surfträff vid en grupp surfbrädor mitt i förgrunden |
| 3 · Mat | Rubys kafé vid stranden och Hamngrillen vid färjekajen |
| 4 · Boende | Sydney vandrarhem i sydvästra delen av stadskärnan |
| 6 · Resa | Sydney Airport i söder |

## Spel och tester

Jack leder strandbevakningen. Prioritetslistan är ett förenklat spelstöd, ingen utbildning i livräddning. Varje scenario har en entydigt högst prioriterad signal. Emily visar föda och skötsel på faktakort för dagens pass. Fem olika djur väljs bland sju. Korten är exempel på uppgifter i parken och beskriver inte kompletta foderstater.

Båda yrkena använder befintliga karriärspår. Livräddare är kopplat till Industri för det operativa arbetet och djurvårdare till Konservering för bevarandearbetet. Varje minispel har fem omgångar och ger 100 kr och 10 XP per löst uppgift samt 100 kr extra för ett felfritt pass. Arbetstid, energi, ljud, rekord och dagsgränser följer Bangkok. Uppdragen använder de valfria sparfälten `hayesQuest` och `rubyQuest`.

Starta spelet med `python -m http.server 8000`. Kör testerna från projektroten med Python Playwright, Chromium och Git-historiken tillgänglig.

```sh
python tests/sydney.py
python tests/bangkok.py
python tests/tokyo.py
python tests/cairo.py
```

Sydneytestet kontrollerar 570 unika frågor, 14 resriktningar, sparfiler från v0.16.1 och v0.17.0, aktuell cache och offlinefunktion. Det öppnar alla 14 markörer och kontrollerar porträtt, ankomst och stämpel. Det löser minispelen med information som visas för spelaren och sparar skärmbilder i `/tmp`. Testet kontrollerar frågornas struktur och spelbarhet. Historiska uppgifter och yrkesråd kräver separat sakgranskning.
