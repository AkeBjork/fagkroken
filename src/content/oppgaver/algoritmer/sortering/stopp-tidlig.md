---
tittel: Stopp når det er sortert
niva: middels
rekkefolge: 2
---

Boblesortering fortsetter selv om lista allerede er sortert. Det er bortkastet arbeid.

a) Lag en versjon som stopper når en hel runde går uten bytter.

b) La funksjonen returnere antallet runder.

c) Test med 1, 2, 3, 4, 5 og med 5, 4, 3, 2, 1.

```text
Allerede sortert: 1 runde
Motsatt rekkefølge: 5 runder
```

## Hint

Bruk en variabel som er sann når noe ble byttet i runden. Den må settes tilbake i starten av hver runde.

## Løsning

### JavaScript

```js
// Sorterer og gir antallet runder som trengtes
function bubbleSort(numbers) {
    let roundCount = 0;
    let hasSwapped = true;
    while (hasSwapped) {
        hasSwapped = false;
        for (let i = 0; i < numbers.length - 1; i++) {
            if (numbers[i] > numbers[i + 1]) {
                let temporary = numbers[i];
                numbers[i] = numbers[i + 1];
                numbers[i + 1] = temporary;
                hasSwapped = true;
            }
        }
        roundCount++;
    }
    return roundCount;
}

console.log(`Allerede sortert: ${bubbleSort([1, 2, 3, 4, 5])} runde`);
console.log(`Motsatt rekkefølge: ${bubbleSort([5, 4, 3, 2, 1])} runder`);
```

### Python

```python
# Sorterer og gir antallet runder som trengtes
def bubbleSort(numbers):
    roundCount = 0
    hasSwapped = True
    while hasSwapped:
        hasSwapped = False
        for i in range(len(numbers) - 1):
            if numbers[i] > numbers[i + 1]:
                numbers[i], numbers[i + 1] = numbers[i + 1], numbers[i]
                hasSwapped = True
        roundCount += 1
    return roundCount

print(f"Allerede sortert: {bubbleSort([1, 2, 3, 4, 5])} runde")
print(f"Motsatt rekkefølge: {bubbleSort([5, 4, 3, 2, 1])} runder")
```

### Utskrift

```text
Allerede sortert: 1 runde
Motsatt rekkefølge: 5 runder
```

Den femte runden gjør ingen bytter, men den trengs for å oppdage at alt er på plass.
