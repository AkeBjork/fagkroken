---
tittel: Variabelen som ikke finnes
niva: middels
rekkefolge: 2
---

Programmet skal regne ut gjennomsnittet av to tall, men det stopper med en feil.

### JavaScript

```text
function calculateAverage(first, second) {
    let average = (first + second) / 2;
}

calculateAverage(4, 9);
console.log(average);
```

### Python

```text
def calculateAverage(first, second):
    average = (first + second) / 2

calculateAverage(4, 9)
print(average)
```

### Oppgaven

a) Forklar hvorfor det blir feil.

b) Rett programmet uten å lage en global variabel.

```text
6.5
```

## Hint

Funksjonen regner riktig, men hva skjer med svaret når den er ferdig?

## Løsning

Variabelen er lokal og forsvinner når funksjonen er ferdig. Funksjonen må returnere svaret, og svaret må tas imot der den kalles.

### JavaScript

```js
// Gir gjennomsnittet tilbake
function calculateAverage(first, second) {
    return (first + second) / 2;
}

let average = calculateAverage(4, 9);
console.log(average);
```

### Python

```python
# Gir gjennomsnittet tilbake
def calculateAverage(first, second):
    return (first + second) / 2

average = calculateAverage(4, 9)
print(average)
```

### Utskrift

```text
6.5
```
