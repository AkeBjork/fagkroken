---
tittel: En skjev modell
niva: middels
rekkefolge: 2
---

En app skal kjenne igjen sykdommer på huden ut fra bilder. Den er trent på 50 000 bilder, og 95 prosent av dem viser lys hud. I testen har den rett i 93 prosent av tilfellene.

a) Hvorfor kan 93 prosent være et villedende tall?

b) Hvem kan bli rammet, og hva kan konsekvensen bli?

c) Foreslå tre ting utviklerne bør gjøre før appen tas i bruk.

## Hint

Hva om modellen bare har rett i halvparten av bildene av mørk hud?

## Løsning

a) Testen har sannsynligvis også mest lys hud. Modellen kan være svært dårlig på mørk hud uten at det synes i gjennomsnittet.

b) Personer med mørk hud. De kan få beskjed om at alt er fint, og komme for sent til legen.

c) Samle inn flere bilder av ulike hudfarger, måle treffsikkerheten for hver gruppe for seg, og fortelle brukerne hva appen er testet på. Appen bør også be folk gå til lege når den er usikker.
