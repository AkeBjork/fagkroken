---
tittel: Et trafikklys uten PyGame
niva: grunnleggende
rekkefolge: 1
---

Et trafikklys er også alltid i én tilstand: rødt, grønt eller gult.

a) Lag en klasse som husker lyset som er på, og starter på rødt.

b) Lag en metode som bytter til neste: rødt → grønt → gult → rødt.

c) Bytt lys fem ganger, og skriv ut lyset hver gang.

## Hint

En ordbok kan fortelle hva som er det neste: nøkkelen er lyset nå, og verdien er det som kommer.

## Løsning

```python
# Et trafikklys som bytter mellom tre tilstander
class TrafficLight:
    def __init__(self) -> None:
        self.current = "rødt"
        self.nextLight = {"rødt": "grønt", "grønt": "gult", "gult": "rødt"}

    def changeLight(self) -> None:
        self.current = self.nextLight[self.current]

trafficLight = TrafficLight()
for i in range(5):
    trafficLight.changeLight()
    print(trafficLight.current)
```

```text
grønt
gult
rødt
grønt
gult
```
