---
tittel: Finn feilene i konstruktøren
niva: grunnleggende
rekkefolge: 1
---

Denne koden har tre feil:

```text
class bike:
    def __init__(brand, gears):
        self.brand = brand
        gears = gears

bike = bike("Fart", 8)
print(bike.gears)
```

a) Finn feilene.

b) Skriv koden riktig.

## Hint

Se på navnet på klassen, på parameterne og på hvor verdiene lagres.

## Løsning

Klassenavnet skal ha stor forbokstav. Parameteren `self` mangler. Antall gir blir ikke lagret i objektet, fordi `self.` mangler.

```python
# En sykkel med merke og antall gir
class Bike:
    def __init__(self, brand, gears):
        self.brand = brand
        self.gears = gears

bike = Bike("Fart", 8)
print(bike.gears)
```

```text
8
```
