---
tittel: En ball med tyngdekraft
niva: utfordring
rekkefolge: 3
---

a) Lag en ball der farten nedover øker med 1 for hvert bilde.

b) Når ballen treffer gulvet, skal den sprette opp igjen med litt mindre fart.

c) Hvorfor må du sette `y` tilbake til gulvet når ballen treffer?

d) La ballen stoppe når den nesten ikke spretter lenger.

## Hint

Farten etter sprettet kan være `-ySpeed * 4 // 5`, altså 80 prosent i motsatt retning.

## Løsning

```python
# Ballen faller fortere og fortere og spretter lavere og lavere
import pygame as pg

WIDTH = 600
HEIGHT = 400
RADIUS = 20
GRAVITY = 1

pg.init()
screen = pg.display.set_mode((WIDTH, HEIGHT))
clock = pg.time.Clock()

y = 50
ySpeed = 0
isMoving = True

running = True
while running:
    for event in pg.event.get():
        if event.type == pg.QUIT:
            running = False

    if isMoving:
        ySpeed += GRAVITY
        y += ySpeed
        if y + RADIUS >= HEIGHT:
            y = HEIGHT - RADIUS
            ySpeed = -(ySpeed * 4 // 5)
            if abs(ySpeed) < 3:
                isMoving = False

    screen.fill((255, 255, 255))
    pg.draw.circle(screen, (210, 50, 50), (300, y), RADIUS)
    pg.display.flip()
    clock.tick(60)

pg.quit()
```

Uten å sette `y` tilbake kan ballen være under gulvet også i neste bilde. Da snur farten to ganger, og ballen blir hengende fast.
