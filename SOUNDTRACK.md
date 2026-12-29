# Globeventure v0.24.0 – Soundtrack & Atmosphere

Spelets utvecklare har skapat samtliga tolv originalkompositioner med **ComfyUI och Stable Audio 3 Medium**. Källan är `Globeventure_Soundtrack_v0240.zip`. Alla MP3-filer är byteidentiska med leveransen. Git-arkivet innehåller inga omkodningar av låtarna.

## Musik och övergångar

- Huvudmenyn, världsatlasen och resevyerna använder `menu.mp3`. När spelaren återgår till stadskartan väljer ljudmotorn musik utifrån den visade staden.
- Vanliga dialoger, sevärdheter, menyer och minispel lämnar det aktiva spåret igång. I sambaspelet tonas bakgrunden ned på 350 ms så att den första pulsen hörs. Låten fortsätter tyst under spelet och tonas upp under två sekunder efteråt. Sambakompet har en egen anslutning till musikreglaget. [Detaljer om slagverksljuden](SAMBA_AUDIO.md).
- `soundtrack.js` avkodar en låt åt gången och tonar mellan städer under två sekunder. Vid nytt val avbryts inaktuell hämtning och resultat från inaktuell avkodning ignoreras. En äldre övertoning klingar ut på 60 ms vid snabba byten.
- De sista två sekunderna i den avkodade bufferten blandas med de första två med en mjuk cosinuskurva. Web Audio fortsätter sedan vid sekund två. Efter första varvet är perioden ungefär 88 eller 118 sekunder. Originalfilerna påverkas inte.
- En användargest startar ljudkontexten. Om Safari kräver en ny gest vid återkomst återupptas ljudet vid nästa tryck. Bakgrundsläge pausar ljudkontexten. De tre reglagen och ljudavstängningen använder befintliga `globeventure-audio`. Ingen ändring av sparformatet.

## Offline och minne

Cachen `globeventure-0240` installerar spelkoden utan MP3-filer. Service workern sparar låten vid första lyckade hämtning. Innan den har tagit över sidan sparar ljudmotorn själv filen i samma cache. En tidigare ohörd stad kan sakna musik offline. Hämtningen försöker då igen efter 15 sekunder. Webbläsaren kan rensa lagrade filer. Avkodat stereoljud vid 44,1 kHz kräver cirka 30–40 MiB per låt under uppspelning. Under en övertoning finns båda spåren i minnet.

## Leverans

Stereo MP3, 128 kbit/s, 44,1 kHz. Enligt leveransen är målnivån −19 LUFS med ett tak på −2 dBTP före kodning. Filerna ligger i `assets/music/`.

| Plats | MP3 | Sekunder | SHA-256 |
|---|---|---:|---|
| Bangkok | `bangkok.mp3` | 120 | `8960daaefdfa343d18269c92a15860d6c0458c1329e3597de47aaed350fb91c2` |
| Kairo | `cairo.mp3` | 120 | `8615c8c232a532849e7ee046b0876bf4741e278ef44e27d209c77f5a53d1fcb1` |
| Kiruna | `kiruna.mp3` | 120 | `1c619c1ce115eca3ad1e9ba8d96773691031deb4b67765626e6301b48700ee17` |
| London | `london.mp3` | 120 | `02b25e7c3b686effe58d48d9c90e200ad9b41a525cad63eec11a3a5a4643df28` |
| Huvudmeny och atlas | `menu.mp3` | 90 | `c706049f0e3ab7a1c7926690a6d38af3f2aefe8ca50b12b444ff55d95b8fd952` |
| New York | `new-york.mp3` | 120 | `56d2112af0066b3ddb7d6b6fedadf988ecbc27575935808cd1eccaee7dd6c3f7` |
| Paris | `paris.mp3` | 120 | `ff23c002e202223fb0e748f60c983cc9c0e5730126ca03c1be232ecdefaeb31c` |
| Rio | `rio.mp3` | 120 | `e30c44bc8b545e6c15f2a5f34e07e89d8510dba86889b931a01d9e1c47bbf3f8` |
| Rom | `rome.mp3` | 120 | `4c85a9a68fc93ac45b3c7d958832170240155c8212fb20bebb2da60eeef50cc1` |
| Stockholm | `stockholm.mp3` | 90 | `7dcbfa791108cf7f03cf1f117987d793f85001b7a00dc7a48c354e5943cc826c` |
| Sydney | `sydney.mp3` | 120 | `4edab00a9c5c526bee9ea7b9abbbe92dbffccb55eb2cff5a7c992ce0e845efdc` |
| Tokyo | `tokyo.mp3` | 120 | `b3228292fb2f7c669b7c209e4dbf8784b802350a8e04d6c52846e9bf0ab358b1` |

## Verifiering

Kör `tests/soundtrack.py`, `tests/rio.py` och `tests/smoke.py` med Playwright och miljövariabeln `ENGINE` satt till `chromium` respektive `webkit`. Kontrollera även med högtalare och hörlurar på fysisk iPhone hur övergångarnas musikaliska frasering upplevs. Automatiska tester kan kontrollera kontinuitet, timing och nivåer men inte ersätta den bedömningen.
