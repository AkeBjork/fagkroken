---
tittel: Trill to terninger
niva: middels
rekkefolge: 2
---

Lag et program som triller to terninger helt til summen blir 10, 11 eller 12.

a) Skriv ut hvert kast.

b) Skriv til slutt ut hvor mange kast som trengtes.

### JavaScript

Et tilfeldig terningkast fra 1 til 6: `Math.floor(Math.random() * 6) + 1`

### Python

Et tilfeldig terningkast fra 1 til 6: skriv `import random as rd` øverst, og bruk `rd.randint(1, 6)`.

### Utskrift

Utskriften blir ulik hver gang. Et eksempel:

```text
Kast 1: 2 + 3 = 5
Kast 2: 6 + 1 = 7
Kast 3: 5 + 6 = 11
Det trengtes 3 kast.
```

## Hint

Lag en variabel for summen før løkka, og gi den en verdi som gjør at løkka starter, for eksempel 0.

Betingelsen er «så lenge summen er under 10». Inne i løkka triller du begge terningene, regner ut summen og teller kastet.

## Løsning 1

### JavaScript

```js
// Triller to terninger til summen er minst 10
let diceSum = 0;
let throws = 0;
while (diceSum < 10) {
    let firstDie = Math.floor(Math.random() * 6) + 1;
    let secondDie = Math.floor(Math.random() * 6) + 1;
    diceSum = firstDie + secondDie;
    throws++;
    console.log(`Kast ${throws}: ${firstDie} + ${secondDie} = ${diceSum}`);
}
console.log(`Det trengtes ${throws} kast.`);
```

### Python

```python
# Triller to terninger til summen er minst 10
import random as rd

diceSum = 0
throws = 0
while diceSum < 10:
    firstDie = rd.randint(1, 6)
    secondDie = rd.randint(1, 6)
    diceSum = firstDie + secondDie
    throws += 1
    print(f"Kast {throws}: {firstDie} + {secondDie} = {diceSum}")
print(f"Det trengtes {throws} kast.")
```

Utskriften blir ulik hver gang, fordi terningene er tilfeldige.
