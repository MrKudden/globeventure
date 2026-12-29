# Globeventure v0.24.2 · Sound Details

## Ljudkällor

De nio källklippen har uttrycklig [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) i källarkivens register. CC0 tillåter bearbetning och kommersiell distribution utan krav på kreditering. Upphovspersonerna anges för spårbarhet. Källfilerna hämtades från versionslåsta GitHub-arkiv och verifierades mot Git-objekten. Licenskolumnen länkar till respektive arkivs uppgifter om ljudet. Projektens programvarulicenser har inte använts som stöd för ljudrättigheter.

| Original | Upphovsperson | Hämtad kopia | Licens | Användning |
|---|---|---|---|---|
| [bookFlip2.ogg](https://kenney.nl/assets/rpg-audio) | Kenney | [pickup_paper.mp3](https://github.com/4ismael1/LUN-game/blob/82089674bc112638d8032b4a6f42916f05f7a1a6/public/assets/audio/pickup_paper.mp3) | [CC0](https://github.com/4ismael1/LUN-game/blob/82089674bc112638d8032b4a6f42916f05f7a1a6/asset-credits/audio.md) | Passblad, stämpel och uppdrag |
| [impactWood_heavy_000.ogg](https://kenney.nl/assets/impact-sounds) | Kenney | [slam_wood.mp3](https://github.com/4ismael1/LUN-game/blob/82089674bc112638d8032b4a6f42916f05f7a1a6/public/assets/audio/slam_wood.mp3) | [CC0](https://github.com/4ismael1/LUN-game/blob/82089674bc112638d8032b4a6f42916f05f7a1a6/asset-credits/audio.md) | Stämpel |
| [switch_002.ogg](https://kenney.nl/assets/interface-sounds) | Kenney | [switch_click.mp3](https://github.com/4ismael1/LUN-game/blob/82089674bc112638d8032b4a6f42916f05f7a1a6/public/assets/audio/switch_click.mp3) | [CC0](https://github.com/4ismael1/LUN-game/blob/82089674bc112638d8032b4a6f42916f05f7a1a6/asset-credits/audio.md) | Knapp och rätt svar |
| [handbell.wav](https://freesound.org/s/352242/) | dikt | [bell_small.mp3](https://github.com/4ismael1/LUN-game/blob/82089674bc112638d8032b4a6f42916f05f7a1a6/public/assets/audio/bell_small.mp3) | [CC0](https://github.com/4ismael1/LUN-game/blob/82089674bc112638d8032b4a6f42916f05f7a1a6/asset-credits/audio.md) | Nivå och uppdrag |
| [footstep_wood_000.ogg](https://kenney.nl/assets/impact-sounds) | Kenney | [step_wood_1.mp3](https://github.com/4ismael1/LUN-game/blob/82089674bc112638d8032b4a6f42916f05f7a1a6/public/assets/audio/step_wood_1.mp3) | [CC0](https://github.com/4ismael1/LUN-game/blob/82089674bc112638d8032b4a6f42916f05f7a1a6/asset-credits/audio.md) | Fel svar |
| [cloth2.ogg](https://kenney.nl/assets/rpg-audio) | Kenney | [cloth_rustle.mp3](https://github.com/4ismael1/LUN-game/blob/82089674bc112638d8032b4a6f42916f05f7a1a6/public/assets/audio/cloth_rustle.mp3) | [CC0](https://github.com/4ismael1/LUN-game/blob/82089674bc112638d8032b4a6f42916f05f7a1a6/asset-credits/audio.md) | Belöning och resa |
| [doorClose_1.ogg](https://kenney.nl/assets/rpg-audio) | Kenney | [door_close.mp3](https://github.com/4ismael1/LUN-game/blob/82089674bc112638d8032b4a6f42916f05f7a1a6/public/assets/audio/door_close.mp3) | [CC0](https://github.com/4ismael1/LUN-game/blob/82089674bc112638d8032b4a6f42916f05f7a1a6/asset-credits/audio.md) | Resa |
| [coins - in paper bowl 05.wav](https://freesound.org/s/336585/) | Anthousai | [coins.ogg](https://github.com/dgreenheck/tidewater/blob/4811ba48d795197de5621985f404e765c0b7c0ef/public/audio/coins.ogg) | [CC0](https://github.com/dgreenheck/tidewater/blob/4811ba48d795197de5621985f404e765c0b7c0ef/public/audio/CREDITS.md) | Lön, köp och nivå |
| [Foley_TapeMeasure_ClickLock.wav](https://freesound.org/s/523282/) | MrFossy | [bail_click.ogg](https://github.com/dgreenheck/tidewater/blob/4811ba48d795197de5621985f404e765c0b7c0ef/public/audio/bail_click.ogg) | [CC0](https://github.com/dgreenheck/tidewater/blob/4811ba48d795197de5621985f404e765c0b7c0ef/public/audio/CREDITS.md) | Rätt svar |

## Uppspelning

`assets/sfx/details.wav` innehåller 12 korta klipp i mono, PCM 16 bitar vid 32 kHz, totalt 328 620 byte. De är klippta, filtrerade, nivåjusterade och tonade i kanterna. Vissa ljud kombinerar flera inspelningar i en gemensam mix. Enskilda effekter varar 70–815 ms. Startpunkter, längder och relativa volymer finns i `effects.js`. Ljudfilen ingår i `globeventure-0242` och avkodas en gång vid behov i spelets befintliga ljudkontext.

Under 22 ms samlas samtidiga signaler och den mest specifika väljs. Ett sidbyte ersätter därför knappens klick. Resa till en ny stad ger en sekvens med dörr och stämpel. Karriärnivå enligt resedagbokens indelning om 100 yrkes-XP ger ett handklocksljud med mynt i stället för en separat lönesignal. Ökad lön och uppdragsersättning särskiljs via intjänade pengar, saldo och XP inom samma spelomgång. Inga nya sparfält används.

Minispelens separata sorterings- och rundsignaler samt sambans slagverk är kvar. Inga nya syntetiska effekter har lagts till. Soundtrack och musikfiler är oförändrade.

## Volymkontroll för städerna

Tabellen jämför 30 sekunder per stad mot `5b4e2e1`. MP3-klippen avkodades till mono vid 32 kHz, startades samtidigt från början och upprepades till 30 sekunder. Mätningen använder respektive versions bakgrundskoefficienter och den nya versionens dynamikbehandling före volymreglaget. FFmpeg EBU R128 mäter integrerad ljudstyrka och högsta momentana ljudstyrka över 400 ms. Slumpmässiga inslag, panorering, övertoningar och musik ingår inte. Det är en jämförelse av grundmixarna, ingen garanti för identisk upplevelse på alla högtalare.

| Stad | Före LUFS | Efter LUFS | Högsta 400 ms före | Efter |
|---|---:|---:|---:|---:|
| Bangkok | -34.4 | -37.2 | -30.5 | -34.5 |
| Kairo | -32.9 | -37.1 | -29.2 | -35.9 |
| Kiruna | -39.8 | -37.2 | -35.6 | -35.5 |
| London | -35.2 | -37.1 | -31.7 | -34.8 |
| New York | -35.5 | -37.0 | -32.1 | -34.8 |
| Paris | -34.9 | -37.0 | -26.3 | -33.4 |
| Rio | -35.0 | -36.8 | -32.5 | -35.1 |
| Rom | -32.1 | -36.5 | -31.0 | -35.6 |
| Stockholm | -36.1 | -36.0 | -28.3 | -28.6 |
| Sydney | -36.4 | -35.9 | -35.2 | -34.8 |
| Tokyo | -37.2 | -36.8 | -35.3 | -35.6 |

Spridningen minskar från 7,7 till 1,3 LU. I Kairo är marknadens nya faktor 0,14 × 0,94 mot tidigare 0,32. Extra dämpning av höga röster sker bara i Kairo. Sydney har fått något mer hamnvatten och sorl. Varje enskilt omgivningsljud har egen grundnivå och varierar mellan 88 och 110 procent av den nivån. En följsam nivåbegränsning med 8 ms attack, 230 ms återgång och mjuk toppbegränsning appliceras vid avkodning. Se [AMBIENCE.md](AMBIENCE.md) för ursprung och licenser.
