---
tittel: Hus
niva: utfordring
rekkefolge: 2
---

Hus er tre like og to like, for eksempel 4, 4, 4, 2, 2. Poengene er summen av terningene.

a) Lag en funksjon som gir poengene for hus, eller 0.

b) Test med `[4, 4, 2, 4, 2]`, `[4, 4, 4, 4, 2]` og `[5, 5, 1, 2, 3]`.

c) Hvorfor er ikke fire like og én annen et hus?

## Hint

Tell verdiene først. I et hus finnes både tallet 3 og tallet 2 i tellelisten.

## Løsning

```js
// Et hus har tre av en verdi og to av en annen
function getFullHouse(diceValues) {
    let counts = [0, 0, 0, 0, 0, 0];
    let total = 0;
    for (let diceValue of diceValues) {
        counts[diceValue - 1]++;
        total += diceValue;
    }
    if (counts.includes(3) && counts.includes(2)) {
        return total;
    }
    return 0;
}

console.log(getFullHouse([4, 4, 2, 4, 2]));
console.log(getFullHouse([4, 4, 4, 4, 2]));
console.log(getFullHouse([5, 5, 1, 2, 3]));
```

```text
16
0
0
```

c) Da er tellelisten 4 og 1. Det er ikke to ulike grupper med tre og to.
