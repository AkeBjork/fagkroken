---
tittel: Dyr som lager lyd
niva: grunnleggende
rekkefolge: 1
---

a) Lag superklassen `Animal` med et navn og en metode som returnerer `"..."`.

b) Lag subklassene `Cow` og `Duck`, som overstyrer metoden med hver sin lyd.

c) Legg én ku og én and i en liste, og skriv ut navnet og lyden med én løkke.

d) Hva kalles det at samme kall gir ulike svar?

## Hint

Subklassene trenger ikke egen konstruktør.

## Løsning

```python
# Dyr med hver sin lyd
class Animal:
    def __init__(self, name: str) -> None:
        self.name = name

    def speak(self) -> str:
        return "..."


class Cow(Animal):
    def speak(self) -> str:
        return "Mø"


class Duck(Animal):
    def speak(self) -> str:
        return "Kvakk"


animals = [Cow("Rosa"), Duck("Plask")]
for animal in animals:
    print(f"{animal.name}: {animal.speak()}")
```

```text
Rosa: Mø
Plask: Kvakk
```

Det kalles polymorfisme.
