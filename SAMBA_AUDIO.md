# Rio v0.23.8 · Inspelningar och distributionsrätt

**Avvakta med sammanslagning och vidare distribution av bateria.wav.** Källfilerna finns redan på utvecklingsgrenen. Ett utkast till pull request begränsar inte åtkomsten till den grenen.

## Vad underlaget visar

James Stevenson lade till de åtta MP3-filerna i [BananaDrum den 12 februari 2023](https://github.com/mooseling/BananaDrum/commit/f2212f65bd3289edbf9fd42b558acdec63b6cfa6). [MIT-licensen](https://github.com/mooseling/BananaDrum/blob/4ebc85525a5bacd3cf5065e1691e0225c480b31c/LICENSE) fanns redan då. Den lokala [licenstexten](assets/samba/LICENSE.txt) är byteidentisk med originalet. MIT medger bearbetning, kommersiell användning och vidare distribution av det material som omfattas om copyrightmeddelandet och licenstexten följer med.

Licensen nämner programvara och tillhörande dokumentation. Den anger inte särskilt ljudinspelningarna. I källträdet, filhistoriken och MP3-taggarna hittades varken separat ljudlicens, uppgift om inspelare och musiker eller underlag som visar att uppladdaren får licensiera inspelningarna. Avsaknad av undantag talar för gemensam licens men styrker inte rättighetskedjan. Inget belägg för CC0 hittades för dessa åtta filer.

Begär skriftlig bekräftelse från rättighetshavaren som omfattar framföranden och inspelningar, bearbetning samt kommersiell distribution i spelet och som publikt nedladdningsbara filer. Alternativt kan ljuden ersättas och Rio testas på nytt.

## Kontroll per ljud

Alla åtta lokala original matchar Git-objekten i [ljudmappen](https://github.com/mooseling/BananaDrum/tree/4ebc85525a5bacd3cf5065e1691e0225c480b31c/packages/bananadrum-webapp/www/sounds). [MINIGAMES.md](MINIGAMES.md) anger bearbetning och position i ljudfilen. SHA-256 för `assets/samba/bateria.wav` är `d6248b1484b34324192d26c03e36498a452d2a24aeee4a965ed89dd95d86c5ea`.

| BananaDrum | Git-objekt | CC0-kandidat för motsvarande roll |
|---|---|---|
| Low_Surdo_Accent.mp3 | `2322ba69681d651173cedef7891b8ec4328a3125` | [BDrumNewhit_v6_rr1_Sum.wav](https://github.com/sgossner/VSCO-2-CE/blob/52ceb8232052f43e60090dbdccc6eff7d0252ac2/Percussion/BDrumNewhit_v6_rr1_Sum.wav) |
| Tamborim_Accent.mp3 | `375d97ac7f5b0250c4dfc52234c3165711f14f0b` | [Quinto-HitN_v3_rr1_Sum.wav](https://github.com/sgossner/VSCO-2-CE/blob/52ceb8232052f43e60090dbdccc6eff7d0252ac2/Percussion/Quinto-HitN_v3_rr1_Sum.wav) |
| Agogo_High.mp3 | `dddaf778b93c4779a1b33a4a378587bcb1a563a2` | [Cowbell1_Hit_v3_rr1_Sum.wav](https://github.com/sgossner/VSCO-2-CE/blob/52ceb8232052f43e60090dbdccc6eff7d0252ac2/Percussion/Cowbell1_Hit_v3_rr1_Sum.wav) |
| Mid_Surdo_Muted.mp3 | `c80caf9e804f0107a47928199a1498cecd00165a` | [BDrumNewhit_v2_rr1_Sum.wav](https://github.com/sgossner/VSCO-2-CE/blob/52ceb8232052f43e60090dbdccc6eff7d0252ac2/Percussion/BDrumNewhit_v2_rr1_Sum.wav) |
| Caixa_Ghost.mp3 | `a61458f1599f0e8c1f5da61de6f6fd99d9bfb1d8` | [Snare2-HitSN_v1_rr1_Sum.wav](https://github.com/sgossner/VSCO-2-CE/blob/52ceb8232052f43e60090dbdccc6eff7d0252ac2/Percussion/Snare2-HitSN_v1_rr1_Sum.wav) |
| Caixa_Accent.mp3 | `1f70062a2d4a7420ae27dcaf90422b7a36f48631` | [Snare2-HitSN_v7_rr1_Sum.wav](https://github.com/sgossner/VSCO-2-CE/blob/52ceb8232052f43e60090dbdccc6eff7d0252ac2/Percussion/Snare2-HitSN_v7_rr1_Sum.wav) |
| Chocalho_Ghost.mp3 | `ad9e9544e57ab323d9f437a1b0d5403f800ffab5` | [Tamb1-Shake_v1_rr1_Sum.wav](https://github.com/sgossner/VSCO-2-CE/blob/52ceb8232052f43e60090dbdccc6eff7d0252ac2/Percussion/Tamb1-Shake_v1_rr1_Sum.wav) |
| Chocalho_Accent.mp3 | `11f6434be262d00acf22b8f22d42bdbf26e86a7a` | [Tamb1-Shake_v1_rr2_Sum.wav](https://github.com/sgossner/VSCO-2-CE/blob/52ceb8232052f43e60090dbdccc6eff7d0252ac2/Percussion/Tamb1-Shake_v1_rr2_Sum.wav) |

## Alternativens villkor

Versilian Studios, VSCO 2 Community Edition, har en uttrycklig [CC0 1.0-licens](https://github.com/sgossner/VSCO-2-CE/blob/52ceb8232052f43e60090dbdccc6eff7d0252ac2/LICENSE). [Utgivarens anvisningar](https://github.com/sgossner/VSCO-2-CE/blob/52ceb8232052f43e60090dbdccc6eff7d0252ac2/Readme.txt) tillåter valfri användning av själva samplingarna, inklusive kommersiell användning. CC0 medger bearbetning och vidare distribution utan krav på kreditering. Respektera gärna önskemålen om erkännande och att undvika direktförsäljning av samplingarna. [Inspelningar](https://github.com/sgossner/VSCO-2-CE/blob/52ceb8232052f43e60090dbdccc6eff7d0252ac2/README.md) av Sam Gossner och Simon Dalzell, redigering av Elan Hickler.

Filnamn och licens har kontrollerats. Alternativen har inte installerats eller provlyssnats. Bastrumma, quinto, koskälla, virvel och tamburin är klangliga alternativ. De är inte verifierade inspelningar av de specifika brasilianska instrumenten. De två tamburinslagen är variationer och skulle behöva nivåanpassas för svagt respektive betonat slag.
