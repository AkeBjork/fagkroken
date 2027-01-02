---
tittel: Svar på spørsmål om prosjektet
niva: middels
rekkefolge: 2
---

Forbered svar på disse spørsmålene:

a) Hvorfor har du lagt tingene i en liste med objekter?

b) Hva skjer i koden fra brukeren velger en kategori, til siden endrer seg?

c) Hvordan har du tenkt på brukere som ikke ser skjermen?

d) Folk skal kunne melde på ting med navn og telefonnummer. Hva må du passe på?

e) Hva er fordelen og ulempen med å lagre tingene i `localStorage` sammenlignet med en database?

## Hint

Bruk fagordene, og pek på et sted i koden din.

## Løsning

Eksempler på gode svar:

a) Da hører navn, kategori og stand sammen. Kommer det en ny ting, legger jeg bare til ett objekt. HTML-en endres ikke.

b) Valget gir hendelsen `change`. Lytteren kaller en funksjon som leser `value`. Funksjonen lager en ny liste med tingene som passer, tømmer listen på siden og lager nye elementer.

c) Jeg bruker riktige tagger, så skjermleseren finner overskrifter og lister. Bildene har `alt`-tekst, feltene har `label`, og alt kan brukes med tastatur.

d) Det er personopplysninger. Jeg må fortelle hva de skal brukes til, bare spørre om det jeg trenger, ikke vise telefonnummer åpent, og slette dem etter byttedagen. Reglene i databasen må hindre at andre leser dem.

e) `localStorage` er enkelt og virker uten nett, men bare i min egen nettleser. Ingen andre ser tingene. I en database ser alle de samme tingene, men da trengs regler for hvem som får lese og endre.
