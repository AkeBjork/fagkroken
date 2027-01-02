---
tittel: Skriv koden
niva: grunnleggende
rekkefolge: 1
---

Gjør denne pseudokoden om til kode, og finn ut hva den viser:

```text
SET summen TO 0
SET i TO 1
WHILE i LESSER THAN 6
    SET summen TO summen + i
    INCREMENT i
ENDWHILE
DISPLAY summen
```

a) Lag en sporingstabell, og finn svaret for hånd.

b) Skriv koden, og sjekk svaret.

## Hint

Tabellen trenger en kolonne for hver runde. Løkka stopper når `i` er 6.

## Løsning

### JavaScript

```js
// Legger sammen tallene fra 1 til 5
let total = 0;
let i = 1;
while (i < 6) {
    total += i;
    i++;
}
console.log(total);
```

### Python

```python
# Legger sammen tallene fra 1 til 5
total = 0
i = 1
while i < 6:
    total += i
    i += 1
print(total)
```

### Utskrift

```text
15
```
