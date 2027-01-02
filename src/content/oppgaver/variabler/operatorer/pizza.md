---
tittel: Del på pizzaen
niva: grunnleggende
rekkefolge: 1
---

Fem venner bestiller 3 pizzaer. Hver pizza har 8 stykker og koster 189 kr.

a) Regn ut hvor mye hver skal betale når de deler likt.

b) Hvor mange hele stykker får hver?

c) Hvor mange stykker blir det til overs?

```text
Å betale: 113.4 kr
Stykker hver: 4
Til overs: 4
```

## Hint

Regn ut det samlede antallet stykker først. Resten etter divisjon gir det som blir til overs.

## Løsning

### JavaScript

```js
// Deler pizza og regning likt
let friendCount = 5;
let pizzaCount = 3;
let sliceCount = pizzaCount * 8;
let totalPrice = pizzaCount * 189;
console.log(`Å betale: ${totalPrice / friendCount} kr`);
console.log(`Stykker hver: ${Math.floor(sliceCount / friendCount)}`);
console.log(`Til overs: ${sliceCount % friendCount}`);
```

### Python

```python
# Deler pizza og regning likt
friendCount = 5
pizzaCount = 3
sliceCount = pizzaCount * 8
totalPrice = pizzaCount * 189
print(f"Å betale: {totalPrice / friendCount} kr")
print(f"Stykker hver: {sliceCount // friendCount}")
print(f"Til overs: {sliceCount % friendCount}")
```

### Utskrift

```text
Å betale: 113.4 kr
Stykker hver: 4
Til overs: 4
```
