# Globeventure v0.14.1 – Kairo

Utvecklingsgren från v0.13 (`82f4545`). Håll grenen separat från main tills originalbilderna och integrationen har granskats. Starta med `python -m http.server 8000` i projektmappen. Använd en separat lokal adress för test så att en befintlig resa inte ersätts.

## Innehåll

- `cairo.js` definierar resor, platser, personer, mat och uppdrag. Salma guidar längs Nilen och Youssef ordnar en matvandring. Två rätt av tre ger 350 kr och 70 XP en gång per uppdrag.
- `cairo-questions.js` innehåller 100 stadsfrågor, 6 × 25 platsfrågor och 2 × 20 uppdragsfrågor.
- `cairo-work.js` innehåller 40 intervjufrågor och 100 arbetsfrågor per yrke. Varje yrke har 90 frågor om yrkeskunskap och praktiska situationer samt 10 räkneuppgifter.
- `cairo-games.js` hanterar restaurering och packning av kundorder. Restaureringen i `relic.js` delar 20 frilagda motiv från `cairo-art.js` i oregelbundna skärvor. Bildspecifikationen finns i MINIGAMES.md. Båda minispelen är fristående från intervjupassen. Varje minispel kan slutföras en gång per speldag. Det är startdagen som räknas.
- Sparnyckeln är oförändrad. De nya uppdragsflaggorna `nileGuide` och `foodTrail` saknas tills respektive uppdrag har klarats. Övriga resultat sparas i befintliga fält.

## Originalgrafik

De sju originalbilderna ligger i `assets/` och ingår i offline-cachen `globeventure-0141`.

| Fil | Motiv | Mått |
|---|---|---|
| cairo.webp | Stadskarta | 1400 × 788 |
| arrivalCairo.webp | Ankomst | 1400 × 788 |
| stampCairo.webp | Ockrafärgad passstämpel | 420 × 280 |
| nadia.webp | Nadia Hassan, konservator | 292 × 480 |
| omar.webp | Omar Farouk, basarhandlare | 292 × 480 |
| salma.webp | Salma Amin, flodguide | 292 × 480 |
| youssef.webp | Youssef Adel, kock | 292 × 480 |

Kartmarkörernas positioner anges som procent av kartans bredd och höjd i `cairoPlaces`. Vid byte av grafik ska även cacheversionen i `sw.js` och resursversionerna i `index.html` uppdateras.

## Regressionstest

Kör `python tests/cairo.py` med Python Playwright, Chromium och v0.13-committen lokalt. Testet startar en tillfällig lokal webbserver, skapar en v0.13-sparning i en isolerad webbläsare och öppnar den med den aktuella versionen. Frågebankerna kontrolleras för antal, unika frågetexter och svarsstruktur. Testet verifierar inte historiska sakuppgifter.


Testet öppnar samtliga 13 platser, avkodar porträtt, ankomstbild och passstämpel, kontrollerar att markörerna ryms på kartan och upprepar flöden efter omladdning offline. Skärmbilder för visuell granskning sparas i `/tmp`. Mobiltesterna använder simulerad pekinmatning i Chromium. Kontroll på fysiska telefoner och i Safari återstår inför publicering.
