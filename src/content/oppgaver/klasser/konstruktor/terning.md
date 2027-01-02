---
tittel: En terning med valgfritt antall sider
niva: utfordring
rekkefolge: 3
---

a) Lag klassen `Dice` med antall sider, der 6 er standard. Den skal også huske alle kastene.

b) Stopp med `ValueError` hvis antall sider er mindre enn 2.

c) Lag en metode som kaster terningen, lagrer resultatet og returnerer det.

d) Kast en terning med 20 sider 1000 ganger. Sjekk at alle kastene er fra 1 til 20.

e) Prøv å lage en terning med 1 side, og fang feilen.

## Hint

`rd.randint(1, self.sides)` gir et tilfeldig tall for akkurat denne terningen.

## Løsning

```python
# En terning som husker kastene sine
import random as rd

class Dice:
    def __init__(self, sides: int = 6) -> None:
        if sides < 2:
            raise ValueError("Terningen må ha minst 2 sider")
        self.sides = sides
        self.throws = []

    def throwDice(self) -> int:
        result = rd.randint(1, self.sides)
        self.throws.append(result)
        return result

dice = Dice(20)
for i in range(1000):
    dice.throwDice()
print(len(dice.throws))
print(min(dice.throws) >= 1 and max(dice.throws) <= 20)

try:
    badDice = Dice(1)
except ValueError as error:
    print(error)
```

```text
1000
True
Terningen må ha minst 2 sider
```
