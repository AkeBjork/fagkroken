---
quiz:
    - type: flervalg
      tekst: Figuren skal gå så lenge piltasten holdes nede. Hva bruker du?
      valg: ['`pg.key.get_pressed()`', '`pg.KEYDOWN`', '`input()`', '`pg.QUIT`']
      riktig: 1
      hint: Den ene gir ett signal, den andre forteller hvordan det er akkurat nå.
      forklaring: '`get_pressed` sier hvilke taster som er nede i dette bildet.'
    - type: flervalg
      tekst: 'Hvorfor bruker vi `if` og ikke `elif` for hver piltast?'
      valg: [Da kan figuren gå på skrå, Da blir koden raskere, '`elif` virker ikke i PyGame', Da stopper figuren ved kanten]
      riktig: 1
      hint: Hva om to taster er nede samtidig?
      forklaring: Med `elif` brukes bare den første tasten som er trykket.
    - type: flervalg
      tekst: 'Hva gjør `max(20, self.x)`?'
      valg: ['Gir 20 hvis `self.x` er mindre enn 20', 'Gir alltid 20', 'Gir det minste tallet', 'Legger til 20']
      riktig: 1
      hint: '`max` velger det største av de to.'
      forklaring: Resultatet blir aldri mindre enn 20. Slik holdes figuren inne på venstre side.
---

Spilleren styrer med tastaturet på to måter: taster som holdes nede, og enkelttrykk.

## To måter å lese tastaturet

| | Når | Brukes til |
|---|---|---|
| `pg.key.get_pressed()` | så lenge tasten er nede | å flytte en figur |
| `pg.KEYDOWN` | én gang for hvert trykk | å hoppe, sette på pause, starte på nytt |

## En figur som kan styres

```python
# Spilleren styres med piltastene og holdes inne i vinduet
import pygame as pg


class Player:
    def __init__(self, x: int, y: int, screen: pg.Surface) -> None:
        self.x = x
        self.y = y
        self.radius = 20
        self.speed = 5
        self.screen = screen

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

        maxX = self.screen.get_width() - self.radius
        maxY = self.screen.get_height() - self.radius
        self.x = max(self.radius, min(self.x, maxX))
        self.y = max(self.radius, min(self.y, maxY))

    def draw(self) -> None:
        pg.draw.circle(self.screen, (50, 90, 200), (self.x, self.y), self.radius)


class Game:
    def __init__(self) -> None:
        pg.init()
        self.fps = 60
        self.bgColor = (255, 255, 255)
        self.screen = pg.display.set_mode((600, 400))
        self.clock = pg.time.Clock()
        self.player = Player(300, 200, self.screen)
        self.isPaused = False

    def startGame(self) -> None:
        running = True
        while running:
            for event in pg.event.get():
                if event.type == pg.QUIT:
                    running = False
                if event.type == pg.KEYDOWN and event.key == pg.K_p:
                    self.isPaused = not self.isPaused

            if not self.isPaused:
                self.player.move()

            self.screen.fill(self.bgColor)
            self.player.draw()
            pg.display.flip()
            self.clock.tick(self.fps)
        pg.quit()


if __name__ == "__main__":
    game = Game()
    game.startGame()
```

## Flytte med get_pressed

`pressedKeys[pg.K_LEFT]` er `True` når venstre piltast er nede. Bruk `if` på hver tast. Da virker to taster samtidig, og figuren kan gå på skrå.

Vil du ha W, A, S og D i tillegg, skriver du `if pressedKeys[pg.K_LEFT] or pressedKeys[pg.K_a]:`.

## Ett trykk med KEYDOWN

P-tasten setter spillet på pause. Hadde vi brukt `get_pressed`, ville pausen blitt slått av og på 60 ganger i sekundet så lenge tasten var nede.

`self.isPaused = not self.isPaused` snur verdien. Vinduet tegnes fortsatt, men figuren flytter seg ikke.

## Hold figuren inne i vinduet

- `min(self.x, maxX)` gjør at x aldri blir større enn høyre kant.
- `max(self.radius, …)` gjør at x aldri blir mindre enn venstre kant.

## Noen taster

| Tast | Kode |
|---|---|
| piltaster | `pg.K_LEFT`, `pg.K_RIGHT`, `pg.K_UP`, `pg.K_DOWN` |
| mellomrom | `pg.K_SPACE` |
| Enter | `pg.K_RETURN` |
| Escape | `pg.K_ESCAPE` |
| bokstaver | `pg.K_a`, `pg.K_b` og så videre |
