---
tittel: Positivt, negativt eller null
niva: grunnleggende
rekkefolge: 1
---

Lag en variabel med et tall. Programmet skal skrive ut om tallet er positivt, negativt eller null.

a) Lag koden, og test med -4.

b) Test også med 7 og 0. Får du riktig svar hver gang?

```text
-4 er negativt.
```

## Hint

Det er tre muligheter. To av dem trenger en betingelse, og den siste er det som er igjen.

## Løsning

### JavaScript

```js
// Sjekker fortegnet til et tall
let number = -4;
if (number > 0) {
    console.log(`${number} er positivt.`);
} else if (number < 0) {
    console.log(`${number} er negativt.`);
} else {
    console.log("Tallet er null.");
}
```

### Python

```python
# Sjekker fortegnet til et tall
number = -4
if number > 0:
    print(f"{number} er positivt.")
elif number < 0:
    print(f"{number} er negativt.")
else:
    print("Tallet er null.")
```

### Utskrift

```text
-4 er negativt.
```
