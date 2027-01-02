---
quiz:
    - type: flervalg
      tekst: Hva er formålet med konstruktøren?
      valg: [Å gi attributtene startverdier når objektet lages, Å slette objektet, Å skrive ut objektet, Å lage en ny klasse]
      riktig: 1
      hint: Når kjøres `__init__`?
      forklaring: Den kjøres automatisk én gang for hvert nye objekt.
    - type: utskrift
      tekst: Hva skrives ut?
      kode:
          sprak: python
          tekst: |
              class Lamp:
                  def __init__(self, room, brightness=50):
                      self.room = room
                      self.brightness = brightness

              lamp = Lamp("stue")
              print(lamp.room, lamp.brightness)
      svar: [stue 50]
      hint: Bare ett argument er gitt.
      forklaring: '`brightness` har standardverdien 50, og den brukes når argumentet mangler.'
    - type: flervalg
      tekst: 'Hva går galt hvis du skriver `name = name` i stedet for `self.name = name`?'
      valg: ['Objektet får ikke attributtet', 'Navnet blir skrevet ut', 'Klassen blir slettet', 'Ingenting, det er det samme']
      riktig: 1
      hint: Hvor havner verdien når `self` mangler?
      forklaring: Uten `self` er det bare en variabel inne i metoden. Den forsvinner når metoden er ferdig.
---

Konstruktøren er metoden `__init__`. Den kjøres automatisk når et objekt lages, og gir attributtene startverdier.

## Slik virker den

```python
# Konstruktøren gir lampen et rom og slår den av
class Lamp:
    def __init__(self, room):
        self.room = room
        self.isOn = False

lamp = Lamp("stue")
print(lamp.room)
print(lamp.isOn)
```

```text
stue
False
```

Dette skjer i linjen `lamp = Lamp("stue")`:

1. Python lager et nytt, tomt objekt.
2. `__init__` kjøres. `self` er det nye objektet, og `room` er `"stue"`.
3. Objektet legges i variabelen `lamp`.

Du kaller aldri `__init__` selv, og du sender ikke med `self`.

## self.room eller room?

| Kode | Er |
|---|---|
| `room` | parameteren, som bare finnes inne i `__init__` |
| `self.room` | attributtet, som objektet beholder |

`self.room = room` tar vare på verdien. Glemmer du `self`, forsvinner den når `__init__` er ferdig.

Ikke alle attributter trenger en parameter. En ny lampe er alltid av, så `self.isOn` settes til `False` direkte.

## Standardverdier

En parameter kan ha en verdi som brukes når argumentet mangler.

```python
# Lysstyrken er 50 hvis ikke noe annet er sagt
class Lamp:
    def __init__(self, room, brightness=50):
        self.room = room
        self.brightness = brightness

deskLamp = Lamp("kontor", 80)
hallLamp = Lamp("gang")
print(deskLamp.brightness)
print(hallLamp.brightness)
```

```text
80
50
```

Parametere med standardverdi må stå sist.

## Lister må lages i konstruktøren

```python
# Hver sekk får sin egen tomme liste
class Backpack:
    def __init__(self):
        self.items = []

first = Backpack()
second = Backpack()
first.items.append("kart")
print(first.items)
print(second.items)
```

```text
['kart']
[]
```

Skriv aldri `def __init__(self, items=[])`. Da deler alle objektene den samme listen.

## Type hints

Type hints forteller hvilken type en verdi skal ha.

```python
# Samme klasse med type hints
class Lamp:
    def __init__(self, room: str, brightness: int = 50) -> None:
        self.room = room
        self.brightness = brightness

lamp = Lamp("stue", 70)
print(lamp.brightness)
```

```text
70
```

- `room: str` betyr at rommet skal være en tekst.
- `-> None` betyr at metoden ikke returnerer noe.

Python stopper ikke programmet hvis typen er feil. Hintene er til for den som leser koden, og VS Code bruker dem til å gi bedre forslag.

## Sjekk verdiene

```python
# Stopper hvis lysstyrken er ugyldig
class Lamp:
    def __init__(self, room: str, brightness: int = 50) -> None:
        if brightness < 0 or brightness > 100:
            raise ValueError("Lysstyrken må være fra 0 til 100")
        self.room = room
        self.brightness = brightness

try:
    lamp = Lamp("stue", 300)
except ValueError as error:
    print(error)
```

```text
Lysstyrken må være fra 0 til 100
```

`raise` stopper konstruktøren med en feil. Da kan det ikke finnes lamper med ugyldig lysstyrke. Du kan lese mer i [Testing](../../systemutvikling/testing/).
