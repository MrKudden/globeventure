# Globeventure v0.17.0 – Sydney

Utvecklingsgrenen `dev/sydney-v0.17` utgår från `main` vid `34e2a1e` (Bangkok v0.16.1). Sydney har en platslista med spelets ordinarie ikoner medan originalgrafiken produceras. Passet visar en turkos vektorstämpel. De sju planerade WebP-filerna hämtas först när de är integrerade. Låt grenen ligga utanför main fram till genomförda bildtester.

## Sju originalbilder

Använd samma illustrerade resedagbok och bildformat som i Bangkok. Spara filerna i `assets/` med exakt angivna namn. Undvik inritade knappar, kartnålar och etiketter. Låt figurernas ansikten, händer och viktigaste föremål rymmas inom bildytan.

| Filnamn | Mått i pixlar | Motiv |
|---|---:|---|
| `sydney.webp` | 1400 × 788 | Stadskarta i fågelperspektiv. Hamnens blågröna vatten, Harbour Bridge, operans vita tak, stenhusen i The Rocks, botaniska trädgårdens strand, Taronga Zoo och Bondis sandstrand. |
| `arrivalSydney.webp` | 1400 × 788 | Ankomst med färja mot Circular Quay i varmt morgonljus. Operahuset på vänster sida och Harbour Bridge på höger sida sett från hamnen i nordost. |
| `stampSydney.webp` | 420 × 280 | Turkost, lätt patinerat passavtryck med operans tak framför brons båge. Tydliga ord SYDNEY och AUSTRALIA. Lämna marginal runt hela stämpeln. |
| `jackWilson.webp` | 292 × 480 | Jack Wilson, erfaren livräddare i blå tjänstetröja med radio och solhatt vid Bondis livräddartorn. Rödgula badflaggor i bakgrunden. |
| `emilyFoster.webp` | 292 × 480 | Emily Foster i khakiskjorta med nyplockade eukalyptusgrenar och anteckningsblock. En koala vilar i en grenklyka bakom henne. |
| `oliverHayes.webp` | 292 × 480 | Oliver Hayes, lokal historiker med ett äldre hamnfoto vid en sandstensfasad i The Rocks. Brons södra fäste i bakgrunden. |
| `rubyMitchell.webp` | 292 × 480 | Ruby Mitchell, kaféägare i förkläde med en kopp flat white på en ljus strandservering. Surfbräda vid väggen och hav i bakgrunden. |

## Kartans 14 platser

Kompositionen är schematisk. Lämna luft mellan närliggande motiv även i mobilstorlek. Procentkoordinater i `sydney.js` är preliminära och ska anpassas till den färdiga bilden.

| Ikon | Platser och läge |
|---|---|
| 0 · Sevärdhet | Sydney Opera House på en udde centralt, Sydney Harbour Bridge nordväst om operan, The Rocks vid södra brofästet, Royal Botanic Garden sydost om operan, Taronga Zoo på norra stranden och Bondi Beach i öster |
| 1 · Arbete | Jacks livräddartorn i södra Bondi och Emilys djurstation nära djurparken |
| 2 · Uppdrag | Olivers hamnpromenad väster om The Rocks och Rubys surfträff vid en grupp surfbrädor |
| 3 · Mat | Rubys kafé vid stranden och Hamngrillen vid färjekajen |
| 4 · Boende | Sydney vandrarhem i sydvästra delen av stadskärnan |
| 6 · Resa | Sydney Airport i söder |

## Integrera grafiken

1. Avkoda bilderna och kontrollera namn, storlek och motiv. Lägg alla sju sökvägar i `FILES` i `sw.js` och sätt `sydneyArtReady` i `sydney.js` till true. London använder redan nyckeln `oliver`, så använd hela `oliverHayes` för Sydney.
2. Ersätt platslistans CSS med samma kartregler som för Bangkok och justera koordinaterna. Testa varje knapp, dess ikon, träffyta och rubrik. Kontrollera de fyra porträtten, ankomsten och stämpeln på fjärde passidan.
3. Uppdatera versionsnumret och samtliga cacheparametrar tillsammans. Byt testernas kontroll av platslista och SVG till tester av originalkarta och WebP-bilder. Kör online och offline på dator och mobil, även på fysisk telefon och i Safari före publicering.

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

Sydneytestet kontrollerar 570 unika frågor, 14 resriktningar, en äldre sparfil, aktuell cache och offlinefunktion. Det löser minispelen med information som visas för spelaren och sparar skärmbilder i `/tmp`. Testet kontrollerar frågornas struktur och spelbarhet. Historiska uppgifter och yrkesråd kräver separat sakgranskning.
