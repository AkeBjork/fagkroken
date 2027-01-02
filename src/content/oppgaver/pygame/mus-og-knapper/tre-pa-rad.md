---
tittel: Tre på rad
niva: utfordring
rekkefolge: 3
---

Lag spillet tre på rad for to spillere.

a) Tegn et rutenett med 3 × 3 ruter.

b) Et klikk i en tom rute setter X eller O annenhver gang.

c) Spillet skal finne ut om noen har vunnet, og vise det i tittelen.

d) Mellomrom starter på nytt.

## Hint

Med ruter på 150 piksler er kolonnen `event.pos[0] // 150` og raden `event.pos[1] // 150`.

Lag en liste med alle linjene som gir seier, der hver linje er tre ruter.

## Løsning

```python
# Tre på rad for to spillere
import pygame as pg


class Game:
    def __init__(self) -> None:
        pg.init()
        self.cellSize = 150
        self.screen = pg.display.set_mode((450, 450))
        self.clock = pg.time.Clock()
        self.font = pg.font.SysFont("Arial", 100)
        self.winningLines = [[(0, 0), (1, 1), (2, 2)], [(0, 2), (1, 1), (2, 0)]]
        for i in range(3):
            self.winningLines.append([(i, 0), (i, 1), (i, 2)])
            self.winningLines.append([(0, i), (1, i), (2, i)])
        self.restart()

    def restart(self) -> None:
        self.grid = [["", "", ""], ["", "", ""], ["", "", ""]]
        self.playerSymbol = "X"
        self.isGameOver = False
        pg.display.set_caption("X starter")

    def hasWon(self) -> bool:
        for winningLine in self.winningLines:
            count = 0
            for row, column in winningLine:
                if self.grid[row][column] == self.playerSymbol:
                    count += 1
            if count == 3:
                return True
        return False

    def handleClick(self, mouseX: int, mouseY: int) -> None:
        row = mouseY // self.cellSize
        column = mouseX // self.cellSize
        if self.isGameOver or self.grid[row][column] != "":
            return
        self.grid[row][column] = self.playerSymbol
        if self.hasWon():
            self.isGameOver = True
            pg.display.set_caption(f"{self.playerSymbol} vant! Mellomrom starter på nytt")
        else:
            self.playerSymbol = "O" if self.playerSymbol == "X" else "X"
            pg.display.set_caption(f"{self.playerSymbol} sin tur")

    def draw(self) -> None:
        self.screen.fill((255, 255, 255))
        for row in range(3):
            for column in range(3):
                cell = pg.Rect(column * self.cellSize, row * self.cellSize, self.cellSize, self.cellSize)
                pg.draw.rect(self.screen, (0, 0, 0), cell, 2)
                textImage = self.font.render(self.grid[row][column], True, (30, 60, 140))
                self.screen.blit(textImage, textImage.get_rect(center=cell.center))
        pg.display.flip()

    def startGame(self) -> None:
        running = True
        while running:
            for event in pg.event.get():
                if event.type == pg.QUIT:
                    running = False
                if event.type == pg.MOUSEBUTTONDOWN and event.button == 1:
                    self.handleClick(event.pos[0], event.pos[1])
                if event.type == pg.KEYDOWN and event.key == pg.K_SPACE:
                    self.restart()
            self.draw()
            self.clock.tick(60)
        pg.quit()


if __name__ == "__main__":
    game = Game()
    game.startGame()
```
