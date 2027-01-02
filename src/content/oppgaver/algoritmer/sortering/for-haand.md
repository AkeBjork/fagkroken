---
tittel: Sorter for hånd
niva: grunnleggende
rekkefolge: 1
---

Tallene er 7, 3, 9, 4, 1.

a) Skriv ned hvordan lista ser ut etter hver runde med boblesortering.

b) Lag et program som skriver ut lista etter hver runde, og sjekk svaret ditt.

```text
3, 7, 4, 1, 9
3, 4, 1, 7, 9
3, 1, 4, 7, 9
1, 3, 4, 7, 9
```

## Hint

Ta koden fra forklaringen. Hvor må utskriften stå for å komme én gang per runde?

## Løsning

### JavaScript

```js
// Skriver ut arrayen etter hver runde
let numbers = [7, 3, 9, 4, 1];
for (let roundNumber = 1; roundNumber < numbers.length; roundNumber++) {
    for (let i = 0; i < numbers.length - roundNumber; i++) {
        if (numbers[i] > numbers[i + 1]) {
            let temporary = numbers[i];
            numbers[i] = numbers[i + 1];
            numbers[i + 1] = temporary;
        }
    }
    console.log(numbers.join(", "));
}
```

### Python

```python
# Skriver ut lista etter hver runde
numbers = [7, 3, 9, 4, 1]
for roundNumber in range(1, len(numbers)):
    for i in range(len(numbers) - roundNumber):
        if numbers[i] > numbers[i + 1]:
            numbers[i], numbers[i + 1] = numbers[i + 1], numbers[i]
    print(*numbers, sep=", ")
```

### Utskrift

```text
3, 7, 4, 1, 9
3, 4, 1, 7, 9
3, 1, 4, 7, 9
1, 3, 4, 7, 9
```
