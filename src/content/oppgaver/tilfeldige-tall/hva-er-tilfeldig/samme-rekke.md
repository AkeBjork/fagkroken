---
tittel: Den samme rekken
niva: grunnleggende
rekkefolge: 1
---

Bruk oppskriften `(number * 21 + 13) % 100`.

a) Skriv ut de tre første tallene når startverdien er 5.

b) Kjør programmet en gang til. Hva legger du merke til?

c) Bytt startverdien til 6. Hva skjer?

```text
18
91
24
```

## Hint

Hvert nye tall regnes ut fra det forrige. Den samme variabelen kan brukes hele tiden.

## Løsning

### JavaScript

```js
// Tre tall fra oppskriften med startverdi 5
let number = 5;
for (let i = 0; i < 3; i++) {
    number = (number * 21 + 13) % 100;
    console.log(number);
}
```

### Python

```python
# Tre tall fra oppskriften med startverdi 5
number = 5
for i in range(3):
    number = (number * 21 + 13) % 100
    print(number)
```

### Utskrift

```text
18
91
24
```

Den samme startverdien gir alltid den samme rekken. En ny startverdi gir en annen rekke.
