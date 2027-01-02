---
quiz:
    - type: flervalg
      tekst: Hvor i vinduet er punktet (0, 0)?
      valg: [Øverst til venstre, Nederst til venstre, Midt i vinduet, Øverst til høyre]
      riktig: 1
      hint: Det er ikke som i matematikken.
      forklaring: x øker mot høyre, og y øker nedover.
    - type: flervalg
      tekst: 'I `pg.draw.circle(screen, RED, (300, 200), 40)`: Hva er 40?'
      valg: [Radius, Bredden, Tykkelsen på kanten, Høyden fra bunnen]
      riktig: 1
      hint: (300, 200) er sentrum.
      forklaring: Sirkelen er 80 piksler bred, fordi radius er halve bredden.
    - type: flervalg
      tekst: En rød sirkel tegnes først, og så et blått rektangel på samme sted. Hva ser du?
      valg: [Rektangelet ligger oppå sirkelen, Sirkelen ligger oppå rektangelet, De blandes til lilla, Bare sirkelen vises]
      riktig: 1
      hint: Det er som å male.
      forklaring: Det som tegnes sist, dekker det som er tegnet før.
---

Alt i PyGame tegnes med koordinater. Du tegner bakfra og framover, som når du maler et bilde.

## Koordinatene

Punktet (0, 0) er øverst til venstre. x blir større mot høyre, og y blir større **nedover**. I et vindu på 600 × 400 er midten (300, 200), og hjørnet nede til høyre er (600, 400).

## Farger

En farge er en tuppel med tre tall fra 0 til 255: rødt, grønt og blått. Lag fargene som konstanter øverst:

```python
# Farger som rød, grønn og blå
WHITE = (255, 255, 255)
RED = (210, 50, 50)
GREEN = (40, 140, 70)
print(len(RED))
```

```text
3
```

## Figurer og tekst

```python
# Tegner figurer og tekst
import pygame as pg

WIDTH = 600
HEIGHT = 400
WHITE = (255, 255, 255)
BLACK = (0, 0, 0)
RED = (210, 50, 50)
GREEN = (40, 140, 70)
BLUE = (50, 90, 200)

pg.init()
screen = pg.display.set_mode((WIDTH, HEIGHT))
clock = pg.time.Clock()
font = pg.font.SysFont("Arial", 32)

running = True
while running:
    for event in pg.event.get():
        if event.type == pg.QUIT:
            running = False

    screen.fill(WHITE)
    pg.draw.rect(screen, BLUE, (40, 100, 150, 90))
    pg.draw.circle(screen, RED, (300, 145), 45)
    pg.draw.polygon(screen, GREEN, [(420, 190), (560, 190), (490, 100)])
    pg.draw.line(screen, BLACK, (40, 240), (560, 240), 4)
    textImage = font.render("Hei, PyGame!", True, BLACK)
    screen.blit(textImage, (40, 280))
    pg.display.flip()
    clock.tick(60)

pg.quit()
```

![Et vindu med et blått rektangel, en rød sirkel, en grønn trekant, en svart strek og teksten Hei, PyGame!](/eksempler/pygame-tegning.png)

| Kode | Tallene betyr |
|---|---|
| `pg.draw.rect(screen, BLUE, (40, 100, 150, 90))` | x, y, bredde og høyde. Punktet er hjørnet øverst til venstre |
| `pg.draw.circle(screen, RED, (300, 145), 45)` | sentrum og radius |
| `pg.draw.polygon(…)` | en liste med hjørner |
| `pg.draw.line(…)` | startpunkt, sluttpunkt og tykkelse |

Et ekstra tall til slutt i `rect` og `circle` gir bare en kant med denne tykkelsen.

## Tekst

Tekst må gjøres om til et bilde først:

1. Lag fonten **før** løkka. Det er tregt å lage den på nytt hver gang.
2. `font.render(tekst, True, farge)` lager et bilde av teksten. `True` gir glatte kanter.
3. `screen.blit(bilde, (x, y))` setter bildet inn i vinduet.

## Rekkefølgen

Det som tegnes sist, havner øverst. Derfor står `screen.fill` først og `flip` til slutt.

## Bilder fra fil

```python
# Viser et bilde fra mappen src
from pathlib import Path
import pygame as pg

SRC = Path(__file__).resolve().parent / "src"

pg.init()
screen = pg.display.set_mode((600, 400))
try:
    ballImage = pg.image.load(SRC / "ball.png")
    ballImage = pg.transform.scale(ballImage, (80, 80))
    screen.blit(ballImage, (100, 100))
except FileNotFoundError:
    print("Fant ikke bildet")
pg.quit()
```

Her vises «Fant ikke bildet» i terminalen hvis filen mangler. I et spill laster du bildet før løkka, og bruker `blit` inne i løkka. Se [Filstier med Path](../../filer/filstier/).
