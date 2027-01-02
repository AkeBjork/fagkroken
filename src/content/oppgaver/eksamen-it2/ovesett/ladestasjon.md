---
tittel: 'Oppgave 2: Ladestasjonen'
niva: middels
rekkefolge: 2
---

En ladestasjon har flere ladepunkter. Hvert ladepunkt har et nummer og en effekt i kilowatt, og er enten ledig eller opptatt. Ladepunktene finnes bare som en del av stasjonen.

a) Tegn et klassediagram med `ChargingStation` og `ChargingPoint`. Hvilken relasjon er riktig, og hvorfor?

b) Programmer klassene. Det skal gå an å legge til et ladepunkt, starte lading på det ledige punktet med høyest effekt, og avslutte ladingen på et bestemt punkt.

c) Effekten må være over 0. Gi en tydelig feil hvis den ikke er det.

d) Skriv et testprogram som viser vanlig bruk, hva som skjer når alt er opptatt, og en ugyldig effekt.

## Hint

La stasjonen opprette ladepunktene selv. En metode som ikke finner noe ledig punkt, kan returnere `None`.

Bruk `raise ValueError("…")` når effekten er ugyldig.

## Løsning

a) Komposisjon, med fylt diamant ved `ChargingStation`. Stasjonen oppretter ladepunktene, og de har ingen mening uten den. Multiplisiteten er 1 på stasjonen og 0..* på ladepunktene.

- `ChargingStation`: `name`, `chargingPoints`, `addPoint()`, `startCharging()`, `stopCharging()`
- `ChargingPoint`: `number`, `power`, `isBusy`

```python
# En ladestasjon med ladepunkter (komposisjon)
class ChargingPoint:
    def __init__(self, number: int, power: int) -> None:
        if power <= 0:
            raise ValueError("Effekten må være over 0 kW")
        self.number = number
        self.power = power
        self.isBusy = False


class ChargingStation:
    def __init__(self, name: str) -> None:
        self.name = name
        self.chargingPoints = []

    def addPoint(self, power: int) -> None:
        self.chargingPoints.append(ChargingPoint(len(self.chargingPoints) + 1, power))

    def startCharging(self) -> ChargingPoint | None:
        best = None
        for chargingPoint in self.chargingPoints:
            if not chargingPoint.isBusy and (best is None or chargingPoint.power > best.power):
                best = chargingPoint
        if best is not None:
            best.isBusy = True
        return best

    def stopCharging(self, number: int) -> bool:
        for chargingPoint in self.chargingPoints:
            if chargingPoint.number == number and chargingPoint.isBusy:
                chargingPoint.isBusy = False
                return True
        return False


if __name__ == "__main__":
    station = ChargingStation("Fjellkroa")
    station.addPoint(50)
    station.addPoint(150)

    print(station.startCharging().number)
    print(station.startCharging().number)
    print(station.startCharging())
    print(station.stopCharging(2))
    print(station.stopCharging(9))

    try:
        station.addPoint(-10)
    except ValueError as error:
        print(error)
```

```text
2
1
None
True
False
Effekten må være over 0 kW
```

Punkt 2 blir valgt først, fordi det har høyest effekt. Testen dekker vanlig bruk, full stasjon, et nummer som ikke finnes, og ugyldig effekt.
