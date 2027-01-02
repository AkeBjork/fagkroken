---
quiz:
    - type: flervalg
      tekst: Hva er en spill-løkke?
      valg: [En løkke som tegner bildet på nytt mange ganger i sekundet, En løkke som spiller musikk, En løkke som kjører én gang, En liste med spill]
      riktig: 1
      hint: Hva er en film satt sammen av?
      forklaring: Programmet sjekker hendelser, flytter ting og tegner alt på nytt, for eksempel 60 ganger i sekundet.
    - type: flervalg
      tekst: 'Hva gjør `clock.tick(60)`?'
      valg: [Sørger for at løkka går høyst 60 ganger i sekundet, Stopper spillet etter 60 sekunder, Viser klokka, Lager 60 figurer]
      riktig: 1
      hint: FPS står for «frames per second».
      forklaring: Uten klokka går løkka så fort maskinen klarer, og farten blir ulik fra maskin til maskin.
    - type: flervalg
      tekst: Alt er tegnet, men vinduet er tomt. Hva er trolig glemt?
      valg: ['`pg.display.flip()`', '`pg.quit()`', '`import random`', '`print()`']
      riktig: 1
      hint: Tegningen gjøres i det skjulte først.
      forklaring: '`flip` viser det som er tegnet siden sist.'
---

PyGame er et bibliotek for å lage spill i Python. Alle spill har en løkke som tegner bildet på nytt mange ganger i sekundet.

## Installer PyGame

Skriv dette i terminalen i VS Code:

```text
python -m pip install pygame
```

Bruk Python 3.13. Kall aldri din egen fil `pygame.py`. Da importerer Python din fil i stedet for biblioteket.

## Det minste programmet

```python
# Et tomt vindu som kan lukkes
import pygame as pg

WIDTH = 600
HEIGHT = 400
FPS = 60
WHITE = (255, 255, 255)

pg.init()
screen = pg.display.set_mode((WIDTH, HEIGHT))
pg.display.set_caption("Mitt første spill")
clock = pg.time.Clock()

running = True
while running:
    for event in pg.event.get():
        if event.type == pg.QUIT:
            running = False

    screen.fill(WHITE)
    pg.display.flip()
    clock.tick(FPS)

pg.quit()
```

## Oppsettet

Det som står før løkka, gjøres bare én gang:

- `pg.init()` starter PyGame.
- `set_mode` lager vinduet. Legg merke til de doble parentesene: størrelsen er en tuppel.
- `pg.time.Clock()` lager en klokke som holder farten.

## Spill-løkka

Hver runde i løkka lager ett bilde:

<div class="diagram"><svg viewBox="0 0 340 252" width="340" height="252" role="img" aria-labelledby="spill-tittel spill-tekst"><title id="spill-tittel">Stegene i spill-løkka</title><desc id="spill-tekst">Fem steg under hverandre: hendelser, oppdatere, tegne, vise og vente. En pil går fra det siste steget tilbake til det første.</desc><defs><marker id="spill-spiss" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="spiss" d="M0 0L10 5L0 10z"/></marker></defs><g class="form"><rect x="1" y="1" width="250" height="34"/><rect x="1" y="55" width="250" height="34"/><rect x="1" y="109" width="250" height="34"/><rect x="1" y="163" width="250" height="34"/><rect x="1" y="217" width="250" height="34"/></g><g text-anchor="middle"><text x="126" y="23">1. Hendelser: hva gjorde brukeren?</text><text x="126" y="77">2. Oppdatere: flytt ting</text><text x="126" y="131">3. Tegne: alt på nytt</text><text x="126" y="185">4. Vise: flip</text><text x="126" y="239">5. Vente: tick</text></g><path class="pil" d="M126 35V53M126 89V107M126 143V161M126 197V215" marker-end="url(#spill-spiss)" marker-mid="url(#spill-spiss)"/><path class="pil" d="M251 234H310V18H253" marker-end="url(#spill-spiss)"/></svg></div>

`pg.event.get()` henter alt brukeren har gjort siden sist. Klikk på krysset gir hendelsen `pg.QUIT`. Da blir `running` til `False`, og løkka slutter.

`pg.quit()` står etter løkka og lukker vinduet.

## Klokka

`clock.tick(FPS)` venter litt, så løkka går 60 ganger i sekundet. Uten den ville spillet gått fortere på en rask maskin enn på en treg.

Fart måles i piksler per bilde. En figur som flytter seg 4 piksler per bilde, flytter seg 4 · 60 = 240 piksler i sekundet.

## Vanlige feil

| Problem | Årsak |
|---|---|
| vinduet svarer ikke | `pg.event.get()` mangler i løkka |
| vinduet er svart eller tomt | `flip` mangler |
| vinduet lukkes med en gang | `while`-løkka mangler, eller innrykket er feil |
| `No module named pygame` | PyGame er installert i en annen Python-versjon |
