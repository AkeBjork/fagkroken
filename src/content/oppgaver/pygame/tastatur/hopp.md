---
tittel: Hopp
niva: middels
rekkefolge: 2
---

a) Lag en figur som står på bakken og kan gå til venstre og høyre.

b) Mellomrom skal få figuren til å hoppe. Den skal falle ned igjen av seg selv.

c) Figuren skal bare kunne hoppe når den står på bakken. Hva skjer ellers?

## Hint

Et hopp er en fart oppover, for eksempel -15. Tyngdekraften legger til 1 for hvert bilde.

## Løsning

```python
# En figur som går og hopper
import pygame as pg


class Player:
    def __init__(self, screen: pg.Surface) -> None:
        self.screen = screen
        self.rect = pg.Rect(280, 320, 40, 50)
        self.ground = 370
        self.speed = 5
        self.ySpeed = 0

    def jump(self) -> None:
        if self.rect.bottom == self.ground:
            self.ySpeed = -15

    def move(self) -> None:
        pressedKeys = pg.key.get_pressed()
        if pressedKeys[pg.K_LEFT]:
            self.rect.x -= self.speed
        if pressedKeys[pg.K_RIGHT]:
            self.rect.x += self.speed
        self.rect.x = max(0, min(self.rect.x, self.screen.get_width() - self.rect.width))

        self.ySpeed += 1
        self.rect.y += self.ySpeed
        if self.rect.bottom >= self.ground:
            self.rect.bottom = self.ground
            self.ySpeed = 0

    def draw(self) -> None:
        pg.draw.rect(self.screen, (50, 90, 200), self.rect)


class Game:
    def __init__(self) -> None:
        pg.init()
        self.screen = pg.display.set_mode((600, 400))
        self.clock = pg.time.Clock()
        self.player = Player(self.screen)

    def startGame(self) -> None:
        running = True
        while running:
            for event in pg.event.get():
                if event.type == pg.QUIT:
                    running = False
                if event.type == pg.KEYDOWN and event.key == pg.K_SPACE:
                    self.player.jump()

            self.player.move()
            self.screen.fill((190, 220, 250))
            pg.draw.rect(self.screen, (90, 160, 80), (0, 370, 600, 30))
            self.player.draw()
            pg.display.flip()
            self.clock.tick(60)
        pg.quit()


if __name__ == "__main__":
    game = Game()
    game.startGame()
```

Uten sjekken kan spilleren hoppe i lufta og fly ut av vinduet.
