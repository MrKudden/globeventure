# Globeventure v0.25.0 · Kitchen Collection

Programmeringsversion på `dev/kitchen-collection-v0.25.0`. Låt versionen ligga kvar på grenen tills originalbilderna har integrerats och testats. Två nya WebP-ark behövs. De är inte med i denna version. Paris använder redan spelets bakverksbilder. Övriga kök använder tillfälliga symboler på utvecklingsgrenen.

## Hitta passen

Välj **Kökspass** hos respektive värd. De tidigare alternativen finns kvar i samma ordning. I Inställningar → Testläge → Kökspass finns sex direktknappar. De byter stad, fyller på energi och mättnad och öppnar receptbladet. Bara dagens spärr för det valda köket tas bort från testsparfilen.

| Stad | Ingång på kartan | Arbetsplats | Karriär |
|---|---|---|---|
| Paris | Lucien Moreau | Bageriet | Bageri |
| Rom | Trattoria Roma | Pizzerian | Restaurang |
| Tokyo | Kenjis sushikök | Sushibaren | Restaurang |
| Bangkok | Nirans gatukök | Gatuköket | Restaurang |
| New York | Isabellas deli | Isabellas diner | Restaurang |
| Rio | Strandkiosken i Rio | Strandrestaurangen | Restaurang |

## Spelregler

Varje kök har sex namngivna beställningar. Receptbladet visar förenklade spelrecept. Under passet visas bara kundernas beställningsnamn, tålamod och spelarens egna val. En guldmarkerad kund har en egen bricka. Växla kund utan att tömma brickan. Tryck på samma vara igen för att ta bort den. Varje vara används högst en gång. Ordningen saknar betydelse. Fel servering kostar 1,5 sekunders tålamod och brickan kan korrigeras.

Passet pågår i 60 aktiva sekunder. Tid i en dold flik räknas inte. Högst en, två respektive tre beställningar är öppna under de tre 20-sekundersperioderna. Tålamodet minskar linjärt från 18 till 9,5 sekunder för nytillkomna kunder och tiden mellan nya kunder från 4,2 till 1,7 sekunder. En tom kö fylls direkt. Korta beställningar prioriteras i början. Urvalet blandas om för varje pass. Samma rätt visas inte två gånger i följd eller hos två samtidiga kunder.

Varje korrekt servering ger **50 kr, 5 resenärs-XP och 5 karriär-XP**. Ett avslutat pass kostar fyra speltimmar och 20 energi med spelets vanliga hungerregler. Ett kökspass per spelstad och speldag. Avbrutna pass ger ingen utbetalning och registreras inte. Ett avslutat pass sparar högsta antal serverade kunder i en egen post, exempelvis `s.records['Kök · Rom']`. Äldre rekord och tidigare spels dagsspärrar används inte för de nya passen. Ingen konvertering av sparfiler krävs.

## Originalgrafik – leverera två filer i assets/kitchen/

### 1. rooms.webp · 3072 × 2304 px

Ogenomskinlig sRGB, 2 kolumner × 3 rader, exakt **1536 × 768 px per scen**. Inga mellanrum, skiljelinjer, texter, symboler, människor, kundkort eller inritade knappar. Som i spelets stadsbilder, illustrerat med mjuka penseldrag och varm belysning. Visa miljöerna från personalens sida av disken. Använd samma perspektiv i alla sex scener.

| Rad | Vänster, x 0–1535 | Höger, x 1536–3071 |
|---|---|---|
| 1 · y 0–767 | Paris, ljust bageri med brödhyllor, koppar och mässing | Rom, murad pizzaugn, terrakotta och basilika |
| 2 · y 768–1535 | Tokyo, ljus träbar, indigo och keramik | Bangkok, gatukök med wok, markis och lyktor |
| 3 · y 1536–2303 | New York, diner med rött läder, krom och kakel | Rio, öppen strandservering med palmer, hav och turkosmålat trä |

Låt arbetsbänken gå tvärs över varje cell. Håll de översta 25 procenten och de nedersta 30 procenten lugna för kundkort och varuknappar. Lämna mitten fri för spelets serveringsbricka. Lägg igenkännbara miljödetaljer på sidorna. Undvik cirklar eller motiv som kräver ett exakt bildförhållande nära kanterna.

### 2. food.webp · 1536 × 1280 px

Transparent sRGB WebP med alfa, **6 kolumner × 5 rader**, exakt **256 × 256 px per lager**. Vänsterkant för kolumn 1–6 är 0, 256, 512, 768, 1024 och 1280 px. Överkant för rad 1–5 är 0, 256, 512, 768 och 1024 px. Inga mellanrum. Håll minst 12 px helt transparent marginal runt varje cell. Ingen bakgrund, färgplatta, text, tallrik, ram eller slagskugga utanför maten.

| Rad | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Rom | Pizzabotten med tomatsås | Mozzarellabitar | Basilikablad | Champinjonskivor | Skinkbitar | Olivringar |
| Tokyo | Oval risbädd | Smalt noriband | Laxskiva | Gurkstavar | Avokadoskivor | Räka |
| Bangkok | Jasminris | Risnudlar | Strimlat ägg | Kycklingbitar | Räkor | Limeklyfta |
| New York | Delat hamburgerbröd | Grillad burgare | Ostskiva | Salladsblad | Tomatskivor | Bacon |
| Rio | Öppen tapiokakaka | Riven ost | Strimlad kyckling | Bananskivor | Kokosflingor | Honungsstråk |

**Passning och lagerordning.** Varje cell används både i varuknappen och som ett lager i den sammansatta rätten. Placera därför ingredienserna i förhållande till samma tänkta mittpunkt (128, 128). Ändra inte skala eller kameravinkel inom en rad. Spelet lägger valda lager från vänster till höger i tabellen oavsett tryckordning. Transparenta delar måste släppa igenom tidigare lager.

- Rom och Rio ses ovanifrån. Basens diameter är cirka 220 px. Sprid tillbehören över olika delar av basen så att även kombinerade tillbehör syns.
- Tokyo ses snett ovanifrån. Ris i mitten, nori längs kanten, lax eller räka till vänster och grönsaker till höger.
- Bangkok har två alternativa baser på samma plats. Placera ägg i överkant, protein i mitten och lime nere till höger.
- New York ses från sidan. Placera underbrödet längst ned och överbrödet ovanför fyllningen i samma cell. Lämna y 65–200 fri för lager 2–6. Fördela fyllningen nedifrån och upp. Låt ost, sallad och tomat sticka ut åt olika håll.

Paris återanvänder `assets/pastriesParis.webp` (810 × 100 px) via `pastryIconParis` med index 0, 1, 2, 3, 5 och 8. Bakverken står bredvid varandra. Varken kundporträtt, separata färdigrätter, tallrikar, knappar eller ytterligare bilder behövs.

## Integration och slutkontroll

1. Kontrollera båda arkens mått, cellkanter, färgrymd och alfa. Lägg filerna på ovanstående sökvägar. Sätt `artwork` i `kitchen.js` till `true`. Behåll ordningen i `kitchen-data.js`.
2. Lägg till båda filerna i `FILES` i `sw.js` och uppdatera cacheversionen. Inga referenser till saknade bilder hämtas i programmeringsversionen.
3. Kontrollera alla 36 kombinationer, även i omvänd tryckordning. Vid aktiverade lager används varuknapparna för borttagning. Anpassa testet som trycker direkt på en fristående symbol för att använda motsvarande varuknapp när lagren är aktiva.
4. Kontrollera kontrast, beskärning, tydliga lager, skärmutskärningar och träffytor på fysisk iPhone i båda liggande riktningarna. Speltesta tempo, receptminne och lönebalans innan publicering.

`kitchen.js` innehåller passmodellen, gränssnittet och utbetalningen. `kitchen-data.js` definierar namn och recept med nollbaserade ingrediensindex. `kitchen.css` gäller bara köksvyer. Kör `tests/kitchen.py` och `tests/smoke.py` med Playwright och `ENGINE=chromium` respektive `ENGINE=webkit`.
