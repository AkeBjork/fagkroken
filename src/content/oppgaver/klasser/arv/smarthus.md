---
tittel: Smarthus
niva: utfordring
rekkefolge: 3
---

Et smarthus har ulike enheter. Alle har navn og kan slås på og av. En lampe har lysstyrke, og en ovn har ønsket temperatur. Enhetene bruker strøm bare når de er på: lampen bruker lysstyrken delt på 10 watt, og ovnen bruker 50 watt for hver grad over 10.

a) Lag superklassen og de to subklassene.

b) Lag klassen `House` med en liste over enheter, og metoder for å legge til, slå av alt og regne ut samlet forbruk.

c) Test med en lampe på 80 og en ovn på 22 grader.

d) Hvor i koden ser du arv, polymorfisme og innkapsling?

## Hint

La superklassen ha en metode for strømforbruk som returnerer 0.

## Løsning

```python
# Smarthus med enheter som arver fra samme klasse
class Device:
    def __init__(self, name: str) -> None:
        self.name = name
        self.isOn = False

    def turnOn(self) -> None:
        self.isOn = True

    def turnOff(self) -> None:
        self.isOn = False

    def getPower(self) -> float:
        return 0


class Lamp(Device):
    def __init__(self, name: str, brightness: int) -> None:
        super().__init__(name)
        self.brightness = brightness

    def getPower(self) -> float:
        if not self.isOn:
            return 0
        return self.brightness / 10


class Heater(Device):
    def __init__(self, name: str, temperature: int) -> None:
        super().__init__(name)
        self.temperature = temperature

    def getPower(self) -> float:
        if not self.isOn or self.temperature <= 10:
            return 0
        return 50 * (self.temperature - 10)


class House:
    def __init__(self) -> None:
        self.devices = []

    def addDevice(self, device: Device) -> None:
        self.devices.append(device)

    def turnOffAll(self) -> None:
        for device in self.devices:
            device.turnOff()

    def getTotalPower(self) -> float:
        total = 0
        for device in self.devices:
            total += device.getPower()
        return total


if __name__ == "__main__":
    house = House()
    lamp = Lamp("Leselampe", 80)
    heater = Heater("Ovn i stua", 22)
    house.addDevice(lamp)
    house.addDevice(heater)
    lamp.turnOn()
    heater.turnOn()
    print(house.getTotalPower())
    house.turnOffAll()
    print(house.getTotalPower())
```

```text
608.0
0
```

Arv: `Lamp` og `Heater` får navn, på og av fra `Device`. Polymorfisme: `getPower()` kalles likt, men regnes ut ulikt. Innkapsling: huset slår av enhetene med metoden `turnOff()` og trenger ikke vite hvordan den virker.
