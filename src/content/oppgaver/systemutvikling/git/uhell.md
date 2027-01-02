---
tittel: Et uhell med et passord
niva: utfordring
rekkefolge: 3
---

En utvikler skriver passordet til databasen rett i koden og laster den opp i et offentlig repo. En time senere ser utvikleren feilen, sletter linjen og laster opp på nytt.

a) Hvorfor er problemet ikke løst?

b) Hva bør gjøres med en gang, og i hvilken rekkefølge?

c) Hvordan kunne det vært unngått?

## Hint

Hva er hele poenget med versjonskontroll?

## Løsning

a) Passordet ligger fortsatt i historikken, og alle kan lese den. Det finnes også programmer som leter etter passord i offentlige repoer hele tiden, så det kan være kopiert allerede.

b) Først byttes passordet, så det gamle ikke virker. Så sjekkes det om noen har brukt databasen. Til slutt kan passordet fjernes fra historikken, men det er ikke nok alene.

c) Hemmeligheter legges i en egen fil som står i `.gitignore`, og koden leser dem derfra. Det hjelper også å se gjennom endringene før hver commit og å ha repoet privat så lenge det ikke skal deles.
