# Globeventure v0.23.2 – Sorting Collection

## London och Tokyo

Båda passen använder `runConveyor` och delar vy i `sorting-collection.js` och `sorting-collection.css`. Reglerna visas före start. Under passet visas bara etiketter, fack, resultat och kort återkoppling. Färg behövs inte för att avgöra rätt fack. Ett avslutat pass kostar fyra timmar och 20 energi med ordinarie hungerregler. Ett avbrott ger ingen lön och förbrukar inget pass.

- **London** – 45 sekunder med paket märkta LDN (London), UK (övriga Storbritannien) eller INT (utland). Samma koder står på behållarna. Rätt paket ger 25 kr och 5 XP i Industri. Minst tio rätt utan felsortering ger 50 kr extra. Det gamla rekordet ligger kvar i `records.parcel`.
- **Tokyo** – Sex väskor på högst 45 sekunder, ett pass per speldag. Jämför både stad och kod. Två fack delar stad och två delar kod. Väskor med ”Kod saknas” eller ”Stad saknas” går alltid till Manuell kontroll. Vid första felsläppet återkommer samma väska. Efter två fel eller en miss går nästa väska på bandet. Varje rätt ger 100 kr och 10 XP i Industri. Sex rätt på första försöket ger 100 kr extra. Samma dagsnyckel och `records.Bagagesortering` som förut.
- **Kombobonus** – 5 kr läggs till ordinarie lön för varje femtal rätt i följd, även i Tokyo där ett perfekt pass nu ger 705 kr. Fel eller miss bryter serien. De nya rekorden `parcelCombo` och `BagagesorteringCombo` i `records` läses som noll i äldre sparfiler.

## Originalgrafik inför publicering

Två nya filer behövs i `assets/sorting/`. Båda i WebP med alfakanal, frilagda i samma illustrerade stil som fiskarna. Centrera föremålet med hela konturen synlig. Inga inbakade bokstäver, symboler, koder eller skuggor utanför konturen.

| Fil | Bredd × höjd | Motiv och fri yta för dynamisk etikett |
|---|---|---|
| `parcel.webp` | 360 × 200 px | Brun kartong framifrån, lite ovansida och packtejp. Lämna mittens 200 × 90 px fria för postkoden. |
| `suitcase.webp` | 360 × 200 px | Petrolblå resväska med handtag, förstärkta hörn och hjul. Lämna mittens 300 × 120 px fria för två rader. |

Utvecklingsgrenen visar CSS-former tills filerna levereras. Använd bilderna som bakgrund på respektive .freight23 och behåll HTML-etiketterna. Återanvänd depot.webp, arrivalTokyo.webp, båda bandbilderna och dynamiska fack. Lägg till båda originalen i sw.js och höj cacheversionen från 0232. Kontrollera särskilt ”Stad saknas” på smal skärm och prova offline före publicering.

## Inventering av övriga minispel

| Stad | Bedömning |
|---|---|
| Stockholm | Fisksortering använder redan motorn. Godkänd på fysisk iPhone. |
| Paris | Bageriet kan få ett separat leveransmoment med färdiga påsar till rätt kund. Behåll recept, kundkö och konstrestaurering. |
| Kairo | Basaren är en kandidat för sortering av färdigpackade order efter ordernummer. Behåll varuräkningen och restaureringspusslet. |
| Sydney | Fodersortering efter djurens faktakort kan bli en egen övning. Behåll djurens skötsel och strandbevakning. |
| Rom och Tokyo | Pizza och sushi kräver flera ingredienser och beställningar. Behåll nuvarande spel. |
| Bangkok | Kransarnas mönster och kanalernas vägval kräver andra regler. |
| New York | Ruttplanering och scenljus behöver egna kontroller. |
| Rio | Rytm och lastplanering bygger på timing respektive vikt och kapacitet. |
| Kiruna | Malmtransporter liknar sortering men växlar och kapacitet är centrala. Behåll gruvan och isskulpteringen. |

Ingen ytterligare direkt konvertering rekommenderas. För ett framtida fruktpass fungerar den befintliga typen av fria flöden utan nya motorregler.

## Stockholm · Hamnen

Mats visar fiskarna och reglerna före start. Under 45 sekunder accelererar bandet till 1,8 gånger starthastigheten. Intervallet mellan fiskarna sjunker från 1,4 till 0,95 sekunder. Dra till en låda med samma siluett. Hela lådan tar emot fisken. Ett avbrutet drag eller släpp utanför lådorna återför fisken till bandet. Fiskar som är kvar när tiden går ut räknas som missade.

Varje rätt ger 25 kr, 5 XP och 5 poäng i Industri. Minst tio rätt utan felsortering ger 50 kr extra även om fiskar missats. Var femte rätt i följd ger dessutom 5 kr. Missar och fel bryter serien. Passet kostar fyra timmar och 20 energi med ordinarie hungerregler. Avbrutna pass ger ingen utdelning. Det tidigare rekordet ligger kvar i `records.fish`. Saknas `records.fishCombo` visas noll tills första passet är klart.

## Återanvändning

`sorting-engine.js` driver tid, rörelse, pekare, träffytor och serier. Ge `runConveyor` en rot med ett element med `data-belt` och lådor med `data-bin` som matchar varje typs `id`. Varje typ har även en `label`. `renderItem` ger föremålets HTML. `onChange` uppdaterar vyn och `onFinish` tar emot slutresultatet. Returvärdet är en funktion som avbryter passet. Hastighet, intervall och längd kan anpassas. Ge nästa aktivitet egna bilder, regler och stilar enligt `stockholm-fish.js` och `stockholm-fish.css`. Med sequence visas ett begränsat antal föremål ett i taget. attempts styr antal försök per föremål.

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

- **Tokyo** – Behåll synliga sushibeställningar och möjlighet att ångra.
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
- Fisksortering 2.0 har därefter godkänts av spelaren på fysisk iPhone.

### Testresultat v0.23.2

- `python tests/collection.py` – sparfil från e276c0b, pekstyrning, London 45 s och 310 kr för tio rätt, bevarat högre rekord, Tokyo 705 kr för sex rätt, båda ofullständiga etiketterna, avbrott och sex skärmstorlekar.
- `python tests/tokyo.py` – äldre sparfiler, omförsök, dagsgräns, sushi, arbete, resor, offline-cache och återupptaget spel.
- `python tests/sorting.py` – godkänt fiskpass med hastighetsökning, pekstyrning, lön, rekord och samtliga sju bilder offline.
- `python tests/atlas.py` – 110 resvägar, 234 priser, kartlägen, bokning och offlineuppgradering.

Testat i Chromium med simulerad pekskärm. London och Tokyo återstår att kontrollera med originalbilder på fysisk iPhone.
