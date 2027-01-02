---
tittel: To som jobber sammen
niva: middels
rekkefolge: 2
---

Person A og B lager et spill i samme repo. Begge jobber direkte i hovedversjonen. På fredag virker ingenting, og ingen vet hvem som endret hva.

a) Hva har gått galt?

b) Beskriv en bedre arbeidsmåte i fem steg.

c) Skriv to gode commit-meldinger for «ballen spretter nå i veggen» og «rettet at poengene ikke ble nullstilt».

## Hint

Tenk på grener, små commits og at den andre ser på koden.

## Løsning

a) Endringene er blandet sammen uten at noen har testet eller lest dem. Mangler det gode meldinger, er det også vanskelig å finne feilen.

b) Hent det siste (pull). Lag en gren for én oppgave. Gjør små commits og test underveis. Send grenen til GitHub og lag en pull request. Den andre leser og tester før dere slår sammen.

c) For eksempel «La ballen sprette i veggen» og «Nullstill poengene når spillet starter på nytt».
