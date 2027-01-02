---
quiz:
    - type: flervalg
      tekst: 'Hva betyr `class Cat(Animal):`?'
      valg: ['`Cat` arver fra `Animal`', '`Animal` arver fra `Cat`', '`Cat` har et attributt som heter `Animal`', '`Cat` og `Animal` er det samme']
      riktig: 1
      hint: Det som står i parentesen, er superklassen.
      forklaring: '`Animal` er superklassen, og `Cat` er subklassen som får alt fra den.'
    - type: flervalg
      tekst: 'Hva gjør `super().__init__(name)`?'
      valg: [Kjører konstruktøren i superklassen, Lager et nytt objekt av superklassen, Sletter det gamle navnet, Gjør klassen raskere]
      riktig: 1
      hint: '`super()` viser til klassen over.'
      forklaring: Da slipper du å skrive det superklassen allerede gjør, en gang til.
    - type: utskrift
      tekst: Hva skrives ut?
      kode:
          sprak: python
          tekst: |
              class Animal:
                  def speak(self):
                      return "..."

              class Cat(Animal):
                  def speak(self):
                      return "Mjau"

              animals = [Animal(), Cat()]
              for animal in animals:
                  print(animal.speak(), end=" ")
      svar: ['... Mjau']
      hint: Subklassen har sin egen utgave av metoden.
      forklaring: Python bruker metoden i klassen objektet er laget fra. Det kalles polymorfisme.
    - type: flervalg
      tekst: Når passer arv?
      valg: [Når den ene er en type av den andre, Når den ene har den andre, Når klassene ligger i samme fil, Når begge har en konstruktør]
      riktig: 1
      hint: Prøv setningen «en … er en …».
      forklaring: En katt er et dyr, så arv passer. En bil har en motor, og da skal motoren være et attributt.
---

Med arv kan en klasse bygge videre på en annen. Subklassen får alt superklassen har, og legger til eller endrer det som er spesielt.

## Lage en subklasse

```python
# Elsykkel arver fra sykkel og legger til et batteri
class Bike:
    def __init__(self, brand: str, gears: int) -> None:
        self.brand = brand
        self.gears = gears

    def describe(self) -> str:
        return f"{self.brand} med {self.gears} gir"


class ElectricBike(Bike):
    def __init__(self, brand: str, gears: int, battery: int) -> None:
        super().__init__(brand, gears)
        self.battery = battery

    def charge(self) -> None:
        self.battery = 100


bike = ElectricBike("Fart", 8, 35)
print(bike.describe())
bike.charge()
print(bike.battery)
```

```text
Fart med 8 gir
100
```

- `ElectricBike(Bike)` betyr at elsykkelen arver fra sykkelen.
- `super().__init__(brand, gears)` kjører konstruktøren i superklassen.
- `describe()` står bare i `Bike`, men virker også på en elsykkel.

En vanlig sykkel får ikke metoden `charge()`. Arv går bare én vei.

## Når passer arv?

Prøv setningen «en … **er en** …».

| Setning | Passer arv? |
|---|---|
| En elsykkel er en sykkel | ja |
| En sykkel er et hjul | nei, en sykkel **har** hjul |

Når noe *har* noe annet, lagrer du det andre objektet i et attributt.

## Lage sin egen utgave av en metode

En subklasse kan ha en metode med samme navn som i superklassen. Da brukes den i subklassen. Det heter overstyring.

```python
# Alle figurene har getArea(), men regner ulikt
import math as m

class Shape:
    def getArea(self) -> float:
        return 0


class Square(Shape):
    def __init__(self, sideLength: float) -> None:
        self.sideLength = sideLength

    def getArea(self) -> float:
        return self.sideLength ** 2


class Circle(Shape):
    def __init__(self, radius: float) -> None:
        self.radius = radius

    def getArea(self) -> float:
        return m.pi * self.radius ** 2


shapes = [Square(3), Circle(2)]
for shape in shapes:
    print(f"{shape.getArea():.1f}")
```

```text
9.0
12.6
```

Løkka trenger ikke vite hvilken figur det er. Den kaller samme metode, og hvert objekt svarer på sin måte. Det kalles **polymorfisme**.

## Bygge videre på metoden

Med `super()` kan du bruke superklassens utgave og legge til noe:

```python
# Helten viser det samme som spilleren, og litt til
class Player:
    def __init__(self, name: str) -> None:
        self.name = name

    def describe(self) -> str:
        return f"Spiller {self.name}"


class Hero(Player):
    def describe(self) -> str:
        return super().describe() + " (helt)"


hero = Hero("Ugle")
print(hero.describe())
```

```text
Spiller Ugle (helt)
```

`Hero` har ingen egen konstruktør. Da brukes den i superklassen.

## Fire prinsipper

| Prinsipp | Betyr |
|---|---|
| abstraksjon | ta bare med det programmet trenger |
| innkapsling | samle data og metoder i klassen, og bruk objektet gjennom metodene |
| arv | bygg videre på en annen klasse |
| polymorfisme | samme metodekall gir ulikt svar i ulike klasser |
