---
tittel: Det største rommet
niva: middels
rekkefolge: 2
---

a) Lag klassen `Room` med navn, lengde og bredde, og en metode som returnerer arealet.

b) Lag en liste med stue (6 × 5), kjøkken (4 × 3,5) og bad (2,5 × 2).

c) Skriv ut navn og areal for hvert rom.

d) Finn det største rommet og det samlede arealet.

## Hint

Husk hele objektet til det største rommet, ikke bare arealet.

## Løsning

```python
# Finner det største rommet og samlet areal
class Room:
    def __init__(self, name, roomLength, roomWidth):
        self.name = name
        self.roomLength = roomLength
        self.roomWidth = roomWidth

    def getArea(self):
        return self.roomLength * self.roomWidth

rooms = [Room("stue", 6, 5), Room("kjøkken", 4, 3.5), Room("bad", 2.5, 2)]
largest = rooms[0]
total = 0
for room in rooms:
    print(f"{room.name}: {room.getArea()} kvadratmeter")
    total += room.getArea()
    if room.getArea() > largest.getArea():
        largest = room
print(f"Størst: {largest.name}")
print(f"Samlet: {total}")
```

```text
stue: 30 kvadratmeter
kjøkken: 14.0 kvadratmeter
bad: 5.0 kvadratmeter
Størst: stue
Samlet: 49.0
```
