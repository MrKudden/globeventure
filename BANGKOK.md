# Globeventure v0.16.0 – Bangkok

Utvecklingsgrenen `dev/bangkok-v0.16` bygger på Tokyo v0.15.2, commit `2b122cf`. Bangkok ska ligga kvar på utvecklingsgrenen tills originalgrafiken är integrerad och testad.

Starta lokalt med `python -m http.server 8000` i projektmappen. Använd en separat testadress för att skydda tidigare resor. Välj Bangkok som startstad eller res via atlasen från Stockholm, London, Paris, Rom, Kairo eller Tokyo.

## Sju originalbilder

Spara bilderna i `assets/` i WebP-format med samma proportioner som Tokyo. Använd samma illustrerade resedagbokskänsla i alla sju bilderna. Lämna utrymme för spelets markörer och undvik inritade knappar, texter och logotyper.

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

Kartan är en illustration. Placera så långt möjligt Wat Arun väster om floden, Grand Palace och Wat Pho på östra stranden. Visa Chatuchak i norr, Jim Thompson House vid en kanal centralt och Lumphiniparken med en sjö i sydost. Särskilj varje motiv så att tryckytorna inte överlappar på mobil.

| Ikon | Platser |
|---|---|
| 0 · Sevärdhet | Grand Palace, Wat Arun, Wat Pho, Chatuchakmarknaden, Jim Thompson House, Lumphiniparken |
| 1 · Arbete | Malis blomstermarknad, Somchais brygga |
| 2 · Uppdrag | Nirans matvandring, Pims kulturvandring |
| 3 · Mat | Nirans gatukök, Kafé vid kanalen |
| 4 · Boende | Bangkok vandrarhem |
| 6 · Resa | Suvarnabhumi flygplats |

Nirans matvandring och gatukök har skilda funktioner och behöver egna platser. Placera exempelvis matvandringen i Chinatown, gatuköket vid en rad stånd och kaféet intill en kanal. Visa Pims mötesplats vid en paviljong. Låt blomsterförsäljningen, båtbryggan, vandrarhemmet och flygterminalen synas tydligt.

## Bildintegration före publicering

1. Kontrollera namn, fullständig WebP-avkodning och pixelmått. Alla sju bilder ska finnas lokalt innan de läggs till i `FILES` i `sw.js`. Uppdatera cacheversion och versionsparametrar i `sw.js` och `index.html` samtidigt.
2. Aktivera `bangkokArtReady` i `bangkok.js`. Fram till dess visas utvecklingsgrenens platslista, befintliga kartikoner och en lila vektorstämpel. De saknade bilderna hämtas aldrig. Inga externa bildtjänster används.
3. Anpassa de preliminära procentkoordinaterna i `bangkokSights` och `bangkokPlaces` till de faktiska motiven. Kontrollera att alla 14 knappar är synliga och går att trycka på. Anpassa vid behov storlek och etikettplacering i `bangkok.css`.
4. Ändra testerna för platslista och vektorstämpel till att kontrollera originalkarta, porträtt, ankomst och stämpel. Prova alla markörer i båda mobilriktningarna och på dator, med och utan nät. Kontrollera även på fysisk telefon och i Safari före publicering.

## Spelfunktioner

- `bangkok-questions.js` innehåller 100 stadsfrågor, 6 × 25 sevärdhetsfrågor och 2 × 20 uppdragsfrågor. Nirans provsmakning och Pims flodvandring ger vardera 350 kr och 70 XP en gång vid minst två rätt av tre.
- `bangkok-work.js` innehåller 40 intervjufrågor och 100 arbetsfrågor per yrke. Blomsterhandlare ger erfarenhet i Handel. Kanalbåtsförare använder Industri i likhet med spelets andra transportjobb.
- `bangkok-games.js` har fem nivåer per minispel. I Malis verkstad följer spelaren ett numrerat mönster med 3–8 blommor. Knopparnas form och färg skiljer dem åt. Vid första fel behålls den korrekta delen av kransen.
- På Somchais schematiska kanalkarta trycker spelaren på anslutna bryggor från båten till passagerarens mål. Rutterna kan spelas i båda riktningarna. Kortaste färd är 2, 3, 4, 5 respektive 7 steg. Stängda kanaler är markerade med röda kryss. Alla lika korta lösningar godkänns.
- `city-activities.js` samlar logik för Tokyo och Bangkok. Minispel och intervjujobb kan genomföras separat en gång per aktivitet och speldag. Ett minispel tar fyra timmar och 20 energi med ordinarie hungerregler. Varje löst uppgift ger 100 kr samt 10 XP till både resenär och karriär. Fem rätt på första försöket ger ytterligare 100 kr. Avbrutet pass ger ingen lön.
- Sparnyckeln är oförändrad. De valfria flaggorna `niranQuest` och `pimQuest` skapas vid slutförda uppdrag. Löner, resor, rekord och dagsgränser använder tidigare sparfält.

## Automatiska tester

Kör från projektroten med Python Playwright, Chromium och Git-historik för de tidigare versionerna.

```sh
python tests/bangkok.py
python tests/tokyo.py
python tests/cairo.py
```

Testerna använder tillfälliga lokala webbservrar och isolerade sparningar. De granskar frågeantal, unika texter, svarsalternativ och spelflöden. Historiska sakuppgifter verifieras inte av testprogrammet. Bangkoktestet sparar skärmbilder i `/tmp` och kontrollerar cachebytet från `globeventure-0152` till `globeventure-0160`.
