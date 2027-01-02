---
tittel: En trygg termostat
niva: grunnleggende
rekkefolge: 1
---

En termostat skal stå på mellom 5 og 30 grader. Den starter på 20.

a) Lag klassen `Thermostat` med en privat variabel for temperaturen.

b) Lag en metode som henter temperaturen, og en som setter den. Ugyldige verdier skal ikke endre noe.

c) Test med 23 og 90.

## Hint

Bruk to understreker: `self.__temperature`.

## Løsning

```python
# Temperaturen kan bare settes mellom 5 og 30
class Thermostat:
    def __init__(self) -> None:
        self.__temperature = 20

    def getTemperature(self) -> int:
        return self.__temperature

    def setTemperature(self, temperature: int) -> None:
        if 5 <= temperature <= 30:
            self.__temperature = temperature
        else:
            print("Velg fra 5 til 30 grader")

thermostat = Thermostat()
thermostat.setTemperature(23)
print(thermostat.getTemperature())
thermostat.setTemperature(90)
print(thermostat.getTemperature())
```

```text
23
Velg fra 5 til 30 grader
23
```
