---
tittel: Gangetabellen fram og tilbake
niva: middels
rekkefolge: 2
---

Lag et program som skriver ut gangetabellen for et tall.

a) Lagre tallet i variabelen `multiplier` og hvor langt tabellen skal gå i variabelen `limit`. Prøv med 7 og 5.

b) Skriv ut tabellen fra 1 til `limit`.

c) Skriv ut tabellen baklengs etterpå, fra `limit` ned til 1.

Bytt verdiene i variablene og sjekk at programmet fortsatt virker.

Utskriften skal se slik ut med 7 og 5:

```text
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
7 x 5 = 35
7 x 4 = 28
7 x 3 = 21
7 x 2 = 14
7 x 1 = 7
```

## Hint

Bruk variablene i løkka i stedet for tallene 7 og 5. Svaret regnes ut i utskriften: `multiplier * i`.

### JavaScript

Den andre løkka starter på `limit` og bruker `i--`.

### Python

Den andre løkka kan bruke `range(limit, 0, -1)`.

## Løsning 1

### JavaScript

```js
// Gangetabellen fram og tilbake
let multiplier = 7;
let limit = 5;

for (let i = 1; i <= limit; i++) {
    console.log(`${multiplier} x ${i} = ${multiplier * i}`);
}

for (let i = limit; i >= 1; i--) {
    console.log(`${multiplier} x ${i} = ${multiplier * i}`);
}
```

### Python

```python
# Gangetabellen fram og tilbake
multiplier = 7
limit = 5

for i in range(1, limit + 1):
    print(f"{multiplier} x {i} = {multiplier * i}")

for i in range(limit, 0, -1):
    print(f"{multiplier} x {i} = {multiplier * i}")
```

### Utskrift

```text
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
7 x 5 = 35
7 x 4 = 28
7 x 3 = 21
7 x 2 = 14
7 x 1 = 7
```
