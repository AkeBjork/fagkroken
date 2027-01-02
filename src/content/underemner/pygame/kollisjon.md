---
quiz:
    - type: flervalg
      tekst: Når treffer to sirkler hverandre?
      valg: ['Når avstanden mellom sentrene er mindre enn summen av radiene', 'Når de har samme x-verdi', 'Når avstanden er 0', 'Når de har samme farge']
      riktig: 1
      hint: Tegn to sirkler som akkurat berører hverandre.
      forklaring: Da er avstanden mellom sentrene lik den ene radien pluss den andre.
    - type: flervalg
      tekst: Hva bruker du til å sjekke om to rektangler overlapper?
      valg: ['`colliderect`', '`Pytagoras`', '`pg.draw.rect`', '`max`']
      riktig: 1
      hint: «Collide» betyr å kollidere.
      forklaring: '`self.rect.colliderect(other.rect)` er `True` når de overlapper.'
    - type: flervalg
      tekst: Et firkantet objekt har `self.rect`. Hvorfor bør det ikke også ha `self.x` og `self.y`?
      valg: [Da finnes plassen to steder og kan bli ulik, Da blir objektet rundt, Da går spillet saktere, Det er ikke lov i Python]
      riktig: 1
      hint: Hva skjer hvis du bare endrer den ene?
      forklaring: Bruk `self.rect.x` og `self.rect.y`. Da er det bare ett sted å endre.
---

Kollisjon betyr at to ting treffer hverandre. Metoden avhenger av om tingene er runde eller firkantede.

## Runde ting: bruk avstanden

To sirkler treffer hverandre når avstanden mellom sentrene er mindre enn radiene til sammen. Avstanden finner du med Pytagoras.

```python
# Sjekker om to baller treffer hverandre
import math as m


class Ball:
    def __init__(self, x: int, y: int, radius: int) -> None:
        self.x = x
        self.y = y
        self.radius = radius

    def collides(self, other: "Ball") -> bool:
        dx = self.x - other.x
        dy = self.y - other.y
        distance = m.sqrt(dx ** 2 + dy ** 2)
        return distance < self.radius + other.radius


ball = Ball(100, 100, 20)
print(ball.collides(Ball(130, 100, 20)))
print(ball.collides(Ball(150, 100, 20)))
```

```text
True
False
```

I det første tilfellet er avstanden 30, og radiene er 40 til sammen. Da overlapper de.

## Firkantede ting: bruk Rect

`pg.Rect(x, y, bredde, høyde)` er et rektangel som kan sjekke kollisjoner selv.

```python
# Sjekker om to rektangler overlapper
import pygame as pg

basket = pg.Rect(100, 300, 80, 20)
apple = pg.Rect(150, 290, 30, 30)
print(basket.colliderect(apple))
apple.x = 400
print(basket.colliderect(apple))
```

Den første linjen gir `True`, og den andre gir `False`.

La objektet bare ha `self.rect`, ikke egne attributter for x, y, bredde og høyde. Da finnes plassen bare ett sted.

| Kode | Er |
|---|---|
| `self.rect.x`, `self.rect.y` | hjørnet øverst til venstre |
| `self.rect.right`, `self.rect.bottom` | høyre og nederste kant |
| `self.rect.center` | midten |
| `self.rect.width` | bredden |

En `Rect` lagrer bare hele tall. Bruk derfor hele tall som fart.

## Et helt spill

Spilleren samler epler med en kurv.

```python
# Fang eplene med kurven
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
        self.fps = 60
        self.screen = pg.display.set_mode((600, 400))
        self.clock = pg.time.Clock()
        self.font = pg.font.SysFont("Arial", 28)
        self.basket = Basket(self.screen)
        self.apples = []
        self.score = 0

    def update(self) -> None:
        if rd.randint(1, 50) == 1:
            self.apples.append(Apple(self.screen))

        self.basket.move()
        remaining = []
        for apple in self.apples:
            apple.move()
            if apple.rect.colliderect(self.basket.rect):
                self.score += 1
            elif apple.rect.y < self.screen.get_height():
                remaining.append(apple)
        self.apples = remaining

    def draw(self) -> None:
        self.screen.fill((200, 230, 250))
        self.basket.draw()
        for apple in self.apples:
            apple.draw()
        textImage = self.font.render(f"Poeng: {self.score}", True, (0, 0, 0))
        self.screen.blit(textImage, (10, 10))
        pg.display.flip()

    def startGame(self) -> None:
        running = True
        while running:
            for event in pg.event.get():
                if event.type == pg.QUIT:
                    running = False
            self.update()
            self.draw()
            self.clock.tick(self.fps)
        pg.quit()


if __name__ == "__main__":
    game = Game()
    game.startGame()
```

![Et spill med lyseblå bakgrunn. Røde epler faller mot en brun kurv nederst, og poengene vises øverst til venstre.](/eksempler/pygame-epler.png)

## Fjern ting på en trygg måte

Ikke fjern elementer fra listen mens du går gjennom den. Da hopper løkka over noen. Lag heller en ny liste med dem som skal være igjen, slik `update` gjør.

## Del opp spillet

`Game` har én metode for hver oppgave: `update` flytter og sjekker treff, `draw` tegner, og `startGame` har løkka. Da er det lett å finne riktig sted når noe skal endres.
