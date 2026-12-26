# Globeventure v0.14 – Kairo

Utvecklingsgren från v0.13 (`82f4545`). Håll grenen separat från main tills originalbilderna och integrationen har granskats. Starta med `python -m http.server 8000` i projektmappen. Använd en separat lokal adress för test så att en befintlig resa inte ersätts.

## Innehåll

- `cairo.js` definierar resor, platser, personer, mat och uppdrag. Salma guidar längs Nilen och Youssef ordnar en matvandring. Två rätt av tre ger 350 kr och 70 XP en gång per uppdrag.
- `cairo-questions.js` innehåller 100 stadsfrågor, 6 × 25 platsfrågor och 2 × 20 uppdragsfrågor.
- `cairo-work.js` innehåller 40 intervjufrågor och 100 arbetsfrågor per yrke. Av de 100 är 50 praktiska räkneuppgifter per yrke med beräknade facit.
- `cairo-games.js` hanterar provpassning av skärvor och packning av kundorder. De är fristående från intervjupassen. Varje minispel kan slutföras en gång per speldag. Det är startdagen som räknas.
- Sparnyckeln är oförändrad. De nya uppdragsflaggorna `nileGuide` och `foodTrail` saknas tills respektive uppdrag har klarats. Övriga resultat sparas i befintliga fält.

## Originalgrafik inför lansering

Lägg följande WebP-filer i `assets/`. Rekommenderade mått följer Rom.

| Fil | Motiv | Mått |
|---|---|---|
| cairo.webp | Stadskarta | 1400 × 788 |
| arrivalCairo.webp | Ankomst | 1400 × 788 |
| stampCairo.webp | Ockrafärgad passstämpel | 420 × 280 |
| nadia.webp | Nadia Hassan, konservator | 292 × 480 |
| omar.webp | Omar Farouk, basarhandlare | 292 × 480 |
| salma.webp | Salma Amin, flodguide | 292 × 480 |
| youssef.webp | Youssef Adel, kock | 292 × 480 |

1. Avkoda bilderna och kontrollera filnamn och proportioner. Lägg till dem i `FILES` i `sw.js` och höj cacheversionen och skriptens versionsnummer tillsammans.
2. Aktivera `cairoArtReady` i `cairo.js`. Justera procentkoordinaterna i `cairoPlaces` efter kartan. Fram tills dess används en platslista med spelets befintliga ikoner och passets inbyggda stämpelformat.
3. Anpassa testernas kontroll av platslistan och stämpeln till den färdiga kartan och stämpelbilden. Testa alla 13 markörer, porträtt, ankomst och pass i båda skärmriktningarna och offline. Genomför visuell kontroll på riktiga telefoner före publicering.

## Regressionstest

Kör `python tests/cairo.py` med Python Playwright, Chromium och v0.13-committen lokalt. Testet startar en tillfällig lokal webbserver, skapar en v0.13-sparning i en isolerad webbläsare och öppnar den med den aktuella versionen. Frågebankerna kontrolleras för antal, unika frågetexter och svarsstruktur. Testet verifierar inte historiska sakuppgifter.
