---
tittel: Data eller kode?
niva: grunnleggende
rekkefolge: 1
---

Blir teksten fra brukeren lest som data eller kjørt som kode?

a) Et program viser navnet brukeren skrev, med `textContent` eller `print()`.

b) En kalkulator bruker `eval()` på det brukeren skriver.

c) En nettside viser kommentarer med `innerHTML`.

d) Et program gjør om svaret til et tall med `Number()` eller `int()`.

Hvilke av dem må endres?

## Hint

Spør deg selv: Hva skjer hvis brukeren skriver en tagg eller en kodelinje?

## Løsning

a) Data. Teksten blir bare vist.

b) Kode. `eval()` kjører alt brukeren skriver.

c) Kode. Nettleseren tolker kommentaren som HTML.

d) Data. Resultatet er et tall eller en feil.

b og c må endres. Bruk tall og lovlige regnetegn i b, og `textContent` i c.
