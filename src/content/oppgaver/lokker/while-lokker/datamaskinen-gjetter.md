---
tittel: Datamaskinen gjetter tallet
niva: utfordring
rekkefolge: 3
---

I et gjettespill tenker noen på et tall fra 1 til 100. Her er det datamaskinen som skal gjette, og den skal bruke så få forsøk som mulig.

Den smarte måten er å gjette midt mellom det laveste og det høyeste tallet som fortsatt er mulig. Er gjetningen for lav, kan alle tallene til og med gjetningen strykes. Er den for høy, strykes alle fra og med gjetningen.

a) Lagre det hemmelige tallet i `secretNumber`. Prøv med 71.

b) Lag en `while`-løkke som gjetter til datamaskinen finner tallet. Skriv ut hver gjetning og om den var for lav, for høy eller riktig.

c) Skriv til slutt ut hvor mange forsøk som trengtes.

Utskriften med 71:

```text
Gjetter 50: for lavt
Gjetter 75: for høyt
Gjetter 62: for lavt
Gjetter 68: for lavt
Gjetter 71: riktig!
Fant tallet på 5 forsøk.
```

Prøv andre tall også. Datamaskinen skal aldri trenge mer enn 7 forsøk.

## Hint

Du trenger variablene `lowest` og `highest` for området som fortsatt er mulig, og `guess` for gjetningen. Gi `guess` en verdi før løkka som ikke kan være riktig, for eksempel 0.

Løkka går så lenge gjetningen ikke er lik det hemmelige tallet.

For lav: `lowest` blir gjetningen + 1. For høy: `highest` blir gjetningen - 1.

### JavaScript

Midten uten desimaler: `Math.floor((lowest + highest) / 2)`

### Python

Midten uten desimaler: `(lowest + highest) // 2`

## Løsning 1

### JavaScript

```js
// Datamaskinen gjetter et tall fra 1 til 100
let secretNumber = 71;
let lowest = 1;
let highest = 100;
let guess = 0;
let attempts = 0;

while (guess !== secretNumber) {
    guess = Math.floor((lowest + highest) / 2);
    attempts++;
    if (guess < secretNumber) {
        console.log(`Gjetter ${guess}: for lavt`);
        lowest = guess + 1;
    } else if (guess > secretNumber) {
        console.log(`Gjetter ${guess}: for høyt`);
        highest = guess - 1;
    } else {
        console.log(`Gjetter ${guess}: riktig!`);
    }
}
console.log(`Fant tallet på ${attempts} forsøk.`);
```

### Python

```python
# Datamaskinen gjetter et tall fra 1 til 100
secretNumber = 71
lowest = 1
highest = 100
guess = 0
attempts = 0

while guess != secretNumber:
    guess = (lowest + highest) // 2
    attempts += 1
    if guess < secretNumber:
        print(f"Gjetter {guess}: for lavt")
        lowest = guess + 1
    elif guess > secretNumber:
        print(f"Gjetter {guess}: for høyt")
        highest = guess - 1
    else:
        print(f"Gjetter {guess}: riktig!")
print(f"Fant tallet på {attempts} forsøk.")
```

### Utskrift

```text
Gjetter 50: for lavt
Gjetter 75: for høyt
Gjetter 62: for lavt
Gjetter 68: for lavt
Gjetter 71: riktig!
Fant tallet på 5 forsøk.
```

Hver gjetning halverer området som er igjen. Derfor holder 7 forsøk for 100 tall: 100, 50, 25, 13, 7, 4, 2, 1. Denne måten å søke på heter binærsøk, og den kommer igjen under algoritmer.
