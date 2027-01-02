---
tittel: Rabattkalkulator
niva: middels
rekkefolge: 2
inndata: ['400', '25']
---

Lag et program som spør etter prisen på en vare og hvor mange prosent rabatt den har.

a) Regn ut rabatten i kroner.

b) Regn ut den nye prisen.

c) Skriv ut begge deler. Test med 400 kr og 25 %.

```text
Rabatt: 100.00 kr
Ny pris: 300.00 kr
```

## Hint

Begge svarene må gjøres om til tall. Rabatten i kroner er prisen ganget med prosenten, delt på 100.

## Løsning

### JavaScript

```js
// Regner ut rabatt og ny pris
let price = Number(prompt("Pris i kroner:"));
let percent = Number(prompt("Rabatt i prosent:"));
let discount = price * percent / 100;
console.log(`Rabatt: ${discount.toFixed(2)} kr`);
console.log(`Ny pris: ${(price - discount).toFixed(2)} kr`);
```

### Python

```python
# Regner ut rabatt og ny pris
price = float(input("Pris i kroner: "))
percent = float(input("Rabatt i prosent: "))
discount = price * percent / 100
print(f"Rabatt: {discount:.2f} kr")
print(f"Ny pris: {price - discount:.2f} kr")
```
