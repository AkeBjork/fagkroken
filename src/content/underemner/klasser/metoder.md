---
quiz:
    - type: flervalg
      tekst: Hva er `self` i en metode?
      valg: [Objektet metoden er kalt på, Klassen, Det første argumentet du skriver i parentesen, En tom variabel]
      riktig: 1
      hint: 'Hva er `self` i `tank.fillTank(5)`?'
      forklaring: '`self` er `tank`. Python sender det med automatisk.'
    - type: utskrift
      tekst: Hva skrives ut?
      kode:
          sprak: python
          tekst: |
              class Counter:
                  def __init__(self):
                      self.count = 0

                  def increase(self, amount):
                      self.count += amount

              counter = Counter()
              counter.increase(3)
              counter.increase(4)
              print(counter.count)
      svar: ['7']
      hint: Objektet husker verdien mellom kallene.
      forklaring: Verdien går fra 0 til 3 og så til 7.
    - type: flervalg
      tekst: 'Hva skrives ut av `print(counter.increase(3))` når metoden ikke har `return`?'
      valg: ['`None`', '3', '0', Ingenting]
      riktig: 1
      hint: Hva gir en funksjon uten `return`?
      forklaring: En metode uten `return` gir `None`, akkurat som en funksjon.
---

En metode er en funksjon som hører til en klasse. Den kan lese og endre attributtene i objektet.

## Lese og endre

```python
# En tank som kan fylles og måles
class Tank:
    def __init__(self, capacity: float) -> None:
        self.capacity = capacity
        self.waterLevel = 0.0

    def fillTank(self, amount: float) -> None:
        self.waterLevel += amount

    def getPercent(self) -> float:
        return self.waterLevel / self.capacity * 100

tank = Tank(40)
tank.fillTank(10)
print(tank.getPercent())
```

```text
25.0
```

- `fillTank` endrer objektet og returnerer ingenting. Derfor står det `-> None`.
- `getPercent` endrer ingenting, men returnerer et svar.

`self` står først i parentesen når metoden lages. Når du kaller den, skriver du bare resten: `tank.fillTank(10)`.

## La metoden passe på

Regler for objektet bør stå i klassen. Da gjelder de overalt i programmet.

```python
# Tanken kan ikke fylles mer enn den har plass til
class Tank:
    def __init__(self, capacity: float) -> None:
        self.capacity = capacity
        self.waterLevel = 0.0

    def fillTank(self, amount: float) -> bool:
        if amount < 0 or self.waterLevel + amount > self.capacity:
            return False
        self.waterLevel += amount
        return True

tank = Tank(40)
print(tank.fillTank(30))
print(tank.fillTank(20))
print(tank.waterLevel)
```

```text
True
False
30.0
```

Å returnere `True` eller `False` gjør at resten av programmet kan gi brukeren en melding.

## En metode kan kalle en annen

```python
# isFull bruker getPercent i samme objekt
class Tank:
    def __init__(self, capacity: float, waterLevel: float) -> None:
        self.capacity = capacity
        self.waterLevel = waterLevel

    def getPercent(self) -> float:
        return self.waterLevel / self.capacity * 100

    def isFull(self) -> bool:
        return self.getPercent() == 100

tank = Tank(40, 40)
print(tank.isFull())
```

```text
True
```

Husk `self.` også foran metoder.

## Objekter som samarbeider

Et objekt kan få et annet objekt som argument.

```python
# Den ene tanken heller over i den andre
class Tank:
    def __init__(self, waterLevel: float) -> None:
        self.waterLevel = waterLevel

    def pourInto(self, other: "Tank", amount: float) -> None:
        self.waterLevel -= amount
        other.waterLevel += amount

bigTank = Tank(50)
smallTank = Tank(5)
bigTank.pourInto(smallTank, 15)
print(bigTank.waterLevel, smallTank.waterLevel)
```

```text
35 20
```

Hermetegnene i `"Tank"` trengs fordi klassen ikke er ferdig laget når Python leser linjen.

## Rekkefølgen i filen

1. `import`
2. klassene
3. hovedprogrammet

```python
# Et program der hovedprogrammet bare starter spillet
class Game:
    def __init__(self, title: str) -> None:
        self.title = title

    def startGame(self) -> None:
        print(f"Velkommen til {self.title}!")


if __name__ == "__main__":
    game = Game("Skattejakt")
    game.startGame()
```

```text
Velkommen til Skattejakt!
```

Koden under `if __name__ == "__main__":` kjøres bare når du starter akkurat denne filen. Importeres klassen i en annen fil, kjøres den ikke.

Inne i klassen er det vanlig å ha konstruktøren først, så andre metoder med doble understreker, og til slutt de vanlige metodene.
