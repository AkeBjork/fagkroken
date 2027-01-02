---
tittel: Voks og krymp
niva: grunnleggende
rekkefolge: 1
---

a) Lag en sirkel midt i vinduet. Den skal vokse når pil opp holdes nede, og krympe når pil ned holdes nede.

b) Radius skal alltid være mellom 5 og 150.

c) Mellomrom skal sette størrelsen tilbake til 50.

## Hint

Bruk `get_pressed` til a og `KEYDOWN` til c.

## Løsning

```python
# Sirkelen endrer størrelse med piltastene
import pygame as pg

pg.init()
screen = pg.display.set_mode((600, 400))
clock = pg.time.Clock()
radius = 50

running = True
while running:
    for event in pg.event.get():
        if event.type == pg.QUIT:
            running = False
        if event.type == pg.KEYDOWN and event.key == pg.K_SPACE:
            radius = 50

    pressedKeys = pg.key.get_pressed()
    if pressedKeys[pg.K_UP]:
        radius += 2
    if pressedKeys[pg.K_DOWN]:
        radius -= 2
    radius = max(5, min(radius, 150))

    screen.fill((255, 255, 255))
    pg.draw.circle(screen, (40, 140, 70), (300, 200), radius)
    pg.display.flip()
    clock.tick(60)

pg.quit()
```
