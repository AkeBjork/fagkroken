---
tittel: Hvem slipper inn?
niva: grunnleggende
rekkefolge: 1
---

Hvem kan lese dataene med disse reglene?

a) `allow read: if true;`

b) `allow read: if request.auth != null;`

c) `allow read: if request.auth != null && request.auth.uid == uid;`

d) `allow read: if false;`

Hvilken passer til en privat dagbok, og hvilken passer til en åpen nyhetsside?

## Hint

Les det som står etter `if`. Når er det sant?

## Løsning

a) Alle i hele verden.

b) Alle som er logget inn, uansett hvem de er.

c) Bare den brukeren dataene tilhører.

d) Ingen.

En dagbok bør ha c. En nyhetsside kan ha a for lesing, men skriving må være begrenset.
