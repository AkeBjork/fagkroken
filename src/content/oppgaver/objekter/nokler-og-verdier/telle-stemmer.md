---
tittel: Tell stemmene
niva: middels
rekkefolge: 2
---

En klasse stemmer over hva de skal gjøre på tur. Stemmene er `["bading", "ski", "bading", "kino", "bading", "ski"]`.

a) Lag et tomt objekt. Gå gjennom stemmene, og tell hvor mange hvert forslag får.

b) Skriv ut resultatet for hvert forslag.

c) Hvorfor må du bruke hakeparenteser her?

## Hint

Finnes forslaget allerede i objektet, øker du tallet med 1. Ellers starter du på 1.

## Løsning

```js
// Teller stemmer med et objekt
const votes = ["bading", "ski", "bading", "kino", "bading", "ski"];
const counts = {};
for (let i = 0; i < votes.length; i++) {
    const vote = votes[i];
    if (vote in counts) {
        counts[vote] += 1;
    } else {
        counts[vote] = 1;
    }
}
for (let option in counts) {
    console.log(`${option}: ${counts[option]}`);
}
```

```text
bading: 3
ski: 2
kino: 1
```

Nøkkelen ligger i en variabel. `counts.vote` ville brukt den samme nøkkelen, `vote`, hver gang.
