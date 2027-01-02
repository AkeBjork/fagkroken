---
tittel: Legg til en sluttskjerm
niva: middels
rekkefolge: 2
---

Bygg videre på eksemplet i forklaringen.

a) Lag klassen `GameOver` med teksten «Spillet er over».

b) Når firkanten på brettet går ut av vinduet, skal sluttskjermen vises.

c) Enter på sluttskjermen sender spilleren til menyen.

d) Hva er feil når spilleren starter på nytt, og hvordan kan du rette det?

## Hint

Sluttskjermen trenger de samme tre metodene som de andre. Husk å legge den inn i ordboken.

## Løsning

Den nye klassen ligner på `Menu`:

```python
# Sluttskjermen har de samme metodene som de andre skjermene
import pygame as pg


class GameOver:
    def __init__(self, screen, manager) -> None:
        self.screen = screen
        self.manager = manager
        self.font = pg.font.SysFont("Arial", 32)

    def handleEvent(self, event) -> None:
        if event.type == pg.KEYDOWN and event.key == pg.K_RETURN:
            self.manager.changeScene("meny")

    def update(self) -> None:
        pass

    def draw(self) -> None:
        self.screen.fill((60, 20, 20))
        textImage = self.font.render("Spillet er over", True, (255, 255, 255))
        self.screen.blit(textImage, (180, 180))
```

Legg til `"slutt": GameOver(self.screen, self.manager)` i `self.scenes`. Nederst i `update` i `Level` skriver du `if self.rect.right < 0 or self.rect.x > self.screen.get_width():` og kaller `self.manager.changeScene("slutt")`.

d) Firkanten er fortsatt utenfor vinduet, så spillet er over med en gang. Sett `self.rect.x = 280` rett før du bytter til sluttskjermen. Da er brettet klart til neste gang.
