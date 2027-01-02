---
tittel: Er terningen rettferdig?
niva: middels
rekkefolge: 2
---

Undersøk om den digitale terningen gir alle tallene like ofte.

a) Kast terningen 60 000 ganger, og tell hvor mange det blir av hvert tall. Bruk en liste med seks tellere.

b) Hvor mange av hvert tall venter du?

c) Skriv ut antallet for hvert tall. Ser terningen rettferdig ut?

## Hint

Lag en liste med seks nuller. Får du en 4-er, skal telleren med indeks 3 øke.

## Løsning

### JavaScript

```js
// Teller hvor ofte hvert tall kommer
let counts = [0, 0, 0, 0, 0, 0];
for (let i = 0; i < 60000; i++) {
    let die = Math.floor(Math.random() * 6) + 1;
    counts[die - 1]++;
}
for (let i = 0; i < counts.length; i++) {
    console.log(`${i + 1}: ${counts[i]}`);
}
```

### Python

```python
# Teller hvor ofte hvert tall kommer
import random as rd

counts = [0, 0, 0, 0, 0, 0]
for i in range(60000):
    die = rd.randint(1, 6)
    counts[die - 1] += 1
for i in range(len(counts)):
    print(f"{i + 1}: {counts[i]}")
```

### Til slutt

Du kan vente omtrent 10 000 av hvert tall, men aldri nøyaktig. Små forskjeller er normalt. Er ett av tallene flere tusen unna, er det grunn til å lete etter en feil.
