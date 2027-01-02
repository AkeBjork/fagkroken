---
tittel: Bakgrunnen skifter farge
niva: middels
rekkefolge: 2
---

a) La bakgrunnen gå sakte fra svart til hvit.

b) Når den er hvit, skal den begynne på svart igjen.

c) Hvor lang tid tar det med 60 bilder i sekundet når lysstyrken øker med 1 per bilde?

## Hint

Bruk en variabel for lysstyrken, og øk den i hver runde. Alle tre tallene i fargen skal være like.

## Løsning

```python
# Lysstyrken øker med 1 for hvert bilde
import pygame as pg

FPS = 60

pg.init()
screen = pg.display.set_mode((600, 400))
clock = pg.time.Clock()

brightness = 0
running = True
while running:
    for event in pg.event.get():
        if event.type == pg.QUIT:
            running = False

    brightness += 1
    if brightness > 255:
        brightness = 0

    screen.fill((brightness, brightness, brightness))
    pg.display.flip()
    clock.tick(FPS)

pg.quit()
```

256 bilder delt på 60 er omtrent 4,3 sekunder.
