---
tittel: To spillere på samme tastatur
niva: utfordring
rekkefolge: 3
---

a) Lag to figurer. Den ene styres med piltastene og den andre med W, A, S og D.

b) Bruk bare én klasse. Hvordan kan hvert objekt ha sine egne taster?

c) Ingen av dem skal kunne gå ut av vinduet.

## Hint

Send med tastene som en ordbok når objektet lages, for eksempel med nøklene `"left"`, `"right"`, `"up"` og `"down"`.

## Løsning

```python
# To spillere av samme klasse med ulike taster
import pygame as pg


class Player:
    def __init__(self, x: int, ballColor: tuple, playerKeys: dict, screen: pg.Surface) -> None:
        self.x = x
        self.y = 200
        self.radius = 20
        self.speed = 5
        self.ballColor = ballColor
        self.playerKeys = playerKeys
        self.screen = screen

    def move(self) -> None:
        pressedKeys = pg.key.get_pressed()
        if pressedKeys[self.playerKeys["left"]]:
            self.x -= self.speed
        if pressedKeys[self.playerKeys["right"]]:
            self.x += self.speed
        if pressedKeys[self.playerKeys["up"]]:
            self.y -= self.speed
        if pressedKeys[self.playerKeys["down"]]:
            self.y += self.speed
        self.x = max(self.radius, min(self.x, self.screen.get_width() - self.radius))
        self.y = max(self.radius, min(self.y, self.screen.get_height() - self.radius))

    def draw(self) -> None:
        pg.draw.circle(self.screen, self.ballColor, (self.x, self.y), self.radius)


class Game:
    def __init__(self) -> None:
        pg.init()
        self.screen = pg.display.set_mode((600, 400))
        self.clock = pg.time.Clock()
        arrows = {"left": pg.K_LEFT, "right": pg.K_RIGHT, "up": pg.K_UP, "down": pg.K_DOWN}
        letters = {"left": pg.K_a, "right": pg.K_d, "up": pg.K_w, "down": pg.K_s}
        self.players = [
            Player(450, (210, 50, 50), arrows, self.screen),
            Player(150, (50, 90, 200), letters, self.screen),
        ]

    def startGame(self) -> None:
        running = True
        while running:
            for event in pg.event.get():
                if event.type == pg.QUIT:
                    running = False

            self.screen.fill((255, 255, 255))
            for player in self.players:
                player.move()
                player.draw()
            pg.display.flip()
            self.clock.tick(60)
        pg.quit()


if __name__ == "__main__":
    game = Game()
    game.startGame()
```

Tastene er et attributt, akkurat som fargen. Koden i `move` er den samme for begge.
