---
quiz:
    - type: flervalg
      tekst: Hva er en klasse?
      valg: [En mal for objekter, Ett bestemt objekt, En liste med funksjoner, En type løkke]
      riktig: 1
      hint: Tenk på en oppskrift og en kake.
      forklaring: Klassen er oppskriften. Hvert objekt er en kake som er laget etter den.
    - type: flervalg
      tekst: 'Hva er `mars` i linjen `mars = Planet("Mars", 3390)`?'
      valg: [Et objekt, En klasse, En metode, Et attributt]
      riktig: 1
      hint: '`Planet` er malen.'
      forklaring: '`mars` er en variabel som inneholder et objekt av klassen `Planet`.'
    - type: flervalg
      tekst: Hva er forskjellen på et attributt og en metode?
      valg: ['Et attributt er en opplysning, en metode er noe objektet kan gjøre', 'Et attributt er en funksjon og en metode er en variabel', 'Det er ingen forskjell', 'En metode finnes bare i superklasser']
      riktig: 1
      hint: Den ene har parenteser når du bruker den.
      forklaring: '`mars.radius` er et attributt. `mars.getDiameter()` er et kall på en metode.'
    - type: flervalg
      tekst: Hvilket navn på en klasse følger reglene?
      valg: ['`SpaceShip`', '`spaceShip`', '`space_ship`', '`SPACE_SHIP`']
      riktig: 1
      hint: Klassenavn skrives med PascalCase.
      forklaring: Alle ordene i klassenavnet starter med stor bokstav, uten understrek.
---

En klasse er en mal. Ut fra malen kan du lage så mange objekter du vil. Hvert objekt har sine egne opplysninger, men alle kan det samme.

## Du har brukt objekter hele tiden

```python
# Tekst og lister er objekter med egne metoder
word = "hei"
print(word.upper())
numbers = [3, 1, 2]
numbers.sort()
print(numbers)
```

```text
HEI
[1, 2, 3]
```

`upper()` hører til tekst, og `sort()` hører til lister. Nå skal du lage dine egne typer.

## Fire ord du må kunne

| Ord | Betyr | Eksempel |
|---|---|---|
| klasse | malen | `Planet` |
| objekt | noe som er laget fra malen | `mars` |
| attributt | en opplysning objektet har | `radius` |
| metode | noe objektet kan gjøre | `getDiameter()` |

Et objekt kalles også en instans av klassen.

## Den første klassen

```python
# En klasse for planeter, og to objekter
class Planet:
    def __init__(self, name, radius):
        self.name = name
        self.radius = radius

    def getDiameter(self):
        return 2 * self.radius

mars = Planet("Mars", 3390)
venus = Planet("Venus", 6052)
print(mars.name)
print(venus.getDiameter())
```

```text
Mars
12104
```

- `class Planet:` starter klassen.
- `__init__` kjøres når et objekt lages, og gir det attributtene sine. Den kalles [konstruktøren](../../klasser/konstruktor/).
- `self` er objektet selv. I `mars.getDiameter()` er `self` det samme som `mars`.
- Attributter skrives uten parenteser. Metoder kalles med parenteser.

## Navn på klasser

Klassenavn skrives med stor forbokstav i hvert ord, for eksempel `Planet` og `SpaceShip`. Det heter PascalCase. Variabler, attributter og metoder starter med liten bokstav, så du ser forskjellen med en gang.

## Endre et attributt

```python
# Objektene endres hver for seg
class Player:
    def __init__(self, name):
        self.name = name
        self.score = 0

firstPlayer = Player("Ugle")
secondPlayer = Player("Rev")
firstPlayer.score += 10
print(firstPlayer.score)
print(secondPlayer.score)
```

```text
10
0
```

## Objekter i en liste

Har du mange objekter av samme type, legger du dem i en liste. Da slipper du navn som `player1`, `player2` og `player3`, og koden virker for så mange du vil.

```python
# Går gjennom en liste med objekter
class Planet:
    def __init__(self, name, radius):
        self.name = name
        self.radius = radius

planets = [Planet("Mars", 3390), Planet("Venus", 6052)]
for planet in planets:
    print(f"{planet.name}: {planet.radius} km")
```

```text
Mars: 3390 km
Venus: 6052 km
```

## Hvorfor bruke klasser?

- Opplysninger og funksjoner som hører sammen, ligger på samme sted.
- Alle objektene får de samme attributtene.
- Store programmer blir lettere å dele opp og endre.

Programmering med klasser og objekter kalles objektorientert programmering (OOP).
