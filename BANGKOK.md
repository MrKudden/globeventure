# Globeventure v0.16.1 – Bangkok

Utvecklingsgrenen `dev/bangkok-v0.16` bygger på Tokyo v0.15.2, commit `2b122cf`. Bangkok ska ligga kvar på utvecklingsgrenen tills originalgrafiken är integrerad och testad.

Starta lokalt med `python -m http.server 8000` i projektmappen. Använd en separat testadress för att skydda tidigare resor. Välj Bangkok som startstad eller res via atlasen från Stockholm, London, Paris, Rom, Kairo eller Tokyo.

## Sju originalbilder

Alla sju originalbilder är integrerade i spelet och offline-cachen. Tabellen visar bildspecifikationen.

| Filnamn | Bredd × höjd i pixlar | Bildmotiv |
|---|---:|---|
| `bangkok.webp` | 1400 × 788 | Stadskarta i fågelperspektiv. Låt Chao Phraya och kanalerna binda ihop de 14 platserna nedan. |
| `arrivalBangkok.webp` | 1400 × 788 | Ankomst från floden med en långsvansbåt i förgrunden, Wat Aruns porslinsprang och varmt kvällsljus. |
| `stampBangkok.webp` | 420 × 280 | Lila passstämpel med flervåningstak och thailändsk tempelspira, BANGKOK och THAILAND. Hela avtrycket inom bildytan. |
| `mali.webp` | 292 × 480 | Mali, erfaren blomsterhandlare som trär vit jasmin och gul tagetes bland blomsterkorgarna på Pak Khlong Talat. |
| `somchai.webp` | 292 × 480 | Somchai, äldre båtförare i solhatt med flytväst vid en träbrygga och en långsvansbåt. |
| `niran.webp` | 292 × 480 | Niran, ung gatukock i förkläde med wok, lime och färska örter i sitt matstånd. |
| `pim.webp` | 292 × 480 | Pim, lokal kulturguide i lätt klädsel med täckta axlar, stadskarta och färggranna tempeltak i bakgrunden. |

## Komposition och markörer

Kartan är en illustration. De 14 knapparna placeras i procent av kartans bredd och höjd i `bangkok.js`. Bangkok delar regler för knapparnas storlek och etiketter med Tokyo i `tokyo.css`.

| Ikon | Platser |
|---|---|
| 0 · Sevärdhet | Grand Palace, Wat Arun, Wat Pho, Chatuchakmarknaden, Jim Thompson House, Lumphiniparken |
| 1 · Arbete | Malis blomstermarknad, Somchais brygga |
| 2 · Uppdrag | Nirans matvandring, Pims kulturvandring |
| 3 · Mat | Nirans gatukök, Kafé vid kanalen |
| 4 · Boende | Bangkok vandrarhem |
| 6 · Resa | Suvarnabhumi flygplats |

Nirans matvandring ligger vid stånden till vänster om gatuköket. Kaféet ligger vid flodens östra strand. Platsvalen är tolkningar av den illustrerade kartan.

## Spelfunktioner

- `bangkok-questions.js` innehåller 100 stadsfrågor, 6 × 25 sevärdhetsfrågor och 2 × 20 uppdragsfrågor. Nirans provsmakning och Pims flodvandring ger vardera 350 kr och 70 XP en gång vid minst två rätt av tre.
- `bangkok-work.js` innehåller 40 intervjufrågor och 100 arbetsfrågor per yrke. Blomsterhandlare ger erfarenhet i Handel. Kanalbåtsförare använder Industri i likhet med spelets andra transportjobb.
- `bangkok-games.js` har fem nivåer per minispel. I Malis verkstad följer spelaren ett numrerat mönster med 3–8 blommor. Nästa position och blommans namn visas vid varje steg. Vid första fel behålls den korrekta delen av kransen.
- På Somchais schematiska kanalkarta trycker spelaren på anslutna bryggor från båten till passagerarens mål. Rutterna kan spelas i båda riktningarna. Kortaste färd är 2, 3, 4, 5 respektive 7 steg. Stängda kanaler är markerade med röda kryss. Alla lika korta lösningar godkänns. Knappen Visa nästa föreslår en brygga utifrån båtens aktuella position. Vid omvägar får spelaren veta när ett steg behöver ångras.
- `city-activities.js` samlar logik för Tokyo och Bangkok. Minispel och intervjujobb kan genomföras separat en gång per aktivitet och speldag. Ett minispel tar fyra timmar och 20 energi med ordinarie hungerregler. Varje löst uppgift ger 100 kr samt 10 XP till både resenär och karriär. Fem rätt på första försöket ger ytterligare 100 kr. Avbrutet pass ger ingen lön.
- Sparnyckeln är oförändrad. De valfria flaggorna `niranQuest` och `pimQuest` skapas vid slutförda uppdrag. Löner, resor, rekord och dagsgränser använder tidigare sparfält.

## Automatiska tester

Kör från projektroten med Python Playwright, Chromium och Git-historik för de tidigare versionerna.

```sh
python tests/bangkok.py
python tests/tokyo.py
python tests/cairo.py
```

Testerna använder tillfälliga lokala webbservrar och isolerade sparningar. De granskar frågeantal, unika texter, svarsalternativ och spelflöden. Historiska sakuppgifter verifieras inte av testprogrammet. Bangkoktestet sparar skärmbilder i `/tmp` och kontrollerar cachebytet från `globeventure-0152` och `globeventure-0160` till `globeventure-0161`.
