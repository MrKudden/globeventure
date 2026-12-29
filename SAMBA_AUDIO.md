# Rio v0.23.8 · CC0-ljud

Alla åtta inspelningarna i `assets/samba/bateria-cc0.wav` kommer från VSCO 2 Community Edition. Det tidigare BananaDrum-paketet ingår inte i den aktuella versionen. Dess distribution har inte kunnat klareras. Äldre Git-committar innehåller fortfarande det paketet.

## Källa och rättigheter

Versilian Studios, VSCO 2 Community Edition, har en uttrycklig [CC0 1.0-licens](https://github.com/sgossner/VSCO-2-CE/blob/52ceb8232052f43e60090dbdccc6eff7d0252ac2/LICENSE). [Utgivarens anvisningar](https://github.com/sgossner/VSCO-2-CE/blob/52ceb8232052f43e60090dbdccc6eff7d0252ac2/Readme.txt) tillåter valfri användning av själva samplingarna, inklusive kommersiell användning. CC0 medger bearbetning och vidare distribution utan krav på kreditering. Respektera gärna önskemålen om erkännande och att undvika direktförsäljning av samplingarna. [Inspelningar](https://github.com/sgossner/VSCO-2-CE/blob/52ceb8232052f43e60090dbdccc6eff7d0252ac2/README.md) av Sam Gossner och Simon Dalzell, redigering av Elan Hickler.

[Licenstext i spelet](assets/samba/LICENSE.txt) · [VSCO Community Edition](https://vis.versilstudios.net/vsco-community.html)

## Mix

Varje original har verifierats mot Git-objektet i den länkade versionen. Filen innehåller mono PCM 16 bitar vid 32 kHz. Start och längd anges i ms. Gain är en linjär faktor före spelarens egna volymreglage. Spåren har kvar sina ursprungliga namn och illustrationer. Ljuden är akustiska ersättare för instrumentens roller.

| Roll | Källfil | Start | Längd | Gain |
|---|---|---:|---:|---:|
| Surdo · bastrumma | [BDrumNewhit_v6_rr1_Sum.wav](https://github.com/sgossner/VSCO-2-CE/blob/52ceb8232052f43e60090dbdccc6eff7d0252ac2/Percussion/BDrumNewhit_v6_rr1_Sum.wav) | 0 | 530 | 0.78 |
| Tamborim · quinto | [Quinto-HitN_v3_rr1_Sum.wav](https://github.com/sgossner/VSCO-2-CE/blob/52ceb8232052f43e60090dbdccc6eff7d0252ac2/Percussion/Quinto-HitN_v3_rr1_Sum.wav) | 1440 | 360 | 0.53 |
| Agogô · koskälla | [Cowbell1_Hit_v3_rr1_Sum.wav](https://github.com/sgossner/VSCO-2-CE/blob/52ceb8232052f43e60090dbdccc6eff7d0252ac2/Percussion/Cowbell1_Hit_v3_rr1_Sum.wav) | 1935 | 260 | 0.66 |
| Dämpad bastrumma | [BDrumNewhit_v2_rr1_Sum.wav](https://github.com/sgossner/VSCO-2-CE/blob/52ceb8232052f43e60090dbdccc6eff7d0252ac2/Percussion/BDrumNewhit_v2_rr1_Sum.wav) | 3005 | 235 | 0.33 |
| Svag virvel | [Snare2-HitSN_v1_rr1_Sum.wav](https://github.com/sgossner/VSCO-2-CE/blob/52ceb8232052f43e60090dbdccc6eff7d0252ac2/Percussion/Snare2-HitSN_v1_rr1_Sum.wav) | 3345 | 135 | 0.13 |
| Betonad virvel | [Snare2-HitSN_v7_rr1_Sum.wav](https://github.com/sgossner/VSCO-2-CE/blob/52ceb8232052f43e60090dbdccc6eff7d0252ac2/Percussion/Snare2-HitSN_v7_rr1_Sum.wav) | 3585 | 190 | 0.245 |
| Svag tamburin | [Tamb1-Shake_v1_rr1_Sum.wav](https://github.com/sgossner/VSCO-2-CE/blob/52ceb8232052f43e60090dbdccc6eff7d0252ac2/Percussion/Tamb1-Shake_v1_rr1_Sum.wav) | 4015 | 170 | 0.105 |
| Betonad tamburin | [Tamb1-Shake_v1_rr2_Sum.wav](https://github.com/sgossner/VSCO-2-CE/blob/52ceb8232052f43e60090dbdccc6eff7d0252ac2/Percussion/Tamb1-Shake_v1_rr2_Sum.wav) | 4325 | 210 | 0.165 |

Tamburinens upptakter har kortats med 109 respektive 47 ms. Ett högpassfilter per slag minskar lågfrekvent brus. Anslagen har en kort intoning och varje klang tonas ut över andra halvan av sitt klipp. Topparna normaliserades till 84 % före individuell nivåjustering. Ingen tonhöjdsändring. Pauser mellan klippen bevarar startpositionerna och spelas inte upp.

SHA-256 för ljudpaketet är `f884b997931742446963693e0532990de4bdda36cbdbef77b2a1e573e6e36aff`.

`tests/samba_audio.py` renderar demonstrationen med alla åtta klipp vid fem tempon med full kanalvolym och kontrollerar anslag, slutnivå och digital toppnivå. `tests/rio.py` kontrollerar bland annat realtidssynk, pekslag, tyst läge och offlineuppspelning. Lyssning på fysisk iPhone återstår.
