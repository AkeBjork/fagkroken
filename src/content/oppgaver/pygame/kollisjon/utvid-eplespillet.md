---
tittel: Gjør eplespillet ferdig
niva: utfordring
rekkefolge: 3
---

Bygg videre på eplespillet i forklaringen.

a) Gi spilleren tre liv. Et eple som faller i bakken, koster ett liv.

b) Når livene er brukt opp, skal spillet stoppe og vise poengsummen midt i vinduet.

c) Mellomrom skal starte et nytt spill.

d) Gjør spillet vanskeligere jo flere poeng spilleren har.

## Hint

Lag en metode `restart` som setter poeng, liv og epler til startverdiene. Kall den både fra konstruktøren og når mellomrom trykkes.

## Løsning

Bare `Game` må endres. `Basket` og `Apple` er som i forklaringen.

```python
# Eplespill med liv, slutt og ny start
import random as rd
import pygame as pg


class Basket:
    def __init__(self, screen: pg.Surface) -> None:
        self.screen = screen
        self.rect = pg.Rect(260, 360, 80, 20)
        self.speed = 7

    def move(self) -> None:
        pressedKeys = pg.key.get_pressed()
        if pressedKeys[pg.K_LEFT]:
            self.rect.x -= self.speed
        if pressedKeys[pg.K_RIGHT]:
            self.rect.x += self.speed
        self.rect.x = max(0, min(self.rect.x, self.screen.get_width() - self.rect.width))

    def draw(self) -> None:
        pg.draw.rect(self.screen, (130, 80, 40), self.rect)


class Apple:
    def __init__(self, screen: pg.Surface) -> None:
        self.screen = screen
        self.rect = pg.Rect(rd.randint(0, screen.get_width() - 24), -24, 24, 24)
        self.ySpeed = rd.randint(2, 4)

    def move(self) -> None:
        self.rect.y += self.ySpeed

    def draw(self) -> None:
        pg.draw.rect(self.screen, (200, 40, 40), self.rect, border_radius=10)


class Game:
    def __init__(self) -> None:
        pg.init()
        self.screen = pg.display.set_mode((600, 400))
        self.clock = pg.time.Clock()
        self.font = pg.font.SysFont("Arial", 28)
        self.restart()

    def restart(self) -> None:
        self.basket = Basket(self.screen)
        self.apples = []
        self.score = 0
        self.lives = 3

    def update(self) -> None:
        limit = max(15, 50 - self.score)
        if rd.randint(1, limit) == 1:
            self.apples.append(Apple(self.screen))

        self.basket.move()
        remaining = []
        for apple in self.apples:
            apple.move()
            if apple.rect.colliderect(self.basket.rect):
                self.score += 1
            elif apple.rect.y >= self.screen.get_height():
                self.lives -= 1
            else:
                remaining.append(apple)
        self.apples = remaining

    def draw(self) -> None:
        self.screen.fill((200, 230, 250))
        self.basket.draw()
        for apple in self.apples:
            apple.draw()
        self.showText(f"Poeng: {self.score}  Liv: {self.lives}", 10)
        if self.lives <= 0:
            self.showText(f"Slutt! Du fikk {self.score} poeng. Mellomrom starter på nytt.", 180)
        pg.display.flip()

    def showText(self, text: str, y: int) -> None:
        textImage = self.font.render(text, True, (0, 0, 0))
        self.screen.blit(textImage, (10, y))

    def startGame(self) -> None:
        running = True
        while running:
            for event in pg.event.get():
                if event.type == pg.QUIT:
                    running = False
                if event.type == pg.KEYDOWN and event.key == pg.K_SPACE and self.lives <= 0:
                    self.restart()
            if self.lives > 0:
                self.update()
            self.draw()
            self.clock.tick(60)
        pg.quit()


if __name__ == "__main__":
    game = Game()
    game.startGame()
```

`limit` blir mindre når poengsummen øker, så eplene kommer tettere.
