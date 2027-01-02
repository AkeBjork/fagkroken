---
tittel: 'Oppgave 4: Robotgressklipperen'
niva: utfordring
rekkefolge: 4
---

En robot klipper en plen på 10 × 10 ruter. Den starter i et hjørne. I hvert steg velger den en tilfeldig retning (opp, ned, høyre, venstre) og går én rute hvis den ikke havner utenfor plenen. Ruten den kommer til, blir klippet.

a) Lag klassene `Lawn` og `Robot`. Hva bør hver av dem ha ansvar for?

b) Lag en simulering som kjører til hele plenen er klippet, og returnerer antall steg.

c) Kjør simuleringen 50 ganger, og skriv ut gjennomsnittet.

d) Foreslå en smartere måte å gå på, og forklar hvorfor den er bedre. Hvor få steg er mulig?

## Hint

Plenen kan være en todimensjonal liste med `False` for uklippet og `True` for klippet.

Hold orden på hvor mange ruter som er igjen, så slipper du å telle hele plenen i hvert steg.

## Løsning

a) `Lawn` vet hvilke ruter som er klippet og hvor kantene er. `Robot` vet hvor den er, og hvordan den går.

```python
# Simulerer en robot som klipper en plen ved å gå tilfeldig
import random as rd


class Lawn:
    def __init__(self, size: int) -> None:
        self.size = size
        self.remaining = size * size
        self.isCut = []
        for i in range(size):
            self.isCut.append([False] * size)

    def isInside(self, row: int, column: int) -> bool:
        return 0 <= row < self.size and 0 <= column < self.size

    def cut(self, row: int, column: int) -> None:
        if not self.isCut[row][column]:
            self.isCut[row][column] = True
            self.remaining -= 1


class Robot:
    def __init__(self, lawn: Lawn) -> None:
        self.lawn = lawn
        self.row = 0
        self.column = 0
        self.steps = 0
        lawn.cut(0, 0)

    def move(self) -> None:
        rowStep, columnStep = rd.choice([(-1, 0), (1, 0), (0, -1), (0, 1)])
        if self.lawn.isInside(self.row + rowStep, self.column + columnStep):
            self.row += rowStep
            self.column += columnStep
            self.lawn.cut(self.row, self.column)
        self.steps += 1


def simulate(size: int) -> int:
    lawn = Lawn(size)
    robot = Robot(lawn)
    while lawn.remaining > 0:
        robot.move()
    return robot.steps


if __name__ == "__main__":
    total = 0
    for i in range(50):
        total += simulate(10)
    print(f"Gjennomsnitt: {total / 50:.0f} steg")
```

Gjennomsnittet blir ofte over tusen steg, og varierer fra kjøring til kjøring.

d) Går roboten fram og tilbake, rad for rad, besøker den hver rute nøyaktig én gang. Da holder det med 99 steg, fordi den første ruten er klippet fra start. Færre er ikke mulig, siden hvert steg klipper høyst én ny rute. En mellomting er å velge en uklippet naborute når det finnes en.
