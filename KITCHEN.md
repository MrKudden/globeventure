# Globeventure v0.25.1 – Restaurant Service

Öppna spelet med `?test=1`, res till Rom och välj **Servering · prototyp** i testmenyn eller på Trattoria Roma. Testmenyn tillåter upprepade pass. Ordinarie spel behåller **Baka pizza**. Endast Rom använder serveringsmotorn.

## Speltest

Dra en färdig produkt från disken till gästens porträtt eller beställning. Läs bilderna från vänster till höger. En grön bock visar vad som har serverats. Fel produkt, även en som kommer senare i beställningen, tar bort 1,4 sekunders tålamod. En komplett beställning frigör platsen för nästa gäst.

Passet pågår i 60 sekunder. Två gäster börjar med en produkt var. Plats tre öppnas efter 18 sekunder och plats fyra efter 39 sekunder. Beställningarna växer till högst tre produkter. Längre beställningar ger mer tid. Varje färdig beställning ger 50 kr, 5 resenärs-XP och 5 restaurang-XP. Ett avslutat pass kostar fyra speltimmar och 20 energi i testsparfilen.

## Minsta grafikbehov

Inga nya filer behövs för prototypen. Gästerna använder `assets/customersParis.webp`. Tillfälliga SVG-bilder finns i `kitchen-data.js`. Efter godkänt speltest räcker ett transparent WebP-ark för samtliga produkter.

**assets/kitchen/service-rome.webp** · 1536 × 1024 px · sRGB · förlustfri alfa. Tre kolumner och två rader med 512 × 512 px per cell, utan mellanrum.

| Rad | Vänster | Mitten | Höger |
|---|---|---|---|
| Överst | Margherita med grön basilika | Funghi med bruna champinjoner | Prosciutto med rosa skinka |
| Nederst | Vatten i blåtonat glas | Läsk i randig bägare med sugrör | Kaffe i vit kopp |

Centrera varje produkt med minst 24 px transparent marginal på alla sidor. Visa hela pizzor ovanifrån och drycker snett framifrån. Håll silhuetterna tydliga även vid 36 px. Utelämna etiketter, bockar och bakgrund. Samma cell visas på disken, i beställningen och under dragning. Porträtt, disk och status kräver inga nya bilder.

## Teknik och kontroll

`serviceShift25(menu, random)` hanterar tid, turordning och kundplatser oberoende av stad. Menyn anger namn och bild för varje produkt. Rom sköter start, ersättning och testbehörighet. Tidigare testrekord och sparnycklar behålls. Cachen heter `globeventure-0251rs` för att skilja serveringen från den tidigare utgåvan med samma versionsnummer.

Kör `ENGINE=chromium python tests/kitchen.py` respektive `ENGINE=webkit python tests/kitchen.py` med Playwright. Prova även på iPhone om tre bilder per gäst är tydliga när alla fyra platser är upptagna.
