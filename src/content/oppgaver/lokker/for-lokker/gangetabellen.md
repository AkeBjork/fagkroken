---
tittel: Gangetabellen
niva: grunnleggende
rekkefolge: 1
---

Lag et program som skriver ut 7-gangen, fra 7 x 1 til 7 x 10. Lagre tallet 7 i en variabel, og bruk en `for`-løkke.

Utskriften skal se slik ut (de første linjene):

```text
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
```

## Hint

Løkka skal gå fra 1 til 10. Regn ut svaret inne i utskriften, for eksempel `multiplier * number`.

## Løsning

### JavaScript

```js
// Skriver ut 7-gangen
let multiplier = 7;
for (let number = 1; number <= 10; number++) {
    console.log(`${multiplier} x ${number} = ${multiplier * number}`);
}
```

### Python

```python
# Skriver ut 7-gangen
multiplier = 7
for number in range(1, 11):
    print(f"{multiplier} x {number} = {multiplier * number}")
```

### Utskrift

```text
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
7 x 6 = 42
7 x 7 = 49
7 x 8 = 56
7 x 9 = 63
7 x 10 = 70
```

Med en variabel for 7 kan du lage en annen gangetabell ved å endre én linje.
