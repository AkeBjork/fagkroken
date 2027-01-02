---
tittel: Bytt plass
niva: utfordring
rekkefolge: 3
---

a) Lag en liste med minst fire tall. Bytt plass på det første og det siste elementet.

b) Lag en annen liste, og snu hele rekkefølgen uten å bruke en innebygd metode for å snu. Bruk bare bytting av plasser.

```text
4, 2, 3, 1
5, 4, 3, 2, 1
```

## Hint

Skriver du den siste verdien inn på den første plassen, er den gamle verdien borte. Ta vare på den først.

I b bytter du plass på første og siste, så andre og nest siste, og så videre. Hvor mange bytter trengs?

## Løsning

### JavaScript

```js
// Bytter første og siste element
let numbers = [1, 2, 3, 4];
let temporary = numbers[0];
numbers[0] = numbers[numbers.length - 1];
numbers[numbers.length - 1] = temporary;
console.log(numbers.join(", "));

// Snur en hel array ved å bytte fra hver side
let values = [1, 2, 3, 4, 5];
for (let i = 0; i < Math.floor(values.length / 2); i++) {
    let last = values.length - 1 - i;
    temporary = values[i];
    values[i] = values[last];
    values[last] = temporary;
}
console.log(values.join(", "));
```

### Python

Python kan bytte to verdier på én linje.

```python
# Bytter første og siste element
numbers = [1, 2, 3, 4]
numbers[0], numbers[-1] = numbers[-1], numbers[0]
print(*numbers, sep=", ")

# Snur en hel liste ved å bytte fra hver side
values = [1, 2, 3, 4, 5]
for i in range(len(values) // 2):
    last = len(values) - 1 - i
    values[i], values[last] = values[last], values[i]
print(*values, sep=", ")
```

### Utskrift

```text
4, 2, 3, 1
5, 4, 3, 2, 1
```

Det trengs bare halvparten så mange bytter som det er elementer. Går løkka helt til slutten, snus alt tilbake igjen.
