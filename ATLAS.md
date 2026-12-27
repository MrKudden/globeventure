# The World Atlas · Globeventure v0.21.0

Atlasen öppnas från Resa eller resemarkören i varje stad. Dra, nyp med två fingrar, använd mushjulet eller tryck på en grupp. När kartan har tangentbordsfokus fungerar piltangenter, plus, minus och Home. Globen visar hela världen. Hitta stad ger direkt tillgång till alla destinationer oavsett zoomnivå.

**Min resa** läser tidigare bokningar från `s.trips`. Samma sträcka i båda riktningarna får en gemensam linje. Antalet avser alla resor. **Reseförbindelser** visar tillgängliga destinationer från den aktuella staden. Bågarna är geografiska storcirkelbågar mellan städernas koordinater. De visar förbindelser, inte exakta spår, vägar, flygkorridorer eller mellanlandningar. Vid datumgränsen delas linjen vid kartkanten.

## Kartunderlag och licens

- [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) Admin 0, skala 1:50 miljoner, public domain. Vektorerna är generaliserade för översiktskartor. Gränser återges enligt källversionen och kan avvika från dagens förhållanden.
- [world-atlas 2.0.2](https://github.com/topojson/world-atlas) distribuerar Natural Earth 4.1.0 som TopoJSON. Filen `countries-50m.json` innehåller kustlinjer och länder. TopoJSON Client läser geometrin. D3 Geo projicerar den med Natural Earth I. Licenstexterna för world-atlas och D3 Geo finns nedan.
- `assets/earth.js` innehåller vektorbanor för kust, nationsgränser och gradnät. `assets/sea21.webp` och `assets/land21.webp` är egenproducerade texturer med stiliserade bergsstråk. Färg och skuggning utgör inga uppmätta höjddata.
- Allt levereras lokalt via `globeventure-0210`. Inga externa anrop behövs när spelet har cachats.

## Underhåll

Kör från projektroten för att återskapa filerna. Node, Python och biblioteken nedan behövs bara vid ombyggnad.

```sh
npm install --no-save --package-lock=false world-atlas@2.0.2 topojson-client@3.1.0 d3-geo@3.1.2
node scripts/atlas-map.mjs
python -m pip install numpy scipy Pillow
python scripts/atlas-wash.py
```

Städerna i `destinations` anges i passordning med stadens sparnyckel, longitud och latitud i decimalgrader. Lägg till land, stadsinnehåll, ankomstbild, kortuppgifter och giltiga resealternativ för en ny destination. Markörer, gruppering och etiketter beräknas vid visning. Ingen stad finns inritad i kartunderlaget. Stockholm använder sin stadskarta i kortet eftersom det saknas en särskild ankomstbild.

`travelOptions` i game.js behåller priser och spelvärden. Atlasens visningsläge sparas bara i minnet. Animationer följer spelets kartinställning och enhetens inställning för minskad rörelse.

## Testning

Kör `python tests/atlas.py` med Playwright, Chromium och Git-historik inklusive `04a8240`. Testet läser den äldre versionens faktiska erbjudanden för alla stadspar och jämför dem med de nya före bokning. Det provar även pekgester, översikt, gruppering, de tre lägena, destinationskort, sparfil, animation, saldo och offlinebokning. Regressionstesterna finns i tests för Kiruna, Rio, New York, Sydney, Bangkok, Tokyo och Kairo.

## Licenstexter

### world-atlas

```
Copyright 2013-2019 Michael Bostock

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.

```

### D3 Geo

```
Copyright 2010-2026 Mike Bostock

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.

This license applies to GeographicLib, versions 1.12 and later.

Copyright 2008-2012 Charles Karney

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.  IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```
