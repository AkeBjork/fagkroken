---
tittel: Snøvær
niva: middels
rekkefolge: 2
---

a) Lag klassen `Snowflake` med plass, fart og størrelse, og metoder for å flytte og tegne.

b) Lag klassen `Game` med 150 snøfnugg som har tilfeldig plass, fart og størrelse.

c) Fnugg som faller ut nederst, skal komme inn igjen på toppen.

## Hint

Lag fnuggene i en løkke i konstruktøren til `Game`.

## Løsning

```python
# Snøfnugg som faller med ulik fart
import random as rd
import pygame as pg


class Snowflake:
    def __init__(self, screen: pg.Surface) -> None:
        self.screen = screen
        self.x = rd.randint(0, screen.get_width())
        self.y = rd.randint(0, screen.get_height())
        self.radius = rd.randint(2, 5)
        self.ySpeed = rd.randint(1, 3)

    def move(self) -> None:
        self.y += self.ySpeed
        if self.y - self.radius > self.screen.get_height():
            self.y = -self.radius
            self.x = rd.randint(0, self.screen.get_width())

    def draw(self) -> None:
        pg.draw.circle(self.screen, (255, 255, 255), (self.x, self.y), self.radius)


class Game:
    def __init__(self) -> None:
        pg.init()
        self.fps = 60
        self.bgColor = (30, 40, 80)
        self.screen = pg.display.set_mode((600, 400))
        self.clock = pg.time.Clock()
        self.snowflakes = []
        for i in range(150):
            self.snowflakes.append(Snowflake(self.screen))

    def startGame(self) -> None:
        running = True
        while running:
            for event in pg.event.get():
                if event.type == pg.QUIT:
                    running = False

            self.screen.fill(self.bgColor)
            for snowflake in self.snowflakes:
                snowflake.move()
                snowflake.draw()
            pg.display.flip()
            self.clock.tick(self.fps)
        pg.quit()


if __name__ == "__main__":
    game = Game()
    game.startGame()
```
