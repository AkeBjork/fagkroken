---
quiz:
    - type: utskrift
      kode:
          sprak: js
          tekst: |
              let grid = [[1, 2, 3], [4, 5, 6]];
              console.log(grid[1][0]);
      svar: ['4']
      hint: Den første indeksen er raden, den andre er kolonnen.
      forklaring: Rad 1 er `[4, 5, 6]`, og kolonne 0 i den raden er 4.
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              grid = [[1, 2, 3], [4, 5, 6]]
              print(grid[0][2])
      svar: ['3']
      hint: Den første indeksen er raden, den andre er kolonnen.
      forklaring: Rad 0 er `[1, 2, 3]`, og kolonne 2 i den raden er 3.
    - type: flervalg
      tekst: Et sjakkbrett har 8 rader og 8 kolonner. Hva er indeksene til ruta nederst til høyre?
      valg: [Rad 7 og kolonne 7, Rad 8 og kolonne 8, Rad 0 og kolonne 7, Rad 7 og kolonne 0]
      riktig: 1
      hint: Både rader og kolonner starter på 0.
      forklaring: Med 8 rader er den siste indeksen 7, og det samme gjelder kolonnene.
    - type: flervalg
      tekst: Hva trenger du for å gå gjennom alle rutene i et rutenett?
      valg: [En løkke inni en løkke, Én løkke med to tellere, To løkker etter hverandre, Bare `if`]
      riktig: 1
      hint: For hver rad må du innom alle kolonnene.
      forklaring: Den ytre løkka går gjennom radene, og den indre går gjennom kolonnene i raden.
---

Elementene i en liste kan selv være lister. Da får du et rutenett med rader og kolonner, som et spillbrett eller et regneark.

## Rader og kolonner

Den første indeksen er raden, og den andre er kolonnen.

### JavaScript

```js
// Et brett for tre på rad
let board = [
    ["X", "O", "-"],
    ["-", "X", "-"],
    ["O", "-", "-"]
];
console.log(board[0][1]);
board[2][2] = "X";
console.log(board[2].join(" "));
```

### Python

```python
# Et brett for tre på rad
board = [
    ["X", "O", "-"],
    ["-", "X", "-"],
    ["O", "-", "-"]
]
print(board[0][1])
board[2][2] = "X"
print(*board[2])
```

### Utskrift

```text
O
O - X
```

`board[2]` er hele den nederste raden. `board[2][2]` er én rute i den.

## Gå gjennom alle rutene

Den ytre løkka tar én rad om gangen. Den indre tar hver rute i raden.

### JavaScript

```js
// Skriver ut rutenettet og teller skattene
let treasureMap = [
    [0, 1, 0, 0],
    [0, 0, 1, 0],
    [1, 0, 0, 0]
];
let treasureCount = 0;
for (let row = 0; row < treasureMap.length; row++) {
    let line = "";
    for (let column = 0; column < treasureMap[row].length; column++) {
        if (treasureMap[row][column] === 1) {
            line += "#";
            treasureCount++;
        } else {
            line += ".";
        }
    }
    console.log(line);
}
console.log(`Skatter: ${treasureCount}`);
```

### Python

```python
# Skriver ut rutenettet og teller skattene
treasureMap = [
    [0, 1, 0, 0],
    [0, 0, 1, 0],
    [1, 0, 0, 0]
]
treasureCount = 0
for row in range(len(treasureMap)):
    line = ""
    for column in range(len(treasureMap[row])):
        if treasureMap[row][column] == 1:
            line += "#"
            treasureCount += 1
        else:
            line += "."
    print(line)
print(f"Skatter: {treasureCount}")
```

### Utskrift

```text
.#..
..#.
#...
Skatter: 3
```

## Lage et stort rutenett

Store rutenett lages med en løkke. Hver rad må være en ny liste.

### JavaScript

```js
// Lager et rutenett med 3 rader og 5 kolonner
let grid = [];
for (let row = 0; row < 3; row++) {
    let newRow = [];
    for (let column = 0; column < 5; column++) {
        newRow.push(0);
    }
    grid.push(newRow);
}
grid[1][2] = 7;
console.log(grid[0].join(" "));
console.log(grid[1].join(" "));
```

### Python

```python
# Lager et rutenett med 3 rader og 5 kolonner
grid = []
for row in range(3):
    grid.append([0] * 5)
grid[1][2] = 7
print(*grid[0])
print(*grid[1])
```

Vanlig feil: `[[0] * 5] * 3`. Da er alle radene den samme lista, og en endring i én rad vises i alle.

### Utskrift

```text
0 0 0 0 0
0 0 7 0 0
```

## Pass på kantene

Skal du sjekke naborutene, finnes det ingen rute utenfor kanten. Sjekk derfor at både raden og kolonnen er innenfor før du henter verdien.
