---
tittel: Et spillerkort
niva: grunnleggende
rekkefolge: 1
---

a) Lag tre variabler: navnet på en spiller, hvor mange liv spilleren har, og poengsummen.

b) Spilleren mister ett liv og får 50 poeng. Endre variablene.

c) Skriv ut alle tre verdiene.

```text
Nora
2
150
```

## Hint

La spilleren starte med 3 liv og 100 poeng. Bruk `-=` og `+=` når verdiene skal endres.

## Løsning

### JavaScript

```js
// Et spillerkort der verdiene endrer seg
let playerName = "Nora";
let lives = 3;
let score = 100;

lives -= 1;
score += 50;

console.log(playerName);
console.log(lives);
console.log(score);
```

### Python

```python
# Et spillerkort der verdiene endrer seg
playerName = "Nora"
lives = 3
score = 100

lives -= 1
score += 50

print(playerName)
print(lives)
print(score)
```

### Utskrift

```text
Nora
2
150
```
