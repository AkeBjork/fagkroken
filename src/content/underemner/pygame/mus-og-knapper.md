---
quiz:
    - type: flervalg
      tekst: 'Hva er `event.pos` ved hendelsen `pg.MOUSEBUTTONDOWN`?'
      valg: [Hvor i vinduet det ble klikket, Hvilken museknapp som ble brukt, Hvor mange ganger det er klikket, Hvor vinduet er på skjermen]
      riktig: 1
      hint: «pos» er kort for «position».
      forklaring: Det er en tuppel med x og y.
    - type: flervalg
      tekst: 'Hva gjør `self.rect.collidepoint(event.pos)`?'
      valg: [Sjekker om klikket var inni rektangelet, Flytter rektangelet til musen, Tegner et punkt, Lager en knapp]
      riktig: 1
      hint: Et punkt er ett sted i vinduet.
      forklaring: Den er `True` når punktet ligger inni rektangelet. Slik virker en knapp.
    - type: flervalg
      tekst: 'Hvilket tall har venstre museknapp i `event.button`?'
      valg: ['1', '0', '2', '3']
      riktig: 1
      hint: Den telles som den første.
      forklaring: Venstre er 1, midten er 2 og høyre er 3.
---

Musen kan brukes til å klikke på ting, og til å flytte dem. En knapp i PyGame er et rektangel som vet om det er klikket på.

## Klikk og plass

| Kode | Gir |
|---|---|
| `pg.MOUSEBUTTONDOWN` | hendelsen når en museknapp trykkes ned |
| `event.pos` | hvor det ble klikket, som en tuppel |
| `event.button` | 1 er venstre, 3 er høyre |
| `pg.mouse.get_pos()` | hvor musen er akkurat nå |

## Sett ut prikker

```python
# Hvert klikk lager en prikk der musen er
import pygame as pg

pg.init()
screen = pg.display.set_mode((600, 400))
clock = pg.time.Clock()
dots = []

running = True
while running:
    for event in pg.event.get():
        if event.type == pg.QUIT:
            running = False
        if event.type == pg.MOUSEBUTTONDOWN and event.button == 1:
            dots.append(event.pos)

    screen.fill((255, 255, 255))
    for dot in dots:
        pg.draw.circle(screen, (210, 50, 50), dot, 8)
    pg.display.flip()
    clock.tick(60)

pg.quit()
```

Prikkene må lagres i en liste, fordi hele bildet tegnes på nytt i hver runde.

## En klasse for knapper

```python
# Et spill med to knapper som endrer poengsummen
import pygame as pg


class Button:
    def __init__(self, x: int, y: int, buttonText: str, font: pg.font.Font, screen: pg.Surface) -> None:
        self.rect = pg.Rect(x, y, 180, 60)
        self.buttonText = buttonText
        self.font = font
        self.screen = screen

    def isClicked(self, event: pg.event.Event) -> bool:
        return event.type == pg.MOUSEBUTTONDOWN and event.button == 1 and self.rect.collidepoint(event.pos)

    def draw(self) -> None:
        bgColor = (30, 60, 140)
        if self.rect.collidepoint(pg.mouse.get_pos()):
            bgColor = (60, 100, 200)
        pg.draw.rect(self.screen, bgColor, self.rect, border_radius=8)
        textImage = self.font.render(self.buttonText, True, (255, 255, 255))
        self.screen.blit(textImage, textImage.get_rect(center=self.rect.center))


class Game:
    def __init__(self) -> None:
        pg.init()
        self.fps = 60
        self.screen = pg.display.set_mode((600, 400))
        self.clock = pg.time.Clock()
        self.font = pg.font.SysFont("Arial", 26)
        self.score = 0
        self.plusButton = Button(80, 250, "Ett poeng", self.font, self.screen)
        self.resetButton = Button(340, 250, "Nullstill", self.font, self.screen)

    def handleEvent(self, event: pg.event.Event) -> None:
        if self.plusButton.isClicked(event):
            self.score += 1
        if self.resetButton.isClicked(event):
            self.score = 0

    def draw(self) -> None:
        self.screen.fill((255, 255, 255))
        textImage = self.font.render(f"Poeng: {self.score}", True, (0, 0, 0))
        self.screen.blit(textImage, (80, 120))
        self.plusButton.draw()
        self.resetButton.draw()
        pg.display.flip()

    def startGame(self) -> None:
        running = True
        while running:
            for event in pg.event.get():
                if event.type == pg.QUIT:
                    running = False
                self.handleEvent(event)
            self.draw()
            self.clock.tick(self.fps)
        pg.quit()


if __name__ == "__main__":
    game = Game()
    game.startGame()
```

![Et vindu med teksten Poeng og to blå knapper: Ett poeng og Nullstill](/eksempler/pygame-knapper.png)

- `isClicked` er `True` bare når det klikkes med venstre museknapp inni rektangelet.
- Knappen blir lysere når musen er over den. Da ser brukeren at den kan trykkes på.
- `textImage.get_rect(center=self.rect.center)` plasserer teksten midt i knappen.

## Flytte noe med musen

`pg.mouse.get_pos()` gir plassen i hvert bilde. Sett midten av et rektangel dit, så følger det musen: `self.rect.center = pg.mouse.get_pos()`.

## Meny og spill

Et spill med meny kan ha et attributt som forteller hva som vises, for eksempel `self.state = "meny"`. I `draw` og `handleEvent` sjekker du verdien, og en knapp endrer den til `"spill"`.
