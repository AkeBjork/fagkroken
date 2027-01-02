---
tittel: Bli kvitt de globale variablene
niva: utfordring
rekkefolge: 3
---

Et spill har liv og poeng. Ved et treff mister spilleren ett liv, og hver mynt gir 10 poeng.

a) Lag funksjonene `loseLife` og `addCoin`. De skal få verdien inn og gi den nye tilbake.

b) `loseLife` skal aldri gi et tall under 0.

c) Spill gjennom hendelsene «mynt», «treff», «mynt», «treff», «treff», «treff» med en løkke, og skriv ut resultatet.

d) Hvorfor er disse funksjonene lettere å teste enn funksjoner som endrer globale variabler?

```text
Liv: 0
Poeng: 20
```

## Hint

Den nye verdien må lagres der funksjonen kalles, for eksempel i den samme variabelen.

## Løsning

### JavaScript

```js
// Gir antall liv etter et treff, aldri under 0
function loseLife(lives) {
    if (lives > 0) {
        return lives - 1;
    }
    return 0;
}

// Gir poengsummen etter en mynt
function addCoin(score) {
    return score + 10;
}

let lives = 3;
let score = 0;
let events = ["mynt", "treff", "mynt", "treff", "treff", "treff"];
for (let i = 0; i < events.length; i++) {
    if (events[i] === "mynt") {
        score = addCoin(score);
    } else {
        lives = loseLife(lives);
    }
}
console.log(`Liv: ${lives}`);
console.log(`Poeng: ${score}`);
```

### Python

```python
# Gir antall liv etter et treff, aldri under 0
def loseLife(lives):
    if lives > 0:
        return lives - 1
    return 0

# Gir poengsummen etter en mynt
def addCoin(score):
    return score + 10

lives = 3
score = 0
events = ["mynt", "treff", "mynt", "treff", "treff", "treff"]
for event in events:
    if event == "mynt":
        score = addCoin(score)
    else:
        lives = loseLife(lives)
print(f"Liv: {lives}")
print(f"Poeng: {score}")
```

### Utskrift

```text
Liv: 0
Poeng: 20
```

`loseLife(1)` skal alltid gi 0, og `loseLife(0)` skal alltid gi 0. Det kan testes uten å spille gjennom noe først. Med globale variabler avhenger svaret av alt som har skjedd tidligere.
