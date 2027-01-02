---
tittel: Stjernehimmel
niva: utfordring
rekkefolge: 3
---

a) Tegn 100 stjerner med tilfeldig plass og størrelse på en mørk himmel.

b) Stjernene skal stå stille. Hvor i koden må de lages?

c) Hva skjer hvis plassen lages inne i løkka?

## Hint

Lag en liste med tupler før løkka: x, y og radius. Gå gjennom listen når du tegner.

## Løsning

```python
# Stjernene lages én gang og tegnes i hver runde
import random as rd
import pygame as pg

WIDTH = 600
HEIGHT = 400
NAVY = (15, 20, 60)
YELLOW = (255, 240, 180)

pg.init()
screen = pg.display.set_mode((WIDTH, HEIGHT))
clock = pg.time.Clock()

stars = []
for i in range(100):
    stars.append((rd.randint(0, WIDTH), rd.randint(0, HEIGHT), rd.randint(1, 3)))

running = True
while running:
    for event in pg.event.get():
        if event.type == pg.QUIT:
            running = False

    screen.fill(NAVY)
    for x, y, radius in stars:
        pg.draw.circle(screen, YELLOW, (x, y), radius)
    pg.display.flip()
    clock.tick(60)

pg.quit()
```

Inne i løkka ville stjernene fått ny plass 60 ganger i sekundet, og himmelen ville flimret.
