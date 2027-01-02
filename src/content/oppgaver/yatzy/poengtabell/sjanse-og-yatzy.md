---
tittel: Sjanse og yatzy
niva: grunnleggende
rekkefolge: 1
---

a) Lag en funksjon som gir poengene for sjanse, altså summen av terningene.

b) Lag en funksjon som gir 50 poeng hvis alle terningene er like, og ellers 0.

c) Test begge med `[3, 3, 3, 3, 3]` og `[1, 2, 3, 4, 6]`.

## Hint

Alle er like hvis hver terning er lik den første.

## Løsning

```js
// Regner ut poeng for sjanse og yatzy
function getChance(diceValues) {
    let total = 0;
    for (let diceValue of diceValues) {
        total += diceValue;
    }
    return total;
}

function getYatzy(diceValues) {
    for (let diceValue of diceValues) {
        if (diceValue !== diceValues[0]) {
            return 0;
        }
    }
    return 50;
}

console.log(getChance([3, 3, 3, 3, 3]), getYatzy([3, 3, 3, 3, 3]));
console.log(getChance([1, 2, 3, 4, 6]), getYatzy([1, 2, 3, 4, 6]));
```

```text
15 50
16 0
```
