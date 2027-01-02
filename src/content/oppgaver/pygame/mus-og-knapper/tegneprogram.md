---
tittel: Et lite tegneprogram
niva: grunnleggende
rekkefolge: 1
---

a) Lag et program som tegner en prikk i hvert bilde så lenge venstre museknapp er nede.

b) Høyre museknapp skal slette alt.

c) Hvorfor må prikkene lagres i en liste?

## Hint

`pg.mouse.get_pressed()[0]` er `True` så lenge venstre knapp er nede.

## Løsning

```python
# Tegner så lenge venstre museknapp er nede
import pygame as pg

pg.init()
screen = pg.display.set_mode((600, 400))
clock = pg.time.Clock()
dots = []

running = True
while running:
    for event in pg.event.get():
        if event.type == pg.QUIT:
            running = False
        if event.type == pg.MOUSEBUTTONDOWN and event.button == 3:
            dots = []

    if pg.mouse.get_pressed()[0]:
        dots.append(pg.mouse.get_pos())

    screen.fill((255, 255, 255))
    for dot in dots:
        pg.draw.circle(screen, (30, 60, 140), dot, 5)
    pg.display.flip()
    clock.tick(60)

pg.quit()
```

Vinduet males hvitt i hver runde. Det som ikke er lagret, ville forsvunnet etter ett bilde.
