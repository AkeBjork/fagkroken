---
tittel: Datamaskinen gjetter
niva: utfordring
rekkefolge: 3
---

Nå er det datamaskinen som skal gjette et tall fra 1 til 100, med samme idé som binærsøk.

a) Lag en funksjon som får det hemmelige tallet, og som returnerer hvor mange gjett datamaskinen trenger. La den alltid gjette midt i det som er igjen.

b) Skriv ut antallet for 50, 37 og 100.

c) Gå gjennom alle tallene fra 1 til 100, og finn det høyeste antallet gjett som trengs.

```text
50: 1 gjett
37: 3 gjett
100: 7 gjett
Flest: 7 gjett
```

## Hint

Ha to variabler for den laveste og den høyeste muligheten. Hvert gjett flytter én av dem.

## Løsning

### JavaScript

```js
// Gir antallet gjett når datamaskinen alltid velger midten
function countGuesses(secretNumber) {
    let lowest = 1;
    let highest = 100;
    let attempts = 0;
    while (true) {
        let guess = Math.floor((lowest + highest) / 2);
        attempts++;
        if (guess === secretNumber) {
            return attempts;
        }
        if (guess < secretNumber) {
            lowest = guess + 1;
        } else {
            highest = guess - 1;
        }
    }
}

console.log(`50: ${countGuesses(50)} gjett`);
console.log(`37: ${countGuesses(37)} gjett`);
console.log(`100: ${countGuesses(100)} gjett`);

let most = 0;
for (let i = 1; i <= 100; i++) {
    if (countGuesses(i) > most) {
        most = countGuesses(i);
    }
}
console.log(`Flest: ${most} gjett`);
```

### Python

```python
# Gir antallet gjett når datamaskinen alltid velger midten
def countGuesses(secretNumber):
    lowest = 1
    highest = 100
    attempts = 0
    while True:
        guess = (lowest + highest) // 2
        attempts += 1
        if guess == secretNumber:
            return attempts
        if guess < secretNumber:
            lowest = guess + 1
        else:
            highest = guess - 1

print(f"50: {countGuesses(50)} gjett")
print(f"37: {countGuesses(37)} gjett")
print(f"100: {countGuesses(100)} gjett")

most = 0
for i in range(1, 101):
    if countGuesses(i) > most:
        most = countGuesses(i)
print(f"Flest: {most} gjett")
```

### Utskrift

```text
50: 1 gjett
37: 3 gjett
100: 7 gjett
Flest: 7 gjett
```

Sju halveringer er nok, fordi 2 opphøyd i 7 er 128, og det er mer enn 100.
