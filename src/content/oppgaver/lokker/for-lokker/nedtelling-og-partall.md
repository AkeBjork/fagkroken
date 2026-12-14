---
tittel: Nedtelling og partall
niva: grunnleggende
rekkefolge: 1
---

Lag to `for`-løkker i samme program.

a) Den første skriver ut tallene fra 10 ned til 1.

b) Den andre skriver ut partallene fra 2 til 10. Bruk steget i løkka, ikke en `if`.

## Hint

### JavaScript

a) Start på 10, kjør så lenge `i >= 1`, og bruk `i--`.

b) `i += 2` teller med 2 om gangen.

### Python

a) `range(10, 0, -1)` teller nedover. Sluttallet 0 er ikke med.

b) Det tredje tallet i `range` er steget.

## Løsning 1

### JavaScript

```js
// a) Nedtelling fra 10 til 1
for (let i = 10; i >= 1; i--) {
    console.log(i);
}

// b) Partallene fra 2 til 10
for (let i = 2; i <= 10; i += 2) {
    console.log(i);
}
```

### Python

```python
# a) Nedtelling fra 10 til 1
for i in range(10, 0, -1):
    print(i)

# b) Partallene fra 2 til 10
for i in range(2, 11, 2):
    print(i)
```

### Utskrift

```text
10
9
8
7
6
5
4
3
2
1
2
4
6
8
10
```
