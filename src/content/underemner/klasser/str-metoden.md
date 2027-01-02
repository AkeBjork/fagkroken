---
quiz:
    - type: flervalg
      tekst: 'Når brukes `__str__`?'
      valg: [Når objektet skrives ut med `print`, Når objektet lages, Når objektet slettes, Når klassen importeres]
      riktig: 1
      hint: «str» er kort for «string», altså tekst.
      forklaring: '`print(objekt)`, `str(objekt)` og f-strenger bruker `__str__`.'
    - type: flervalg
      tekst: 'Hva er galt hvis `__str__` bruker `print` i stedet for `return`?'
      valg: [Python gir `TypeError` fordi metoden ikke returnerer tekst, Ingenting, Teksten blir skrevet baklengs, Objektet slettes]
      riktig: 1
      hint: Hva returnerer en metode uten `return`?
      forklaring: Den returnerer `None`, men `__str__` må returnere en tekst.
    - type: utskrift
      tekst: Hva skrives ut?
      kode:
          sprak: python
          tekst: |
              class City:
                  def __init__(self, name):
                      self.name = name

                  def __str__(self):
                      return f"<{self.name}>"

              city = City("Bodø")
              print(f"Vi reiser til {city}")
      svar: ['Vi reiser til <Bodø>']
      hint: Objektet blir gjort om til tekst inne i f-strengen.
      forklaring: '`{city}` bruker `__str__`, som gir `<Bodø>`.'
---

`__str__` bestemmer hvilken tekst du får når et objekt skrives ut.

## Uten __str__

```python
# Uten __str__ får vi klassen og en adresse i minnet
class City:
    def __init__(self, name: str) -> None:
        self.name = name

city = City("Bodø")
print(str(city).startswith("<__main__.City object at"))
```

```text
True
```

`print(city)` viser noe som `<__main__.City object at 0x000001F2A4B3C5D0>`. Det sier lite til den som bruker programmet.

## Med __str__

```python
# __str__ returnerer teksten vi vil vise
class City:
    def __init__(self, name: str, population: int) -> None:
        self.name = name
        self.population = population

    def __str__(self) -> str:
        return f"{self.name} ({self.population} innbyggere)"

city = City("Bodø", 53000)
print(city)
print(f"Vi reiser til {city}.")
```

```text
Bodø (53000 innbyggere)
Vi reiser til Bodø (53000 innbyggere).
```

- Metoden må **returnere** en tekst, ikke skrive den ut.
- Du kaller den ikke selv. `print` og f-strenger gjør det for deg.

## Metoder med doble understreker

`__init__` og `__str__` kalles spesielle metoder, eller dunder-metoder (av «double underscore»). Python kaller dem selv i bestemte situasjoner. De virker bare hvis navnet er skrevet helt riktig, med to understreker på hver side.

## Objekter i en liste

Når du skriver ut en hel liste, brukes ikke `__str__`. Gå gjennom listen i stedet:

```python
# Skriver ut ett objekt per linje
class City:
    def __init__(self, name: str) -> None:
        self.name = name

    def __str__(self) -> str:
        return f"Byen {self.name}"

cities = [City("Bodø"), City("Hamar")]
for city in cities:
    print(city)
```

```text
Byen Bodø
Byen Hamar
```

## Sammen med arv

```python
# Subklassen bygger videre på teksten fra superklassen
class City:
    def __init__(self, name: str) -> None:
        self.name = name

    def __str__(self) -> str:
        return self.name


class Capital(City):
    def __init__(self, name: str, country: str) -> None:
        super().__init__(name)
        self.country = country

    def __str__(self) -> str:
        return f"{super().__str__()}, hovedstad i {self.country}"


print(Capital("Oslo", "Norge"))
```

```text
Oslo, hovedstad i Norge
```
