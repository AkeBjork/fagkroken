---
tittel: Tell naboene
niva: utfordring
rekkefolge: 3
---

I Minesveiper viser hver rute hvor mange miner den har rundt seg. En rute kan ha opptil åtte naboer.

Dette er brettet, der 1 er en mine:

```text
0 0 1
1 0 0
0 0 1
```

a) Tell minene rundt ruta i midten (rad 1, kolonne 1).

b) Skriv ut antallet for alle rutene. Vis `*` der det ligger en mine.

```text
1 2 *
* 3 2
1 2 *
```

## Hint

Naboene ligger fra én rad over til én rad under, og fra én kolonne til venstre til én til høyre. Bruk to løkker til.

Hopp over ruter utenfor brettet.

## Løsning

### JavaScript

```js
// Skriver ut hvor mange miner hver rute har rundt seg
let board = [
    [0, 0, 1],
    [1, 0, 0],
    [0, 0, 1]
];
for (let row = 0; row < board.length; row++) {
    let line = [];
    for (let column = 0; column < board[row].length; column++) {
        let count = 0;
        for (let i = row - 1; i <= row + 1; i++) {
            for (let j = column - 1; j <= column + 1; j++) {
                let isInside = i >= 0 && i < board.length && j >= 0 && j < board[row].length;
                if (isInside && board[i][j] === 1) {
                    count++;
                }
            }
        }
        if (board[row][column] === 1) {
            line.push("*");
        } else {
            line.push(count);
        }
    }
    console.log(line.join(" "));
}
```

### Python

```python
# Skriver ut hvor mange miner hver rute har rundt seg
board = [
    [0, 0, 1],
    [1, 0, 0],
    [0, 0, 1]
]
for row in range(len(board)):
    line = []
    for column in range(len(board[row])):
        count = 0
        for i in range(row - 1, row + 2):
            for j in range(column - 1, column + 2):
                isInside = i >= 0 and i < len(board) and j >= 0 and j < len(board[row])
                if isInside and board[i][j] == 1:
                    count += 1
        if board[row][column] == 1:
            line.append("*")
        else:
            line.append(count)
    print(*line)
```

### Utskrift

```text
1 2 *
* 3 2
1 2 *
```

Ruta telles også med selv, men det gjør ikke noe her, fordi antallet bare vises for ruter uten mine.
