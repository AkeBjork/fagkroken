---
tittel: En ball som faller
niva: grunnleggende
rekkefolge: 1
---

a) Lag en ball som starter øverst og faller nedover med fart 3.

b) Når hele ballen er ute av vinduet, skal den starte på toppen igjen.

c) Gi den en ny, tilfeldig x-plass hver gang.

## Hint

Hele ballen er ute når toppen av den, `y - RADIUS`, er større enn høyden.

## Løsning

```python
# En ball faller og starter på nytt fra toppen
import random as rd
import pygame as pg

WIDTH = 600
HEIGHT = 400
RADIUS = 15

pg.init()
screen = pg.display.set_mode((WIDTH, HEIGHT))
clock = pg.time.Clock()

x = 300
y = -RADIUS
ySpeed = 3

running = True
while running:
    for event in pg.event.get():
        if event.type == pg.QUIT:
            running = False

    y += ySpeed
    if y - RADIUS > HEIGHT:
        y = -RADIUS
        x = rd.randint(RADIUS, WIDTH - RADIUS)

    screen.fill((255, 255, 255))
    pg.draw.circle(screen, (50, 90, 200), (x, y), RADIUS)
    pg.display.flip()
    clock.tick(60)

pg.quit()
```
