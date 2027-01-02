---
tittel: Tegn et spillebrett
niva: utfordring
rekkefolge: 3
---

a) Lag klassen `Board` med et antall rader og kolonner. Brettet er en liste med lister, og alle rutene er `"."` fra start.

b) Lag `__str__`, så `print(board)` viser brettet med mellomrom mellom rutene.

c) Lag en metode som setter et tegn i en rute. Den skal returnere `False` hvis ruten er opptatt eller utenfor brettet.

d) Test på et brett med 3 × 3 ruter.

## Hint

Lag én tekst for hver rad med `" ".join(row)`, og sett radene sammen med `"\n".join(lines)`.

## Løsning

```python
# Et spillebrett som kan skrives ut med print
class Board:
    def __init__(self, rowCount: int, columnCount: int) -> None:
        self.grid = []
        for i in range(rowCount):
            self.grid.append(["."] * columnCount)

    def __str__(self) -> str:
        lines = []
        for row in self.grid:
            lines.append(" ".join(row))
        return "\n".join(lines)

    def placeSymbol(self, row: int, column: int, symbol: str) -> bool:
        isInside = 0 <= row < len(self.grid) and 0 <= column < len(self.grid[0])
        if not isInside or self.grid[row][column] != ".":
            return False
        self.grid[row][column] = symbol
        return True

board = Board(3, 3)
print(board.placeSymbol(1, 1, "X"))
print(board.placeSymbol(0, 2, "O"))
print(board.placeSymbol(1, 1, "O"))
print(board.placeSymbol(5, 0, "X"))
print(board)
```

```text
True
True
False
False
. . O
. X .
. . .
```
