---
tittel: Sprekk ballongene
niva: middels
rekkefolge: 2
---

a) Lag klassen `Balloon` med tilfeldig plass nederst, fart oppover og radius.

b) En ballong som klikkes på, forsvinner og gir ett poeng.

c) En ballong som kommer ut på toppen, skal forsvinne uten poeng.

d) Vis poengene i tittelen på vinduet.

## Hint

Et klikk treffer ballongen når avstanden fra sentrum til klikket er mindre enn radius.

## Løsning

```python
# Klikk på ballongene før de flyr bort
import math as m
import random as rd
import pygame as pg


class Balloon:
    def __init__(self, screen: pg.Surface) -> None:
        self.screen = screen
        self.radius = rd.randint(18, 32)
        self.x = rd.randint(self.radius, screen.get_width() - self.radius)
        self.y = screen.get_height() + self.radius
        self.ySpeed = rd.randint(1, 3)

    def move(self) -> None:
        self.y -= self.ySpeed

    def draw(self) -> None:
        pg.draw.circle(self.screen, (200, 50, 90), (self.x, self.y), self.radius)

    def isHit(self, mouseX: int, mouseY: int) -> bool:
        distance = m.sqrt((self.x - mouseX) ** 2 + (self.y - mouseY) ** 2)
        return distance < self.radius


class Game:
    def __init__(self) -> None:
        pg.init()
        self.screen = pg.display.set_mode((600, 400))
        self.clock = pg.time.Clock()
        self.balloons = []
        self.score = 0

    def handleClick(self, mouseX: int, mouseY: int) -> None:
        remaining = []
        for balloon in self.balloons:
            if balloon.isHit(mouseX, mouseY):
                self.score += 1
            else:
                remaining.append(balloon)
        self.balloons = remaining
        pg.display.set_caption(f"Poeng: {self.score}")

    def update(self) -> None:
        if rd.randint(1, 40) == 1:
            self.balloons.append(Balloon(self.screen))
        remaining = []
        for balloon in self.balloons:
            balloon.move()
            if balloon.y + balloon.radius > 0:
                remaining.append(balloon)
        self.balloons = remaining

    def draw(self) -> None:
        self.screen.fill((210, 235, 250))
        for balloon in self.balloons:
            balloon.draw()
        pg.display.flip()

    def startGame(self) -> None:
        running = True
        while running:
            for event in pg.event.get():
                if event.type == pg.QUIT:
                    running = False
                if event.type == pg.MOUSEBUTTONDOWN and event.button == 1:
                    self.handleClick(event.pos[0], event.pos[1])
            self.update()
            self.draw()
            self.clock.tick(60)
        pg.quit()


if __name__ == "__main__":
    game = Game()
    game.startGame()
```
