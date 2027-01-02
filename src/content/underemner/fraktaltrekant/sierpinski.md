---
quiz:
    - type: flervalg
      tekst: Hva kjennetegner en fraktal?
      valg: [Den har det samme mønsteret når du zoomer inn, Den har alltid tre farger, Den er helt tilfeldig, Den kan bare tegnes for hånd]
      riktig: 1
      hint: Se på en av de små trekantene.
      forklaring: Hver del ligner på helheten. Det kalles selvlikhet.
    - type: flervalg
      tekst: Punktet er (100, 40) og hjørnet er (200, 0). Hva er midt mellom dem?
      valg: ['(150, 20)', '(300, 40)', '(100, 40)', '(50, 20)']
      riktig: 1
      hint: Ta gjennomsnittet av x-verdiene og av y-verdiene.
      forklaring: '(100 + 200) / 2 = 150 og (40 + 0) / 2 = 20.'
---

En fraktal er et mønster som gjentar seg selv, uansett hvor langt du zoomer inn. Den mest kjente trekanten heter Sierpinski-trekanten, og den kan tegnes med en overraskende enkel regel.

## Regelen

1. Lag tre hjørner.
2. Velg et startpunkt inni trekanten.
3. Velg et tilfeldig hjørne.
4. Gå halvveis fra punktet til hjørnet, og tegn et punkt der.
5. Gjenta steg 3 og 4 mange tusen ganger.

Selv om hjørnet er tilfeldig, kommer det alltid fram et fast mønster.

## Programmet

Klassen `Fractal` regner, og klassen `Game` tegner.

```python
# Tegner Sierpinski-trekanten punkt for punkt
import random as rd
import pygame as pg


class Fractal:
    def __init__(self, corners: list) -> None:
        self.corners = corners
        self.x, self.y = corners[0]

    def nextPoint(self) -> tuple:
        cornerX, cornerY = rd.choice(self.corners)
        self.x = (self.x + cornerX) / 2
        self.y = (self.y + cornerY) / 2
        return int(self.x), int(self.y)


class Game:
    def __init__(self) -> None:
        pg.init()
        self.screen = pg.display.set_mode((500, 450))
        self.screen.fill((255, 255, 255))
        self.clock = pg.time.Clock()
        self.fractal = Fractal([(250, 10), (10, 440), (490, 440)])

    def startGame(self) -> None:
        running = True
        while running:
            for event in pg.event.get():
                if event.type == pg.QUIT:
                    running = False
            for i in range(100):
                self.screen.set_at(self.fractal.nextPoint(), (30, 60, 140))
            pg.display.flip()
            self.clock.tick(60)
        pg.quit()


if __name__ == "__main__":
    game = Game()
    game.startGame()
```

![Sierpinski-trekanten: en stor trekant satt sammen av mindre og mindre trekanter](/eksempler/fraktal-trekant.png)

- `nextPoint` velger et hjørne og går halvveis dit.
- `set_at` farger én piksel. Den krever hele tall, derfor `int()`.
- `fill` står **før** løkka. Her skal de gamle punktene bli liggende.
- 100 punkter per bilde og 60 bilder i sekundet gir 6000 punkter i sekundet.

## Hvorfor blir det et mønster?

Går du halvveis mot et hjørne, havner du alltid i en halvt så stor kopi av trekanten ved det hjørnet. Trekanten i midten kan du aldri treffe. Det samme gjelder inni hver av de små trekantene, og slik fortsetter det.

## Andre måter

Trekanten kan også tegnes med [rekursjon](../../algoritmer/effektivitet/): En funksjon tegner tre mindre trekanter, og hver av dem tegner tre mindre igjen, til de er små nok.

## Fraktaler i naturen

Bregner, snøfnugg, elver og lyn har også deler som ligner på helheten. I spill og film brukes fraktaler til å lage fjell og skyer.
