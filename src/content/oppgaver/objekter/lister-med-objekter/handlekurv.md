---
tittel: Handlekurv
niva: grunnleggende
rekkefolge: 1
---

En handlekurv har disse varene: 2 brød til 35 kr, 1 ost til 89 kr og 4 epler til 6 kr.

a) Lag listen med ett objekt per vare. Hvert objekt skal ha navn, pris og antall.

b) Skriv ut navnet og antallet for hver vare.

c) Regn ut hva alt koster til sammen.

## Hint

For hver vare er prisen ganget med antallet. Legg det til en sum som starter på 0.

## Løsning

```js
// Handlekurv med varer, pris og antall
const cart = [
    { name: "brød", price: 35, count: 2 },
    { name: "ost", price: 89, count: 1 },
    { name: "eple", price: 6, count: 4 }
];
let total = 0;
for (let i = 0; i < cart.length; i++) {
    console.log(`${cart[i].count} stk. ${cart[i].name}`);
    total += cart[i].price * cart[i].count;
}
console.log("Totalt: " + total + " kr");
```

```text
2 stk. brød
1 stk. ost
4 stk. eple
Totalt: 183 kr
```
