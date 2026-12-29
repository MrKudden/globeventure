# Kitchen Collection v0.25.1 · Pizzerian i Rom

Öppna spelet med `?test=1`. Välj **Rom → Trattoria Roma → Pizzerian · prototyp** eller öppna testlägets minispel i Rom. Den tidigare pizzabakningen finns kvar. Bedöm spelkänslan innan originalgrafik beställs.

## Speltest

Läs recepten före passet. Alla pizzor har tomat och mozzarella. Resten varierar.

| Beställning | Extra råvaror |
|---|---|
| Margherita | Basilika |
| Funghi | Svamp |
| Prosciutto | Skinka |
| Olive | Oliver |
| Cotto e funghi | Skinka och svamp |
| Bosco | Basilika och svamp |

Dra råvaror till någon av de två degarna i valfri ordning. Ett tryck på en rå pizza ångrar senaste valet. Dra pizzan till den lediga ugnen. Efter 2,2 sekunder blir den klar. Dra den till rätt gäst eller mellanlanda på en tom arbetsyta. Fel kund avvisar pizzan. Släng felbak i korgen. En bränd pizza försvinner automatiskt efter 1,7 sekunder.

Passet pågår i 60 sekunder. En andra kundplats öppnas efter 10,5 sekunder och en tredje efter 34 sekunder. Gästernas tålamod minskar från 24 till 14,4 sekunder och tiden från klar till bränd minskar från 5,8 till 3,7 sekunder. Följ staplarna ovanför bänken och på ugnen.

En korrekt leverans ger 50 kr, 5 resenärs-XP och 5 restaurang-XP. Ett avslutat pass kostar fyra speltimmar och 20 energi. Rekordet använder befintliga `Kök · Rom`.

## Grafik för nästa steg

Prototypen använder tillfälliga CSS-illustrationer och befintliga gäster från `assets/customersParis.webp`. Endast **ett nytt bildark** behövs när mekaniken är godkänd.

`assets/kitchen/pizzeria.webp` · 2048 × 2048 px · sRGB · WebP med förlustfri alfa. Origo i övre vänstra hörnet. Inga mellanrum mellan celler. Kolumnerna läses från vänster.

| Y i pixlar | Cellmått | Motiv i ordning |
|---|---|---|
| 0–1023 | 2048 × 1024 | Ogenomskinlig romersk trattoria, mörkgrön bakvägg upptill, varm träbänk i mitten, rödvit duk nedtill. Inga fasta spelobjekt. |
| 1024–1279 | 8 × 256 × 256 | Sex fyllda skålar, rå deg, rund träbräda |
| 1280–1535 | 8 × 256 × 256 | Sex utbredda pålägg utan deg, gyllene kant, brända fläckar |
| 1536–2047 | 4 × 512 × 512 | Tom tegelugn, tänd ugn, het ugn med glöd, avfallskorg |

Båda sexgrupperna följer samma ordning som hyllan i spelet. Tomatsås, mozzarella, basilika, skivad champinjon, skinka och svarta oliver. Visa råvarorna uppifrån. Håll påläggen synliga tillsammans genom att förskjuta bitarna mellan lagren.

Alla celler under bakgrunden har transparent omgivning, även runt mjuka skuggor. Lämna minst 12 px fri kant i små celler och 24 px i stora. Centrera deg och pizzalager vid (128, 128). Degdiameter 232 px, pålägg inom 198 px, gräddad kant mellan dessa diametrar. Brädan skalas separat. Ugnarna har samma frontperspektiv och identisk mörk öppning med plats för en pizza med diameter 280 px centrerad vid (256, 264). Ingen inbakad pizza, text, kund eller statusindikator.

Rita bakgrund, bräda eller ugn, deg, pålägg i hyllordning, gräddad kant och eventuella brännmärken. Lägg rök, gäster, beställningar, skålar och status ovanpå. Dragna objekt ligger överst. Anpassa bakgrunden med beskärning i ytterkanterna och behåll proportionerna på alla interaktiva objekt.

## Kontroll

`tests/kitchen.py` provar recept, parallell tillagning, ångra, upptagen ugn, servering, bränd pizza, tålamod, träffytor och ersättning. Kontrollera även på fysisk iPhone hur lätt det är att se ugnen under fingret och att hinna växla mellan tre beställningar.
