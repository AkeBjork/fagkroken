---
tittel: Testprogram for en heis
niva: utfordring
rekkefolge: 3
---

Denne klassen styrer en heis:

```python
# En heis som kan flytte seg mellom etasjer
class Elevator:
    def __init__(self, topFloor: int) -> None:
        self.topFloor = topFloor
        self.floor = 1

    def goTo(self, floor: int) -> None:
        self.floor = floor
```

a) Lag et testprogram som viser to logiske feil.

b) Finn noe som gir et unntak når etasjen brukes videre.

c) Skriv `goTo` på nytt, slik at gale verdier stoppes med `raise` og en forklarende melding.

d) Lag et testprogram som prøver gyldige og ugyldige verdier, og som viser at heisen står riktig til slutt.

## Hint

Hva skjer med etasje 0, etasje 99 og teksten `"to"`?

## Løsning

a) og b) `goTo(0)` og `goTo(99)` godtas i et bygg med fem etasjer. `goTo("to")` godtas også, og da gir for eksempel `elevator.floor + 1` et `TypeError`.

```python
# Heisen stopper gale verdier før den flytter seg
class Elevator:
    def __init__(self, topFloor: int) -> None:
        self.topFloor = topFloor
        self.floor = 1

    def goTo(self, floor: int) -> None:
        if not isinstance(floor, int):
            raise TypeError("Etasjen må være et heltall")
        if floor < 1 or floor > self.topFloor:
            raise ValueError(f"Velg en etasje fra 1 til {self.topFloor}")
        self.floor = floor


if __name__ == "__main__":
    elevator = Elevator(5)
    for floor in [4, 1, 5, 0, 99, "to"]:
        try:
            elevator.goTo(floor)
            print(f"Kjørte til {floor}")
        except (ValueError, TypeError) as error:
            print(f"Stoppet: {error}")
    assert elevator.floor == 5, "Heisen skal stå i 5. etasje"
    print("Heisen står riktig")
```

```text
Kjørte til 4
Kjørte til 1
Kjørte til 5
Stoppet: Velg en etasje fra 1 til 5
Stoppet: Velg en etasje fra 1 til 5
Stoppet: Etasjen må være et heltall
Heisen står riktig
```
