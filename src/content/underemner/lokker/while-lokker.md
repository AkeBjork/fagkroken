---
kvalitetssikret: false
---

*Plassholdertekst for å teste strukturen. Den byttes ut i iterasjon 5.*

En `while`-løkke gjentar kode så lenge en betingelse er sann. Her dobles `totalAmount` helt til verdien er over 100.

## JavaScript

```js
// Dobler beløpet til det er over 100
let totalAmount = 1;
while (totalAmount <= 100) {
    totalAmount = totalAmount * 2;
}
console.log(`Beløpet ble ${totalAmount}`);
```

## Python

```python
# Dobler beløpet til det er over 100
totalAmount = 1
while totalAmount <= 100:
    totalAmount = totalAmount * 2
print(f"Beløpet ble {totalAmount}")
```

Utskrift:

```text
Beløpet ble 128
```
