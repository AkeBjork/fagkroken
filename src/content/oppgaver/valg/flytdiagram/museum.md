---
tittel: Billettpris på museet
niva: middels
rekkefolge: 2
---

Et museum har tre priser: gratis for dem under 6 år, 60 kr fra 6 til og med 17 år, og 120 kr fra 18 år.

a) Tegn et flytdiagram som starter med alderen og ender med prisen.

b) Skriv koden etter diagrammet. Test med 5, 6, 17 og 18 år.

c) Pek på hvor i diagrammet hver test havner.

Med alderen 17:

```text
Prisen er 60 kr.
```

## Hint

Du trenger to romber. Nei-pilen fra den første går til den andre.

## Løsning

Første rombe: «Er alderen under 6?» Ja gir prisen 0. Nei går til neste rombe: «Er alderen under 18?» Ja gir 60, og nei gir 120. Alle tre veiene møtes før prisen skrives ut.

### JavaScript

```js
// Finner billettprisen ut fra alderen
let age = 17;
let price = 120;
if (age < 6) {
    price = 0;
} else if (age < 18) {
    price = 60;
}
console.log(`Prisen er ${price} kr.`);
```

### Python

```python
# Finner billettprisen ut fra alderen
age = 17
price = 120
if age < 6:
    price = 0
elif age < 18:
    price = 60
print(f"Prisen er {price} kr.")
```

### Utskrift

```text
Prisen er 60 kr.
```
