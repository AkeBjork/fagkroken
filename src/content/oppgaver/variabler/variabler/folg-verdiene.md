---
tittel: Følg verdiene
niva: middels
rekkefolge: 2
---

Les koden uten å kjøre den.

### JavaScript

```js
let a = 4;
let b = a;
a += 3;
b = a - b;
a = b * 2;
console.log(a);
console.log(b);
```

### Python

```python
a = 4
b = a
a += 3
b = a - b
a = b * 2
print(a)
print(b)
```

### Oppgaven

a) Lag en tabell som viser verdien av `a` og `b` etter hver linje.

b) Hva blir skrevet ut?

c) Kjør koden og sjekk svaret. Skriv så ut verdiene etter hver linje, og sammenlign med tabellen din.

## Hint

Ta én linje om gangen. Regn først ut det som står til høyre for `=`, med verdiene slik de er akkurat da. Lagre så svaret i variabelen til venstre.

## Løsning

| Etter linje | `a` | `b` |
|---|---|---|
| 1 | 4 | |
| 2 | 4 | 4 |
| 3 | 7 | 4 |
| 4 | 7 | 3 |
| 5 | 6 | 3 |

### JavaScript

```js
// Skriver ut verdiene til slutt
let a = 4;
let b = a;
a += 3;
b = a - b;
a = b * 2;
console.log(a);
console.log(b);
```

### Python

```python
# Skriver ut verdiene til slutt
a = 4
b = a
a += 3
b = a - b
a = b * 2
print(a)
print(b)
```

### Utskrift

```text
6
3
```

Linje 2 kopierer verdien 4. Derfor endres ikke `b` når `a` blir 7 på linje 3.
