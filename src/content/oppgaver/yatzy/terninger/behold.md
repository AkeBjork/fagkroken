---
tittel: Kast bare noen av terningene
niva: middels
rekkefolge: 2
---

Du har to lister: verdiene `[6, 2, 6, 1, 3]` og hvilke som holdes, `[true, false, true, false, false]`.

a) Lag en funksjon som kaster på nytt bare de terningene som ikke holdes.

b) Hvordan kan du sjekke at de holdte verdiene er uendret?

## Hint

De to listene hører sammen. Bruk samme indeks i begge.

## Løsning

```js
// Kaster bare terningene som ikke holdes
function throwAgain(diceValues, held) {
    for (let i = 0; i < diceValues.length; i++) {
        if (!held[i]) {
            diceValues[i] = Math.floor(Math.random() * 6) + 1;
        }
    }
}

let diceValues = [6, 2, 6, 1, 3];
throwAgain(diceValues, [true, false, true, false, false]);
console.log(diceValues[0], diceValues[2]);
```

```text
6 6
```

b) Skriv ut plassene som holdes. De skal alltid være 6 og 6, uansett hvor mange ganger du kjører programmet.
