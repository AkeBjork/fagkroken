---
tittel: Tegn et flagg
niva: grunnleggende
rekkefolge: 1
---

a) Tegn flagget til Japan: hvit bakgrunn med en rød sirkel midt i.

b) Regn ut midten av vinduet med konstantene for bredde og høyde.

c) Endre størrelsen på vinduet. Er sirkelen fortsatt i midten?

## Hint

Midten er halve bredden og halve høyden. Bruk `//` for å få heltall.

## Løsning

```python
# Det japanske flagget
import pygame as pg

WIDTH = 600
HEIGHT = 400
WHITE = (255, 255, 255)
RED = (190, 0, 40)

pg.init()
screen = pg.display.set_mode((WIDTH, HEIGHT))
clock = pg.time.Clock()

running = True
while running:
    for event in pg.event.get():
        if event.type == pg.QUIT:
            running = False

    screen.fill(WHITE)
    pg.draw.circle(screen, RED, (WIDTH // 2, HEIGHT // 2), 120)
    pg.display.flip()
    clock.tick(60)

pg.quit()
```

Ja, fordi midten regnes ut fra konstantene.
