---
tittel: Summen av partallene
niva: middels
rekkefolge: 2
---

Regn ut summen av alle partallene fra 2 til 20 (2 + 4 + 6 + … + 20).

a) Lagre det største tallet, 20, i en variabel.

b) Bruk en `for`-løkke til å legge sammen partallene.

c) Skriv ut svaret slik: `Summen er 110`

## Hint

Løkka kan telle med 2 om gangen.

### JavaScript

Skriv `number += 2` i stedet for `number++`.

### Python

`range` kan ha et tredje tall: hvor mye den skal telle med.

## Løsning 1

Løkka teller med 2 om gangen, så den går bare gjennom partallene.

### JavaScript

```js
// Summen av partallene fra 2 til 20
let maxNumber = 20;
let totalAmount = 0;
for (let number = 2; number <= maxNumber; number += 2) {
    totalAmount += number;
}
console.log(`Summen er ${totalAmount}`);
```

### Python

```python
# Summen av partallene fra 2 til 20
maxNumber = 20
totalAmount = 0
for number in range(2, maxNumber + 1, 2):
    totalAmount += number
print(f"Summen er {totalAmount}")
```

### Utskrift

```text
Summen er 110
```

## Løsning 2

Løkka går fra 1 til 10, og hvert tall ganges med 2. Da blir det 2, 4, 6 … 20.

### JavaScript

```js
// Summen av partallene fra 2 til 20
let maxNumber = 20;
let totalAmount = 0;
for (let number = 1; number <= maxNumber / 2; number++) {
    totalAmount += number * 2;
}
console.log(`Summen er ${totalAmount}`);
```

### Python

`//` er deling uten desimaler: `20 // 2` er `10`.

Desimalene kuttes bort, de rundes ikke av: `3 // 2` er `1`, ikke `1.5` eller `2`.

```python
# Summen av partallene fra 2 til 20
maxNumber = 20
totalAmount = 0
for number in range(1, maxNumber // 2 + 1):
    totalAmount += number * 2
print(f"Summen er {totalAmount}")
```

### Utskrift

```text
Summen er 110
```
