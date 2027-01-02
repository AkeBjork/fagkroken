---
tittel: Ditt eget vindu
niva: grunnleggende
rekkefolge: 1
---

a) Lag et vindu på 800 × 600 med mørkeblå bakgrunn og din egen tittel.

b) Hva skjer hvis du fjerner linjen med `pg.display.flip()`?

c) Hva betyr de tre tallene i fargen?

## Hint

Bytt ut størrelsen, teksten og fargen i det minste programmet.

## Løsning

```python
# Et mørkeblått vindu på 800 x 600
import pygame as pg

WIDTH = 800
HEIGHT = 600
FPS = 60
NAVY = (20, 30, 90)

pg.init()
screen = pg.display.set_mode((WIDTH, HEIGHT))
pg.display.set_caption("Nattehimmel")
clock = pg.time.Clock()

running = True
while running:
    for event in pg.event.get():
        if event.type == pg.QUIT:
            running = False

    screen.fill(NAVY)
    pg.display.flip()
    clock.tick(FPS)

pg.quit()
```

Uten `flip` blir fargen aldri vist. Tallene er mengden rødt, grønt og blått, fra 0 til 255.
