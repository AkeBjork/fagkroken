---
tittel: Samle mynten
niva: grunnleggende
rekkefolge: 1
---

a) Lag en rund spiller som styres med piltastene, og en mynt på et tilfeldig sted.

b) Når spilleren treffer mynten, skal mynten flytte seg til et nytt sted.

c) Vis antall mynter i tittelen på vinduet.

## Hint

Avstanden er `m.sqrt(dx ** 2 + dy ** 2)`. Sammenlign den med radiene til sammen.

## Løsning

```python
# Spilleren samler mynter
import math as m
import random as rd
import pygame as pg

WIDTH = 600
HEIGHT = 400
PLAYER_RADIUS = 20
COIN_RADIUS = 10

pg.init()
screen = pg.display.set_mode((WIDTH, HEIGHT))
clock = pg.time.Clock()

x = 300
y = 200
coinX = 100
coinY = 100
coinCount = 0

running = True
while running:
    for event in pg.event.get():
        if event.type == pg.QUIT:
            running = False

    pressedKeys = pg.key.get_pressed()
    if pressedKeys[pg.K_LEFT]:
        x -= 5
    if pressedKeys[pg.K_RIGHT]:
        x += 5
    if pressedKeys[pg.K_UP]:
        y -= 5
    if pressedKeys[pg.K_DOWN]:
        y += 5

    distance = m.sqrt((x - coinX) ** 2 + (y - coinY) ** 2)
    if distance < PLAYER_RADIUS + COIN_RADIUS:
        coinCount += 1
        coinX = rd.randint(COIN_RADIUS, WIDTH - COIN_RADIUS)
        coinY = rd.randint(COIN_RADIUS, HEIGHT - COIN_RADIUS)
        pg.display.set_caption(f"Mynter: {coinCount}")

    screen.fill((255, 255, 255))
    pg.draw.circle(screen, (220, 170, 0), (coinX, coinY), COIN_RADIUS)
    pg.draw.circle(screen, (50, 90, 200), (x, y), PLAYER_RADIUS)
    pg.display.flip()
    clock.tick(60)

pg.quit()
```
