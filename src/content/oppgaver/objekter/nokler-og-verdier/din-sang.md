---
tittel: En sang som objekt
niva: grunnleggende
rekkefolge: 1
---

a) Lag et objekt for en sang med tittel, artist og antall sekunder.

b) Skriv ut «Regnvær av Kvartetten».

c) Sangen blir 15 sekunder lengre. Endre verdien, og skriv ut den nye lengden.

d) Legg til en nøkkel som forteller om sangen er en favoritt.

## Hint

En verdi leses med `song.title`. Den kan endres med `+=` når den er et tall.

## Løsning

```js
// Opplysninger om en sang
const song = {
    title: "Regnvær",
    artist: "Kvartetten",
    seconds: 185
};
console.log(song.title + " av " + song.artist);
song.seconds += 15;
console.log(song.seconds);
song.isFavorite = true;
console.log(song.isFavorite);
```

```text
Regnvær av Kvartetten
200
true
```
