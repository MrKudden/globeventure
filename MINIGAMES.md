# Globeventure v0.23.8 – Samba Experience

## Kairo · Restaurering av arkeologiska föremål

Flytta skärvorna fritt på arbetsbordet. Tryck på en skärva för att välja den och använd pilarna för att vrida den 90° åt vänster eller höger. Två brottytor fäster när de är grannar i originalet, har samma orientering och ligger tillräckligt nära. Hela föremålet kan byggas på valfri plats och i valfri riktning. En sammanfogad grupp kan flyttas och vridas som en enhet. Sprid ut fördelar om grupperna och behåller alla fogar. Den lilla förlagan visar hela föremålet. Spelet saknar timer och föreslår inga drag.

Varje pass omfattar 4, 6, 9 och 12 fragment. Första omgången börjar med alla skärvor rättvända. Därefter slumpas vinklarna. Varje nivå väljer slumpmässigt bland de minst spelade av sina fem motiv. Från tom samling visas alla 20 på fem hela pass. Antalet per motiv sparas i `s.restorations` när spelaren väljer Fortsätt efter att ha sett det färdiga föremålet. Avbrott ger ingen lön. Fyra lösta föremål ger som tidigare 500 kr och 45 XP. Passet tar fyra timmar och 20 energi och kan slutföras en gång per speldag.

### Integrerad originalgrafik · bygge 2

| Fil | Mått | Transparens | Marginaler |
|---|---|---|---|
| `assets/cairo-restoration.webp` | 2560 × 2048 px, sRGB, förlustfri WebP | Full alfakanal. Helt transparent runt föremålen och i öppningar. | 5 kolumner × 4 rader. Varje ruta är 512 × 512 px. Minst 36 px helt transparent kant på alla fyra sidor i det levererade arket. |
| `assets/restoration-bench.webp` | 1920 × 960 px, sRGB, WebP | Heltäckande, ingen transparens | Arbetsytan använder mitten av linneväven. I liggande läge reserveras 7 % på var sida om dragytan för dekor. |

**Föremålsarket.** Rutorna ligger kant i kant utan extra mellanrum eller yttre marginal. Ruta (kolumn, rad), räknat från noll, börjar på pixel (512 × kolumn, 512 × rad). Varje föremål är centrerat med 440 px som längsta sida. Läs från vänster till höger med översta raden först. Behåll ordningsföljden för befintliga sparfiler.

| Rad | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| 1 | Lotusskål | Oljekrus | Bronspegel | Skarabé | Bevingad solspegel |
| 2 | Rökelsekärl | Papyrusrulle | Halskrage | Kattfigur | Gravstele |
| 3 | Amfora | Ankh | Flodbåt | Falk | Lotusblomma |
| 4 | Kanopkärl | Bevingad solskiva | Ögonamulett | Sistrum | Sfinx |

### Teknik och leveranskontroll

- `cairo-art.js` väljer motiv i originalarket. `relic.css` beskär arbetsbordet proportionellt kring väven och visar en större del av bordet i slutvyn. Båda originalfilerna finns i offline-cachen `globeventure-0238`.
- Spelet behåller varje föremåls största sammanhängande silhuett, inklusive kantutjämning och hål i handtag och ornament. Små fristående pixlar med låg opacitet sorteras bort före fragmentering. Originalfilerna är oförändrade.
- `relic.js` läser alfakanalen, låter fragment växa genom sammanhängande bildyta med varierande brottlinjer och väljer en uppdelning som undviker små skärvor. Gemensamma kanter definierar möjliga fogar. Varje grupp ritas om från originalpixlarna så att de inre skarvarna försvinner. Träffytan utökas med upp till 22 CSS-pixlar runt varje synlig skärva. Synliga pixlar prioriteras vid överlapp.
- `tests/cairo-flows.js` kontrollerar att skärvorna är sammanhängande och jämför pixlar längs fogarna med originalutsnittet efter första och sista sammanfogningen. `tests/cairo.py` provar alla 20 motiv, pekval, dragning, rotation, färdigvy, lön, äldre sparfiler och bildladdning offline.
- Den kvadratiska bildpusselmotorn `restoreArtwork` i `restoration.js` finns kvar för framtida bruk i Paris och används inte längre i Kairo.

## Rio · Samba Experience

Välj Visa rytm för en demonstration, Spela för tidsatta slag eller Egen takt för att följa symbolerna i ordning. Surdo, tamborim och agogô har egna spår, färger och symboler. Matcha symbolens mitt med guldfältet. Vid träff rör sig instrumentet kort om spelaren tillåter animationer. Alla lägen fungerar utan ljud.

### Grafik och offlinefiler

Båda illustrationerna är nyskapade med bildgenerering för spelet. De ligger i `assets/samba/` och ingår tillsammans med ljudfilen och licensen i `globeventure-0238`.

| Fil | Mått | Innehåll |
|---|---|---|
| `school.webp` | 1774 × 887 px | Ogenomskinlig sambaskola. Centrerad beskärning med fri mitt för rytmspåren. |
| `instruments.webp` | 1536 × 512 px | Transparent bildark med tre rutor på 512 × 512 px. Från vänster surdo, tamborim och agogô. |

### Inspelningar och licens

Åtta enkelslag från [BananaDrum, version 4ebc855](https://github.com/mooseling/BananaDrum/tree/4ebc85525a5bacd3cf5065e1691e0225c480b31c/packages/bananadrum-webapp/www/sounds) används enligt [projektets MIT-licens](https://github.com/mooseling/BananaDrum/blob/4ebc85525a5bacd3cf5065e1691e0225c480b31c/LICENSE), © 2022 James Stevenson. Kommersiell distribution tillåts med bevarad upphovsrätts- och licenstext. Distribuera [LICENSE.txt](assets/samba/LICENSE.txt) med ljudet. Licensuppgiften gäller projektet. Inga separata CC0-deklarationer har hittats för filerna.

Slagen har trimmats, nivåjusterats och tonats ut i `assets/samba/bateria.wav` (mono, 32 kHz, PCM 16 bitar). Tiderna nedan är start och längd i millisekunder.

| Källa | Start | Längd |
|---|---:|---:|
| Low_Surdo_Accent.mp3 | 0 | 1420 |
| Tamborim_Accent.mp3 | 1440 | 475 |
| Agogo_High.mp3 | 1935 | 1050 |
| Mid_Surdo_Muted.mp3 | 3005 | 320 |
| Caixa_Ghost.mp3 | 3345 | 220 |
| Caixa_Accent.mp3 | 3585 | 410 |
| Chocalho_Ghost.mp3 | 4015 | 290 |
| Chocalho_Accent.mp3 | 4325 | 375 |

### Samspel och timing

`samba.js` avkodar ljudfilen en gång vid introduktionen i spelets befintliga ljudkontext. Ett eget tvåtaktskomp med dämpad surdo, caixa och chocalho följer åtta underdelningar per spelpuls. Kompet lämnar plats för spelarens slag. Visa rytm spelar även spelarens stämma. Egen takt spelar bara spelarens slag. Musikreglaget styr kompet och effektreglaget styr instrumenten.

Web Audio schemalägger kompet 200 ms framåt med uppdateringar var 35:e ms. När webbläsaren erbjuder en aktuell tidsstämpel för ljudutgången används den för att synka med bilden. Spelarens slag startar direkt. Vid utebliven avkodning fortsätter de visuella signalerna utan syntetiskt ersättningsljud.

| Omgång | Slag | Puls i ms | Tolerans i ms |
|---|---:|---:|---:|
| 1 | 4 | 1 100 | ±460 |
| 2 | 5 | 1 000 | ±425 |
| 3 | 6 | 910 | ±390 |
| 4 | 7 | 830 | ±355 |
| 5 | 8 | 760 | ±330 |

Första slaget når mittlinjen efter 2,6 sekunder. Samma monotona klocka driver rörelse, ljudanrop och bedömning. Mönstren genereras lokalt och jämförs med föregående betalda pass i `s.rioPatterns`. Från tredje omgången tillkommer ett tredje instrument och möjliga vilopulser.

En klar tidsatt omgång ger 5 kr per grupp om fyra träffar i följd. Serien börjar om varje omgång. Grundlön och felfrihetsbonus är oförändrade. Ett perfekt pass ger 630 kr i takt respektive 600 kr i egen takt. Vid betalning sparas längsta klarade serie i takt och minsta genomsnittliga absoluta tidsavvikelse för en klarad omgång i `s.records.rioCombo` och `s.records.rioTimingMs`. Äldre sparfiler behöver ingen konvertering.

## Isateljén · Kiruna

Fem nivåer med tolv handritade motiv vardera. Varje pass väljer ett motiv per nivå i stigande ordning. Spelaren får ett slumpat motiv bland dem som slutförts minst antal gånger på nivån. Efter tolv hela pass utan avbrott har alla 60 visats. En ofärdig form räknas inte.

Rutnäten i `ice-collection.js` går från 5 × 5 till 12 × 12 och omfattar både höga och breda block. Jämför med förlagan och tryck bort is. Förstora ger 64 px per ruta. Dra med ett finger för att flytta blocket. Gul ram på förlagan visar utsnittet. Översikt visar hela blocket igen. Ångra återställer senaste biten och Granska prövar hela formen. Ingen klocka eller ledtråd styr nästa hugg.

### Resedagboken · Isskulpturer

När en godkänd skulptur visas sparas den i den aktiva sparfilens `iceCollection`. Varje motiv har antal färdigställanden, antal felfria och högsta precision. Precision är andelen nödvändiga hugg av nödvändiga hugg plus felhugg, avrundad nedåt till heltal i procent. Ångrade felhugg räknas. Samlingen visar miniatyrer per nivå, antal unika motiv och felfria resultat. Äldre sparfiler börjar med tom samling och behåller tidigare yrkesrekord. Testläget använder sin separata sparfil.

Ett färdigt motiv ger 100 kr och 10 XP i Kultur. Kvalitetsbonusen börjar på 20 kr per motiv. Varje hugg i is som ska vara kvar minskar bonusen med 5 kr, som lägst till noll, även efter ångra. Att ångra ett korrekt hugg kostar inget. Totalt 500–600 kr för hela passet. Avbrutna pass betalas inte. Gränsen ett pass per speldag gäller i ordinarie spel.

### Originalgrafik

| Fil | Mått | Transparens | Motiv |
|---|---|---|---|
| `assets/ice-studio.webp` | 1920 × 960 px | Nej, heltäckande WebP | Blåskymning i en välvd ateljé av is i Jukkasjärvi. Kallt sidoljus, diskreta isväggar vid kanterna, mörk lugn mitt och lågt ispodium i nederkant. Inga figurer, verktyg, skulpturer, texter eller rutnät. |

Originalbilden används i arbetsvyn och slutvyn med proportionell beskärning kring podiet, cirka 83 % från överkanten. Bilden ingår i offline-cachen. Motiven, frosten, reflektionerna, isflisorna och de polerade konturerna ritas i SVG och CSS. Separata bilder per nivå behövs inte. Inga nya sorteringsbilder behövs.

## Gemensam sortering

Alla tre pass pågår i 45 sekunder. I Stockholm och London ökar hastigheten linjärt från 0,34 till 0,58 bandbredder per sekund och grundintervallet minskar linjärt från 750 till 400 ms. Tokyo behåller 0,19 + 0,43 × t^1,35 bandbredder per sekund och 1 250 − 880 × t ms där t är andelen av passet som gått. Alla tre har kvar slumpvariation på ±15 procent kring grundintervallet. Nästa föremål släpps först när det finns plats för hela träffytan. De sista 1,2 sekunderna används till föremål som redan är i rörelse. Skärmstorlek, slump och omförsök påverkar antalet. Gamla rekord och kombobonus finns kvar.

### Lönegranskning

Beräknad lön per felfritt pass inklusive prestationsbonus och 5 kr per fem rätt i följd.

| Rätt | Stockholm och London | Tokyo |
|---|---:|---:|
| 10 | 310 kr | 360 kr |
| 38 | 1 035 kr | 1 085 kr |
| 58 | 1 555 kr | 1 605 kr |

Alla tre banden ger 25 kr och 5 XP per rätt. Tokyo ger 100 kr extra för sex rätt från start utan fel eller miss. Stockholm och London ger 50 kr extra vid minst tio rätt utan felsortering.

## London och Tokyo

Båda passen använder `runConveyor` och delar vy i `sorting-collection.js` och `sorting-collection.css`. Reglerna visas före start. Under passet visas bara etiketter, fack, resultat och kort återkoppling. Färg behövs inte för att avgöra rätt fack. Ett avslutat pass kostar fyra timmar och 20 energi med ordinarie hungerregler. Ett avbrott ger ingen lön och förbrukar inget pass.

- **London** – 45 sekunder med paket märkta LDN (London), UK (övriga Storbritannien) eller INT (utland). Samma koder står på behållarna. Rätt paket ger 25 kr och 5 XP i Industri. Minst tio rätt utan felsortering ger 50 kr extra. Det gamla rekordet ligger kvar i `records.parcel`.
- **Tokyo** – Fortlöpande väskflöde i 45 sekunder, ett pass per speldag. Jämför både stad och kod. Två fack delar stad och två delar kod. Väskor med ”Kod saknas” eller ”Stad saknas” går alltid till Manuell kontroll. Vid första felsläppet återkommer samma väska. Efter två fel eller en miss försvinner väskan. Varje rätt ger 25 kr och 5 XP i Industri. De sex första väskorna rätt utan fel eller miss ger 100 kr extra. Samma dagsnyckel och `records.Bagagesortering` som förut.
- **Kombobonus** – 5 kr läggs till ordinarie lön för varje femtal rätt i följd. Fel eller miss bryter serien. De nya rekorden `parcelCombo` och `BagagesorteringCombo` i `records` läses som noll i äldre sparfiler.

## Integrerad originalgrafik · bygge 2

Alla 14 WebP-filer från Sorting_Collection_assets.zip ligger under `assets/sorting/` och ingår i `globeventure-0238`. Stockholms transportband och sorteringsmotor återanvänds utan ytterligare ändringar för grafiken.

| Filer | Pixlar | Transparens |
|---|---|---|
| london-terminal.webp, tokyo-terminal.webp | 1920 × 640 | Nej |
| parcel.webp, parcel-2.webp, parcel-3.webp | 360 × 200 | Ja |
| suitcase.webp, suitcase-2.webp, suitcase-3.webp | 360 × 200 | Ja |
| postal-bin.webp, postal-bin-2.webp, postal-bin-3.webp | 560 × 280 | Ja |
| baggage-bin.webp, baggage-bin-2.webp, baggage-bin-3.webp | 560 × 280 | Ja |

Varje nytt föremål får en av tre lika sannolika bilder oberoende av destination. Samma bild följer med vid drag och omförsök. Burarnas och vagnarnas ordning blandas inför varje pass. Tokyo har fyra fack så en vagnsvariant återanvänds. Färgerna är nedtonade och textskyltarna täcker dekorativa symboler. Hela facket tar emot släpp.

Terminalvyerna beskär bakgrunden proportionellt. Föremål och behållare skalas med bibehållna proportioner. Paketets kod ligger på framsidan och väskans två rader ligger bredvid väskan. Texten är HTML även när en uppgift saknas. Inga ytterligare grafikfiler behövs.

## Inventering av övriga minispel

| Stad | Bedömning |
|---|---|
| Stockholm | Fisksortering använder redan motorn. Godkänd på fysisk iPhone. |
| Paris | Bageriet kan få ett separat leveransmoment med färdiga påsar till rätt kund. Behåll recept, kundkö och konstrestaurering. |
| Kairo | Basaren är en kandidat för sortering av färdigpackade order efter ordernummer. Behåll varuräkningen och restaureringspusslet. |
| Sydney | Fodersortering efter djurens faktakort kan bli en egen övning. Behåll djurens skötsel och strandbevakning. |
| Rom och Tokyo | Pizza och sushi kräver flera ingredienser och beställningar. Behåll nuvarande spel. |
| Bangkok | Kransarnas mönster och kanalernas vägval kräver andra regler. |
| New York | Ruttplanering och scenljus behöver egna kontroller. |
| Rio | Rytm och lastplanering bygger på timing respektive vikt och kapacitet. |
| Kiruna | Malmtransporter liknar sortering men växlar och kapacitet är centrala. Behåll gruvan och isskulpteringen. |

Ingen ytterligare direkt konvertering rekommenderas. För ett framtida fruktpass fungerar den befintliga typen av fria flöden utan nya motorregler.

## Stockholm · Hamnen

Mats visar fiskarna och reglerna före start. Dra till en låda med samma siluett. Hela lådan tar emot fisken. Ett avbrutet drag eller släpp utanför lådorna återför fisken till bandet. Fiskar som är kvar när tiden går ut räknas som missade.

Varje rätt ger 25 kr, 5 XP och 5 poäng i Industri. Minst tio rätt utan felsortering ger 50 kr extra även om fiskar missats. Var femte rätt i följd ger dessutom 5 kr. Missar och fel bryter serien. Passet kostar fyra timmar och 20 energi med ordinarie hungerregler. Avbrutna pass ger ingen utdelning. Det tidigare rekordet ligger kvar i `records.fish`. Saknas `records.fishCombo` visas noll tills första passet är klart.

## Återanvändning

`sorting-engine.js` driver tid, rörelse, pekare, träffytor och serier. Ge `runConveyor` en rot med ett element med `data-belt` och lådor med `data-bin` som matchar varje typs `id`. Varje typ har även en `label`. `renderItem` ger föremålets HTML. `onChange` uppdaterar vyn och `onFinish` tar emot slutresultatet. Returvärdet är en funktion som avbryter passet. Hastighet, intervall och längd kan anpassas. Ge nästa aktivitet egna bilder, regler och stilar enligt `stockholm-fish.js` och `stockholm-fish.css`. Med sequence återanvänds följden tills tiden går ut. attempts styr antal försök per föremål.

## Fisksortering 2.0 · integrerad grafik

Samtliga sju original från `Fish_Sorting_assets.zip` ligger i `assets/sorting/` och ingår i offline-cache `globeventure-0238`. Stockholms ankomstbild och övriga städer är oförändrade.

| Fil | Pixlar | Transparens | Användning |
|---|---|---|---|
| stockholm-harbour.webp | 1920 × 640 | Nej | Hamnvy samt träbryggan bakom lådorna |
| belt.webp | 128 × 256 | Nej | Upprepad bandyta som följer fiskarnas rörelse |
| belt-full.webp | 1500 × 220 | Ja | Fast ram och hjul |
| salmon.webp | 320 × 160 | Ja | Lax |
| cod.webp | 320 × 160 | Ja | Torsk |
| herring.webp | 320 × 160 | Ja | Sill |
| crate.webp | 560 × 280 | Ja | Trälåda med separat namnskylt i HTML |

Den korta bandbilden ensam ger för täta hjul. Den långa skulle flytta ramen tillsammans med fisken om hela bilden animerades. Därför använder spelet två lager med en gemensam hastighet för bandyta och fiskar. Vid reducerad rörelse stannar texturen och lådornas animationer uteblir. Fiskarna fortsätter röra sig.

Fiskbilder med namn visas före start. Under passet har lådorna bara artnamn. Samma neutrala markering visas över varje låda oavsett fisk. Först efter släpp sjunker rätt låda till kort eller skakar fel låda lätt. Hela lådan är träffyta. Fiskens träffhöjd är minst 48 CSS-pixlar. Hastighetskurva, speltid, komboregler och ersättning är oförändrade.

## Kommande etapper

- **Tokyo** – Behåll synliga sushibeställningar och möjlighet att ångra.
- **Kiruna** – Kontrollera originalbakgrunden i både arbetsvyn och slutvyn före publicering.

## Tester

Kör med ENGINE=chromium eller ENGINE=webkit. För tests/developer.py väljs motorn med första argumentet. tests/balance.py simulerar hela bandpass och mäter antal ankomster, takt, samtidiga föremål och överlapp. Alla 60 motiv kontrolleras för unika former, sammanhängande is, rotation, felhugg, ångra, resultatvy och sparade rekord. tests/kiruna.py provar hela arbetspasset. CI testar även äldre versioners sparfiler och testlägets isolering. WebKit använder muspekare för drag samt syntetiska pekhändelser för nypzoom. Chromium använder pekhändelser via CDP.

Kör `python tests/sorting.py` från projektroten med Playwright, Chromium och Git-historik för b30270e. Testet laddar en sparfil från v0.22, använder pekhändelser och spelar ett helt pass i realtid. Kör även `python tests/atlas.py` och `python tests/characters.py` för regressioner.

### Resultat för Fisksortering 2.0

- Chromium med simulerad pekskärm klarade avbrutet drag, fel låda, avbrutet pass och tio rätt i följd. Ett helt pass gav förväntade 310 kr och 50 XP, uppdaterad karriär och sparade rekord. Alla sju WebP-filer avkodades offline.
- Bandet gick från cirka 0,154 bandbredder per sekund vid start till 0,256 med sex sekunder kvar. Ökningen följde den befintliga kurvan.
- Kontroll av layout vid 568 × 320, 844 × 390, 932 × 430, 390 × 844 och 1440 × 900. Visuell granskning omfattade även extra brett format vid 932 × 320.
- Atlasens regressionstest klarade 110 resvägar, 234 priser, sparuppgradering och offlinebokning.
- Fisksortering 2.0 har därefter godkänts av spelaren på fysisk iPhone.

### Testresultat v0.23.2

- `python tests/collection.py` – sparfil från e276c0b, pekstyrning, London 45 s och 310 kr för tio rätt, bevarat högre rekord, Tokyo 705 kr för sex rätt, båda ofullständiga etiketterna, avbrott och sex skärmstorlekar.
- `python tests/tokyo.py` – äldre sparfiler, omförsök, dagsgräns, sushi, arbete, resor, offline-cache och återupptaget spel.
- `python tests/sorting.py` – godkänt fiskpass med hastighetsökning, pekstyrning, lön, rekord och samtliga sju bilder offline.
- `python tests/atlas.py` – 110 resvägar, 234 priser, kartlägen, bokning och offlineuppgradering.

Testat i Chromium med simulerad pekskärm. Visuell kontroll med originalbilder vid 568 × 320, 844 × 390 och 1440 × 900. Prov på fysisk iPhone återstår för London och Tokyo.

Bygge 2 verifierades med tests/collection.py, tests/tokyo.py och tests/sorting.py. Alla 14 bilder avkodades offline med rätt mått och alla tolv frilagda motiv hade helt transparenta ytterkanter. Pektestet kontrollerade att dragbilden behöll vald variant. Vid 3 000 slumpval per arbetsplats förekom samtliga tre varianter.
