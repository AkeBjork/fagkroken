---
tittel: Doble til over 100
niva: grunnleggende
rekkefolge: 1
---

Et tall starter på 1 og dobles helt til det er over 100.

a) Lag en `while`-løkke som dobler tallet.

b) Tell hvor mange ganger tallet blir doblet.

c) Skriv ut svaret slik: `Tallet ble 128 etter 7 doblinger.`

## Hint

Du trenger to variabler før løkka: tallet og en teller som starter på 0. Begge endres inne i løkka.

Betingelsen er «så lenge tallet ikke er over 100», altså `number <= 100`.

## Løsning 1

### JavaScript

```js
// Dobler tallet til det er over 100
let number = 1;
let timesDoubled = 0;
while (number <= 100) {
    number *= 2;
    timesDoubled++;
}
console.log(`Tallet ble ${number} etter ${timesDoubled} doblinger.`);
```

### Python

```python
# Dobler tallet til det er over 100
number = 1
timesDoubled = 0
while number <= 100:
    number *= 2
    timesDoubled += 1
print(f"Tallet ble {number} etter {timesDoubled} doblinger.")
```

### Utskrift

```text
Tallet ble 128 etter 7 doblinger.
```

Hva skjer hvis tallet starter på 0? Da blir det aldri større, og løkka stopper aldri.
