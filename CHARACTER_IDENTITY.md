# Globeventure v0.22.0 – Character Identity

Utgångspunkt är v0.21.1 på `main` vid `b4df242`. Alla 26 filer från `Character_Identity_v022.zip` är WebP i 292 × 480 pixlar. Varje fil ersätter sin motsvarighet i `assets/` med samma namn. De nya filerna har avkodats och jämförts byte för byte med arkivet. De andra 18 porträttfilerna är identiska med utgångsversionen.

## Porträtt per stad

Filnamnen nedan anges utan ändelsen `.webp`. Karaktärernas befintliga namn, platser, yrken och uppdrag är kvar. I Kerstins dialog används yrkestiteln Köksbiträde som tidigare.

| Stad | Nya porträtt | Oförändrade bildfiler |
|---|---|---|
| Stockholm | Kerstin (`kerstin`), Elias Berg (`elias`), Mats Sjöberg (`mats`), Nora Ek (`nora`) | – |
| London | – | Oliver Bennett, Chloe Morgan, Margaret Collins, Raj Patel |
| Paris | – | Véronique Petit, Marcel Fournier, Lucien Moreau, Thomas Girard |
| Rom | Giulia Conti (`giulia`), Sofia Romano (`sofia`) | Marco Bellini, Vittorio Ricci |
| Kairo | Nadia Hassan (`nadia`), Omar Farouk (`omar`), Salma Amin (`salma`) | Youssef Adel |
| Tokyo | Kenji Tanaka (`kenji`), Aiko Mori (`aiko`) | Yuki Nakamura, Haruto Sato |
| Bangkok | Mali (`mali`), Niran (`niran`), Pim (`pim`) | Somchai |
| Sydney | Jack Wilson (`jackWilson`), Emily Foster (`emilyFoster`), Oliver Hayes (`oliverHayes`), Ruby Mitchell (`rubyMitchell`) | – |
| New York | Marcus Reed (`marcusReed`), Evelyn Brooks (`evelynBrooks`), Arthur Cohen (`arthurCohen`), Isabella Rivera (`isabellaRivera`) | – |
| Rio de Janeiro | Rafael Costa (`rafaelCosta`), Beatriz Almeida (`beatrizAlmeida`), Antônio Ferreira (`antonioFerreira`), Camila Santos (`camilaSantos`) | – |
| Kiruna | – | Lennart Bergström, Elin Lundqvist, Ánne, Viktor Nilsson |

## Beskärning och visning

De nya porträtten granskades mot respektive dialog och motiv. Inga synliga kollageremsor hittades i de nya bilderna. Originalens utsnitt är bevarade.

I Paris visade Marcel en remsa från en annan bild ovanför mössan. Thomas hade rester längs överkanten och vänsterkanten. Två riktade regler i `style.css` beskär Marcel 4,5 procent upptill och Thomas 3,5 procent upptill och 1,4 procent till vänster. Bildrutorna behåller proportionerna 540 × 403 även på låga skärmar. Korrigeringen gäller i spelet. Om porträtten senare ersätts med kantfria original bör dessa regler tas bort.

## Cache och kompatibilitet

Cacheversionen är `globeventure-0220`. Vid installation av en ny cache hämtas resurserna med `cache: 'reload'` så att en äldre HTTP-cache inte återanvänder porträtt som behållit filnamnen. Alla 44 finns bland de 155 lokala resurserna. Sparformat, kartunderlag, resemenyer och spelkod är oförändrade. På huvudmenyn har endast versionsraden uppdaterats.

## Tester

Kör från projektroten med Python Playwright, Chromium och Git-historiken tillgänglig.

- `python tests/characters.py` läser in en sparfil från v0.21.1 och jämför spelstaten före och efter uppgraderingen samt efter omladdning offline. Testet öppnar kartmarkörerna i alla elva städer och kontrollerar dialogrubrik, bildfil, avkodning, synlighet och Paris-beskärning. Det sparar 132 skärmbilder i `/tmp/identity22` vid 844 × 390, 390 × 844 och 1440 × 900.
- `python tests/atlas.py` kontrollerar äldre sparfiler, 110 riktade sträckor med 234 resealternativ, atlasens tre lägen, pekgester, bokning, stämplar och offlinefunktion.

Båda testsviterna gick igenom i Chromium. Mobilvyerna är simulerade.
