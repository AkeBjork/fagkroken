---
tittel: Unngå hindrene
niva: middels
rekkefolge: 2
---

a) Lag superklassen `Ball` med plass, radius, farge, en metode for å tegne og en for å sjekke kollisjon.

b) Lag subklassene `Player`, som styres med piltastene, og `Obstacle`, som spretter mellom veggene.

c) Spillet er over når spilleren treffer et hinder. Da skal alt stå stille, men vinduet skal fortsatt svare.

## Hint

Bruk et attributt i `Game`, for eksempel `self.isGameOver`. Bare oppdateringen skal stoppe.

## Løsning

```python
# Spilleren skal unngå hindre, og begge arver fra Ball
import math as m
import pygame as pg


class Ball:
    def __init__(self, x: int, y: int, radius: int, ballColor: tuple, screen: pg.Surface) -> None:
        self.x = x
        self.y = y
        self.radius = radius
        self.ballColor = ballColor
        self.screen = screen

    def draw(self) -> None:
        pg.draw.circle(self.screen, self.ballColor, (self.x, self.y), self.radius)

    def collides(self, other: "Ball") -> bool:
        distance = m.sqrt((self.x - other.x) ** 2 + (self.y - other.y) ** 2)
        return distance < self.radius + other.radius


class Player(Ball):
    def __init__(self, x: int, y: int, screen: pg.Surface) -> None:
        super().__init__(x, y, 20, (50, 90, 200), screen)
        self.speed = 5

    def move(self) -> None:
        pressedKeys = pg.key.get_pressed()
        if pressedKeys[pg.K_LEFT]:
            self.x -= self.speed
        if pressedKeys[pg.K_RIGHT]:
            self.x += self.speed
        if pressedKeys[pg.K_UP]:
            self.y -= self.speed
        if pressedKeys[pg.K_DOWN]:
            self.y += self.speed
        self.x = max(self.radius, min(self.x, self.screen.get_width() - self.radius))
        self.y = max(self.radius, min(self.y, self.screen.get_height() - self.radius))


class Obstacle(Ball):
    def __init__(self, x: int, y: int, xSpeed: int, ySpeed: int, screen: pg.Surface) -> None:
        super().__init__(x, y, 15, (210, 50, 50), screen)
        self.xSpeed = xSpeed
        self.ySpeed = ySpeed

    def move(self) -> None:
        self.x += self.xSpeed
        self.y += self.ySpeed
        if self.x - self.radius < 0 or self.x + self.radius > self.screen.get_width():
            self.xSpeed = -self.xSpeed
        if self.y - self.radius < 0 or self.y + self.radius > self.screen.get_height():
            self.ySpeed = -self.ySpeed


class Game:
    def __init__(self) -> None:
        pg.init()
        self.screen = pg.display.set_mode((600, 400))
        self.clock = pg.time.Clock()
        self.player = Player(300, 350, self.screen)
        self.obstacles = [
            Obstacle(100, 50, 4, 3, self.screen),
            Obstacle(500, 80, -3, 4, self.screen),
            Obstacle(300, 40, 5, 2, self.screen),
        ]
        self.isGameOver = False

    def update(self) -> None:
        self.player.move()
        for obstacle in self.obstacles:
            obstacle.move()
            if obstacle.collides(self.player):
                self.isGameOver = True
                pg.display.set_caption("Spillet er over")

    def draw(self) -> None:
        self.screen.fill((255, 255, 255))
        self.player.draw()
        for obstacle in self.obstacles:
            obstacle.draw()
        pg.display.flip()

    def startGame(self) -> None:
        running = True
        while running:
            for event in pg.event.get():
                if event.type == pg.QUIT:
                    running = False
            if not self.isGameOver:
                self.update()
            self.draw()
            self.clock.tick(60)
        pg.quit()


if __name__ == "__main__":
    game = Game()
    game.startGame()
```
