---
tittel: En drone med batteri
niva: middels
rekkefolge: 2
---

En drone har et navn og et batteri som starter på 100 prosent. Den bruker 2 prosent per kilometer.

a) Lag klassen `Drone` med en metode som flyr et antall kilometer. Har den ikke nok batteri, skal den bli stående.

b) Lag en metode som lader. Batteriet skal aldri komme over 100.

c) La flymetoden returnere `True` eller `False`, og bruk svaret til å gi en melding.

d) Fly 30 km, prøv 30 km til, lad 40 prosent, og prøv igjen.

## Hint

Regn ut hvor mye batteri turen krever, før du endrer noe.

## Løsning

```python
# En drone som ikke kan fly lenger enn batteriet rekker
class Drone:
    def __init__(self, name: str) -> None:
        self.name = name
        self.battery = 100

    def fly(self, distance: int) -> bool:
        needed = distance * 2
        if needed > self.battery:
            return False
        self.battery -= needed
        return True

    def charge(self, percent: int) -> None:
        self.battery += percent
        if self.battery > 100:
            self.battery = 100

def tryToFly(drone: Drone, distance: int) -> None:
    if drone.fly(distance):
        print(f"Fløy {distance} km. Batteri: {drone.battery} %")
    else:
        print(f"For lite batteri: {drone.battery} %")

drone = Drone("Veps")
tryToFly(drone, 30)
tryToFly(drone, 30)
drone.charge(40)
tryToFly(drone, 30)
```

```text
Fløy 30 km. Batteri: 40 %
For lite batteri: 40 %
Fløy 30 km. Batteri: 20 %
```
