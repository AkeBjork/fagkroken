---
tittel: En farge for hvert hjørne
niva: middels
rekkefolge: 2
---

Bygg videre på programmet i forklaringen.

a) La punktet få en egen farge ut fra hvilket hjørne som ble valgt.

b) Hva viser fargene?

## Hint

Velg en tilfeldig indeks i stedet for et hjørne. Bruk den samme indeksen i en liste med farger.

## Løsning

Endre `nextPoint`, så den også returnerer fargen:

```python
# Fargen følger hjørnet som ble valgt
import random as rd


class Fractal:
    def __init__(self, corners: list, colors: list) -> None:
        self.corners = corners
        self.colors = colors
        self.x, self.y = corners[0]

    def nextPoint(self) -> tuple:
        index = rd.randint(0, len(self.corners) - 1)
        cornerX, cornerY = self.corners[index]
        self.x = (self.x + cornerX) / 2
        self.y = (self.y + cornerY) / 2
        return (int(self.x), int(self.y)), self.colors[index]


fractal = Fractal([(250, 10), (10, 440), (490, 440)], [(200, 40, 40), (40, 140, 70), (40, 70, 200)])
point, pointColor = fractal.nextPoint()
print(len(point), len(pointColor))
```

```text
2 3
```

I spill-løkka skriver du `point, pointColor = self.fractal.nextPoint()` og `self.screen.set_at(point, pointColor)`.

b) Hver av de tre halvt så store trekantene får sin egen farge. Det viser at hjørnet du velger, bestemmer hvilken del punktet havner i.
