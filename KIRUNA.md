# Globeventure v0.20.1 – Kiruna

Grenen `dev/kiruna-v0.20` bygger på `main` vid `9d8ed63`. Kiruna går att välja som startstad och som resmål. De tio ordinarie städerna ger tillsammans 10/10 i passet. Kiruna får en separat bonusstämpel på sida sex. Spelet går att fortsätta efter 10/10. Äldre sparfiler behåller samma lagringsnyckel. Fälten `anneQuest` och `viktorQuest` tillkommer först när uppdragen klaras.

## Sju originalbilder

De sju WebP-filerna i `assets/` är identiska med originalen i `Kiruna_assets.zip`. Alla ingår i offline-cachen `globeventure-0201`.

| Fil | Bredd × höjd i pixlar | Motiv |
|---|---:|---|
| `kiruna.webp` | 1400 × 788 | Vinterlandskap i blå skymning, norrsken, snö och varma fönster. |
| `arrivalKiruna.webp` | 1400 × 788 | En resenär blickar ut över staden, kyrkan och gruvan under norrskenet. |
| `stampKiruna.webp` | 420 × 280 | Blå rektangulär Kirunastämpel med norrsken, fjäll, gruva, kyrka och stadshus. |
| `lennartBergstrom.webp` | 292 × 480 | Gruvarbetare med hjälm, armarna i kors och blicken åt sidan. |
| `elinLundqvist.webp` | 292 × 480 | Isskulptör i profil med verktyget mot isen. |
| `anneKiruna.webp` | 292 × 480 | Ánne samtalar med en deltagare utomhus. |
| `viktorNilsson.webp` | 292 × 480 | Fotografen granskar kameran under norrskenet. |

## Stadskartans komposition

Kartan är schematisk och inkluderar utflyktsmål utanför tätorten. Siffrorna anger markörernas mittpunkter i procent från vänster och uppifrån.

| Ikon | Platser och mittpunkter |
|---|---|
| 0 · Sevärdhet | Kirunagruvan med terrasser och gruvlave (11,43), ICEHOTEL vid Torne älv (88,22), röda träkyrkan (36,42), Kristallens runda vita fasad och klocktorn (58,36), Esrange med paraboler (59,15), Abisko med Lapporten och norrsken (14,14) |
| 1 · Arbete | Malmvagnar vid växel (13,80), isateljé med skulptur och isblock (91,55) |
| 2 · Uppdrag | Ánnes informationsskylt vid gångväg (32,62), Viktors utsiktsplats med stativ (35,16) |
| 3 · Mat | Fjällköket med upplyst entré (39,81), Norrskensfiket med uteservering i snön (70,55) |
| 4 · Boende | Vandrarhem med varmt upplysta sovrumsfönster (63,77) |
| 7 · Resa | Resecentrum med perrong och nattåg (87,81) |

## Spel och testning

- De tio resvägarna fungerar i båda riktningarna. Nattåget Stockholm–Kiruna via Boden har sittplats och liggplats med olika pris och energiåtgång. Restider, priser och byten är spelvärden.
- Gruvarbetare ger erfarenhet i Industri och isskulptör i Kultur. Fem nivåer per pass. Gruvans förenklade växlar och tonvärden är övningsexempel. I isateljén visar blått vilken is som behövs. Ett felhugg går att ångra. Ångra återställer biten men felhugget påverkar fortfarande precision och bonus. Resedagbokens flik Isskulpturer samlar 60 motiv. Se MINIGAMES.md för rotation och rekord.
- Ánnes skyltgranskning och Viktors fototur ger vardera 350 kr och 70 XP vid minst två rätt av tre. Stadsquizet finns hos Ánne.
- Kör `python tests/kiruna.py` från projektroten med Playwright, Chromium och Git-historik. Kör även motsvarande test för rio, newyork, sydney, bangkok, tokyo och cairo.

## Kontroller inför publicering

Kirunatestet laddar sparfiler från v0.19.1 och v0.20.0, kontrollerar att bonusen hålls utanför ordinarie mål och provar båda nattågsvalen. Det öppnar alla markörer, läser in porträtt, stämpel och ankomstbild samt kontrollerar minispelen och de lokala bildfilerna offline. Det tar även skärmbilder av alla elva städer i mobil- och datorformat.
