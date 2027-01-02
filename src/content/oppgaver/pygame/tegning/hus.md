---
tittel: Et hus
niva: middels
rekkefolge: 2
---

a) Tegn et hus med vegg, tak, dør og et vindu.

b) Lag himmel og gress bak huset.

c) Skriv «Mitt hus» øverst.

d) Hvilken rekkefølge må ting tegnes i?

## Hint

Taket er en trekant, som lages med `pg.draw.polygon`.

## Løsning

```python
# Tegner et hus bakfra og framover
import pygame as pg

SKY = (170, 210, 240)
GRASS = (90, 160, 80)
WALL = (230, 200, 120)
ROOF = (140, 50, 40)
BROWN = (90, 60, 40)
WHITE = (255, 255, 255)
BLACK = (0, 0, 0)

pg.init()
screen = pg.display.set_mode((600, 400))
clock = pg.time.Clock()
font = pg.font.SysFont("Arial", 36)
textImage = font.render("Mitt hus", True, BLACK)

running = True
while running:
    for event in pg.event.get():
        if event.type == pg.QUIT:
            running = False

    screen.fill(SKY)
    pg.draw.rect(screen, GRASS, (0, 300, 600, 100))
    pg.draw.rect(screen, WALL, (200, 200, 200, 130))
    pg.draw.polygon(screen, ROOF, [(180, 200), (420, 200), (300, 110)])
    pg.draw.rect(screen, BROWN, (230, 250, 45, 80))
    pg.draw.rect(screen, WHITE, (320, 230, 50, 50))
    screen.blit(textImage, (20, 20))
    pg.display.flip()
    clock.tick(60)

pg.quit()
```

Det som er lengst bak, tegnes først: himmel, gress, vegg, tak, og til slutt dør og vindu.
