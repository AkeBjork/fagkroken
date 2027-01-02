---
tittel: Hva koster frakten?
niva: middels
rekkefolge: 2
---

En nettbutikk tar betalt for frakt etter hvor mye du handler for:

| Du handler for | Frakt |
|---|---|
| under 300 kr | 99 kr |
| fra 300 kr til under 800 kr | 49 kr |
| 800 kr eller mer | gratis |

a) Lag et program som finner frakten og skriver ut hva du skal betale til sammen.

b) Test med 299, 300, 799 og 800 kr. Hvorfor er det lurt å teste akkurat disse?

```text
Varer: 450 kr
Frakt: 49 kr
Til sammen: 499 kr
```

## Hint

La en variabel for frakten få verdien sin i `if`-kjeden. Skriv ut resultatet én gang, etter kjeden.

## Løsning

### JavaScript

```js
// Finner frakten ut fra hva varene koster
let price = 450;
let shipping = 0;
if (price < 300) {
    shipping = 99;
} else if (price < 800) {
    shipping = 49;
}
console.log(`Varer: ${price} kr`);
console.log(`Frakt: ${shipping} kr`);
console.log(`Til sammen: ${price + shipping} kr`);
```

### Python

```python
# Finner frakten ut fra hva varene koster
price = 450
shipping = 0
if price < 300:
    shipping = 99
elif price < 800:
    shipping = 49
print(f"Varer: {price} kr")
print(f"Frakt: {shipping} kr")
print(f"Til sammen: {price + shipping} kr")
```

### Utskrift

```text
Varer: 450 kr
Frakt: 49 kr
Til sammen: 499 kr
```

Verdiene i oppgave b ligger på hver side av grensene. Det er der feil som `<` i stedet for `<=` viser seg.
