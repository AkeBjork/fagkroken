---
quiz:
    - type: flervalg
      tekst: 'Hvorfor må `screen.fill` stå inne i løkka?'
      valg: [For å dekke over forrige bilde, For å gi vinduet riktig størrelse, For at spillet skal gå fortere, For å laste inn bilder]
      riktig: 1
      hint: Hva skjer med den gamle ballen når den nye tegnes?
      forklaring: Uten `fill` blir alle de gamle ballene liggende som en strek.
    - type: flervalg
      tekst: 'Ballen har radius 20. Når treffer den høyre kant?'
      valg: ['Når `x + 20` er større enn bredden', 'Når `x` er større enn bredden', 'Når `x - 20` er mindre enn 0', 'Når `x` er 20']
      riktig: 1
      hint: '`x` er sentrum av ballen.'
      forklaring: Kanten av ballen er en radius til høyre for sentrum.
    - type: flervalg
      tekst: 'Hva gjør `self.xSpeed = -self.xSpeed`?'
      valg: [Snur retningen vannrett, Stopper ballen, Dobler farten, Flytter ballen til venstre kant]
      riktig: 1
      hint: Hva blir -4 hvis farten er 4?
      forklaring: En negativ fart flytter ballen mot venstre, og en positiv mot høyre.
---

Animasjon er å flytte noe litt og tegne alt på nytt. Skjer det 60 ganger i sekundet, ser det ut som bevegelse.

## En ball som glir

```python
# En ball som spretter mellom veggene
import pygame as pg

WIDTH = 600
HEIGHT = 400
WHITE = (255, 255, 255)
RED = (210, 50, 50)
RADIUS = 20

pg.init()
screen = pg.display.set_mode((WIDTH, HEIGHT))
clock = pg.time.Clock()

x = 100
xSpeed = 4

running = True
while running:
    for event in pg.event.get():
        if event.type == pg.QUIT:
            running = False

    x += xSpeed
    if x - RADIUS < 0 or x + RADIUS > WIDTH:
        xSpeed = -xSpeed

    screen.fill(WHITE)
    pg.draw.circle(screen, RED, (x, 200), RADIUS)
    pg.display.flip()
    clock.tick(60)

pg.quit()
```

1. `x += xSpeed` flytter ballen 4 piksler.
2. Når kanten av ballen treffer veggen, snur retningen.
3. `screen.fill` dekker over det gamle bildet.
4. Ballen tegnes på det nye stedet.

Prøv å fjerne `screen.fill` og se hva som skjer.

## Mange baller: bruk en klasse

Hver ball har sin egen plass, fart og farge. Da passer en [klasse](../../klasser/klasser-og-objekter/). Hele spillet blir også en klasse.

```python
# Flere baller som spretter, skrevet med klasser
import pygame as pg


class Ball:
    def __init__(self, x: int, y: int, xSpeed: int, ySpeed: int, ballColor: tuple, screen: pg.Surface) -> None:
        self.x = x
        self.y = y
        self.xSpeed = xSpeed
        self.ySpeed = ySpeed
        self.radius = 20
        self.ballColor = ballColor
        self.screen = screen

    def move(self) -> None:
        self.x += self.xSpeed
        self.y += self.ySpeed
        if self.x - self.radius < 0 or self.x + self.radius > self.screen.get_width():
            self.xSpeed = -self.xSpeed
        if self.y - self.radius < 0 or self.y + self.radius > self.screen.get_height():
            self.ySpeed = -self.ySpeed

    def draw(self) -> None:
        pg.draw.circle(self.screen, self.ballColor, (self.x, self.y), self.radius)


class Game:
    def __init__(self) -> None:
        pg.init()
        self.fps = 60
        self.bgColor = (255, 255, 255)
        self.screen = pg.display.set_mode((600, 400))
        self.clock = pg.time.Clock()
        self.balls = [
            Ball(100, 100, 4, 3, (210, 50, 50), self.screen),
            Ball(300, 200, -3, 5, (50, 90, 200), self.screen),
            Ball(500, 300, 5, -2, (40, 140, 70), self.screen),
        ]

    def startGame(self) -> None:
        running = True
        while running:
            for event in pg.event.get():
                if event.type == pg.QUIT:
                    running = False

            for ball in self.balls:
                ball.move()

            self.screen.fill(self.bgColor)
            for ball in self.balls:
                ball.draw()
            pg.display.flip()
            self.clock.tick(self.fps)
        pg.quit()


if __name__ == "__main__":
    game = Game()
    game.startGame()
```

![Et hvitt vindu med en rød, en blå og en grønn ball på ulike steder](/eksempler/pygame-baller.png)

- `Ball` vet alt om én ball: hvor den er, og hvordan den flyttes og tegnes.
- `Game` har vinduet, klokka og listen med baller.
- Ballen får vinduet som argument. Da kan den tegne seg selv og finne ut hvor kantene er.
- Vil du ha flere baller, legger du dem i listen. Resten av koden er lik.

## Bruk heltall til fart

Hele tall er enklest. Ballen flytter seg like langt hver gang, og du slipper avrunding. Skal noe gå saktere enn 1 piksel per bilde, kan du flytte det i annethvert bilde.
