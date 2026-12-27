# Globeventure v0.23.0 – Minigame Overhaul

## Stockholm · Hamnen

Mats visar fiskarna och reglerna före start. Under 45 sekunder accelererar bandet till 1,8 gånger starthastigheten. Intervallet mellan fiskarna sjunker från 1,4 till 0,95 sekunder. Dra till en låda med samma siluett. Hela lådan tar emot fisken. Ett avbrutet drag eller släpp utanför lådorna återför fisken till bandet. Fiskar som är kvar när tiden går ut räknas som missade.

Varje rätt ger 25 kr, 5 XP och 5 poäng i Industri. Minst tio rätt utan felsortering ger 50 kr extra även om fiskar missats. Var femte rätt i följd ger dessutom 5 kr. Missar och fel bryter serien. Passet kostar fyra timmar och 20 energi med ordinarie hungerregler. Avbrutna pass ger ingen utdelning. Det tidigare rekordet ligger kvar i `records.fish`. Saknas `records.fishCombo` visas noll tills första passet är klart.

## Återanvändning

`sorting-engine.js` driver tid, rörelse, pekare, träffytor och serier. Ge `runConveyor` en rot med ett element med `data-belt` och lådor med `data-bin` som matchar varje typs `id`. Varje typ har även en `label`. `renderItem` ger föremålets HTML. `onChange` uppdaterar vyn och `onFinish` tar emot slutresultatet. Returvärdet är en funktion som avbryter passet. Hastighet, intervall och längd kan anpassas. Ge nästa aktivitet egna bilder, regler och stilar enligt `stockholm-fish.js` och `stockholm-fish.css`. London och Tokyo använder fortfarande sina befintliga spel.

## Fisksortering 2.0 · integrerad grafik

Samtliga sju original från `Fish_Sorting_assets.zip` ligger i `assets/sorting/` och ingår i offline-cache `globeventure-0231`. Stockholms ankomstbild och övriga städer är oförändrade.

| Fil | Pixlar | Transparens | Användning |
|---|---|---|---|
| stockholm-harbour.webp | 1920 × 640 | Nej | Hamnvy samt träbryggan bakom lådorna |
| belt.webp | 128 × 256 | Nej | Upprepad bandyta som följer fiskarnas rörelse |
| belt-full.webp | 1500 × 220 | Ja | Fast ram och hjul |
| salmon.webp | 320 × 160 | Ja | Lax |
| cod.webp | 320 × 160 | Ja | Torsk |
| herring.webp | 320 × 160 | Ja | Sill |
| crate.webp | 560 × 280 | Ja | Trälåda med separat namnskylt i HTML |

Den korta bandbilden ensam ger för täta hjul. Den långa skulle flytta ramen tillsammans med fisken om hela bilden animerades. Därför använder spelet två lager med en gemensam hastighet för bandyta och fiskar. Vid reducerad rörelse stannar texturen och lådornas animationer uteblir. Fiskarna fortsätter röra sig.

Fiskbilder med namn visas före start. Under passet har lådorna bara artnamn. Samma neutrala markering visas över varje låda oavsett fisk. Först efter släpp sjunker rätt låda till kort eller skakar fel låda lätt. Hela lådan är träffyta. Fiskens träffhöjd är minst 48 CSS-pixlar. Hastighetskurva, speltid, komboregler och ersättning är oförändrade.

## Kommande etapper

- **Tokyo** – Bevara den guidade fjärde väskan och manuell kontroll när stad eller kod saknas. Visa tydligt vilken uppgift som saknas. Behåll synliga sushibeställningar och möjlighet att ångra.
- **Kairo** – Markera vald skärva, erbjud rotation åt båda håll och visa hur rätt placerade bitar fogas ihop. Illustrera skål, kakelplatta, relief och krus separat. Låt spelaren prova att välja, byta, rotera och sammanfoga under introduktionen.
- **Rio** – Ge tydligare visuella rytmsignaler, längre träfffönster och långsammare introduktion. Prova på pekskärm med och utan ljud.
- **Kiruna** – Håll förlagan synlig bredvid isskulpturen även i liggande mobilformat. Skilj tydligt på blå is som ska sparas och block som kan tas bort. Visa nästa hugg vid ledtråd och behåll kostnadsfri ångra vid felhugg.

## Tester

Kör `python tests/sorting.py` från projektroten med Playwright, Chromium och Git-historik för b30270e. Testet laddar en sparfil från v0.22, använder pekhändelser och spelar ett helt pass i realtid. Kör även `python tests/atlas.py` och `python tests/characters.py` för regressioner.

### Resultat för Fisksortering 2.0

- Chromium med simulerad pekskärm klarade avbrutet drag, fel låda, avbrutet pass och tio rätt i följd. Ett helt pass gav förväntade 310 kr och 50 XP, uppdaterad karriär och sparade rekord. Alla sju WebP-filer avkodades offline.
- Bandet gick från cirka 0,154 bandbredder per sekund vid start till 0,256 med sex sekunder kvar. Ökningen följde den befintliga kurvan.
- Kontroll av layout vid 568 × 320, 844 × 390, 932 × 430, 390 × 844 och 1440 × 900. Visuell granskning omfattade även extra brett format vid 932 × 320.
- Atlasens regressionstest klarade 110 resvägar, 234 priser, sparuppgradering och offlinebokning.
- Återstår att bedöma upplevd svårighetsgrad och pekkomfort på fysisk iPhone i Safari.
