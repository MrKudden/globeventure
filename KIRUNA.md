# Globeventure v0.20.0 – Kiruna

Grenen `dev/kiruna-v0.20` bygger på `main` vid `9d8ed63`. Kiruna går att välja som startstad och som resmål. De tio ordinarie städerna ger tillsammans 10/10 i passet. Kiruna får en separat bonusstämpel på sida sex. Spelet går att fortsätta efter 10/10. Äldre sparfiler behåller samma lagringsnyckel. Fälten `anneQuest` och `viktorQuest` tillkommer först när uppdragen klaras.

## Sju originalbilder

Leverera WebP i mappen `assets/`. Följ resedagbokens illustrerade stil och lämna plats runt ansikten och händer. Använd olika huvudvinklar, kroppsställningar och uttryck. Inga inritade knappar, markörer eller logotyper. Endast stämpeln behöver text.

| Fil | Bredd × höjd i pixlar | Motiv |
|---|---:|---|
| `kiruna.webp` | 1400 × 788 | Snötäckt vinterlandskap i blå skymning, gröna norrskensband över fjällen och varma fönster i staden. Sned fågelvy med platserna nedan. Ljus och kontrast även i mobilstorlek. |
| `arrivalKiruna.webp` | 1400 × 788 | Utsikt från en snöig perrong med ankommande nattåg, belysta vagnsfönster, gruvbergets ljus och norrsken. |
| `stampKiruna.webp` | 420 × 280 | Liggande rektangulär passstämpel i Stockholms blå färg `#32689a`. Dubbel ram med lätt rundade hörn, fjällkontur, böljande norrsken och en gruvlave. Tydlig text KIRUNA och SVERIGE. Ljus pappersbakgrund och marginal runt ramen. |
| `lennartBergstrom.webp` | 292 × 480 | Erfaren gruvarbetare i varseljacka och hjälm med lampa. Allvarlig och jordnära, stadig hållning, huvudet lätt sänkt, blick mot betraktaren. Kontrollrum bakom honom. |
| `elinLundqvist.webp` | 292 × 480 | Isskulptör i vänsterprofil med koncentrerad blick på en genomlyst ismodell. Lutar sig fram över arbetsbordet med en skiss i handen. |
| `anneKiruna.webp` | 292 × 480 | Ánne leder en kulturvandring i dagens Kiruna. Vänd i trekvartsprofil mot en deltagare, lyssnande uttryck, en hand på en ortnamnskarta. Praktiska vinterkläder. Utgå från hennes arbete och personlighet. Undvik stereotypa attribut. |
| `viktorNilsson.webp` | 292 × 480 | Entusiastisk fotograf med kamera på stativ. Vänder sig över axeln, tittar upp med ett överraskat leende, grönt norrskensljus på kinden. |

## Stadskartans komposition

Kartan är schematisk och inkluderar utflyktsmål utanför tätorten. Siffrorna anger ungefärliga mittpunkter i procent från vänster och uppifrån. Håll motiven åtskilda och lämna luft för spelikoner.

| Ikon | Platser och mittpunkter |
|---|---|
| 0 · Sevärdhet | Kirunagruvan med terrasser och gruvlave (14,54), ICEHOTEL vid Torne älv (84,30), röda träkyrkan (33,38), Kristallens runda vita fasad och klocktorn (51,48), Esrange med paraboler (65,14), Abisko med Lapporten och norrsken (12,15) |
| 1 · Arbete | Malmvagnar vid växel (18,79), isateljé med skulptur och isblock (89,56) |
| 2 · Uppdrag | Ánnes informationsskylt vid gångväg (34,63), Viktors utsiktsplats med stativ (37,14) |
| 3 · Mat | Fjällköket med upplyst entré (54,76), Norrskensfiket med uteservering i snön (69,43) |
| 4 · Boende | Vandrarhem med varmt upplysta sovrumsfönster (72,69) |
| 6 · Resa | Resecentrum med perrong och nattåg (88,84) |

## Spel och testning

- De tio resvägarna fungerar i båda riktningarna. Nattåget Stockholm–Kiruna via Boden har sittplats och liggplats med olika pris och energiåtgång. Restider, priser och byten är spelvärden.
- Gruvarbetare ger erfarenhet i Industri och isskulptör i Kultur. Fem nivåer per pass. Gruvans förenklade växlar och tonvärden är övningsexempel. I isateljén visar blått vilken is som behövs. Ett felhugg går att ångra. Ledtråd och ångra är kostnadsfria.
- Ánnes skyltgranskning och Viktors fototur ger vardera 350 kr och 70 XP vid minst två rätt av tre. Stadsquizet finns hos Ánne.
- Kör `python tests/kiruna.py` från projektroten med Playwright, Chromium och Git-historik. Kör även motsvarande test för rio, newyork, sydney, bangkok, tokyo och cairo.

## Inför bildintegrationen

Utvecklingsversionen använder en rullbar platslista och en blå vektorstämpel. De sju filerna begärs först när de är tillgängliga. Kontrollera avkodning och mått, aktivera `kirunaArtReady`, byt listläget till kartlayout som i Rio och anpassa koordinaterna efter bilden. Lägg till filerna i `sw.js`, uppdatera cacheversion och anpassa testerna för kartan och stämpeln. Kontrollera alla markörer, porträtt, ankomst och pass både online och offline på mobil och dator innan publicering på main.
