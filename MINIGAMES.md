# Globeventure v0.23.0 – Minigame Overhaul

## Stockholm · Hamnen

Mats visar fiskarna och reglerna före start. Under 45 sekunder accelererar bandet till 1,8 gånger starthastigheten. Intervallet mellan fiskarna sjunker från 1,4 till 0,95 sekunder. Dra till en låda med samma siluett. Hela lådan tar emot fisken. Ett avbrutet drag eller släpp utanför lådorna återför fisken till bandet. Fiskar som är kvar när tiden går ut räknas som missade.

Varje rätt ger 25 kr, 5 XP och 5 poäng i Industri. Minst tio rätt utan felsortering ger 50 kr extra även om fiskar missats. Var femte rätt i följd ger dessutom 5 kr. Missar och fel bryter serien. Passet kostar fyra timmar och 20 energi med ordinarie hungerregler. Avbrutna pass ger ingen utdelning. Det tidigare rekordet ligger kvar i `records.fish`. Saknas `records.fishCombo` visas noll tills första passet är klart.

## Återanvändning

`sorting-engine.js` driver tid, rörelse, pekare, träffytor och serier. Ge `runConveyor` en rot med ett element med `data-belt` och lådor med `data-bin` som matchar varje typs `id`. Varje typ har även en `label`. `renderItem` ger föremålets HTML. `onChange` uppdaterar vyn och `onFinish` tar emot slutresultatet. Returvärdet är en funktion som avbryter passet. Hastighet, intervall och längd kan anpassas. Ge nästa aktivitet egna bilder, regler och stilar enligt `stockholm-fish.js` och `stockholm-fish.css`. London och Tokyo använder fortfarande sina befintliga spel.

## Grafikbeställning

Sex separata filer under `assets/sorting/`. Måtten avser bildytan i pixlar. Spelversionen fungerar offline med resurserna i sista kolumnen.

| Önskat original | Mått | Transparens | Motiv | Används nu |
|---|---|---|---|---|
| stockholm-harbour.webp | 1920 × 640 | Nej | Stockholms kaj med båtar och hus i mittre horisontella remsan, tålig för beskärning | assets/arrivalStockholm.webp |
| belt.webp | 128 × 256 | Nej | Sliten bandsektion med högerriktad pil, sömlös i sidled | belt.svg |
| salmon.webp | 320 × 160 | Ja | Röd lax med prickar | salmon.svg |
| cod.webp | 320 × 160 | Ja | Kraftig olivgul torsk med skäggtöm | cod.svg |
| herring.webp | 320 × 160 | Ja | Smal silverblå sill med kluven stjärt | herring.svg |
| crate.webp | 560 × 280 | Ja | Öppen trälåda framifrån med tom front | crate.svg |

Fiskarna ska vara i profil med huvudet åt vänster och hela fenor innanför bildytan. Samma bild används i instruktion, på bandet och på lådan. Inga inbakade etiketter, fiskar på lådorna, skuggor utanför siluetterna eller animationer behövs. Spelet ritar text, effekter och rörelse. Byt sökvägar i fiskmodulen, dess CSS och filistan i sw.js vid leverans. Höj cacheversionen samtidigt. Behåll Stockholms ankomstbild för atlasen.

## Kommande etapper

- **Tokyo** – Bevara den guidade fjärde väskan och manuell kontroll när stad eller kod saknas. Visa tydligt vilken uppgift som saknas. Behåll synliga sushibeställningar och möjlighet att ångra.
- **Kairo** – Markera vald skärva, erbjud rotation åt båda håll och visa hur rätt placerade bitar fogas ihop. Illustrera skål, kakelplatta, relief och krus separat. Låt spelaren prova att välja, byta, rotera och sammanfoga under introduktionen.
- **Rio** – Ge tydligare visuella rytmsignaler, längre träfffönster och långsammare introduktion. Prova på pekskärm med och utan ljud.
- **Kiruna** – Håll förlagan synlig bredvid isskulpturen även i liggande mobilformat. Skilj tydligt på blå is som ska sparas och block som kan tas bort. Visa nästa hugg vid ledtråd och behåll kostnadsfri ångra vid felhugg.

## Tester

Kör `python tests/sorting.py` från projektroten med Playwright, Chromium och Git-historik för b30270e. Testet laddar en sparfil från v0.22, använder pekhändelser och spelar ett helt pass i realtid. Kör även `python tests/atlas.py` och `python tests/characters.py` för regressioner.
