---
tittel: Programmet som lukker seg selv
niva: utfordring
rekkefolge: 3
---

a) Lag et vindu som lukker seg selv etter fem sekunder.

b) Tittelen på vinduet skal vise hvor mange sekunder som er igjen.

c) Hvorfor må du ikke bruke `time.sleep(5)` i spill-løkka?

## Hint

Tell antall bilder. Hvor mange bilder er det på fem sekunder?

## Løsning

```python
# Lukker vinduet etter fem sekunder
import pygame as pg

FPS = 60
SECONDS = 5

pg.init()
screen = pg.display.set_mode((400, 200))
clock = pg.time.Clock()

frameCount = 0
running = True
while running:
    for event in pg.event.get():
        if event.type == pg.QUIT:
            running = False

    frameCount += 1
    timeLeft = SECONDS - frameCount // FPS
    pg.display.set_caption(f"Lukker om {timeLeft}")
    if timeLeft == 0:
        running = False

    screen.fill((255, 255, 255))
    pg.display.flip()
    clock.tick(FPS)

pg.quit()
```

`sleep` stopper hele programmet. Da svarer ikke vinduet, og ingenting blir tegnet så lenge det varer.
