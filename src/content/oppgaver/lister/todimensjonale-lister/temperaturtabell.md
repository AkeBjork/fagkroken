---
tittel: Temperaturtabellen
niva: middels
rekkefolge: 2
---

En tabell har temperaturer for tre byer (rader) på fire dager (kolonner):

| By | Dag 1 | Dag 2 | Dag 3 | Dag 4 |
|---|---|---|---|---|
| Bodø | 2 | 4 | 3 | 7 |
| Hamar | -5 | -1 | 0 | 2 |
| Bergen | 6 | 8 | 7 | 7 |

a) Regn ut gjennomsnittet for hver by.

b) Finn den kaldeste målingen i hele tabellen.

```text
Bodø: 4
Hamar: -1
Bergen: 7
Kaldest: -5
```

## Hint

Summen må starte på 0 igjen for hver by. Den laveste verdien skal derimot gjelde for hele tabellen.

## Løsning

### JavaScript

```js
// Regner ut snitt per by og finner den laveste temperaturen
let cities = ["Bodø", "Hamar", "Bergen"];
let table = [
    [2, 4, 3, 7],
    [-5, -1, 0, 2],
    [6, 8, 7, 7]
];
let lowest = table[0][0];
for (let row = 0; row < table.length; row++) {
    let total = 0;
    for (let column = 0; column < table[row].length; column++) {
        total += table[row][column];
        if (table[row][column] < lowest) {
            lowest = table[row][column];
        }
    }
    console.log(`${cities[row]}: ${total / table[row].length}`);
}
console.log(`Kaldest: ${lowest}`);
```

### Python

```python
# Regner ut snitt per by og finner den laveste temperaturen
cities = ["Bodø", "Hamar", "Bergen"]
table = [
    [2, 4, 3, 7],
    [-5, -1, 0, 2],
    [6, 8, 7, 7]
]
lowest = table[0][0]
for row in range(len(table)):
    total = 0
    for column in range(len(table[row])):
        total += table[row][column]
        if table[row][column] < lowest:
            lowest = table[row][column]
    print(f"{cities[row]}: {total / len(table[row]):.0f}")
print(f"Kaldest: {lowest}")
```

### Utskrift

```text
Bodø: 4
Hamar: -1
Bergen: 7
Kaldest: -5
```
