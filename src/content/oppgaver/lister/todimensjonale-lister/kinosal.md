---
tittel: Ledige seter i kinosalen
niva: grunnleggende
rekkefolge: 1
---

En liten kinosal har tre rader med fire seter. 0 er ledig, og 1 er opptatt:

```text
1 1 0 0
0 1 1 0
0 0 0 0
```

a) Lag rutenettet i koden.

b) Skriv ut om sete 3 på rad 1 er ledig. Publikum teller fra 1.

c) Gjør setet opptatt, og skriv ut hele rad 1.

```text
Setet er ledig.
1 1 1 0
```

## Hint

Trekk fra 1 både på raden og på setet.

## Løsning

### JavaScript

```js
// Sjekker og reserverer et kinosete
let seats = [
    [1, 1, 0, 0],
    [0, 1, 1, 0],
    [0, 0, 0, 0]
];
if (seats[0][2] === 0) {
    console.log("Setet er ledig.");
    seats[0][2] = 1;
} else {
    console.log("Setet er opptatt.");
}
console.log(seats[0].join(" "));
```

### Python

```python
# Sjekker og reserverer et kinosete
seats = [
    [1, 1, 0, 0],
    [0, 1, 1, 0],
    [0, 0, 0, 0]
]
if seats[0][2] == 0:
    print("Setet er ledig.")
    seats[0][2] = 1
else:
    print("Setet er opptatt.")
print(*seats[0])
```

### Utskrift

```text
Setet er ledig.
1 1 1 0
```
