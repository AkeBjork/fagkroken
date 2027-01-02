---
quiz:
    - type: flervalg
      tekst: Hva gjør en state manager i et spill?
      valg: [Husker hvilken del av spillet som er aktiv, Tegner alle figurene, Lagrer poengene i en fil, Måler farten til maskinen]
      riktig: 1
      hint: «State» betyr tilstand.
      forklaring: Den vet om spillet er i menyen, på et brett eller på sluttskjermen.
    - type: flervalg
      tekst: 'Hva er `self.scenes[self.manager.current]`?'
      valg: [Objektet til den aktive delen av spillet, Navnet på spillet, En liste med alle delene, Antall deler]
      riktig: 1
      hint: '`self.scenes` er en ordbok.'
      forklaring: Navnet er nøkkelen, og objektet er verdien.
    - type: flervalg
      tekst: Hvorfor får alle delene det samme `manager`-objektet?
      valg: [Da kan hver av dem bytte hva som er aktivt, Da går spillet fortere, Da blir alle skjermene like, Det er et krav i Python]
      riktig: 1
      hint: Hvem oppdager at spilleren trykker på «Start»?
      forklaring: Menyen sier fra til det felles objektet, og spill-løkka leser det samme objektet.
---

Mange spill har en startmeny, flere brett og en sluttskjerm. En state manager holder orden på hvilken av dem som er aktiv akkurat nå.

## Problemet med mange if-setninger

Du kan ha en variabel som sier hva som vises, og spørre med `if` overalt: i hendelsene, i oppdateringen og i tegningen. Det går fint med to skjermer. Med fem blir `Game` lang og vanskelig å endre.

Løsningen er å la hver skjerm være sin egen klasse.

## Fire klasser

| Klasse | Ansvar |
|---|---|
| `SceneManager` | husker navnet på den aktive skjermen |
| `Menu` | menyen |
| `Level` | et brett |
| `Game` | vinduet og spill-løkka |

Tenk på et teater. Skuespillerne i hver scene kan sin egen del. Én person bestemmer hvilken scene som spilles nå.

## Et helt eksempel

```python
# Meny og brett som hver sin klasse
import pygame as pg


class SceneManager:
    def __init__(self, current: str) -> None:
        self.current = current
        self.previous = current

    def changeScene(self, newScene: str) -> None:
        self.previous = self.current
        self.current = newScene


class Menu:
    def __init__(self, screen: pg.Surface, manager: SceneManager) -> None:
        self.screen = screen
        self.manager = manager
        self.font = pg.font.SysFont("Arial", 32)

    def handleEvent(self, event: pg.event.Event) -> None:
        if event.type == pg.KEYDOWN and event.key == pg.K_SPACE:
            self.manager.changeScene("brett")

    def update(self) -> None:
        pass

    def draw(self) -> None:
        self.screen.fill((30, 60, 140))
        textImage = self.font.render("Mellomrom starter spillet", True, (255, 255, 255))
        self.screen.blit(textImage, (60, 180))


class Level:
    def __init__(self, screen: pg.Surface, manager: SceneManager) -> None:
        self.screen = screen
        self.manager = manager
        self.rect = pg.Rect(280, 180, 40, 40)

    def handleEvent(self, event: pg.event.Event) -> None:
        if event.type == pg.KEYDOWN and event.key == pg.K_ESCAPE:
            self.manager.changeScene("meny")

    def update(self) -> None:
        pressedKeys = pg.key.get_pressed()
        if pressedKeys[pg.K_LEFT]:
            self.rect.x -= 5
        if pressedKeys[pg.K_RIGHT]:
            self.rect.x += 5

    def draw(self) -> None:
        self.screen.fill((255, 255, 255))
        pg.draw.rect(self.screen, (210, 50, 50), self.rect)


class Game:
    def __init__(self) -> None:
        pg.init()
        self.screen = pg.display.set_mode((600, 400))
        self.clock = pg.time.Clock()
        self.manager = SceneManager("meny")
        self.scenes = {
            "meny": Menu(self.screen, self.manager),
            "brett": Level(self.screen, self.manager),
        }

    def startGame(self) -> None:
        running = True
        while running:
            scene = self.scenes[self.manager.current]
            for event in pg.event.get():
                if event.type == pg.QUIT:
                    running = False
                scene.handleEvent(event)
            scene.update()
            scene.draw()
            pg.display.flip()
            self.clock.tick(60)
        pg.quit()


if __name__ == "__main__":
    game = Game()
    game.startGame()
```

## Slik virker det

1. `self.scenes` er en [ordbok](../../ordboker/nokler-og-verdier/). Nøkkelen er navnet, og verdien er objektet.
2. Spill-løkka henter objektet som er aktivt, og kaller de samme tre metodene uansett hvilket det er.
3. Når spilleren trykker på mellomrom, ber menyen `manager` om å bytte. I neste runde henter løkka brettet i stedet.

Alle skjermene må ha metodene `handleEvent`, `update` og `draw`. Det er det samme prinsippet som polymorfisme: samme metodenavn, ulik oppførsel.

## Tilbake dit du var

`self.previous` husker den forrige skjermen. En pausemeny kan bruke den til å sende spilleren tilbake til riktig brett:

`self.manager.changeScene(self.manager.previous)`

## Når lønner det seg?

Har spillet bare én skjerm, trenger du det ikke. Har det meny, flere brett og sluttskjerm, blir koden mye enklere å lese. Lag det tidlig. Det er mer arbeid å bygge om et ferdig spill.
