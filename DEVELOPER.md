# Globeventure v0.23.4 – Developer Test Mode

Öppna Inställningar under en resa och välj Testläge. Bekräfta med Starta testläge. Du kan också öppna spelets adress med `?test=1` utan att starta eller läsa en ordinarie resa. Testläget visas i sidtiteln och på inställningsknappen.

## Sparfiler och verktyg

- Ordinarie spel använder `globeventure-v01`. Testresan använder `globeventure-test-v01`. Läget väljs för varje sida innan spelet läser en sparfil. Flikar kan ha olika lägen. Byte laddar om sidan, vilket också stoppar pågående timers. Omladdning i testläget öppnar testsparfilen igen.
- Med Testverktyg i inställningarna fyller du på 10 000 kr, energi eller mättnad. Direktresor kostar ingenting och ändrar inte klockan. En ny stad ger sin stämpel i testpasset. Direktresor skapar ingen betald biljett.
- Välj ett minispel i aktuell stad. Direktstart fyller energi och mättnad och nollställer dagens jobbmarkeringar i testsparfilen så att även intervjustyrda spel kan provas flera gånger. Tre svårighetsgrader för restaurering i Paris finns i menyn. Vanliga kartknappar använder ordinarie regler.
- Lämna testläget återgår till huvudmenyn. Fortsätt resan öppnar den ordinarie sparfilen. Ljud och reducerad rörelse är som tidigare webbläsarinställningar som delas mellan resor.

## Bildladdning och cache

Kartan får bara ny bildadress när den faktiskt ändras. Service workern förbereder cache 0234 och bevarar tidigare cacheversioner för redan öppna flikar. Äldre resurser används som reserv först när aktuell cache och nätverk inte kan leverera. Navigation använder nätverket först och den installerade startsidan offline, även med testparametern. Bilder läses i första hand från aktuell cache. Om webbläsaren nekar åtkomst försöker spelet hämta dem via nätet. Offline kräver att installationen slutförts och att webbläsaren behållit webbplatsdata.

## Kontroll på iPhone

Kör både Safari och hemskärmsappen. Låt installationen bli klar online. Res genom samtliga städer, öppna porträtt och pass och upprepa arbetspass. Växla till en annan app och tillbaka. Kontrollera därefter omladdning offline, rotering och att kartan finns kvar efter varje pass. Lämna testläget och kontrollera ordinarie saldo och reshistorik. WebKit i Playwright testar inte iOS minneshantering eller när systemet rensar lagring.

Automatiska tester körs från projektroten med Python, Playwright och installerade webbläsare. Kör `python tests/developer.py webkit` och `python tests/developer.py chromium`. Övriga tester använder Git-historik för äldre sparfiler och körs separat i GitHub Actions.
