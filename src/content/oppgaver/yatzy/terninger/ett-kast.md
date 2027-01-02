---
tittel: Fem kast i konsollen
niva: grunnleggende
rekkefolge: 1
---

Øv på logikken uten nettside først.

a) Lag en funksjon som returnerer en liste med fem terningkast.

b) Skriv ut listen og summen.

c) Lag en funksjon som teller hvor mange seksere det er i en liste. Test den med `[6, 2, 6, 1, 3]`.

## Hint

Bruk `push` i en løkke som går fem ganger.

## Løsning

```js
// Kaster fem terninger og teller seksere
function throwFive() {
    let diceValues = [];
    for (let i = 0; i < 5; i++) {
        diceValues.push(Math.floor(Math.random() * 6) + 1);
    }
    return diceValues;
}

function countSixes(diceValues) {
    let count = 0;
    for (let diceValue of diceValues) {
        if (diceValue === 6) {
            count++;
        }
    }
    return count;
}

console.log(throwFive());
console.log(countSixes([6, 2, 6, 1, 3]));
```
