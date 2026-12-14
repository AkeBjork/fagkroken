---
tittel: 'Utfordring: dobling'
niva: utfordring
rekkefolge: 3
---

Et tall starter på 3 og dobles helt til det er over 1000.

a) Lagre startverdien og grensen i variabler.

b) Tell hvor mange ganger tallet blir doblet.

c) Skriv ut svaret slik: `Tallet ble doblet 9 ganger og ble 1536.`

## Hint

Betingelsen er «så lenge tallet ikke er over grensen». Du trenger to variabler som endres i løkka: tallet og antall doblinger.

## Løsning

### JavaScript

```js
// Dobler tallet til det er over grensen
let number = 3;
let limit = 1000;
let timesDoubled = 0;
while (number <= limit) {
    number *= 2;
    timesDoubled += 1;
}
console.log(`Tallet ble doblet ${timesDoubled} ganger og ble ${number}.`);
```

### Python

```python
# Dobler tallet til det er over grensen
number = 3
limit = 1000
timesDoubled = 0
while number <= limit:
    number *= 2
    timesDoubled += 1
print(f"Tallet ble doblet {timesDoubled} ganger og ble {number}.")
```

### Utskrift

```text
Tallet ble doblet 9 ganger og ble 1536.
```

Betingelsen er `number <= limit`, ikke `number < limit`. Hadde tallet vært nøyaktig 1000, skulle det også dobles, fordi det ikke er over grensen.
