---
tittel: Planlegg en database
niva: grunnleggende
rekkefolge: 1
---

En filmklubb vil lagre filmene de har sett. For hver film trenger de tittelen, årstallet, antall stjerner og om filmen er sett.

a) Hva bør samlingen hete?

b) Hvilke felt trenger hvert dokument, og hvilken datatype passer til hvert felt?

c) Skriv to eksempler på dokumenter som JavaScript-objekter, og skriv ut titlene.

## Hint

Et dokument i Firestore ligner på et objekt: hvert felt har et navn og en verdi.

Spør deg selv for hvert felt: Skal jeg regne med verdien? Har den bare to mulige svar?

## Løsning

Samlingen kan hete `filmer`. Navnet er i flertall, fordi den har mange filmer.

| Felt | Datatype |
|---|---|
| `tittel` | tekst (string) |
| `aar` | tall (number) |
| `stjerner` | tall (number) |
| `sett` | boolsk (boolean) |

```js
// To dokumenter skrevet som objekter
const firstMovie = { tittel: "Flukten", aar: 2019, stjerner: 4, sett: true };
const secondMovie = { tittel: "Nordlys", aar: 2024, stjerner: 0, sett: false };
console.log(firstMovie.tittel);
console.log(secondMovie.tittel);
```

```text
Flukten
Nordlys
```

Årstallet lagres som tall, så filmene kan sorteres etter år.
